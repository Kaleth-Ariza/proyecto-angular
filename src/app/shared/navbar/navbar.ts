import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Producto } from '../../models/producto.model';
import { Usuario } from '../../models/usuario.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
  
})
export class NavbarComponent {
  @Input() carrito: Producto[] = [];
  @Input() isDarkMode = false;
  @Input() usuarioActivo: Usuario | null = null;
  @Output() cerrarSesion = new EventEmitter<void>();
  @Output() darkModeToggle = new EventEmitter<void>();
  @Output() vaciarCarrito = new EventEmitter<void>();
  @Output() eliminarDelCarrito = new EventEmitter<number>();
}