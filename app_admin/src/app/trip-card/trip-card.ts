import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Trip } from '../models/trip';
import { AuthenticationService } from '../services/authentication';

@Component({
  selector: 'app-trip-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trip-card.html',
  styleUrls: ['./trip-card.css'],
})
export class TripCardComponent {
  @Input() trip!: Trip;

  constructor(
    private router: Router,
    public authenticationService: AuthenticationService
  ) {}

  onEditTrip(): void {
    // store the trip code so the edit-trip component can use it
    localStorage.removeItem('tripCode');
    localStorage.setItem('tripCode', this.trip.code);
    this.router.navigate(['edit-trip']);
  }
}
