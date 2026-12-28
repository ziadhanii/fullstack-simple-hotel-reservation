import {ChangeDetectionStrategy, Component, computed, inject, resource} from '@angular/core';
import {firstValueFrom} from 'rxjs';
import {RouterLink} from '@angular/router';
import {ReservationService} from '../reservation/reservation.service';
import {Reservation} from '../models/reservation';
import {HomeComponent} from '../home/home.component';

@Component({
  selector: 'app-reservation-list',
  imports: [RouterLink, HomeComponent],
  templateUrl: './reservation-list.component.html',
  styleUrl: './reservation-list.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ReservationListComponent {
  private readonly reservationService = inject(ReservationService);

  private readonly reservationsResource = resource<Reservation[], unknown>({
    loader: () => firstValueFrom(this.reservationService.getReservations())
  });

  readonly reservations = computed<Reservation[]>(() => this.reservationsResource.value() ?? []);
  readonly loading = this.reservationsResource.isLoading;
  readonly failed = this.reservationsResource.error;

  deleteReservation(id: string): void {
    this.reservationService.deleteReservation(id).subscribe(() => this.reservationsResource.reload());
  }
}
