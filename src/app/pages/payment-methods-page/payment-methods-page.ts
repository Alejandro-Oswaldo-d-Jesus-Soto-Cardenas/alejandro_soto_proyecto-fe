import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MatIconModule } from "@angular/material/icon";

import { PaymentMethod } from '../../models/payment-method.model';
import { PaymentMethodService } from '../../services/payment-method.service';
import { PaymentMethodFormComponent } from '../../layouts/payment-method-form/payment-method-form.component';
import { AdminPagesNav } from "../../components/admin-pages-nav/admin-pages-nav";

@Component({
  selector: 'app-payment-methods-page',
  standalone: true,
  templateUrl: './payment-methods-page.html',
  styleUrls: ['./payment-methods-page.css'],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    MatIconModule,
    PaymentMethodFormComponent,
    AdminPagesNav
  ]
})
export class PaymentMethodsPage {

  methods: PaymentMethod[] = [];
  methodToEdit: PaymentMethod | null = null;

  searchTerm = '';
  statusFilter = 'Todos';

  showForm = false;
  showCards = false;

  constructor(private methodService: PaymentMethodService) {}

  ngOnInit(): void {
    this.loadMethods();
  }

  loadMethods() {
    this.methodService.getMethods().subscribe({
      next: data => this.methods = data,
      error: err => console.error('Error cargando métodos', err)
    });
  }

  // ------- Filtros estructurados -------
  get filteredMethods() {
    return this.methods.filter(m => {

      const matchStatus =
        this.statusFilter === 'Todos' ||
        (this.statusFilter === 'Activos' && m.status) ||
        (this.statusFilter === 'Inactivos' && !m.status);

      const term = this.searchTerm.toLowerCase();
      const matchSearch =
        m.name.toLowerCase().includes(term) ||
        m.description.toLowerCase().includes(term);

      return matchStatus && matchSearch;
    });
  }

  // ------- Abrir formulario -------
  openForm(method?: PaymentMethod) {
    this.methodToEdit = method ? { ...method } : null;
    this.showForm = true;
  }

  closeForm() {
    this.showForm = false;
    this.methodToEdit = null;
  }

  // ------- Agregar -------
  addMethod(newMethod: PaymentMethod) {
    this.methods = [...this.methods, newMethod];
    this.closeForm();
  }

  // ------- Actualizar -------
  updateMethod(updated: PaymentMethod) {
    this.methods = this.methods.map(m => m.id === updated.id ? updated : m);
    this.closeForm();
  }

  // ------- Eliminar -------
  deleteMethod(method: PaymentMethod) {
    this.methodService.deleteMethod(method.id!).subscribe({
      next: updated => {
        this.methods = this.methods.map(m => m.id === updated.id ? updated : m);
      },
      error: err => console.error('Error eliminando método', err)
    });
  }

  // ------- Restaurar -------
  restoreMethod(method: PaymentMethod) {
    this.methodService.restoreMethod(method.id!).subscribe({
      next: updated => {
        this.methods = this.methods.map(m => m.id === updated.id ? updated : m);
      },
      error: err => console.error('Error restaurando método', err)
    });
  }

}
