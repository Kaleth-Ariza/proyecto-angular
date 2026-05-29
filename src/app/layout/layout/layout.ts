import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NavbarComponent } from '../../shared/navbar/navbar';
import { FooterComponent } from '../../shared/footer/footer';
import { Producto } from '../../models/producto.model';
import { Usuario } from '../../models/usuario.model';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [NavbarComponent, FooterComponent],
  templateUrl: './layout.html',
  styleUrl: './layout.css'
})
export class LayoutComponent {
  @Input() carrito: Producto[] = [];
  @Input() isDarkMode = false;
  @Input() usuarioActivo: Usuario | null = null;
  @Output() cerrarSesion = new EventEmitter<void>();
  @Output() darkModeToggle = new EventEmitter<void>();
  @Output() vaciarCarrito = new EventEmitter<void>();
  @Output() eliminarDelCarrito = new EventEmitter<number>();
}
