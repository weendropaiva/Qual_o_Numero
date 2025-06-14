import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { IonHeader, IonToolbar, IonTitle, IonContent,IonButton,IonItem } from '@ionic/angular/standalone';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  
  imports: [IonHeader, IonToolbar, IonTitle, IonContent,IonButton, RouterLink]
})
export class HomePage {
  constructor(private router: Router) {}

  iniciarJogo() {
    this.router.navigateByUrl('/nome-usuario');
  }
}
