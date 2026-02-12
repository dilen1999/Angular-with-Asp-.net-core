import { Component } from '@angular/core';
import { ApiService } from '../api.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone:true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  username = '';
  password = '';

  constructor(private api: ApiService, private router: Router) {}

  login(){
    this.api.register({username: this.username, password: this.password})
    .subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: (err) => {
        console.error('Login error', err);
        alert('Login failed - check credentials or server');
      }
    });
  }
}
