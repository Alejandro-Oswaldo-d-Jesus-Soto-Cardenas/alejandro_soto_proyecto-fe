import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { Employee, CreateEmployee } from '../models/employee';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})

export class EmployeeService {

private apiUrl = `${environment.apiUrlIP}/employee`; // || apiUrl = (window as any).__env.apiUrlIP + '/employee';

  constructor( private http: HttpClient) { 
  }

  // Obtener empleados y transformar
getEmployees(): Observable<Employee[]> {
  return this.http.get<any[]>(`${this.apiUrl}`).pipe(
    map((apiEmployees: any[]) =>
      apiEmployees.map((api: any) => ({
        id: api.id,
        name: api.name.trim(),
        surnames: api.surnames.trim(),
        phoneNum: Number(api.phoneNum),
        docType: api.docType.trim().toUpperCase(),
        docNum: api.docNum.trim(),
        position: api.position.trim(),
        salary: Number(api.salary),
        employedAt: new Date(api.employedAt),
        status: api.status === true
      } as Employee))
    )
  );
}
  
  // Crear empleado transformando antes de enviar
  createEmployee(employee: CreateEmployee): Observable<Employee> {
  const apiPayload = {
  name: employee.name.trim(),
  surnames: employee.surnames.trim(),
  phoneNum: employee.phoneNum ? employee.phoneNum.toString() : '',
  docType: employee.docType.trim().toUpperCase(),
  docNum: employee.docNum.trim(),
  position: employee.position.trim(),
  salary: employee.salary,
  employedAt: employee.employedAt.toISOString(),
  status: employee.status ? true : false
};

    return this.http.post<any>(`${this.apiUrl}/save`, apiPayload).pipe(
    map((api: any) => ({
      id: api.id,
      name: api.name,
      surnames: api.surnames,
      phoneNum: Number(api.phoneNum),
      docType: api.docType,
      docNum: api.docNum,
      position: api.position,
      salary: Number(api.salary),
      employedAt: new Date(api.employedAt),
      status: api.status === true
    } as Employee))
  );
}

updateEmployee(employee: Employee): Observable<Employee> {

  const apiPayload = {
    id: employee.id,
    name: employee.name?.trim() || '',
    surnames: employee.surnames?.trim() || '',
    phoneNum: employee.phoneNum?.toString() || '',
    docType: employee.docType?.trim().toUpperCase() || '',
    docNum: employee.docNum?.trim() || '',
    position: employee.position?.trim() || '',
    salary: employee.salary ?? 0,
    employedAt: employee.employedAt?.toISOString() ?? new Date().toISOString(),
    status: employee.status ?? true
  };

  return this.http.put<any>(`${this.apiUrl}/update/${employee.id}`, apiPayload).pipe(
    map(api => ({
      id: api.id,
      name: api.name,
      surnames: api.surnames,
      phoneNum: Number(api.phoneNum),
      docType: api.docType,
      docNum: api.docNum,
      position: api.position,
      salary: Number(api.salary),
      employedAt: new Date(api.employedAt),
      status: api.status
    } as Employee))
  );
}

  deleteEmployee(id: number): Observable<Employee> {
  return this.http.patch<any>(`${this.apiUrl}/delete/${id}`, {}).pipe(
    map((api: any) => ({
      id: api.id,
      name: api.name,
      surnames: api.surnames,
      phoneNum: Number(api.phoneNum),
      docType: api.docType,
      docNum: api.docNum,
      position: api.position,
      salary: Number(api.salary),
      employedAt: new Date(api.employedAt),
      status: api.status === true
    } as Employee))
  );
}

restoreEmployee(id: number): Observable<Employee | null> {
  return this.http.patch<any>(`${this.apiUrl}/restore/${id}`, {}).pipe(
    map((api: any) => {
      // Si el backend no devuelve cuerpo, devolvemos null
      if (!api) return null;

      // Si sí devuelve datos, los mapeamos como Employee
      return {
        id: api.id,
        name: api.name?.trim() || '',
        surnames: api.surnames?.trim() || '',
        phoneNum: Number(api.phoneNum) || 0,
        docType: api.docType?.trim() || '',
        docNum: api.docNum?.trim() || '',
        position: api.position?.trim() || '',
        salary: Number(api.salary) || 0,
        employedAt: api.employedAt ? new Date(api.employedAt) : new Date(),
        status: api.status === true
      } as Employee;
    })
  );
}
}