import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Producto } from '../../models/producto.model';
import { ProductoCardComponent } from '../../shared/producto-card/producto-card';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, ProductoCardComponent],
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})
export class ProductosComponent {
  @Output() carritoActualizado = new EventEmitter<Producto[]>();

  carrito: Producto[] = [];
  cantidadVisible = 4;

  catalogo: Producto[] = [
    { id: 1,  nombre: "Whisky Buchanan's",    descripcion: "Buchanan's Deluxe",    precio: 150000, imagen: 'whisky buchanas.png' },
    { id: 2,  nombre: 'Aguardiente Antioqueño', descripcion: 'Media Botella',          precio: 52800,  imagen: 'botella_tapa_azul.png' },
    { id: 3,  nombre: 'Ron Medellín',           descripcion: 'Botella Completa',       precio: 46000,  imagen: 'ron_medellin-removebg-preview.png' },
    { id: 4,  nombre: 'Electrolit',             descripcion: 'Personal',               precio: 10000,  imagen: 'electrolit.png' },
    { id: 5,  nombre: 'Cerveza Club Colombia',  descripcion: 'Botella Personal',       precio: 3500,   imagen: 'club colombia.png' },
    { id: 6,  nombre: 'Cerveza Corona',         descripcion: 'Botella Personal',       precio: 3500,   imagen: 'corona.png' },
    { id: 7,  nombre: 'Cerveza Águila',         descripcion: 'Botella Personal',       precio: 3000,   imagen: 'aguila.png' },
    { id: 8,  nombre: 'Botella de Agua',        descripcion: 'Sin Gas',                precio: 3000,   imagen: 'Botella de agua.png' },
    { id: 9,  nombre: 'Lata Red Bull',          descripcion: 'Lata Personal',          precio: 10000,  imagen: 'red bull.png' },
    { id: 10, nombre: 'Todo Rico',              descripcion: 'Paquete Personal',       precio: 3000,   imagen: 'todo rico.png' },
    { id: 11, nombre: 'Caja de Cigarrillos',    descripcion: 'Diferentes marcas',      precio: 1500,   imagen: 'cigarrillos.png' },
  ];

  get productosVisibles(): Producto[] {
    return this.catalogo.slice(0, this.cantidadVisible);
  }

  get hayMasProductos(): boolean {
    return this.cantidadVisible < this.catalogo.length;
  }

  verMas(): void {
    this.cantidadVisible += 4;
  }

  onAgregarAlCarrito(producto: Producto): void {
    this.carrito = [...this.carrito, producto];
    this.carritoActualizado.emit(this.carrito);
  }
}