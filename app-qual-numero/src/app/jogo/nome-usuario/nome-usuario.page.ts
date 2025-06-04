import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-nome-usuario',
  templateUrl: './nome-usuario.page.html',
  styleUrls: ['./nome-usuario.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class NomeUsuarioPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
