import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {ReservationService} from '../reservation/reservation.service';
import {ReservationPayload} from '../models/reservation';
import {HomeComponent} from '../home/home.component';

@Component({
  selector: 'app-reservation-form',
  imports: [ReactiveFormsModule, HomeComponent],
  templateUrl: './reservation-form.component.html',
  styleUrl: './reservation-form.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ReservationFormComponent {
  private readonly formBuilder = inject(FormBuilder);
  private readonly reservationService = inject(ReservationService);
  private readonly router = inject(Router);
  private readonly id = inject(ActivatedRoute).snapshot.paramMap.get('id');

  readonly reservationForm = this.formBuilder.group({
    checkInDate: ['', Validators.required],
    checkOutDate: ['', Validators.required],
    guestName: ['', Validators.required],
    guestEmail: ['', [Validators.required, Validators.email]],
    roomNumber: ['', Validators.required]
  });

  constructor() {
    const id = this.id;
    if (id) {
      this.reservationService.getReservation(id).subscribe(reservation => {
        this.reservationForm.patchValue({...reservation, roomNumber: String(reservation.roomNumber)});
      });
    }
  }

  onSubmit(): void {
    if (this.reservationForm.invalid) {
      return;
    }

    const id = this.id;
    const request = id
      ? this.reservationService.updateReservation(id, this.toPayload())
      : this.reservationService.addReservation(this.toPayload());

    request.subscribe(() => this.router.navigate(['/list']));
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
