import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClientFormComponent } from '../../layouts/client-form/client-form.component';
import { Client } from '../../models/client.model';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Pipe, PipeTransform } from '@angular/core';
import { MatIconModule } from "@angular/material/icon";
import { ClientService } from '../../services/client.service';
import { DraggableCarouselComponent } from '../../layouts/draggable-carousel/draggable-carousel.component';
import { AdminPagesNav } from "../../components/admin-pages-nav/admin-pages-nav";



@Pipe({
  name: 'clientFilter',
  standalone: true
})
export class ClientFilterPipe implements PipeTransform {
  transform(
    clients: Client[], 
    statusFilter: string,   // "Todos", "Activo", "Inactivo"
    docTypeFilter: string,  // "Todos", "DNI", "CE", etc.
    searchTerm: string
  ): Client[] {

    if (!clients) return [];

    return clients.filter(client => {
      // Filtrar por estado
      const statusMatch = statusFilter === 'Todos' 
        || (statusFilter === 'Activo' && client.status)
        || (statusFilter === 'Inactivo' && !client.status);

      // Filtrar por tipo de documento
      const docMatch =
        docTypeFilter === 'Todos' ||
        client.docType?.toLowerCase().trim() === docTypeFilter.toLowerCase().trim();

      // Filtrar por búsqueda de texto (nombre, apellidos, documento)
      const term = searchTerm ? searchTerm.toLowerCase() : '';
      const searchMatch = !term || 
        client.name.toLowerCase().includes(term) ||
        client.surname.toLowerCase().includes(term) ||
        client.docType.includes(term);

      return statusMatch && docMatch && searchMatch;
    });
  }
}

@Component({
  selector: 'app-client-list',
  templateUrl: './client-list.component.html',
  styleUrls: ['./client-list.component.css'],
  standalone: true,
  imports: [FormsModule, CommonModule, ClientFilterPipe, ClientFormComponent, DraggableCarouselComponent, MatIconModule, RouterModule, AdminPagesNav]
})
export class ClientListComponent {

  constructor(private clientService: ClientService) {}
  // Clientes iniciales
  clients: Client[] = [];

  clientToEdit: Client | null = null;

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

trackById(index: number, client: Client) {
  return client.id;
}

ngOnInit(): void {
  this.clientService.getClients().subscribe({
    next: (data) => {
      this.clients = data;
    },
    error: (err) => {
      console.error('Error al cargar clientes', err);
    }
  });
}

  // Eliminar cliente (lógica)
removeClient(index: number) {
  const client = this.clients[index];
  this.clientService.deleteClient(client.id!).subscribe({
    next: (updated) => {
      this.clients = this.clients.map(c => c.id === updated.id ? updated : c);
    },
    error: err => console.error('Error eliminando cliente', err)
  });
}

  // Restaurar cliente
restoreClient(index: number) {
  const client = this.clients[index];
  this.clientService.restoreClient(client.id!).subscribe({
    next: (updated) => {
      this.clients = this.clients.map(c => c.id === updated.id ? updated : c);
    },
    error: err => console.error('Error restaurando cliente', err)
  });
}

// Opcional: lista de clientes inactivos
get inactiveClients() {
  return this.clients.filter(c => c.status === false);
}

// Opcional: mostrar solo activos
get activeClients() {
  return this.clients.filter(c => c.status === true);
}

  // Abrir formulario para crear o editar
  openForm(clientIndex?: number) {
  if (clientIndex != null) {
    // Editar
    this.clientToEdit = { ...this.clients[clientIndex] };
  } else {
    // Crear nuevo
    this.clientToEdit = null;
  }
  this.showForm = true;
}

  closeForm() {
    this.showForm = false;
    this.clientToEdit = null;
  }

  // Agregar cliente nuevo
addClient(newClient: Client) {
  // El cliente ya fue creado en el formulario, solo lo agregamos al array
  this.clients = [...this.clients, newClient];
  this.closeForm();
}

  // Actualizar cliente existente
updateClient(client: Client) {
  this.clientService.updateClient(client).subscribe({
    next: (updated) => {
      // 🔹 Reemplazar el cliente editado y crear nueva referencia del array
      this.clients = this.clients.map(c => c.id === updated.id ? updated : c);
      this.closeForm();
    },
    error: (err) => console.error('Error actualizando cliente', err)
  });
}
  
  onSubmit(formValue: Client) {
  if (this.clientToEdit) {
    //editando
    this.updateClient(formValue);
  }
}
}