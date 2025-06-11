import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';


import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonItem,
  IonButton,
  IonSelect,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonRouterLink
} from '@ionic/angular/standalone';

import { TemaService } from 'src/app/services/tema/tema.service';
import { IonicModule } from '@ionic/angular';
import { PlayerService } from 'src/app/services/player/player.service';

@Component({
  selector: 'app-tema',
  templateUrl: './tema.page.html',
  styleUrls: ['./tema.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    
    IonButton,
    
    
   
    IonCol,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    
    
  ]
})
export class TemaPage implements OnInit {
  nomeUsuario: string = ''

  constructor(
  
    private router: Router,
    private playerservice: PlayerService
  ) {}

  ngOnInit() {
    this.nomeUsuario = this.playerservice.getNome()
  }

  navegarJogoTema1() {
  this.router.navigate(['/jogo-tema-1']);
}
  navegarJogoTema2() {
  this.router.navigate(['/jogo-tema-2']);
}


}
