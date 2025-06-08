import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PlayerService {

  constructor() { }

  private nome: string = '';

  setNome(nome: string) {
    this.nome = nome;
  }

  getNome(): string {
    return this.nome;
  }
}
