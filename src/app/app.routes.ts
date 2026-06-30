import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard.component';
import { DriverDashboardComponent } from './pages/driver-dashboard/driver-dashboard.component';
import { ClientTrackingComponent } from './pages/client-tracking/client-tracking.component';
import { AdminAddressRequestsComponent } from './pages/admin-address-requests/admin-address-requests.component';
import { RegisterComponent } from './pages/register/register.component';
import { AdminShipmentsComponent } from './pages/admin-shipments/admin-shipments.component';
import { AdminPendingDriversComponent } from './pages/admin-pending-drivers/admin-pending-drivers.component';


export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'admin-dashboard', component: AdminDashboardComponent },
  { path: 'driver-dashboard', component: DriverDashboardComponent },
  { path: 'track', component: ClientTrackingComponent },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'admin-address-requests', component: AdminAddressRequestsComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'admin-shipments', component: AdminShipmentsComponent },
  { path: 'admin-pending-drivers', component: AdminPendingDriversComponent },
];