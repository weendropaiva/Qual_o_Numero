import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { IonHeader, IonToolbar, IonTitle, IonContent,IonButton,IonItem } from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  
  imports: [IonHeader, IonToolbar, IonTitle, IonContent,IonButton, IonItem, RouterLink ],
})
export class HomePage {
  constructor() {}
}
