import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonItem,
  IonInput,
  IonButton,
  IonLabel
} from '@ionic/angular/standalone';
import { PlayerService } from 'src/app/services/player/player.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-jogo-tema-1',
  templateUrl: './jogo-tema-1.page.html',
  styleUrls: ['./jogo-tema-1.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonItem,
    IonInput,
    IonLabel,
    IonButton
  ]
})
export class JogoTema1Page implements OnInit {
  private router = inject(Router);
  private playerService = inject(PlayerService);

  nomeJogador = this.playerService.getNome();
  numeroCorreto!: number; 
  tentativa = '';
  dica = '';
  tentativaRestante = 10;
  tempoRestante = 40;
  intervalo: any;

  constructor() {}

  ionViewWillEnter() {
    console.log('teste')
    this.novoJogo()
  }



  ngOnInit() {
    this.iniciarJogo();
  }

  iniciarJogo() {
    // this.numeroCorreto = Math.floor(Math.random() * 50) + 1;
    // this.tentativaRestante = 7;
    // this.tempoRestante = 50;
    // this.dica = '';
    // this.tentativa = '';

    // console.log('Número correto é:', this.numeroCorreto); 

    if (this.intervalo) {
      clearInterval(this.intervalo);
    }

    this.Cronometro();
  }

  verificarTentativa() {
    const chute = Number(this.tentativa);

    if (isNaN(chute)) {
      this.dica = 'Digite um número válido';
      return;
    }

    if (chute === this.numeroCorreto) {
      clearInterval(this.intervalo);
      this.router.navigateByUrl('/vitoria');
    } else {
      this.tentativaRestante--;

      if (this.tentativaRestante <= 0) {
        clearInterval(this.intervalo);
        this.router.navigateByUrl(`derrota-tema-1/${this.numeroCorreto}`);
        return;
      }

      this.dica = chute < this.numeroCorreto ? 'Tente um número maior' : 'Tente um número menor';
    }

    this.tentativa = '';
  }

  Cronometro() {
    this.intervalo = setInterval(() => {
      this.tempoRestante--;

      if (this.tempoRestante <= 0) {
        clearInterval(this.intervalo);
        this.dica = 'Seu tempo acabou!';

        setTimeout(() => {
          this.router.navigateByUrl(`derrota-tema-1/${this.numeroCorreto}`);
        }, 2000);
      }
    }, 1000);
  }

  novoJogo() {
    this.numeroCorreto = Math.floor(Math.random() * 50) + 1;
    this.tentativaRestante = 7;
    this.tempoRestante = 50;
    this.dica = '';
    this.tentativa = '';

    console.log('Número correto é:', this.numeroCorreto); 
  }

  mostrarNumeroCorreto(){
    console.log('numero:', this.numeroCorreto)
  }
}
