import {Routes} from '@angular/router';
import {HomeComponent} from './home/home.component';

export const routes: Routes = [
  {path: '', component: HomeComponent},
  {
    path: 'list',
    loadComponent: () => import('./reservation-list/reservation-list.component').then(m => m.ReservationListComponent)
  },
  {
    path: 'new',
    loadComponent: () => import('./reservation-form/reservation-form.component').then(m => m.ReservationFormComponent)
  },
  {
    path: 'edit/:id',
    loadComponent: () => import('./reservation-form/reservation-form.component').then(m => m.ReservationFormComponent)
  },
  {path: '**', redirectTo: ''}
];
