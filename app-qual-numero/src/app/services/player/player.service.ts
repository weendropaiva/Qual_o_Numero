import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PlayerService {

  constructor() { }

  private nome: string = '';
  private tema: string = '';

  setNome(nome: string) {
    this.nome = nome;
  }

  getNome(): string {
    return this.nome;
  }

  setTema(tema: string) {
    this.tema = tema;
  }

  getTema(): string {
    return this.tema;
  }
}
