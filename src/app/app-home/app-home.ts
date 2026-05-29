import { LayoutComponent } from '../layout/layout/layout';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HeaderComponent } from '../components/header/header';
import { ServiciosComponent } from '../components/servicios/servicios';
import { InfoComponent } from '../components/info/info';
import { ProductosComponent } from '../containers/productos/productos';
import { RifasComponent } from '../components/rifas/rifas';
import { ReservasComponent } from '../components/reservas/reservas';
import { ContactoComponent } from '../components/contacto/contacto';
import { Producto } from '../models/producto.model';
import { AuthService } from '../services/auth.service';
import { Usuario } from '../models/usuario.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-app-home',
  standalone: true,
  imports: [
  CommonModule, RouterLink, LayoutComponent, HeaderComponent,
  ServiciosComponent, InfoComponent, ProductosComponent,
  RifasComponent, ReservasComponent, ContactoComponent,
],
  templateUrl: './app-home.html',
  styleUrl: './app-home.css'
})
export class AppHome {
  usuarioActivo: Usuario | null = null;

  constructor(private authService: AuthService, private router: Router) {
    this.authService.usuario$.subscribe(u => this.usuarioActivo = u);
  }

  irAlPerfil() { this.router.navigate(['/perfil']); }
  irAlLogin() { this.router.navigate(['/login']); }
  cerrarSesion() { this.authService.logout(); }

  isDarkMode = false;
  carrito: Producto[] = [];

  toggleDarkMode(): void { this.isDarkMode = !this.isDarkMode; }

  onCarritoActualizado(nuevoCarrito: Producto[]): void {
    this.carrito = nuevoCarrito;
  }

  onEliminarDelCarrito(index: number): void {
    this.carrito = [
      ...this.carrito.slice(0, index),
      ...this.carrito.slice(index + 1)
    ];
  }

  onVaciarCarrito(): void { this.carrito = []; }
}
