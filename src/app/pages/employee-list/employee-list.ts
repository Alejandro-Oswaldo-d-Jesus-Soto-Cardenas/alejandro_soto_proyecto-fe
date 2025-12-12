import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeFormComponent } from '../../layouts/employee-form/employee-form';
import { Employee } from '../../models/employee';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Pipe, PipeTransform } from '@angular/core';
import { MatIconModule } from "@angular/material/icon";
import { EmployeeService } from '../../services/employee.service';
import { DraggableCarouselComponent } from '../../layouts/draggable-carousel/draggable-carousel.component';
import { AdminPagesNav } from "../../components/admin-pages-nav/admin-pages-nav";



@Pipe({
  name: 'employeeFilter',
  standalone: true
})
export class EmployeeFilterPipe implements PipeTransform {
  transform(
    employees: Employee[], 
    statusFilter: string,   // "Todos", "Activo", "Inactivo"
    docTypeFilter: string,  // "Todos", "DNI", "CE", etc.
    searchTerm: string
  ): Employee[] {

    if (!employees) return [];

    return employees.filter(employee => {
      // Filtrar por estado
      const statusMatch = statusFilter === 'Todos' 
        || (statusFilter === 'Activo' && employee.status)
        || (statusFilter === 'Inactivo' && !employee.status);

      // Filtrar por tipo de documento
      const docMatch =
        docTypeFilter === 'Todos' ||
        employee.docType?.toLowerCase().trim() === docTypeFilter.toLowerCase().trim();

      // Filtrar por búsqueda de texto (nombre, apellidos, documento)
      const term = searchTerm ? searchTerm.toLowerCase() : '';
      const searchMatch = !term || 
        employee.name.toLowerCase().includes(term) ||
        employee.surnames.toLowerCase().includes(term) ||
        employee.docType.includes(term);

      return statusMatch && docMatch && searchMatch;
    });
  }
}

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.html',
  styleUrls: ['./employee-list.css'],
  standalone: true,
  imports: [FormsModule, CommonModule, EmployeeFilterPipe, EmployeeFormComponent, DraggableCarouselComponent, MatIconModule, RouterModule, AdminPagesNav]
})
export class EmployeeListComponent {

  constructor(private employeeService: EmployeeService) {}
  // Clientes iniciales
  employees: Employee[] = [];

  employeeToEdit: Employee | null = null;

  searchTerm: string = '';
  statusFilter: string = 'Todos';
  docTypeFilter: string = 'Todos';
  categories: string[] = ['DNI', 'CE']; // o lo que tengas

  // visibilidad del formulario
  showForm = false;
  // visibilidad de tarjetas
  showCards: boolean = false;

toggleCards() {
  this.showCards = !this.showCards;
}

trackById(index: number, employee: Employee) {
  return employee.id;
}

ngOnInit(): void {
  this.employeeService.getEmployees().subscribe({
    next: (data) => {
      this.employees = data;
    },
    error: (err) => {
      console.error('Error al cargar empleados', err);
    }
  });
}

  // Eliminar empleado (lógica)
removeEmployee(index: number) {
  const employee = this.employees[index];
  this.employeeService.deleteEmployee(employee.id!).subscribe({
    next: (updated) => {
      this.employees = this.employees.map(c => c.id === updated.id ? updated : c);
    },
    error: err => console.error('Error eliminando empleado', err)
  });
}

  // Restaurar empleado
restoreEmployee(index: number) {
  const employee = this.employees[index];
  this.employeeService.restoreEmployee(employee.id!).subscribe({
    next: (updated) => {
      if (updated) {
        this.employees = this.employees.map(c => c.id === updated.id ? updated : c);
      } else {
        // Si no hay respuesta, recargamos toda la lista
        this.employeeService.getEmployees().subscribe(data => this.employees = data);
      }
    },
    error: err => console.error('Error restaurando empleado', err)
  });
}

// Lista de empleados inactivos
get inactiveEmployees() {
  return this.employees.filter(c => c.status === false);
}

// Mostrar solo activos
get activeEmployees() {
  return this.employees.filter(c => c.status === true);
}

  // Abrir formulario para crear o editar
  openForm(employeeIndex?: number) {
  if (employeeIndex != null) {
    // Editar
    this.employeeToEdit = { ...this.employees[employeeIndex] };
  } else {
    // Crear nuevo
    this.employeeToEdit = null;
  }
  this.showForm = true;
}

  closeForm() {
    this.showForm = false;
    this.employeeToEdit = null;
  }

  // Agregar cliente nuevo
  addEmployee(newEmployee: Employee) {
    // El cliente ya fue creado en el formulario, solo lo agregamos al array
    this.employees = [...this.employees, newEmployee];
    this.closeForm();
  }

  // Actualizar empleado existente
  updateEmployee(employee: Employee) {
  this.employeeService.updateEmployee(employee).subscribe({
    next: (updated) => {
      // 🔹 Reemplazar el empleado editado y crear nueva referencia del array
      this.employees = this.employees.map(c => c.id === updated.id ? updated : c);
      this.closeForm();
    },
    error: (err) => console.error('Error actualizando empleado', err)
  });
}
  
  onSubmit(formValue: Employee) {
  if (this.employeeToEdit) {
    //editando
    this.updateEmployee(formValue);
  }
}
}