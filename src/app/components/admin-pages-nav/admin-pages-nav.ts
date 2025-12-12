import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MatIcon } from "@angular/material/icon";

@Component({
  selector: 'app-admin-pages-nav',
  imports: [],
  templateUrl: './admin-pages-nav.html',
  styleUrl: './admin-pages-nav.css',
})
export class AdminPagesNav {

  constructor(
    private router: Router,
  ) {}

  goToDashboard(): void {
    this.router.navigate(['/admin/stats']);
  }
  goToClients(): void {
    this.router.navigate(['/admin/clients']);
  }
  goToEmployees(): void {
    this.router.navigate(['/admin/employees']);
  }
  goToPaymentMethods(): void {
    this.router.navigate(['/admin/payment-methods']);
  }
  goToProducts(): void {
    this.router.navigate(['/admin/products']);
  }
  goToSales(): void {
    this.router.navigate(['/admin/sales']);
  }

}
