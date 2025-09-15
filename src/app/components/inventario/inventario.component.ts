import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Inventario } from '../../interfaces/inventario';
import { InventarioService } from '../../services/inventario/inventario.service';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-inventario',
  imports: [CommonModule, FormsModule,RouterModule],
  templateUrl: './inventario.component.html',
  styleUrl: './inventario.component.scss',
  standalone:true,
})
export class InventarioComponent implements OnInit{
    esActualizacion = false;
    id: number | null = null;
    invenario:Inventario = {productoId: 0, bodegaId: 0, cantidad: 0};

    constructor(private inventarioService:InventarioService,private route: ActivatedRoute,
    private router: Router,){
    }
  
    ngOnInit(): void {
        this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.esActualizacion = !!this.id;

    if (this.esActualizacion) {
      this.inventarioService.cargarPorId(this.id!)
      .subscribe({
        next:data => this.invenario = data,
        error: err => console.log("error al cargar")
      });
    }
  }

      guardar(): void {
      const accion = this.esActualizacion
        ? this.inventarioService.actualizar(this.id!, this.invenario)
        : this.inventarioService.crear(this.invenario);
      accion.subscribe(() => this.router.navigate(['/inventarios']));
  }
}
