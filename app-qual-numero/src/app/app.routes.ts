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
  },
  {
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
  {
    path: 'vitoria',
    loadComponent: () => import('./jogo/vitoria/vitoria.page').then( m => m.VitoriaPage)
  },
  {
    path: 'vitoria-tema-2',
    loadComponent: () => import('./jogo/vitoria-tema-2/vitoria-tema-2.page').then( m => m.VitoriaTema2Page)
  },
  {
    path: 'derrota-tema-1/:numeroCorreto:',
    loadComponent: () => import('./jogo/derrota-tema-1/derrota-tema-1.page').then( m => m.DerrotaTema1Page)
  },
  {
    path: 'derrota-tema-2/:numeroCorreto',
    loadComponent: () => import('./jogo/derrota-tema-2/derrota-tema-2.page').then( m => m.DerrotaTema2Page)
  },

];
