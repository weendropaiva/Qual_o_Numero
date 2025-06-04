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
  {
    path: 'jogo-tema-1',
    loadComponent: () => import('./jogo/jogo-tema-1/jogo-tema-1.page').then( m => m.JogoTema1Page)
  },
  {
    path: 'jogo-tema-2',
    loadComponent: () => import('./jogo/jogo-tema-2/jogo-tema-2.page').then( m => m.JogoTema2Page)
  },

];
