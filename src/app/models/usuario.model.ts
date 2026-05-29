export interface Usuario {
  uid: string;          // ID único que da Firebase Auth
  nombre: string;       // nombre que ingresó al registrarse
  email: string;        // correo electrónico
  fechaRegistro: string; // fecha formateada
}