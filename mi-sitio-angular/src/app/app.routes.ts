import { Routes } from '@angular/router';
import { TarjetaProducto } from './tarjeta-producto/tarjeta-producto';
import { Investigacion } from './investigacion/investigacion';

export const routes: Routes = [
  {
    path: '',
    component: TarjetaProducto
  },
  {
    path: 'investigacion',
    component: Investigacion
  }
];
