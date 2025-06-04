import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class JogoService {
  private nomeJogador = ''
  private temaSelecionado = '' 

  setNomeJogador(nome: string) {
    this.nomeJogador = nome;
  }

  getNomeJogador(){
    return this.nomeJogador;
  }

  setTema(tema: string) {
    this.temaSelecionado = tema;
  }

  getTema() {
    return this.temaSelecionado;
  }

  constructor() { }
}
