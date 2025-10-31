import { Injectable , signal} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  user = signal<any | null>(this.getUser());
  getUser() {
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;9
  }
  setUser(user: any) {
    localStorage.setItem('user', JSON.stringify(user));
    this.user.set(user);
  }

  clearUser() {
    localStorage.removeItem('user');
    this.user.set(null);
  }
}
