import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-derrota-tema-1',
  templateUrl: './derrota-tema-1.page.html',
  styleUrls: ['./derrota-tema-1.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class DerrotaTema1Page implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
