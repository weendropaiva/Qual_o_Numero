import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TemaService {
  private temaEscolhido: string = '';

  setTema(tema: string) {
    this.temaEscolhido = tema;
  }

  getTema(): string {
    return this.temaEscolhido;
  }
  constructor() { }
}
