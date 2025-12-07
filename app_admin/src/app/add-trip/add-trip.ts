import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { Router } from '@angular/router';

import { TripDataService } from '../services/trip-data.service';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-add-trip',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-trip.html',
  styleUrls: ['./add-trip.css'],
})
export class AddTripComponent implements OnInit {
  public addForm!: FormGroup;
  submitted = false;

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private tripService: TripDataService
  ) {}

  ngOnInit(): void {
    this.addForm = this.formBuilder.group({
      _id: [''],
      code: ['', Validators.required],
      name: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required],
    });
  }

  // convenience getter for easy access in the template
  get f() {
    return this.addForm.controls;
  }

  public onSubmit(): void {
    this.submitted = true;

    if (this.addForm.valid) {
      const formValue = this.addForm.value as Trip;

      this.tripService.addTrip(formValue).subscribe({
        next: (data: Trip) => {
          console.log('Trip added:', data);
          this.router.navigate(['']);
        },
        error: (error: any) => {
          console.log('Error adding trip: ', error);
        },
      });
    }
  }
}
