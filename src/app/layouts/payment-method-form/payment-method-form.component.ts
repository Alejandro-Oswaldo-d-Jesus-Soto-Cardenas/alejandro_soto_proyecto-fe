import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PaymentMethod } from '../../models/payment-method.model';
import { PaymentMethodService } from '../../services/payment-method.service';
import { MatIconModule } from "@angular/material/icon";

@Component({
  selector: 'app-payment-method-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatIconModule],
  templateUrl: './payment-method-form.component.html',
  styleUrls: ['./payment-method-form.component.css']
})
export class PaymentMethodFormComponent implements OnChanges {

  @Input() methodToEdit: PaymentMethod | null = null;
  @Output() addMethod = new EventEmitter<PaymentMethod>();
  @Output() updateMethod = new EventEmitter<PaymentMethod>();
  @Output() formClosed = new EventEmitter<void>();

  methodForm!: FormGroup;
  successMessage: string = '';
  errorMessage: string = '';
  showForm: boolean = false;

  constructor(private fb: FormBuilder, private methodService: PaymentMethodService) {
    this.initForm();
  }

  get name() { return this.methodForm.get('name'); }
  get description() { return this.methodForm.get('description'); }
  get extraCharges() { return this.methodForm.get('extraCharges'); }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['methodToEdit'] && this.methodToEdit) {
      this.methodForm.patchValue({
        name: this.methodToEdit.name,
        description: this.methodToEdit.description,
        extraCharges: this.methodToEdit.extraCharges,
      });
    }
  }

  initForm() {
    this.methodForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required, Validators.maxLength(200)],
      extraCharges: [0, [Validators.required, Validators.min(0)]],
    });
  }

  onSubmit() {
  if (this.methodForm.invalid) return;

  const value = this.methodForm.value;

  const payload: PaymentMethod = {
    id: this.methodToEdit?.id,
    name: value.name,
    description: value.description,
    extraCharges: value.extraCharges,
    addedAt: this.methodToEdit ? this.methodToEdit.addedAt : new Date(),
    status: this.methodToEdit ? this.methodToEdit.status : true
  };

  if (this.methodToEdit) {
    this.methodService.updateMethod(payload).subscribe({
      next: (updated) => {
        this.updateMethod.emit(updated);
        this.successMessage = 'Método actualizado con éxito';
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: (err) => {
        this.errorMessage = 'Error al actualizar';
        setTimeout(() => this.errorMessage = '', 3000);
      }
    });
  } else {
    this.methodService.createMethod(payload).subscribe({
      next: (created) => {
        this.addMethod.emit(created);
        this.successMessage = 'Método agregado con éxito';
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: (err) => {
        this.errorMessage = 'Error al agregar';
        setTimeout(() => this.errorMessage = '', 3000);
      }
    });
  }

  this.formClosed.emit();
}

openForm(method?: PaymentMethod) {
  this.methodToEdit = method || null;
  this.showForm = true;
  if (!method) {
    this.methodForm.reset({ extraCharges: 0 });
  } else {
    this.methodForm.patchValue({
      name: method.name,
      description: method.description,
      extraCharges: method.extraCharges,
    });
  }
}

closeForm() {
  this.showForm = false;
  this.methodForm.reset({ extraCharges: 0 });
  this.formClosed.emit();
}

}
