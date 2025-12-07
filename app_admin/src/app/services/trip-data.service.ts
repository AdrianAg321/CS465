import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Trip } from '../models/trip';

@Injectable({
  providedIn: 'root',
})
export class TripDataService {
  private baseUrl = 'http://localhost:3000/api/trips';

  constructor(private http: HttpClient) {}

  // GET all trips
  public getTrips(): Observable<Trip[]> {
    return this.http.get<Trip[]>(this.baseUrl);
  }

  // POST add a new trip
  public addTrip(trip: Trip): Observable<Trip> {
    return this.http.post<Trip>(this.baseUrl, trip);
  }

  // GET a single trip by tripCode (for editing)
  public getTrip(tripCode: string): Observable<Trip> {
    const url = `${this.baseUrl}/${tripCode}`;
    return this.http.get<Trip>(url);
  }

  // PUT update existing trip
  public updateTrip(trip: Trip): Observable<Trip> {
    const url = `${this.baseUrl}/${trip.code}`;
    return this.http.put<Trip>(url, trip);
  }
}
