import { Component } from '@angular/core';
import { LineaTiempo } from './linea-tiempo/linea-tiempo';

@Component({
  selector: 'app-inicio',
  imports: [LineaTiempo],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio {}
