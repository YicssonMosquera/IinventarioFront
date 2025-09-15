import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Inventario } from '../../interfaces/inventario';
import keys from '../../keys'

@Injectable({
  providedIn: 'root'
})
export class InventarioService {
   API_URI = keys.api.API_URI

  constructor(private http:HttpClient) { }

    listar(): Observable<Inventario[]>{
      const query = {
         query: `query { inventarios { id productoId bodegaId  cantidad} }`
      }
      return this.http.post<any>(this.API_URI, query).pipe(
        map(res => res.data.inventarios)
      );
    }
  
      cargarPorId(id: number): Observable<Inventario> {
      const query = {
        query: `query {inventarioPorId(id: ${id}) {id productoId bodegaId  cantidad } }`
      };
      return this.http.post<any>(this.API_URI, query).pipe(
        map(res => res.data.inventarioPorId)
      );
    }
  
      crear(inventario:Inventario): Observable<Inventario> {
      const mutation = {
        query: `mutation {
          crearInventario(input: { productoId: "${inventario.productoId}", bodegaId: "${inventario.bodegaId}",  cantidad: ${inventario.cantidad}}) {
            id productoId bodegaId  cantidad
          }
        }`
      };
      return this.http.post<any>(this.API_URI, mutation).pipe(
        map(res => res.data.crearInventario)
      );
    }
  
      actualizar(id: number, inventario: Inventario): Observable<Inventario> {
      const mutation = {
        query: `mutation {
          actualizarInventario(id: ${id}, input: {productoId: "${inventario.productoId}", bodegaId: "${inventario.bodegaId}",  cantidad: ${inventario.cantidad} }) {
            id productoId bodegaId  cantidad
          }
        }`
      };
      return this.http.post<any>(this.API_URI, mutation).pipe(
        map(res => res.data.actualizarInventario)
      );
    }
  
    
    eliminar(id: number): Observable<boolean> {
      const mutation = {
        query: `mutation { eliminarInventario(id: ${id}) }`
      };
      return this.http.post<any>(this.API_URI, mutation).pipe(
        map(res => res.data.eliminarInventario)
      );
    }
}
