import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthenticationService } from '../services/authentication';
import { User } from '../models/user';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class LoginComponent {
  email = '';
  password = '';
  errorMessage = '';

  constructor(
    private authService: AuthenticationService,
    private router: Router
  ) {}

  onLogin(): void {
    this.errorMessage = '';

    const user: User = {
      name: '',
      email: this.email,
    } as User;

    this.authService.login(user, this.password).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: (err) => {
        const msg =
          err?.error?.message ||
          err?.error ||
          'Login failed. Check email/password and try again.';
        this.errorMessage = String(msg);
      },
    });
  }

  onCancel(): void {
    this.router.navigate(['/']);
  }
}
