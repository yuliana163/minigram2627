import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { firstValueFrom } from 'rxjs';
import { RestApiService } from '../../services/rest-api.service';

@Component({
  imports: [MatIconModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private readonly api = inject(RestApiService);
  private readonly router = inject(Router);

  protected username = signal('');
  protected password = signal('');
  protected errorMsg = signal('');
  hide = signal(true);

  updateUsername(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    this.username.set(inputElement.value);
  }

  updatePassword(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    this.password.set(inputElement.value);
  }

  async onLogin(): Promise<void> {
    if (!this.username().trim() || !this.password()) {
      this.errorMsg.set('Introduce el usuario y la contraseña');
      return;
    }
    try {
      const result = await firstValueFrom(
        this.api.login(this.username(), this.password())
      );
      if (!result?.token) {
        this.errorMsg.set('El servidor no ha devuelto una sesión válida');
        return;
      }
      this.errorMsg.set('');
      this.router.navigate(['/']);
    } catch (error) {
      if (error instanceof HttpErrorResponse && error.status === 401) {
        this.errorMsg.set('Usuario o contraseña incorrectos');
      } else {
        this.errorMsg.set('No se puede conectar con el servidor. Comprueba Docker.');
      }
      console.error('Login failed:', error);
    }
  }

  clickEvent(event: MouseEvent) {
    this.hide.set(!this.hide());
    event.stopPropagation();
  }
}
