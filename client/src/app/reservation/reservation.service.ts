import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Reservation, ReservationPayload} from '../models/reservation';

@Injectable({providedIn: 'root'})
export class ReservationService {
  private readonly http = inject(HttpClient);
  private readonly url = 'https://localhost:3000';

  getReservations(): Observable<Reservation[]> {
    return this.http.get<Reservation[]>(`${this.url}/Reservations`);
  }

  getReservation(id: string): Observable<Reservation> {
    return this.http.get<Reservation>(`${this.url}/Reservations/${id}`);
  }

  addReservation(reservation: ReservationPayload): Observable<void> {
    return this.http.post<void>(`${this.url}/Reservations`, reservation);
  }

  updateReservation(id: string, reservation: ReservationPayload): Observable<void> {
    return this.http.put<void>(`${this.url}/Reservations/${id}`, reservation);
  }

  deleteReservation(id: string): Observable<void> {
    return this.http.delete<void>(`${this.url}/Reservations/${id}`);
  }
}
