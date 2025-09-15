import { Component } from '@angular/core';
import { Producto } from '../../../interfaces/producto';
import { ProductoService } from '../../../services/producto/producto.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-listado-producto',
  imports: [CommonModule,RouterModule],
  templateUrl: './listado-producto.component.html',
  styleUrl: './listado-producto.component.scss'
})
export class ListadoProductoComponent {
  productos:Producto[] = [];
    constructor(private productoService:ProductoService){ }
  
    ngOnInit(): void {
      this.productoService.listar().subscribe({
        next: data => this.productos = data,
        error: err => console.log("error al cargar los datos"),
        complete: () => console.log("datos cargados correctamente")
      })
  }

    eliminar(id: number): void {
    if (confirm('¿Eliminar este dato?')) {
      this.productoService.eliminar(id).subscribe({
        next: res => this.productos = this.productos.filter(b=>b.id !== id),
        error: err => console.log("no hubo datos para eliminar")
      })
    }
  }  

}
