
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Inicio | Río Rayo Evolution',
    loadComponent: () =>
      import('./pages/inicio/inicio').then((m) => m.Inicio),
  },
  {
    path: 'quienes-somos',
    title: 'Quiénes somos | Río Rayo Evolution',
    loadComponent: () =>
      import('./pages/quienes-somos/quienes-somos').then(
        (m) => m.QuienesSomos
      ),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
