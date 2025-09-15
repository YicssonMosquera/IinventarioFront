import { Routes } from '@angular/router';
import { ListadoComponent } from './components/bodega/listado/listado.component';
import { BodegaComponent } from './components/bodega/bodega.component';
import { ListadoInventarioComponent } from './components/inventario/listado-inventario/listado-inventario.component';
import { InventarioComponent } from './components/inventario/inventario.component';
import { ListadoMovimientosComponent } from './components/movimientos/listado-movimientos/listado-movimientos.component';
import { MovimientosComponent } from './components/movimientos/movimientos.component';
import { ListadoProductoComponent } from './components/producto/listado-producto/listado-producto.component';
import { ProductoComponent } from './components/producto/producto.component';
import { FormularioComponent } from './components/usuarios/formulario/formulario.component';
import { ListadoUsuariosComponent } from './components/usuarios/listado-usuarios/listado-usuarios.component';

export const routes: Routes = [
   { path: '', redirectTo: '/bodegas', pathMatch: 'full' },
   {path:'bodegas', component: ListadoComponent },
   { path: 'crearBodega', component: BodegaComponent },
   { path: 'editarBodega/:id', component: BodegaComponent },

   {path:'inventarios', component: ListadoInventarioComponent },
   { path: 'crearInventario', component: InventarioComponent },
   { path: 'editarInventario/:id', component: InventarioComponent },

   {path:'movimientos', component: ListadoMovimientosComponent },
   { path: 'crearMovimientos', component: MovimientosComponent },
   { path: 'editarMovimientos/:id', component: MovimientosComponent },

   {path:'productos', component: ListadoProductoComponent },
   { path: 'crearProductos', component: ProductoComponent },
   { path: 'editarProductos/:id', component: ProductoComponent },

   {path:'usuarios', component:  ListadoUsuariosComponent},
   { path: 'crearUsuarios', component: FormularioComponent },
   { path: 'editarUsuarios/:id', component: FormularioComponent }

];
