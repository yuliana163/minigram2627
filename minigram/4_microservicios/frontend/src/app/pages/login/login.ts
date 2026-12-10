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
    try {
      const result = await firstValueFrom(
        this.api.login(this.username(), this.password())
      );
      console.log('Login successful:', result);
      this.errorMsg.set('');
      this.router.navigate(['/']);
    } catch (error) {
      this.errorMsg.set('Usuario o contraseña incorrectos');
      console.error('Login failed:', error);
    }
  }

  clickEvent(event: MouseEvent) {
    this.hide.set(!this.hide());
    event.stopPropagation();
  }
}
