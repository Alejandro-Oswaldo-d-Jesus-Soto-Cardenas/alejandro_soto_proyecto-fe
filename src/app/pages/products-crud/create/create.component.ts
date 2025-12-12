// src/app/pages/products-crud/create/create.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ProductsService } from '../../../services/products.service';
import { Product } from '../../../models/products.model'; // Corrección de la ruta

@Component({
  selector: 'app-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './create.component.html',
  styleUrl: './create.component.css'
})
export class CreateComponent {
  productForm: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private productsService: ProductsService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(150)]],
      category: ['', [Validators.required, Validators.maxLength(30)]],
      stock: [0, [Validators.required, Validators.min(0)]],
      unitPrice: [0, [Validators.required, Validators.min(0)]],
      status: [true, Validators.required],
      volumeMl: [null],
      alcoholPercentage: [null, [Validators.min(0)]] // Añadido con validación
    });
  }

  onSubmit(): void {
    if (this.productForm.valid) {
      this.loading = true;
      const product: Product = this.productForm.value;
      this.productsService.createProduct(product).subscribe({
        next: () => {
          this.loading = false;
          this.router.navigate(['/admin/products/list']);
        },
        error: err => {
          this.loading = false;
          console.error('Error al crear producto', err);
          alert('Error al crear el producto. Intenta de nuevo.');
        }
      });
    }
  }

  onCancel(): void {
    this.router.navigate(['/admin/products/list']);
  }
}