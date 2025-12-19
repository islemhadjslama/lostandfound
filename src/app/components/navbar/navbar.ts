import { Component } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { Observable } from 'rxjs';
import { User } from '../../models/user';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule, AsyncPipe],
  templateUrl: './navbar.html'
})
export class NavbarComponent {

  // 👈 Properly typed as Observable<User | null>
  isAuthenticated$: Observable<User | null>;

  constructor(private auth: AuthService, private router: Router) {
    this.isAuthenticated$ = this.auth.currentUser$;
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
