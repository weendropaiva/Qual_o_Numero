import { Component, OnInit, inject} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';


@Component({
  selector: 'app-vitoria',
  templateUrl: './vitoria.page.html',
  styleUrls: ['./vitoria.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule,IonicModule]
})
export class VitoriaPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

  private router = inject(Router);

  jogarNovamente() {
    this.router.navigateByUrl('/jogo-tema-1');
  }

  desistir() {
    this.router.navigateByUrl('/tema');
  }

}
