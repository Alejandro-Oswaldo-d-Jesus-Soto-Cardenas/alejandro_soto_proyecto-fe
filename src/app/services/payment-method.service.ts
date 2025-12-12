import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { PaymentMethod, CreatePaymentMethod } from '../models/payment-method.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PaymentMethodService {
  
  private apiUrl = `${environment.apiUrlIP}/payment`;

constructor( private http: HttpClient) { 
  }

  // Obtener clientes y transformar
getMethods(): Observable<PaymentMethod[]> {
  return this.http.get<any[]>(`${this.apiUrl}`).pipe(
    map((apiMethods: any[]) => apiMethods.map((api: any) => ({
      id: api.id,
      name: api.name,
      description: api.description,
      extraCharges: Number(api.extraCharges),
      addedAt: new Date(api.addedAt),
      status: api.status === true
    } as PaymentMethod)))
  );
}

  // Crear cliente transformando antes de enviar
  createMethod(method: CreatePaymentMethod): Observable<PaymentMethod> {
  const apiPayload = {
    name: method.name,
    description: method.description,
    extraCharges: method.extraCharges.toString(),
    addedAt: method.addedAt.toISOString(),
    status: method.status ? true : false
  };

    return this.http.post<any>(`${this.apiUrl}/save`, apiPayload).pipe(
    map((api: any) => ({
      id: api.id,
      name: api.name,
      description: api.description,
      extraCharges: Number(api.extraCharges),
      addedAt: new Date(api.addedAt),
      status: api.status === true
    } as PaymentMethod))
  );
}

updateMethod(method: PaymentMethod): Observable<PaymentMethod> {
  const apiPayload = {
    id: method.id,
    name: method.name,
    description: method.description,
    extraCharges: method.extraCharges.toString(),
    addedAt: method.addedAt.toISOString(),
    status: method.status ? true : false
  };
  return this.http.put<any>(`${this.apiUrl}/update/${method.id}`, apiPayload).pipe(
      map((api: any) => ({
      id: api.id,
      name: api.name,
      description: api.description,
      extraCharges: Number(api.extraCharges),
      addedAt: new Date(api.addedAt),
      status: api.status === true
      } as PaymentMethod))
    );
  }

  deleteMethod(id: number): Observable<PaymentMethod> {
  return this.http.patch<any>(`${this.apiUrl}/delete/${id}`, {}).pipe(
    map((api: any) => ({
      id: api.id,
      name: api.name,
      description: api.description,
      extraCharges: Number(api.extraCharges),
      addedAt: new Date(api.addedAt),
      status: api.status === true
    } as PaymentMethod))
  );
}

restoreMethod(id: number): Observable<PaymentMethod> {
  return this.http.patch<any>(`${this.apiUrl}/restore/${id}`, {}).pipe(
    map((api: any) => ({
      id: api.id,
      name: api.name,
      description: api.description,
      extraCharges: Number(api.extraCharges),
      addedAt: new Date(api.addedAt),
      status: api.status === true
    } as PaymentMethod))
  );
}
}