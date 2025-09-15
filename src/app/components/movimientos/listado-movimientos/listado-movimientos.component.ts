import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Movimiento } from '../../../interfaces/movimiento';
import { MovimientosService } from '../../../services/movimientos/movimientos.service';

@Component({
  selector: 'app-listado-movimientos',
  imports: [CommonModule,RouterModule],
  templateUrl: './listado-movimientos.component.html',
  styleUrl: './listado-movimientos.component.scss'
})
export class ListadoMovimientosComponent {
  movimientos:Movimiento[] = [];
    constructor(private movimientoService:MovimientosService){ }
  
    ngOnInit(): void {
      this.movimientoService.listar().subscribe({
        next: data => this.movimientos = data,
        error: err => console.log("error al cargar los datos"),
        complete: () => console.log("datos cargados correctamente")
      })
  }

    eliminar(id: number): void {
    if (confirm('¿Eliminar este dato?')) {
      this.movimientoService.eliminar(id).subscribe({
        next: res => this.movimientos = this.movimientos.filter(b=>b.id !== id),
        error: err => console.log("no hubo datos para eliminar")
      })
    }
  }
}
