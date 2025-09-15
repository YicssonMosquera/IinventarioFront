import { Injectable } from '@angular/core';
import { Usuario } from '../../interfaces/usuario';
import { map, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import keys from '../../keys'

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

   API_URI = keys.api.API_URI
  constructor(private http:HttpClient) { }

        listar(): Observable<Usuario[]>{
          const query = {
             query: `{ usuarios { id nombre email  contrasena rol } }`
          }
          return this.http.post<any>(this.API_URI, query).pipe(
            map(res => res.data.usuarios)
          );
        }
      
          cargarPorId(id: number): Observable<Usuario> {
          const query = {
            query: `query {usuarioId(id: ${id}) { id nombre email  contrasena rol } }`
          };
          return this.http.post<any>(this.API_URI, query).pipe(
            map(res => res.data.usuarioId)
          );
        }
      
          crear(usuario:Usuario): Observable<Usuario> {
          const mutation = {
            query: `mutation {
              registrarUsuario(input: { nombre: "${usuario.nombre}", email: "${usuario.email}",  contrasena: "${usuario.contrasena}", rol: "${usuario.rol}"}) {
                 id nombre email  contrasena rol
              }
            }`
          };
          return this.http.post<any>(this.API_URI, mutation).pipe(
            map(res => res.data.registrarUsuario)
          );
        }
      
          actualizar(id: number, usuario: Usuario): Observable<Usuario> {
          const mutation = {
            query: `mutation {
              actualizarUsuario(id: ${id}, input: { nombre: "${usuario.nombre}", email: "${usuario.email}",  contrasena: "${usuario.contrasena}", rol: "${usuario.rol}" }) {
                 id nombre email  contrasena rol
              }
            }`
          };
          return this.http.post<any>(this.API_URI, mutation).pipe(
            map(res => res.data.actualizarUsuario)
          );
        }
      
        
        eliminar(id: number): Observable<boolean> {
          const mutation = {
            query: `mutation { eliminarUsuario(id: ${id}) }`
          };
          return this.http.post<any>(this.API_URI, mutation).pipe(
            map(res => res.data.eliminarUsuario)
          );
        }
}
