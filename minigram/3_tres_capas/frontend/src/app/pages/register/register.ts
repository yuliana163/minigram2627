import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { firstValueFrom } from 'rxjs';
import { RestApiService } from '../../services/rest-api.service';

@Component({
  selector: 'app-register',
  imports: [MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  private api = inject(RestApiService);
  private router = inject(Router);
  protected username = signal('');
  protected email = signal('');
  protected password = signal('');
  protected errorMsg = signal('');

  async register(): Promise<void> {
    this.errorMsg.set('');
    try {
      await firstValueFrom(this.api.register(this.username(), this.email(), this.password()));
      await this.router.navigate(['/login']);
    } catch (error) {
      console.error('Registro fallido:', error);
      this.errorMsg.set('No se pudo registrar. Revisa los datos o utiliza otro usuario y correo.');
    }
  }
}
