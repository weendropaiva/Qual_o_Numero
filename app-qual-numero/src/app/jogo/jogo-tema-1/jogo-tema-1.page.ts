import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonItem, IonInput} from '@ionic/angular/standalone';
import { PlayerService } from 'src/app/services/player/player.service';
import { Router } from '@angular/router';
import { DerrotaTema1Page } from '../derrota-tema-1/derrota-tema-1.page';
import { IonicModule, IonLabel } from '@ionic/angular';

@Component({
  selector: 'app-jogo-tema-1',
  templateUrl: './jogo-tema-1.page.html',
  styleUrls: ['./jogo-tema-1.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonItem, IonInput, IonicModule]
})
export class JogoTema1Page implements OnInit {
  private router = inject(Router);
  private playerService = inject(PlayerService);
  nomeJogador = this.playerService.getNome();
  numeroCorreto = Math.floor(Math.random()* 50) + 1;

  tentativa = '';
  dica = '';
  tentativaRestante = 5;
  tempoRestante = 40;
  intervalo: any;

  constructor() { }

  ngOnInit() {
    this.Cronometro();
  }
  verificarTentativa() {
  const chute = Number(this.tentativa);

  if (isNaN(chute)) {
    this.dica = 'Digite um número válido';
    return;
  }

  if (chute == this.numeroCorreto) {
    clearInterval(this.intervalo);  
    this.router.navigateByUrl('/vitoria');
  } else {
    this.tentativaRestante--;

    if (this.tentativaRestante == 0) {
      clearInterval(this.intervalo);  
      this.router.navigateByUrl('/Derrota-tema-1');
      return;
    }

    this.dica = chute < this.numeroCorreto ? 'Tente um número maior' : 'Tente um número menor';
  }

  this.tentativa = '';
}

Cronometro() {
  this.tempoRestante = 40;

  this.intervalo = setInterval(() => {
    this.tempoRestante--;

    if (this.tempoRestante <= 0) {
      clearInterval(this.intervalo);
      this.dica = 'Seu Tempo esta por um Fio !!!!!';

      
      setTimeout(() => {
        this.router.navigateByUrl('/derrota');
      }, 2000);
    }
  }, 1000);
}

}
