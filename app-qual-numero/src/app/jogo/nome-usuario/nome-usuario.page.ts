import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonItem, IonLabel, IonInput, IonButton } from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { PlayerService } from 'src/app/services/player/player.service';

@Component({
  selector: 'app-nome-usuario',
  templateUrl: './nome-usuario.page.html',
  styleUrls: ['./nome-usuario.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonItem,
    IonLabel,
    IonInput,
    IonButton
  ]
})
export class NomeUsuarioPage {
  nome = '';

  private router = inject(Router);
  private playerService = inject(PlayerService);

  comecarJogo() {
  if (this.nome.trim()) {
    this.playerService.setNome(this.nome);
    const tema = this.playerService.getTema();

    if (tema === 'tempo') {
      this.router.navigateByUrl('/jogo-tema1');
    } else if (tema === 'lab') {
      this.router.navigateByUrl('/jogo-tema2');
    } else {
      console.error('Tema não definido!');
    }
  }
}
}