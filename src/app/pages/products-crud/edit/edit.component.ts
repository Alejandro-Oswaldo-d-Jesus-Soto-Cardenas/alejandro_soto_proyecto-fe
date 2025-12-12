// src/app/pages/products-crud/edit/edit.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductsService } from '../../../services/products.service';
import { Product } from '../../../models/products.model';

@Component({
  selector: 'app-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit.component.html',
  styleUrls: ['./edit.component.css']
})
export class EditComponent implements OnInit {
  productForm: FormGroup;
  productId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private productsService: ProductsService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.productForm = this.fb.group({
      name: ['', [Validators.required]],
      category: ['', [Validators.required]], // Sigue siendo string, validación en el select
      stock: [0, [Validators.min(0)]],
      unitPrice: [0, [Validators.min(0)]],
      status: [false, [Validators.required]],
      volumeMl: [null, [Validators.min(0)]],
      alcoholPercentage: [null, [Validators.min(0)]],
      image: [''],
      description: ['']
    });
  }

  ngOnInit(): void {
    this.productId = +this.route.snapshot.paramMap.get('id')!;
    if (this.productId) {
      this.loadProduct();
    }
  }

  loadProduct(): void {
    this.productsService.getProductById(this.productId!).subscribe({
      next: (product: Product) => {
        // Asegura que category sea "Vino" o "Pisco", o usa el valor por defecto si no coincide
        const validCategories = ['Vino', 'Pisco'];
        const category = validCategories.includes(product.category) ? product.category : 'Vino';
        this.productForm.patchValue({
          name: product.name,
          category: category,
          stock: product.stock,
          unitPrice: product.unitPrice,
          status: product.status,
          volumeMl: product.volumeMl,
          alcoholPercentage: product.alcoholPercentage,
          image: product.image,
          description: product.description
        });
      },
      error: (err) => console.error('Error al cargar producto:', err)
    });
  }

  onSubmit(): void {
    if (this.productForm.valid && this.productId !== null) {
      const updatedProduct: Product = {
        ...this.productForm.value,
        id: this.productId
      };
      this.productsService.updateProduct(this.productId, updatedProduct).subscribe({
        next: () => {
          console.log('Producto actualizado:', updatedProduct);
          this.router.navigate(['/admin/products/list']);
        },
        error: (err) => console.error('Error al actualizar producto:', err)
      });
    }
  }

  onCancel(): void {
    this.router.navigate(['/admin/products/list']);
  }
}