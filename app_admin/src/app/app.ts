import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

import { TripListingComponent } from './trip-listing/trip-listing.component';
import { AddTripComponent } from './add-trip/add-trip';
import { EditTripComponent } from './edit-trip/edit-trip';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  imports: [
    RouterOutlet,
    RouterLink,
    TripListingComponent,
    AddTripComponent,
    EditTripComponent,
  ],
})
export class AppComponent {}
