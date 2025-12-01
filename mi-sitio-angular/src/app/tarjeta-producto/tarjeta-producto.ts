import { Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-tarjeta-producto',
  imports: [RouterLink],
  templateUrl: './tarjeta-producto.html',
  styleUrl: './tarjeta-producto.css',
  encapsulation: ViewEncapsulation.Emulated
})
export class TarjetaProducto {
  titulo: string = 'Laptop Gaming Pro';
  descripcion: string = 'Laptop de alto rendimiento con procesador Intel i7, 16GB RAM y tarjeta grafica RTX 4060';
  precio: number = 1299.99;
  imagenUrl: string = 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&auto=format&fit=crop';

  agregarAlCarrito(): void {
    console.log(`Producto agregado al carrito: ${this.titulo}`);
    alert(`${this.titulo} ha sido agregado al carrito!`);
  }
}
