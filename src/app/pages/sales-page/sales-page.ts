import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SaleResponse } from '../../models/sale.model';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Pipe, PipeTransform } from '@angular/core';
import { MatIconModule } from "@angular/material/icon";
import { SaleService } from '../../services/sales.service';
import { DraggableCarouselComponent } from '../../layouts/draggable-carousel/draggable-carousel.component';
import { AdminPagesNav } from "../../components/admin-pages-nav/admin-pages-nav";



@Pipe({
  name: 'saleFilter',
  standalone: true
})
export class SaleFilterPipe implements PipeTransform {

  transform(
    sales: SaleResponse[],
    searchTerm: string,
    statusFilter: string, 
    paymentFilter: string
  ): SaleResponse[] {

    if (!sales) return [];

    const term = searchTerm?.toLowerCase().trim() || "";

    return sales.filter(sale => {
      
      const byStatus =
        statusFilter === "Todos" ||
        sale.status.toLowerCase() === statusFilter.toLowerCase();

      const byPayment =
        paymentFilter === "Todos" ||
        sale.paymentMethod.name.toLowerCase() === paymentFilter.toLowerCase();

      const bySearch =
        sale.client.name.toLowerCase().includes(term) ||
        sale.client.surnames.toLowerCase().includes(term) ||
        sale.client.docNum.toLowerCase().includes(term);

      return byStatus && byPayment && bySearch;
    });
  }
}


@Component({
  selector: 'app-sales-page',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    SaleFilterPipe,
    MatIconModule,
    RouterModule,
    AdminPagesNav
],
  templateUrl: './sales-page.html',
  styleUrls: ['./sales-page.css']
})
export class SalesPageComponent {

  constructor(private saleService: SaleService) {}

  sales: SaleResponse[] = [];

  searchTerm = "";
  statusFilter = "Todos";
  paymentFilter = "Todos";

  showCards = false;

  toggleCards() {
    this.showCards = !this.showCards;
  }

  trackById(index: number, sale: SaleResponse) {
    return sale.saleId;
  }

  getSaleTotal(sale: any): number {
  if (!sale.products) return 0;

  return sale.products.reduce((t: number, p: any) => t + p.subtotal, 0);
}


  ngOnInit(): void {
    this.saleService.getSales().subscribe({
      next: (data) => (this.sales = data),
      error: (err) => console.error('Error loading sales', err),
    });
  }

  removeSale(id: number) {
    this.saleService.deleteSale(id).subscribe({
      next: () => {
        this.sales = this.sales.filter(s => s.saleId !== id);
      },
      error: err => console.error("Error deleting sale", err)
    });
  }
}
