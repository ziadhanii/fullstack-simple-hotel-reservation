import {ChangeDetectionStrategy, Component, effect, inject, input, resource} from '@angular/core';
import {firstValueFrom} from 'rxjs';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import {ReservationService} from '../reservation/reservation.service';
import {Reservation, ReservationPayload} from '../models/reservation';
import {HomeComponent} from '../home/home.component';

@Component({
  selector: 'app-reservation-form',
  imports: [ReactiveFormsModule, HomeComponent],
  templateUrl: './reservation-form.component.html',
  styleUrl: './reservation-form.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ReservationFormComponent {
  /** Route parameter, bound by withComponentInputBinding. */
  readonly id = input<string>();

  private readonly formBuilder = inject(FormBuilder);
  private readonly reservationService = inject(ReservationService);
  private readonly router = inject(Router);

  readonly reservationForm = this.formBuilder.group({
    checkInDate: ['', Validators.required],
    checkOutDate: ['', Validators.required],
    guestName: ['', Validators.required],
    guestEmail: ['', [Validators.required, Validators.email]],
    roomNumber: ['', Validators.required]
  });

  private readonly existing = resource<Reservation, string | undefined>({
    params: () => this.id(),
    loader: ({params}) => firstValueFrom(this.reservationService.getReservation(params))
  });

  constructor() {
    effect(() => {
      const reservation = this.existing.value();
      if (reservation) {
        this.fillForm(reservation);
      }
    });
  }

  onSubmit(): void {
    if (this.reservationForm.invalid) {
      return;
    }

    const id = this.id();
    const payload = this.toPayload();
    const request = id
      ? this.reservationService.updateReservation(id, payload)
      : this.reservationService.addReservation(payload);

    request.subscribe(() => this.router.navigate(['/list']));
  }

  private fillForm(reservation: Reservation): void {
    this.reservationForm.patchValue({...reservation, roomNumber: String(reservation.roomNumber)});
  }

  private toPayload(): ReservationPayload {
    const value = this.reservationForm.getRawValue();

    return {
      checkInDate: value.checkInDate ?? '',
      checkOutDate: value.checkOutDate ?? '',
      guestName: value.guestName ?? '',
      guestEmail: value.guestEmail ?? '',
      roomNumber: Number(value.roomNumber)
    };
  }
}
