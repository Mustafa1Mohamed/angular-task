import { CommonModule } from '@angular/common';
import { Component , inject} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-login',
  imports: [
    FormsModule,
    CommonModule,
    RouterLink
],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  constructor(public router: Router) { }
  auth = inject(AuthService)

  alertMessage: string = '';
  alertType: 'success' | 'danger' | '' = '';
  loginData = {
    email: '',
    password: ''
  }

  submitFormData() {
    if (this.loginData.email && this.loginData.password) {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const user = users.find((user: any) => user.email === this.loginData.email && user.password === this.loginData.password);
      if (user) {
        this.auth.setUser(user);
        this.alertMessage = 'Login successful!';
        this.alertType = 'success';
        setTimeout(() => {
          this.router.navigate(['']);
        }, 2000);
      } else {
        this.alertMessage = 'Invalid email or password!';
        this.alertType = 'danger';
      }
        }
  }
}
