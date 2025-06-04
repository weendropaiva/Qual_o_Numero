import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },  {
    path: 'tema',
    loadComponent: () => import('./jogo/tema/tema.page').then( m => m.TemaPage)
  },
  {
    path: 'nome-usuario',
    loadComponent: () => import('./jogo/nome-usuario/nome-usuario.page').then( m => m.NomeUsuarioPage)
  },

];
