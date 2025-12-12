import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminPagesNav } from './admin-pages-nav';

describe('AdminPagesNav', () => {
  let component: AdminPagesNav;
  let fixture: ComponentFixture<AdminPagesNav>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminPagesNav]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminPagesNav);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
