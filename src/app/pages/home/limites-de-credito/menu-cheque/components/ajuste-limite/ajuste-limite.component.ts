import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, Validators, FormGroup, ReactiveFormsModule, FormControl } from '@angular/forms';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-ajuste-limite',
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './ajuste-limite.component.html',
  styleUrl: './ajuste-limite.component.scss'
})
export class AjusteLimiteComponent {
limiteEmUso: any;
  
  constructor(private fb: FormBuilder) {
    
  }

  limiteAtual = 2000;
  emUso = 0;
  valorMinimo = 500;

}
