// src/app/pages/products-crud/delete/delete.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductsService } from '../../../services/products.service';

@Component({
  selector: 'app-delete',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './delete.component.html',
  styleUrl: './delete.component.css'
})
export class DeleteComponent implements OnInit {
  productId: number | null = null;

  constructor(
    private route: ActivatedRoute,
    private productsService: ProductsService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.productId = Number(this.route.snapshot.paramMap.get('id'));
  }

  onDelete(): void {
    if (this.productId && confirm('¿Estás seguro de eliminar este producto?')) {
      this.productsService.deleteProduct(this.productId).subscribe({
        next: () => {
          this.router.navigate(['/admin/products/list']);
        },
        error: (err) => {
          console.error('Error al eliminar el producto:', err);
          alert('Error al eliminar el producto. Intenta de nuevo.');
        }
      });
    }
  }

  onCancel(): void {
    this.router.navigate(['/admin/products/list']);
  }
}