import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-limites-de-credito',
  imports: [CommonModule, RouterLink],
  templateUrl: './limites-de-credito.component.html',
  styleUrl: './limites-de-credito.component.scss'
})
export class LimitesDeCreditoComponent {

  
limiteAtual = 2000;
  emUso = 0;
progresso: any;

  get disponivel() {
    return this.limiteAtual - this.emUso;
  }


  progress = 60
}
