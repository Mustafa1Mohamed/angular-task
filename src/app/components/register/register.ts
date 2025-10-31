import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
@Component({
  selector: 'app-register',
  imports: [FormsModule,CommonModule ],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  alertMessage: string = '';
  alertType: 'success' | 'danger' | '' = '';
  constructor(private router: Router) {}
  userData = {
  name: '',
  email: '',
  password: ''
}
  submitFormData() {
    if (this.userData.name && this.userData.email && this.userData.password) {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      let exits=users.find((user: any) => user.email === this.userData.email);
      if(exits){
        this.alertMessage = 'User already exists!';
        this.alertType = 'danger';
        return;
      }
      users.push(this.userData);
      localStorage.setItem('users', JSON.stringify(users));
      this.alertMessage = 'Registration successful!';
      this.alertType = 'success';
      setTimeout(() => {
        this.router.navigate(['login']);
      }, 2000);
    }
}
}
