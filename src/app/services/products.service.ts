// src/app/services/products.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/products.model';
import { Stats } from '../models/stats.model'; // Corrige la ruta si es '../../models/stats.model'
import { environment } from '../../environments/environment';

const API_URL = `${environment.apiUrlIP}/products`;

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  private httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' })
  };

  constructor(private http: HttpClient) {}

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(API_URL);
  }

  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${API_URL}/${id}`);
  }

  createProduct(product: Product): Observable<Product> {
    return this.http.post<Product>(API_URL, product, this.httpOptions);
  }

  updateProduct(id: number, product: Product): Observable<Product> {
    return this.http.put<Product>(`${API_URL}/${id}`, product, this.httpOptions);
  }

  deleteProduct(id: number): Observable<Product> {
    return this.http.patch<Product>(`${API_URL}/${id}/delete`, {}, this.httpOptions);
  }

  restoreProduct(id: number): Observable<Product> {
    return this.http.patch<Product>(`${API_URL}/${id}/restore`, {}, this.httpOptions);
  }

  getFeaturedProducts(): Observable<Product[]> {
    return this.getProducts();
  }

  getStats(): Observable<Stats> {
    return this.http.get<Stats>('http://localhost:8088/v1/api/stats'); // Ajusta la URL
  }
}