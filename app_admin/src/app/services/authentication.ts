import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';

@Injectable({
  providedIn: 'root',
})
export class AuthenticationService {
  private readonly baseUrl = 'http://localhost:3000/api';
  private readonly tokenKey = 'travlr-token';

  constructor(private http: HttpClient) {}

  public login(user: User, password: string): Observable<void> {
    const body = {
      email: user.email,
      password: password,
    };

    return this.http.post<AuthResponse>(`${this.baseUrl}/login`, body).pipe(
      map((res) => {
        if (res && res.token) {
          this.saveToken(res.token);
        }
      })
    );
  }

  public logout(): void {
    this.storage.removeItem(this.tokenKey);
  }

  public isLoggedIn(): boolean {
    const token = this.getToken();
    if (!token) return false;

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const exp = payload?.exp;
      if (!exp) return false;

      return Date.now() < exp * 1000;
    } catch {
      return false;
    }
  }

  public getToken(): string | null {
    return this.storage.getItem(this.tokenKey);
  }

  public saveToken(token: string): void {
    this.storage.setItem(this.tokenKey, token);
  }

  public getCurrentUser(): User | null {
    const token = this.getToken();
    if (!token) return null;

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return {
        name: payload?.name ?? '',
        email: payload?.email ?? '',
      } as User;
    } catch {
      return null;
    }
  }

  private get storage(): Storage {
    return window.localStorage;
  }
}
