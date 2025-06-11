import { Component, OnInit, inject} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar,IonButton } from '@ionic/angular/standalone';
import { Router } from '@angular/router';




@Component({
  selector: 'app-vitoria',
  templateUrl: './vitoria.page.html',
  styleUrls: ['./vitoria.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButton]
})
export class VitoriaPage implements OnInit {
  constructor(private router: Router) {}

  ngOnInit() {}

  jogarNovamente() {
    this.router.navigateByUrl('/jogo-tema-1');
  }

  desistir() {
    this.router.navigateByUrl('/tema');
  }
}

