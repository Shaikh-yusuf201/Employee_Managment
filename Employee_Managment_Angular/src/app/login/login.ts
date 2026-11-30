
import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { Router } from '@angular/router';

import { AuthService } from '../services/auth.service';

@Component({

  selector: 'app-login',

  standalone: true,

  imports: [CommonModule, FormsModule],

  templateUrl: './login.html',

  styleUrl: './login.css'

})

export class Login {

  email = '';

  password = '';

  errorMessage = '';

  isSubmitting = false;

  constructor(

    private authService: AuthService,

    private router: Router

  ) {}

  // Login method
  login(): void {

    this.errorMessage = '';

    if (!this.email || !this.password) {

      this.errorMessage = 'Please enter email and password.';

      return;

    }

    this.isSubmitting = true;

    this.authService.login({

      email: this.email,

      password: this.password

    }).subscribe({

      next: (response) => {

        console.log('Login successful:', response);

        // Navigate after successful login
        this.router.navigate(['/employees']);

      },

      error: (error) => {

        console.error('Login error:', error);

        this.errorMessage =
          error.status === 401
            ? 'Invalid email or password.'
            : 'Unable to connect to the server.';

        this.isSubmitting = false;

      }

    });

  }

}
