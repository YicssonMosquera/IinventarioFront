import { Component } from '@angular/core';
import { Producto } from '../../interfaces/producto';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ProductoService } from '../../services/producto/producto.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-producto',
  imports: [CommonModule, FormsModule,RouterModule],
  templateUrl: './producto.component.html',
  styleUrl: './producto.component.scss',
  standalone:true,
})
export class ProductoComponent {
    productos:Producto = {nombre: '', descripcion: '', categoria:'',stok:''}
    esActualizacion = false;
    id: number | null = null;


    constructor(private productoService:ProductoService, private route: ActivatedRoute,
    private router: Router,){
    }
  
  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.esActualizacion = !!this.id;

    if (this.esActualizacion) {
      this.productoService.cargarPorId(this.id!)
      .subscribe({
        next:data => this.productos = data,
        error: err => console.log("error al cargar")
      });
    }

  }

  guardar(): void {
    const accion = this.esActualizacion
      ? this.productoService.actualizar(this.id!, this.productos)
      : this.productoService.crear(this.productos);
    accion.subscribe(() => this.router.navigate(['/productos']));
  }
}
