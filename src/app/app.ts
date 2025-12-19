import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { NgIf, CommonModule } from '@angular/common'; // Added CommonModule
import { AuthService } from './services/auth';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from './components/navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, CommonModule, NavbarComponent], // Added CommonModule explicitly
  templateUrl: './app.html',
 
})
export class App implements OnInit {
  protected readonly title = signal('gestion-hotel');

  constructor(public authService: AuthService, private router: Router) {}

  ngOnInit() {
    let isloggedin: string;
    let loggedUser: string;
    isloggedin = localStorage.getItem('isloggedIn') || '';
    loggedUser = localStorage.getItem('loggedUser') || '';

    if (isloggedin !== 'true' || !loggedUser) {
      this.router.navigate(['/login']);
    } 
  }

  onLogout() {
    // logout-------1
    this.authService.logout();
  }
}
