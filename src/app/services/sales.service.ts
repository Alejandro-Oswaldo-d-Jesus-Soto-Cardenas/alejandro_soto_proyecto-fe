import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SaleRequest, SaleResponse } from '../models/sale.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SaleService {

  private apiUrl = `${environment.apiUrlIP}/sale`;

  constructor(private http: HttpClient) {}

  getSales(): Observable<SaleResponse[]> {
    return this.http.get<SaleResponse[]>(this.apiUrl);
  }

  createSale(data: SaleRequest): Observable<SaleResponse> {
    return this.http.post<SaleResponse>(`${this.apiUrl}`, data);
  }

  deleteSale(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
