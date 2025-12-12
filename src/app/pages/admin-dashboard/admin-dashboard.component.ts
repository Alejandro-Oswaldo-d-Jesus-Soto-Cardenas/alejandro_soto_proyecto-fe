import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductsService } from '../../services/products.service';
import { AdminPagesNav } from '../../components/admin-pages-nav/admin-pages-nav';
import { Product } from '../../models/products.model';
import { Activity } from '../../models/activity.model';
import { Router } from '@angular/router';
import { AdminAuthService } from '../../services/admin-auth.service';
import { NgChartsModule } from 'ng2-charts';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, NgChartsModule, AdminPagesNav, MatIconModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent implements OnInit {
  user: any = null;

  totalProducts = 0;
  totalUsers = 0;
  visitsToday = 0;
  salesThisMonth = 0;
  recentActivities: Activity[] = [];
  chartLabels = ['Vinos', 'Píscos'];
  chartData = {
    labels: this.chartLabels,
    datasets: [{
      label: 'Número de Productos',
      data: [0, 0, 0, 0],
      backgroundColor: ['#28a745', '#007bff', '#dc3545', '#ffc107'],
      borderColor: ['#28a745', '#007bff', '#dc3545', '#ffc107'],
      borderWidth: 1
    }]
  };
  chartOptions = {
    responsive: true,
    scales: {
      y: {
        beginAtZero: true
      }
    }
  };
  
  constructor(
    private productsService: ProductsService,
    private router: Router,
    private authService: AdminAuthService,
    private adminAuthService: AdminAuthService
  ) {}

  ngOnInit(): void {
    this.loadStats()
    this.user = this.authService.getUser();
  }

  loadStats(): void {
    this.productsService.getProducts().subscribe({
      next: (products: Product[]) => {
        console.log('Productos recibidos:', products);
        this.totalProducts = products.length;
        const vinos = products.filter(p => p.category === 'Vinos').length;
        const piscos = products.filter(p => p.category === 'Píscos').length;;
        this.chartData.datasets[0].data = [vinos, piscos];
      },
      error: (err) => console.error('Error cargando productos:', err)
    });

    this.productsService.getStats().subscribe({
      next: (stats: any) => {
        console.log('Estadísticas recibidas:', stats);
        this.totalUsers = stats.totalUsers || 0;
        this.visitsToday = stats.visitsToday || 0;
        this.salesThisMonth = stats.salesThisMonth || 0;
      },
      error: (err) => console.error('Error cargando stats:', err)
    });

    this.recentActivities = [
      { event: 'Nuevo usuario registrado', date: new Date(), details: 'Usuario: Luis@gmail.com' },
      { event: 'Producto registrado', date: new Date(Date.now() - 86400000), details: 'Producto: Godofredo Borgoña Negra' },
      { event: 'Venta realizada', date: new Date(Date.now() - 172800000), details: 'Monto: S/ 150.00' }
    ];
  }

  onLogout(): void {
    this.adminAuthService.logout();
    this.router.navigate(['login']);
  }

  isAuthenticated(): boolean {
    return this.adminAuthService.isAuthenticated();
  }
}