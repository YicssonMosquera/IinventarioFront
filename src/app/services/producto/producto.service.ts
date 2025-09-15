import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Producto } from '../../interfaces/producto';
import keys from '../../keys'

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
   API_URI = keys.api.API_URI

  constructor(private http:HttpClient) { }

       listar(): Observable<Producto[]>{
          const query = {
             query: `{ productos { id nombre stok  descripcion } }`
          }
          return this.http.post<any>(this.API_URI, query).pipe(
            map(res => res.data.productos)
          );
        }
      
          cargarPorId(id: number): Observable<Producto> {
          const query = {
            query: `query {productoPorId(id: ${id}) { id nombre stok  descripcion } }`
          };
          return this.http.post<any>(this.API_URI, query).pipe(
            map(res => res.data.productoPorId)
          );
        }
      
          crear(producto:Producto): Observable<Producto> {
          const mutation = {
            query: `mutation {
              crearProducto(input: { nombre: "${producto.nombre}", stok: "${producto.stok}",  descripcion: "${producto.descripcion}" }) {
                 id nombre stok  descripcion
              }
            }`
          };
          return this.http.post<any>(this.API_URI, mutation).pipe(
            map(res => res.data.crearProducto)
          );
        }
      
          actualizar(id: number, producto: Producto): Observable<Producto> {
          const mutation = {
            query: `mutation {
              actualizarProducto(id: ${id}, input: { nombre: "${producto.nombre}", stok: "${producto.stok}",  descripcion: "${producto.descripcion}" }) {
                 id nombre stok  descripcion
              }
            }`
          };
          return this.http.post<any>(this.API_URI, mutation).pipe(
            map(res => res.data.actualizarProducto)
          );
        }
      
        
        eliminar(id: number): Observable<boolean> {
          const mutation = {
            query: `mutation { eliminarProducto(id: ${id}) }`
          };
          return this.http.post<any>(this.API_URI, mutation).pipe(
            map(res => res.data.eliminarProducto)
          );
        }
}
