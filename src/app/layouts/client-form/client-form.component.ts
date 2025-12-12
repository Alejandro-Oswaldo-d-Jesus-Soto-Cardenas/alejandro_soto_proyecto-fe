import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Client } from '../../models/client.model';
import { ClientService } from '../../services/client.service';


@Component({
  selector: 'app-client-form',
  templateUrl: './client-form.component.html',
  styleUrls: ['./client-form.component.css'],
  standalone: true,
  imports: [FormsModule, CommonModule]
})
export class ClientFormComponent implements OnChanges {

   constructor(private clientService: ClientService) {}
  // Cliente recibido para edición
  @Input() clientToEdit: Client | null = null;

  // Eventos hacia el componente padre
  @Output() addClient = new EventEmitter<Client>();
  @Output() updateClient = new EventEmitter<Client>();

  // Variables enlazadas al formulario
  image: string = '';
  name: string = '';
  surname: string = '';
  phone: number | null = null;
  docType: string = '';
  docNum: string = '';
  date: Date = new Date();
  status: boolean = true;

  categories = ['DNI', 'CE'];

  // Mensajes de feedback
  message: string = '';
  messageType: 'success' | 'error' | '' = '';

  imageFile: File | null = null;
  previewUrl: string | null = null;
  imageName: string = '';

  get maxDocLength(): number {
    return this.docType === 'DNI' ? 8 : this.docType === 'CE' ? 15 : 15;
  }

  onFileSelected(event: Event) {
  const input = event.target as HTMLInputElement;
  if (input.files && input.files.length > 0) {
    const file = input.files[0];

    const reader = new FileReader();
    reader.onload = () => {
      this.image = reader.result as string; // Guardar en Base64
    };
    reader.readAsDataURL(file);
  }
}

  // Cargar datos cuando recibimos un cliente para editar
  ngOnChanges(changes: SimpleChanges) {
    if (changes['clientToEdit'] && this.clientToEdit) {
      this.name = this.clientToEdit.name;
      this.surname = this.clientToEdit.surname;
      this.phone = Number(this.clientToEdit.phone);
      this.docType = this.clientToEdit.docType;
      this.docNum = this.clientToEdit.docNum;
      this.date = new Date(this.clientToEdit.date);
      this.status = this.clientToEdit.status;
    }
  }

  onSubmit() {
  if (!this.name || !this.surname || !this.phone || !this.docType || !this.docNum) {
    this.message = '¡Por favor, complete todos los campos!';
    this.messageType = 'error';
    return;
  }

  const clientPayload: Client = {
    id: this.clientToEdit?.id, // importante: usar el id si es edición
    name: this.name,
    surname: this.surname,
    phone: this.phone!,
    docType: this.docType,
    docNum: this.docNum,
    date: this.date,
    status: this.status,
  };

  if (this.clientToEdit) {
    // Edición: llamamos al servicio update
    this.clientService.updateClient(clientPayload).subscribe({
      next: (updatedClient) => {
        console.log('Cliente actualizado:', updatedClient);
        this.updateClient.emit(updatedClient); // avisamos al padre
        this.message = 'Cliente actualizado correctamente.';
        this.messageType = 'success';
        this.resetForm();
      },
      error: (err) => {
        console.error('Error al actualizar cliente', err);
        this.message = 'Error al actualizar cliente.';
        this.messageType = 'error';
      }
    });
  } else {
    // Creación: llamamos al servicio create
    this.clientService.createClient(clientPayload).subscribe({
      next: (newClient) => {
        console.log('Cliente creado:', newClient);
        this.addClient.emit(newClient); // avisamos al padre
        this.message = 'Cliente agregado correctamente.';
        this.messageType = 'success';
        this.resetForm();
      },
      error: (err) => {
        console.error('Error al crear cliente', err);
        this.message = 'Error al crear cliente.';
        this.messageType = 'error';
        }
      });
    }
  }
  resetForm() {
    this.clientToEdit = null;
    this.name = '';
    this.surname = '';
    this.phone = null;
    this.docType = '';
    this.docNum = '';
    this.date = new Date();
    this.status = true;
    this.message = '';
    this.messageType = '';
  }
}
