import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Inventario } from '../../../interfaces/inventario';
import { InventarioService } from '../../../services/inventario/inventario.service';

@Component({
  selector: 'app-listado-inventario',
  imports: [CommonModule,RouterModule],
  templateUrl: './listado-inventario.component.html',
  styleUrl: './listado-inventario.component.scss',
  standalone:true
})
export class ListadoInventarioComponent implements OnInit{
  inventario:Inventario[] = [];

      constructor(private inventarioService:InventarioService){ }
      
  ngOnInit(): void {
    this.inventarioService.listar().subscribe({
        next: data => this.inventario = data,
        error: err => console.log("error al cargar los datos"),
        complete: () => console.log("datos cargados correctamente")
    })
  }

  eliminar(id: number): void {
    if (confirm('¿Eliminar este dato?')) {
      this.inventarioService.eliminar(id).subscribe({
        next: res => this.inventario = this.inventario.filter(b=>b.id !== id),
        error: err => console.log("no hubo datos para eliminar")
      })
    }
  }

}
