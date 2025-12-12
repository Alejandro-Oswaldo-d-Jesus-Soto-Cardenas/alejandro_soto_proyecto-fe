import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { Client, CreateClient } from '../models/client.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})

export class ClientService {

private apiUrl = `${environment.apiUrlIP}/client`;

  constructor( private http: HttpClient) { 
  }

  // Obtener clientes y transformar
getClients(): Observable<Client[]> {
  return this.http.get<any[]>(`${this.apiUrl}`).pipe(
    map((apiClients: any[]) => apiClients.map((api: any) => ({
      id: api.id,
      name: api.name,
      surname: api.surnames,
      phone: Number(api.phoneNum),
      docType: api.docType,
      docNum: api.docNum,
      date: new Date(api.addedAt),
      status: api.status === true
    } as Client)))
  );
}
  
  // Crear cliente transformando antes de enviar
  createClient(client: CreateClient): Observable<Client> {
  const apiPayload = {
    name: client.name,
    surnames: client.surname,
    phoneNum: client.phone.toString(),
    docType: client.docType,
    docNum: client.docNum.toString(),
    addedAt: client.date.toISOString(),
    status: client.status ? true : false
    
  };

    return this.http.post<any>(`${this.apiUrl}/save`, apiPayload).pipe(
    map((api: any) => ({
      id: api.id,
      name: api.name,
      surname: api.surnames,
      phone: Number(api.phoneNum),
      docType: api.docType,
      docNum: api.docNum,
      date: new Date(api.addedAt),
      status: api.status === true
    } as Client))
  );
}

updateClient(client: Client): Observable<Client> {
  const apiPayload = {
    id: client.id,
    name: client.name,
    surnames: client.surname,
    phoneNum: client.phone.toString(),
    docType: client.docType,
    docNum: client.docNum.toString(),
    addedAt: client.date.toISOString(),
    status: client.status ? true : false
  };
  return this.http.put<any>(`${this.apiUrl}/update/${client.id}`, apiPayload).pipe(
      map((api: any) => ({
        id: api.id,
        name: api.name,
        surname: api.surnames,
        phone: Number(api.phoneNum),
        docType: api.docType,
        docNum: api.docNum,
        date: new Date(api.addedAt),
        status: api.status === true
      } as Client))
    );
  }

  deleteClient(id: number): Observable<Client> {
  return this.http.patch<any>(`${this.apiUrl}/delete/${id}`, {}).pipe(
    map((api: any) => ({
      id: api.id,
      name: api.name,
      surname: api.surnames,
      phone: Number(api.phoneNum),
      docType: api.docType,
      docNum: api.docNum,
      date: new Date(api.addedAt),
      status: api.status === true
    } as Client))
  );
}

restoreClient(id: number): Observable<Client> {
  return this.http.patch<any>(`${this.apiUrl}/restore/${id}`, {}).pipe(
    map((api: any) => ({
      id: api.id,
      name: api.name,
      surname: api.surnames,
      phone: Number(api.phoneNum),
      docType: api.docType,
      docNum: api.docNum,
      date: new Date(api.addedAt),
      status: api.status === true
    } as Client))
  );
}
}