import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Movimiento } from '../../interfaces/movimiento';
import { map, Observable } from 'rxjs';
import keys from '../../keys'

@Injectable({
  providedIn: 'root'
})
export class MovimientosService {
   API_URI = keys.api.API_URI

  constructor(private http:HttpClient) { }

  
      listar(): Observable<Movimiento[]>{
        const query = {
           query: `query { movimientos { id inventarioId tipo  cantidad fecha  usuarioId} }`
        }
        return this.http.post<any>(this.API_URI, query).pipe(
          map(res => res.data.movimientos)
        );
      }
    
        cargarPorId(id: number): Observable<Movimiento> {
        const query = {
          query: `query {movimientoId(id: ${id}) { id inventarioId tipo  cantidad usuarioId} }`
        };
        return this.http.post<any>(this.API_URI, query).pipe(
          map(res => res.data.movimientoId)
        );
      }
    
        crear(movimiento:Movimiento): Observable<Movimiento> {
        const mutation = {
          query: `mutation {
            registrarMovimiento(input: { inventarioId: ${movimiento.inventarioId}, tipo: "${movimiento.tipo}",  cantidad: ${movimiento.cantidad},  usuarioId: ${movimiento.usuarioId}}) {
               id inventarioId tipo  cantidad usuarioId
            }
          }`
        };
        return this.http.post<any>(this.API_URI, mutation).pipe(
          map(res => res.data.registrarMovimiento)
        );
      }
    
        actualizar(id: number, movimiento: Movimiento): Observable<Movimiento> {
        const mutation = {
          query: `mutation {
            actualizarMovimiento(id: ${id}, input: { inventarioId: ${movimiento.inventarioId}, tipo: "${movimiento.tipo}",  cantidad: ${movimiento.cantidad},  usuarioId: ${movimiento.usuarioId }) {
               id inventarioId tipo  cantidad usuarioId
            }
          }`
        };
        return this.http.post<any>(this.API_URI, mutation).pipe(
          map(res => res.data.actualizarMovimiento)
        );
      }
    
      
      eliminar(id: number): Observable<boolean> {
        const mutation = {
          query: `mutation { eliminarMovimiento(id: ${id}) }`
        };
        return this.http.post<any>(this.API_URI, mutation).pipe(
          map(res => res.data.eliminarMovimiento)
        );
      }
}
