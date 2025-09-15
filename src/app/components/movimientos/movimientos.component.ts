import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Movimiento } from '../../interfaces/movimiento';
import { MovimientosService } from '../../services/movimientos/movimientos.service';

@Component({
  selector: 'app-movimientos',
  imports: [CommonModule, FormsModule,RouterModule],
  templateUrl: './movimientos.component.html',
  styleUrl: './movimientos.component.scss'
})
export class MovimientosComponent {
    esActualizacion = false;
    id: number | null = null;
    movimientos:Movimiento = {inventarioId:0,tipo:'',cantidad:'',usuarioId:0,modRed:true}

    constructor(private movimientoService:MovimientosService,private route: ActivatedRoute,
    private router: Router,){
    }
  
    ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.esActualizacion = !!this.id;

    if (this.esActualizacion) {
      this.movimientoService.cargarPorId(this.id!)
      .subscribe({
        next:data => this.movimientos = data,
        error: err => console.log("error al cargar")
      });
    }
  }

  guardar(): void {
    const accion = this.esActualizacion
        ? this.movimientoService.actualizar(this.id!, this.movimientos)
        : this.movimientoService.crear(this.movimientos);
      accion.subscribe(() => this.router.navigate(['/movimientos']));
  }
}
