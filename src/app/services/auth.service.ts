import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import {
  Auth, createUserWithEmailAndPassword,
  signInWithEmailAndPassword, signOut, onAuthStateChanged, User
} from '@angular/fire/auth';
import {
  Firestore, doc, setDoc, getDoc
} from '@angular/fire/firestore';
import { Usuario } from '../models/usuario.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private auth = inject(Auth);
  private firestore = inject(Firestore);
  private router = inject(Router);

  // BehaviorSubject guarda el usuario activo y notifica a quien se suscriba
  private usuarioActivo$ = new BehaviorSubject<Usuario | null>(null);
  usuario$ = this.usuarioActivo$.asObservable();

  constructor() {
    // Escucha cambios de autenticación en tiempo real (persiste el login)
    onAuthStateChanged(this.auth, async (firebaseUser: User | null) => {
      if (firebaseUser) {
        // Si hay sesión, carga el perfil desde Firestore
        const perfil = await this.cargarPerfil(firebaseUser.uid);
        this.usuarioActivo$.next(perfil);
      } else {
        this.usuarioActivo$.next(null);
      }
    });
  }

  // ── REGISTRO ─────────────────────────────────────────
  async registrar(nombre: string, email: string, password: string): Promise<void> {
    // 1. Crea el usuario en Firebase Authentication
    const credencial = await createUserWithEmailAndPassword(this.auth, email, password);
    const uid = credencial.user.uid;

    // 2. Guarda los datos adicionales en Firestore (colección "usuarios")
    const nuevoUsuario: Usuario = {
      uid,
      nombre,
      email,
      fechaRegistro: new Date().toLocaleDateString('es-CO')
    };
    await setDoc(doc(this.firestore, 'usuarios', uid), nuevoUsuario);
    this.usuarioActivo$.next(nuevoUsuario);
  }

  // ── LOGIN ─────────────────────────────────────────────
  async login(email: string, password: string): Promise<void> {
    await signInWithEmailAndPassword(this.auth, email, password);
    // onAuthStateChanged detecta automáticamente y carga el perfil
  }

  // ── LOGOUT ────────────────────────────────────────────
  async logout(): Promise<void> {
    await signOut(this.auth);
    this.router.navigate(['/login']);
  }

  // Verifica si hay sesión activa en este momento
  estaAutenticado(): boolean {
    return this.usuarioActivo$.getValue() !== null;
  }

  // Devuelve el usuario activo sincrónico (para el guard)
  obtenerUsuarioActivo(): Usuario | null {
    return this.usuarioActivo$.getValue();
  }

  // Carga el perfil del usuario desde Firestore por UID
  private async cargarPerfil(uid: string): Promise<Usuario | null> {
    const snap = await getDoc(doc(this.firestore, 'usuarios', uid));
    return snap.exists() ? (snap.data() as Usuario) : null;
  }
}