import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { GavetaService } from '../../../../services/gaveta.service';


@Component({
  selector: 'app-menu-cheque',
  imports: [CommonModule, RouterLink],
  templateUrl: './menu-cheque.component.html',
  styleUrl: './menu-cheque.component.scss'
})
export class MenuChequeComponent {

constructor(private router: Router) {}

[x: string]: any;

  limiteAtual = 2000;
  emUso = 0;
progresso: any;

  get disponivel() {
    return this.limiteAtual - this.emUso;
  }
  progress = this.emUso

  
botoes = [
    { texto: 'Histórico de Uso', rota: "/ver-extrato" },
    { texto: 'Ajustar Limite', rota: "/ajuste-limite" },
    { texto: 'Solicitar Cancelamento', rota:"/error-manutencao" }
  ];

  navegar(rota: string) {
    this.router.navigate([rota]);
  }
}
