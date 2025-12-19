import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:3000/users';

  private currentUserSubject = new BehaviorSubject<User | null>(
    this.getUserFromStorage()
  );

  currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {}

  // 🔐 LOGIN
  login(email: string, password: string): Observable<User> {
    return this.http
      .get<User[]>(`${this.apiUrl}?email=${email}&password=${password}`)
      .pipe(
        map(users => {
          if (!users.length) {
            throw new Error('Invalid credentials');
          }
          const user = users[0];
          localStorage.setItem('user', JSON.stringify(user));
          this.currentUserSubject.next(user);
          return user;
        })
      );
  }

  // 📝 REGISTER (auto-login)
  register(user: User): Observable<User> {
    return this.http.post<User>(this.apiUrl, user).pipe(
      map(newUser => {
        localStorage.setItem('user', JSON.stringify(newUser));
        this.currentUserSubject.next(newUser);
        return newUser;
      })
    );
  }

  // 🚪 LOGOUT
  logout(): void {
    localStorage.removeItem('user');
    this.currentUserSubject.next(null);
  }

  // 👤 EASY ACCESS (IMPORTANT)
  get user(): User {
    return this.currentUserSubject.value!;
  }

  // 🔒 AUTH CHECK
  isAuthenticated(): boolean {
    return !!this.currentUserSubject.value;
  }

  // 📦 LOAD FROM STORAGE
  private getUserFromStorage(): User | null {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }
}
