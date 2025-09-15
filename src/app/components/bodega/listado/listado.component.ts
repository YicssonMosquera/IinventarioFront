import { Component, OnInit } from '@angular/core';
import { BodegaService } from '../../../services/bodega/bodega.service';
import { Bodega } from '../../../interfaces/bodega';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-listado',
  imports: [CommonModule,RouterModule],
  templateUrl: './listado.component.html',
  styleUrl: './listado.component.scss',
  standalone:true
})
export class ListadoComponent implements OnInit{
  bodegas:Bodega[] = [];
    constructor(private bodegaService:BodegaService){ }
  
    ngOnInit(): void {
      this.bodegaService.listar().subscribe({
        next: data => this.bodegas = data,
        error: err => console.log("error al cargar los datos"),
        complete: () => console.log("datos cargados correctamente")
      })
  }

    eliminar(id: number): void {
    if (confirm('¿Eliminar este dato?')) {
      this.bodegaService.eliminar(id).subscribe({
        next: res => this.bodegas = this.bodegas.filter(b=>b.id !== id),
        error: err => console.log("no hubo datos para eliminar")
      })
    }
  }
}
