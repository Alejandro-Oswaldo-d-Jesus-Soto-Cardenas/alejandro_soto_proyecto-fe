// Importamos Component para definir un componente standalone
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-header', // Selector para usar en HTML: <app-header>
  templateUrl: './header.component.html', // HTML del componente
  styleUrls: ['./header.component.css'],  // Estilos CSS
  standalone: true, // Componente independiente
  imports:[RouterModule, CommonModule, MatIconModule]
})
export class HeaderComponent {}
