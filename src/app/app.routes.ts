import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ServicesPage } from './pages/services-page/services-page';
import { AboutUsPage } from './pages/about-us-page/about-us-page';
import { ContactPage } from './pages/contact-page/contact-page';
import { ClientListComponent } from './pages/client-list/client-list.component';
import { EmployeeListComponent } from './pages/employee-list/employee-list';
import { SalesPageComponent } from './pages/sales-page/sales-page';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard.component';
import { LoginComponent } from './pages/login/login.component';
import { ListComponent } from './pages/products-crud/list/list.component';
import { CreateComponent } from './pages/products-crud/create/create.component';
import { EditComponent } from './pages/products-crud/edit/edit.component';
import { adminGuard } from './services/admin.guard';
import { RegisterComponent } from './pages/register/register';
import { authGuard } from './services/auth-guard';
import { Catalogue } from './pages/catalogue/catalogue';
import { PaymentMethodsPage } from './pages/payment-methods-page/payment-methods-page';

export const routes: Routes = [
  // Rutas del Menú Superior de Navegación
  { path: 'home', component: HomeComponent },
  { path: 'services', component: ServicesPage },
  { path: 'about_us', component: AboutUsPage },
  { path: 'contact', component: ContactPage },
  // Rutas de la Barra Lateral de Navegación
  { path: 'contact', component: ContactPage },
  { path: 'catalogue', component: Catalogue },
  // Rutas de Navegación de Administradores
  { path: 'admin', 
    canActivate: [adminGuard],
    children: [
    { path: 'clients', component: ClientListComponent},
    { path: 'employees', component: EmployeeListComponent},
    { path: 'payment-methods', component: PaymentMethodsPage},
    { path: 'sales', component:  SalesPageComponent},
    ]
  },
  // Ruta de la Página del Tablero Administrativo
  { path: 'admin/stats', pathMatch: 'full', component: AdminDashboardComponent, canActivate: [authGuard]},
  // Ruta de la Página de Cuentas de Usuarios
  { path: 'register', pathMatch: 'full', component: RegisterComponent },
  { path: 'login', pathMatch: 'full', component: LoginComponent },
  // Ruta de la Página de CRUD de Productos
  {
    path: 'admin/products', 
    canActivate: [adminGuard],
    children: [
      { path: '', redirectTo: 'list', pathMatch: 'full'},
      { path: 'list', component: ListComponent},
      { path: 'create', component: CreateComponent },
      { path: 'edit/:id', component: EditComponent}
    ]
  },

  // Cualquier ruta no encontrada
  { path: '**', redirectTo: 'home' }
];