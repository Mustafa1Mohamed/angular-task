import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from "@angular/router";
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  constructor(private router: Router) { }
  // user: any = null;

  // constructor(private router: Router) {
  //   const storedUser = localStorage.getItem('user');
  //   if (storedUser) {
  //     this.user = JSON.parse(storedUser);
  //   }
  // }

  // removeUser() {
  //   localStorage.removeItem('user');
  //   this.user = null;
  //   this.router.navigate(['/login']);
  // }
  auth = inject(AuthService);
  user = this.auth.user;

  removeUser() {
    this.auth.clearUser();
    this.router.navigate(['/login']);
  }
}
