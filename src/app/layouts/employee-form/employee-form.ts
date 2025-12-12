import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl } from '@angular/forms';
import { Employee } from '../../models/employee';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './employee-form.html',
  styleUrls: ['./employee-form.css']
})
export class EmployeeFormComponent implements OnChanges {
  @Input() employeeToEdit: Employee | null = null;
  @Output() addEmployee = new EventEmitter<Employee>();
  @Output() updateEmployee = new EventEmitter<Employee>();
  @Output() formClosed = new EventEmitter<void>();

  // Variables enlazadas al formulario
  docType: string = '';

  employeeForm!: FormGroup;
  message = '';
  messageType: 'success' | 'error' | '' = '';
  categories = ['DNI', 'CE'];
  positions = ['Vendedor', 'Cajero', 'Administrador','Supervisor'];

  get maxDocLength(): number {
    return this.docType === 'DNI' ? 8 : this.docType === 'CE' ? 15 : 15;
  }

  constructor(private fb: FormBuilder, private employeeService: EmployeeService) {
    this.initForm();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['employeeToEdit'] && this.employeeToEdit) {
      this.employeeForm.patchValue({
        name: this.employeeToEdit.name,
        surnames: this.employeeToEdit.surnames,
        phoneNum: this.employeeToEdit.phoneNum,
        position: this.employeeToEdit.position,
        salary: this.employeeToEdit.salary,
        docType: this.employeeToEdit.docType,
        docNum: this.employeeToEdit.docNum,
      });
    }
  }

  private initForm() {
    this.employeeForm = this.fb.group({
      name: ['', [Validators.required, Validators.pattern(/^[A-Za-zÁÉÍÓÚáéíóúÜüÑñ ()-]+$/)]],
      surnames: ['', [Validators.required, Validators.pattern(/^[A-Za-zÁÉÍÓÚáéíóúÜüÑñ ()-]+$/)]],
      phoneNum: ['', [Validators.required, Validators.pattern(/^9\d{8}$/)]],
      position: ['', [Validators.required, ]],
      salary: [null, [Validators.required, Validators.min(1130)]],
      docType: ['', Validators.required],
      docNum: ['', [Validators.required, this.docNumValidator.bind(this)]],
      employedAt: this.employeeToEdit ? this.employeeToEdit.employedAt : new Date(),
      status: this.employeeToEdit ? this.employeeToEdit.status : true
    });
  }

  // 🔹 Validador personalizado según tipo de documento
  docNumValidator(control: AbstractControl): { [key: string]: any } | null {
    const docType = this.employeeForm?.get('docType')?.value;
    const value = control.value;

    if (!docType) return null; // se validará luego

    if (docType === 'DNI' && !/^\d{8}$/.test(value)) {
      return { invalidDni: true };
    }
    if (docType === 'CE' && !/^[A-Za-z0-9]{1,15}$/.test(value)) {
      return { invalidCe: true };
    }
    return null;
  }

  // 🔹 Método de envío del formulario
  onSubmit(): void {
  if (this.employeeForm.invalid) {
    this.message = 'Por favor revise los campos.';
    this.messageType = 'error';
    return;
  }

  const formValue = this.employeeForm.getRawValue();

  const employeePayload: Employee = {
    id: this.employeeToEdit ? this.employeeToEdit.id : undefined,
    ...formValue,
    employedAt: this.employeeToEdit ? this.employeeToEdit.employedAt : new Date(),
    status: this.employeeToEdit ? this.employeeToEdit.status : true
  };

  // 🔹 Si es edición
  if (this.employeeToEdit) {
    this.employeeService.updateEmployee(employeePayload).subscribe({
      next: updated => {
        this.updateEmployee.emit(updated);
        this.message = 'Empleado actualizado correctamente.';
        this.messageType = 'success';
        this.formClosed.emit();;
      },
      error: err => {
        console.error('Error al actualizar empleado:', err);
        this.message = 'Error al actualizar el empleado.';
        this.messageType = 'error';
      }
    });
    return;
  }

  // 🔹 Si es creación
  this.employeeService.createEmployee(employeePayload).subscribe({
    next: newEmp => {
      this.addEmployee.emit(newEmp);
      this.message = 'Empleado creado correctamente.';
      this.messageType = 'success';
      this.formClosed.emit();;
    },
    error: err => {
      console.error('Error al crear empleado:', err);
      this.message = 'Error al crear el empleado.';
      this.messageType = 'error';
    }
  });
}

  // Helpers para el template
  get f() { return this.employeeForm.controls; }
}
