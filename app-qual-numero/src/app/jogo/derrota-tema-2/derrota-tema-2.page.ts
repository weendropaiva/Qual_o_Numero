import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-derrota-tema-2',
  templateUrl: './derrota-tema-2.page.html',
  styleUrls: ['./derrota-tema-2.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class DerrotaTema2Page implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
