import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Usuario } from '../../../interfaces/usuario';
import { UsuarioService } from '../../../services/usuario/usuario.service';

@Component({
  selector: 'app-formulario',
  imports: [CommonModule, FormsModule,RouterModule],
  templateUrl: './formulario.component.html',
  styleUrl: './formulario.component.scss'
})
export class FormularioComponent {
  usuarios:Usuario = {nombre: '', email: '', contrasena:'',rol:''}
  esActualizacion = false;
  id: number | null = null;


  constructor(private usuarioSerice:UsuarioService, private route: ActivatedRoute,
  private router: Router,){
  }
  
  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.esActualizacion = !!this.id;

    if (this.esActualizacion) {
      this.usuarioSerice.cargarPorId(this.id!)
      .subscribe({
        next:data => this.usuarios = data,
        error: err => console.log("error al cargar")
      });
    }

  }

  guardar(): void {
    const accion = this.esActualizacion
      ? this.usuarioSerice.actualizar(this.id!, this.usuarios)
      : this.usuarioSerice.crear(this.usuarios);
    accion.subscribe(() => this.router.navigate(['/usuarios']));
  }
}
