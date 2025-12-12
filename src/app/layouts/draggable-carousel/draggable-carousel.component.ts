import { Component, Input, TemplateRef, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-draggable-carousel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './draggable-carousel.component.html',
  styleUrls: ['./draggable-carousel.component.css']
})
export class DraggableCarouselComponent {
  @Input() items: any[] = [];
  @Input() itemTemplate!: TemplateRef<any>;

  isDragging = false;
  startX = 0;
  scrollLeft = 0;

  onMouseDown(event: MouseEvent, carousel: HTMLElement) {
    this.isDragging = true;
    this.startX = event.pageX - carousel.offsetLeft;
    this.scrollLeft = carousel.scrollLeft;
  }

  onMouseLeave() {
    this.isDragging = false;
  }

  onMouseUp() {
    this.isDragging = false;
  }

  onMouseMove(event: MouseEvent, carousel: HTMLElement) {
    if (!this.isDragging) return;
    event.preventDefault();
    const x = event.pageX - carousel.offsetLeft;
    const walk = (x - this.startX) * 2;
    carousel.scrollLeft = this.scrollLeft - walk;
  }
}
