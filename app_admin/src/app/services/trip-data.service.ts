import { Inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Trip } from '../models/trip';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';
import { BROWSER_STORAGE } from '../storage';

@Injectable({
  providedIn: 'root',
})
export class TripDataService {
  // Base API URL
  private baseUrl = 'http://localhost:3000/api';
  // Trips endpoint
  private tripsUrl = this.baseUrl + '/trips';

  constructor(
    private http: HttpClient,
    @Inject(BROWSER_STORAGE) private storage: Storage
  ) {}

  // -------------------------
  // TRIP OPERATIONS
  // -------------------------

  // GET all trips
  public getTrips(): Observable<Trip[]> {
    return this.http.get<Trip[]>(this.tripsUrl);
  }

  // POST add a new trip
  public addTrip(trip: Trip): Observable<Trip> {
    return this.http.post<Trip>(this.tripsUrl, trip);
  }

  // GET a single trip by tripCode (for editing)
  public getTrip(tripCode: string): Observable<Trip> {
    const url = `${this.tripsUrl}/${tripCode}`;
    return this.http.get<Trip>(url);
  }

  // PUT update existing trip
  public updateTrip(trip: Trip): Observable<Trip> {
    const url = `${this.tripsUrl}/${trip.code}`;
    return this.http.put<Trip>(url, trip);
  }

  // -------------------------
  // AUTH OPERATIONS
  // -------------------------

  // Call to /login endpoint, returns JWT
  public login(user: User, passwd: string): Observable<AuthResponse> {
    return this.handleAuthAPICall('login', user, passwd);
  }

  // Call to /register endpoint, creates user and returns JWT
  public register(user: User, passwd: string): Observable<AuthResponse> {
    return this.handleAuthAPICall('register', user, passwd);
  }

  // Helper method used by both login and register
  private handleAuthAPICall(
    endpoint: string,
    user: User,
    passwd: string
  ): Observable<AuthResponse> {
    const formData = {
      name: user.name,
      email: user.email,
      password: passwd,
    };

    return this.http.post<AuthResponse>(
      `${this.baseUrl}/${endpoint}`,
      formData
    );
  }
}
