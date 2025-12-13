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
  message = 'There are 0 trips available.';

  constructor(
    private tripDataService: TripDataService,
    private router: Router
  ) {
    console.log('trip-listing constructor');
  }

  ngOnInit(): void {
    console.log('ngOnInit');
    this.tripDataService.getTrips().subscribe({
      next: (trips) => {
        console.log(`There are ${trips.length} trips available.`);
        this.tripsArray = trips;

        if (this.tripsArray.length === 0) {
          this.message =
            'No trips found. Try adding one using the Add Trip button.';
        } else {
          this.message = `There are ${this.tripsArray.length} trips available.`;
        }
      },
      error: (err) => {
        console.error(err);
        this.message =
          'Sorry, something went wrong retrieving the trips.';
      },
    });
  }
}
