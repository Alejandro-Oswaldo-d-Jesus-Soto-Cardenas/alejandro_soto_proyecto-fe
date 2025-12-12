// src/main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

// Importa y registra Chart.js globalmente
import Chart from 'chart.js/auto';

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));