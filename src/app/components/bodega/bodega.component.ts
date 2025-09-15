import { Component, OnInit } from '@angular/core';
import { BodegaService } from '../../services/bodega/bodega.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Bodega } from '../../interfaces/bodega';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-bodega',
  imports: [ CommonModule, FormsModule,RouterModule],
  templateUrl: './bodega.component.html',
  styleUrl: './bodega.component.scss',
  standalone:true
})
export class BodegaComponent implements OnInit{
    bodega:Bodega = {nombre: '', ubicacion: ''}
    esActualizacion = false;
    id: number | null = null;


    constructor(private bodegaService:BodegaService, private route: ActivatedRoute,
    private router: Router,){
    }
  
  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.esActualizacion = !!this.id;

    if (this.esActualizacion) {
      this.bodegaService.cargarPorId(this.id!)
      .subscribe({
        next:data => this.bodega = data,
        error: err => console.log("error al cargar")
      });
    }

  }

  guardar(): void {
    const accion = this.esActualizacion
      ? this.bodegaService.actualizar(this.id!, this.bodega)
      : this.bodegaService.crear(this.bodega);
    accion.subscribe(() => this.router.navigate(['/bodegas']));
  }

}
