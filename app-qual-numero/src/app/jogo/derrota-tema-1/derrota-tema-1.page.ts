import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton } from '@ionic/angular/standalone';
import { Router } from '@angular/router';

@Component({
  selector: 'app-derrota-tema-1',
  templateUrl: './derrota-tema-1.page.html',
  styleUrls: ['./derrota-tema-1.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButton]
})
export class DerrotaTema1Page implements OnInit {

  constructor() { }

  ngOnInit() {
  }
 

   private  router = inject(Router);

  jogarNovamente() {
    this.router.navigateByUrl('/jogo-tema-1');
  }

  desistir() {
    this.router.navigateByUrl('/tema');
  }
}

