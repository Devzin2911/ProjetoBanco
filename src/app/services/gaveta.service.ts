// gaveta.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class GavetaService {
  private visivel = new BehaviorSubject<boolean>(false);
  visivel$ = this.visivel.asObservable();

  abrir() {
    this.visivel.next(true);
  }

  fechar() {
    this.visivel.next(false);
  }

  alternar() {
    this.visivel.next(!this.visivel.value);
  }
}


