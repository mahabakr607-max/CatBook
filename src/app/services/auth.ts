import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private correctEmail = 'maha@example.com';
  private correctPassword = '123456';

  login(email: string, password: string): boolean {

    if (
      email === this.correctEmail &&
      password === this.correctPassword
    ) {

      const user = {
        id: 1,
        name: 'Maha',
        email: email,
        profileImage: 'https://i.pravatar.cc/150?img=1'
      };

      localStorage.setItem(
        'loggedInUser',
        JSON.stringify(user)
      );

      return true;
    }

    return false;
  }

  logout(): void {
    localStorage.removeItem('loggedInUser');
  }

  isLoggedIn(): boolean {
    return localStorage.getItem('loggedInUser') !== null;
  }

  getLoggedInUser(): any {

    const user = localStorage.getItem('loggedInUser');

    if (user) {
      return JSON.parse(user);
    }

    return null;
  }
}