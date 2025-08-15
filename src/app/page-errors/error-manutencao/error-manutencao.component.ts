import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-error-manutencao',
  imports: [NgOptimizedImage],
  templateUrl: './error-manutencao.component.html',
  styleUrl: './error-manutencao.component.scss'
})
export class ErrorManutencaoComponent {

  constructor(private route: Router) {
      
   }
  
  retornarAoInicio() {
    this.route.navigate(['/menu-cheque'])
  }
}
