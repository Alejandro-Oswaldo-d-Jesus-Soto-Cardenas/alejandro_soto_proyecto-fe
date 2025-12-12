import { Component } from '@angular/core';
import { HeaderComponent } from './layouts/header/header.component';
import { SideBarComponent } from './layouts/side-bar/side-bar.component';
import { FooterComponent } from './layouts/footer/footer.component';
import { RouterOutlet } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MatIconModule, HeaderComponent, SideBarComponent, RouterOutlet, FooterComponent ],
  template: `
  <div class="app-container">
    <app-header></app-header>
    <app-side-bar></app-side-bar>

    <!-- Aquí se mostrará dinámicamente el componente correspondiente -->
    <div class="main-content">
      <router-outlet></router-outlet>
    </div>
    <app-footer></app-footer>
  </div>
  `,
  styleUrl: './app.component.css'
})
export class AppComponent { }
