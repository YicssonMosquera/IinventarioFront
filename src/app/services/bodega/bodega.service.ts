import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Bodega } from '../../interfaces/bodega';
import keys from '../../keys'

@Injectable({
  providedIn: 'root'
})
export class BodegaService {
   API_URI = keys.api.API_URI
  constructor(private http:HttpClient) { }

  listar(): Observable<Bodega[]>{
    const query = {
       query: `query { bodegas { id nombre ubicacion } }`
    }
    return this.http.post<any>(this.API_URI, query).pipe(
      map(res => res.data.bodegas)
    );
  }

    cargarPorId(id: number): Observable<Bodega> {
    const query = {
      query: `query {bodegaPorId(id: ${id}) { id nombre ubicacion } }`
    };
    return this.http.post<any>(this.API_URI, query).pipe(
      map(res => res.data.bodegaPorId)
    );
  }

    crear(bodega:Bodega): Observable<Bodega> {
    const mutation = {
      query: `mutation {
        crearBodega(input: { nombre: "${bodega.nombre}", ubicacion: "${bodega.ubicacion}" }) {
          id nombre ubicacion
        }
      }`
    };
    return this.http.post<any>(this.API_URI, mutation).pipe(
      map(res => res.data.crearBodega)
    );
  }

    actualizar(id: number, bodega: Bodega): Observable<Bodega> {
    const mutation = {
      query: `mutation {
        actualizarBodega(id: ${id}, input: { nombre: "${bodega.nombre}", ubicacion: "${bodega.ubicacion}" }) {
          id nombre ubicacion
        }
      }`
    };
    return this.http.post<any>(this.API_URI, mutation).pipe(
      map(res => res.data.actualizarBodega)
    );
  }

  
  eliminar(id: number): Observable<boolean> {
    const mutation = {
      query: `mutation { eliminarBodega(id: ${id}) }`
    };
    return this.http.post<any>(this.API_URI, mutation).pipe(
      map(res => res.data.eliminarBodega)
    );
  }

}
