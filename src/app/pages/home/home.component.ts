import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductsComponent } from '../../components/products/products.component';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, ProductsComponent, MatIconModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'] // corregido
})
export class HomeComponent implements AfterViewInit {

  private current: number = 0;
  private slideInterval!: number;

  constructor() { }

  ngAfterViewInit(): void {
    const slides: NodeListOf<HTMLDivElement> = document.querySelectorAll('.slide');
    const buttons: NodeListOf<HTMLSpanElement> = document.querySelectorAll('.btn-line');

    if (slides.length === 0 || buttons.length === 0) return; // evita errores si no hay slides

    const nextSlide = () => {
      slides[this.current].classList.remove('active');
      buttons[this.current].classList.remove('active');

      this.current = (this.current + 1) % slides.length;

      slides[this.current].classList.add('active');
      buttons[this.current].classList.add('active');
    };

    this.slideInterval = window.setInterval(nextSlide, 5000);

    // Control por botones
    buttons.forEach((btn: HTMLSpanElement) => {
      btn.addEventListener('click', () => {
        slides[this.current].classList.remove('active');
        buttons[this.current].classList.remove('active');

        this.current = parseInt(btn.getAttribute('data-index') || '0', 10);

        slides[this.current].classList.add('active');
        buttons[this.current].classList.add('active');

        clearInterval(this.slideInterval);
        this.slideInterval = window.setInterval(nextSlide, 5000);
      });
    });
  }

  // Opcional: limpiar interval al destruir el componente
  ngOnDestroy(): void {
    clearInterval(this.slideInterval);
  }

}
