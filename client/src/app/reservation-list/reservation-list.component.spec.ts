import {TestBed} from '@angular/core/testing';
import {provideHttpClient} from '@angular/common/http';
import {HttpTestingController, provideHttpClientTesting} from '@angular/common/http/testing';
import {provideRouter} from '@angular/router';

import {ReservationListComponent} from './reservation-list.component';
import {Reservation} from '../models/reservation';
import {environment} from '../../environments/environment';

/** Lets the resource loader run and the component re-render. */
async function settle(): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 0));
  TestBed.tick();
}

describe('ReservationListComponent', () => {
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReservationListComponent],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();

    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('should create', async () => {
    const fixture = TestBed.createComponent(ReservationListComponent);
    expect(fixture.componentInstance).toBeTruthy();
    await settle();
    http.expectOne(`${environment.apiUrl}/Reservations`).flush([]);
  });

  it('should render one row per reservation the API returns', async () => {
    const reservations: Reservation[] = [
      {id: '1', guestName: 'Ziad', guestEmail: 'ziad@example.com', roomNumber: 12, checkInDate: '2026-12-28', checkOutDate: '2026-12-30'},
      {id: '2', guestName: 'Mona', guestEmail: 'mona@example.com', roomNumber: 7, checkInDate: '2026-12-29', checkOutDate: '2027-01-02'}
    ];

    const fixture = TestBed.createComponent(ReservationListComponent);
    await settle();
    http.expectOne(`${environment.apiUrl}/Reservations`).flush(reservations);

    await settle();
    fixture.detectChanges();

    const rows = fixture.nativeElement.querySelectorAll('tbody tr');
    expect(rows.length).toBe(2);
    expect(rows[0].textContent).toContain('Ziad');
    expect(rows[1].textContent).toContain('Mona');
  });
});
