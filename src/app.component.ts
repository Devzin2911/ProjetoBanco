import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeComponent } from './app/pages/home/home.component';
import { TransferenciaComponent } from './app/pages/home/transferencia/transferencia.component';
import { PixComponent } from './app/pages/home/pix/pix.component';
import { PagamentosComponent } from './app/pages/home/pagamentos/pagamentos.component';
import { CartoesComponent } from "./app/pages/home/cartoes/cartoes.component";
import { RouterOutlet } from "@angular/router";



@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `

    <router-outlet></router-outlet>
  `,
})
export class AppComponent { }

