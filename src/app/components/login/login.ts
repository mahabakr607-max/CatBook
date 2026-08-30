import { Component } from '@angular/core';

import {
FormControl,
FormGroup,
Validators
} from '@angular/forms';

import { Router } from '@angular/router';

import { AuthService } from '../../services/auth';

@Component({
selector: 'app-login',
templateUrl: './login.html',
styleUrl: './login.css',
standalone: false
})
export class LoginComponent {

showPassword: boolean = false;

loginForm = new FormGroup({

email: new FormControl(
  '',
  [
    Validators.required,
    Validators.email
  ]
),

password: new FormControl(
  '',
  [
    Validators.required,
    Validators.minLength(6)
  ]
)

});

loginError = '';

constructor(
private authService: AuthService,
private router: Router
) {}

togglePassword(): void {
this.showPassword = !this.showPassword;
}

login(): void {

if (this.loginForm.invalid) {

  this.loginForm.markAllAsTouched();

  return;
}

const email =
  this.loginForm.value.email || '';

const password =
  this.loginForm.value.password || '';

const success =
  this.authService.login(
    email,
    password
  );

if (success) {

  this.loginError = '';

  this.router.navigate(['/posts']);

} else {

  this.loginError =
    'Invalid email or password.';

}


}
}
