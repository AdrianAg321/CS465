import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TripDataService } from '../services/trip-data.service';
import { Trip } from '../models/trip';
import { TripCardComponent } from '../trip-card/trip-card';

@Component({
  selector: 'app-trip-listing',
  standalone: true,
  imports: [CommonModule, TripCardComponent],
  templateUrl: './trip-listing.html',
  styleUrls: ['./trip-listing.css'],
})
export class TripListingComponent implements OnInit {
  tripsArray: Trip[] = [];
  message = '';

  constructor(
    private tripDataService: TripDataService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.tripDataService.getTrips().subscribe({
      next: (trips: Trip[]) => {
        this.tripsArray = trips;

        if (trips.length > 0) {
          this.message = `There are ${trips.length} trips available.`;
        } else {
          this.message = 'There were no trips retrieved from the database.';
        }
      },
      error: (error: any) => {
        console.log('Error: ', error);
        this.message = 'There was an error retrieving trips.';
      },
    });
  }

  public addTrip(): void {
    this.router.navigate(['add-trip']);
  }
}
