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
import { Router } from '@angular/router';

@Component({
  selector: 'app-jogo-tema-2',
  templateUrl: './jogo-tema-2.page.html',
  styleUrls: ['./jogo-tema-2.page.scss'],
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
    IonButton,
    IonLabel 
  ]
})
export class JogoTema2Page implements OnInit {
  private router = inject(Router);
  private playerService = inject(PlayerService);

  nomeJogador: string = '';
  numeroCorreto!: number;
  tentativa = '';
  dica = '';
  tentativaRestante = 7;
  tempoRestante = 35;
  intervalo: any;
  experimento = 1; 



   ionViewWillEnter() {
     this.novoJogo()
   }

  constructor() {}
  ngOnInit() {
    this.novoJogo();
    this.nomeJogador = this.playerService.getNome();
  }

  verificarTentativa() {
    const chute = Number(this.tentativa);

    if (isNaN(chute)) {
      this.dica = 'Digite um número válido';
      return;
    }

    if (chute === this.numeroCorreto) {
      clearInterval(this.intervalo);
      this.router.navigateByUrl('/vitoria-tema-2');
    } else {
      this.tentativaRestante--;

      if (this.tentativaRestante <= 0) {
        clearInterval(this.intervalo);
        this.router.navigateByUrl(`derrota-tema-2/${this.numeroCorreto}`);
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
          this.router.navigateByUrl(`derrota-tema-2/${this.numeroCorreto}`);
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

    if (this.intervalo) {
      clearInterval(this.intervalo);
    }

    this.Cronometro();
    
  }

  mostrarNumeroCorreto(){
    console.log('numero:', this.numeroCorreto)
  }
}
