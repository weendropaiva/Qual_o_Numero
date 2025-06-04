import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-jogo-tema-1',
  templateUrl: './jogo-tema-1.page.html',
  styleUrls: ['./jogo-tema-1.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class JogoTema1Page implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
