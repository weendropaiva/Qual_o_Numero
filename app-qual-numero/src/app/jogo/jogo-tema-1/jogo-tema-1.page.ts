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
    IonButton,
    RouterLink
    
    
  ]
})
export class JogoTema1Page implements OnInit {
  private router = inject(Router);
  private playerService = inject(PlayerService);
 

  nomeJogador: string = '';
  numeroCorreto!: number; 
  tentativa = '';
  dica = '';
  tentativaRestante = 0;
  tempoRestante = 0;
  intervalo: any;
  estaJogando: boolean = true;

  constructor() {}

  ionViewWillEnter() {
    console.log('teste')
    this.novoJogo()
  }

  ionViewWillLeave() {
    this.estaJogando = false;
  }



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
          if (this.estaJogando) {
            this.router.navigateByUrl(`derrota-tema-1/${this.numeroCorreto}`);
          }
          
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
    this.estaJogando = true;

    if (this.intervalo) {
      clearInterval(this.intervalo);
    }

    console.log('Número correto é:', this.numeroCorreto); 
    this.Cronometro();
  }

  
}
