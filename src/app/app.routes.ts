import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard.component';
import { DriverDashboardComponent } from './pages/driver-dashboard/driver-dashboard.component';
import { ClientTrackingComponent } from './pages/client-tracking/client-tracking.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'admin-dashboard', component: AdminDashboardComponent },
  { path: 'driver-dashboard', component: DriverDashboardComponent },
  { path: 'track', component: ClientTrackingComponent },
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];