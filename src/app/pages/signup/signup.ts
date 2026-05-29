import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.css'
})
export class SignupComponent {
  nombre = '';
  email = '';
  password = '';
  error = '';

  constructor(private authService: AuthService, private router: Router) {}

  async onSignup() {
    try {
      await this.authService.registrar(this.nombre, this.email, this.password);
      this.router.navigate(['/']);
    } catch (e: any) {
      this.error = 'No se pudo crear la cuenta. Verifica los datos.';
    }
  }
}
