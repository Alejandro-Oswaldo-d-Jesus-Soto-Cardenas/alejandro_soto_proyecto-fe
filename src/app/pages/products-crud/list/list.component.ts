// src/app/pages/products-crud/list/list.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductsService } from '../../../services/products.service';
import { Product } from '../../../models/products.model';
import { AdminPagesNav } from "../../../components/admin-pages-nav/admin-pages-nav";
import { MatIconModule } from "@angular/material/icon";

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule, RouterModule, AdminPagesNav, MatIconModule],
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css']
})
export class ListComponent implements OnInit {
  allProducts: Product[] = [];
  filteredProducts: Product[] = [];
  loading = true;
  sortKey: string = 'name';
  sortDirection: 'asc' | 'desc' = 'asc';

  constructor(private productsService: ProductsService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productsService.getProducts().subscribe({
      next: (products: Product[]) => {
        this.allProducts = products;
        this.filterProducts({ target: { value: '' } } as any);
        this.loading = false;
      },
      error: (err) => {
        console.error('Error al cargar productos:', err);
        this.loading = false;
      }
    });
  }

  filterProducts(event: Event): void {
    const target = event.target as HTMLInputElement;
    const searchTerm = target?.value || '';
    this.filteredProducts = this.allProducts.filter(product =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (product.description?.toLowerCase().includes(searchTerm.toLowerCase()) || false)
    );
    this.sortProducts();
  }

  sort(column: string): void {
    if (this.sortKey === column) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortKey = column;
      this.sortDirection = 'asc';
    }
    this.sortProducts();
  }

  sortProducts(): void {
    this.filteredProducts.sort((a, b) => {
      let valueA = a[this.sortKey as keyof Product];
      let valueB = b[this.sortKey as keyof Product];

      // Manejo de valores opcionales
      if (valueA === undefined || valueA === null) valueA = (this.sortKey === 'unitPrice' || this.sortKey === 'alcoholPercentage') ? 0 : '';
      if (valueB === undefined || valueB === null) valueB = (this.sortKey === 'unitPrice' || this.sortKey === 'alcoholPercentage') ? 0 : '';

      if (valueA < valueB) return this.sortDirection === 'asc' ? -1 : 1;
      if (valueA > valueB) return this.sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }

  trackByFn(index: number, item: Product): number {
    return item.id || index;
  }

  toggleProductStatus(id: number | undefined, currentStatus: boolean): void {
    if (id === undefined) {
      console.error('ID de producto no definido');
      return;
    }
    const newStatus = !currentStatus;
    const productToUpdate = this.allProducts.find(p => p.id === id);
    if (productToUpdate) {
      const updatedProduct: Product = { ...productToUpdate, status: newStatus };
      this.productsService.updateProduct(id, updatedProduct).subscribe({
        next: () => {
          productToUpdate.status = newStatus;
          this.filterProducts({ target: { value: '' } } as any);
        },
        error: (err) => console.error('Error al cambiar estado:', err)
      });
    }
  }
}