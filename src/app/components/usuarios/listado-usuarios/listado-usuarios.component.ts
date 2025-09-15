import { Component } from '@angular/core';
import { Usuario } from '../../../interfaces/usuario';
import { UsuarioService } from '../../../services/usuario/usuario.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-listado-usuarios',
  imports: [CommonModule,RouterModule],
  templateUrl: './listado-usuarios.component.html',
  styleUrl: './listado-usuarios.component.scss'
})
export class ListadoUsuariosComponent {
  usuarios:Usuario[] = [];
    constructor(private usuarioService:UsuarioService){ }
  
    ngOnInit(): void {
      this.usuarioService.listar().subscribe({
        next: data => this.usuarios = data,
        error: err => console.log("error al cargar los datos"),
        complete: () => console.log("datos cargados correctamente")
      })
  }

    eliminar(id: number): void {
    if (confirm('¿Eliminar este dato?')) {
      this.usuarioService.eliminar(id).subscribe({
        next: res => this.usuarios = this.usuarios.filter(b=>b.id !== id),
        error: err => console.log("no hubo datos para eliminar")
      })
    }
  }
}
