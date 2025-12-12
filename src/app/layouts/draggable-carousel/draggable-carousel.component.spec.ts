import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DraggableCarouselComponent } from './draggable-carousel.component';

describe('DraggableCarouselComponent', () => {
  let component: DraggableCarouselComponent;
  let fixture: ComponentFixture<DraggableCarouselComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DraggableCarouselComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DraggableCarouselComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
