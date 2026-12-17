import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { RouterOutlet, RouterLink } from '@angular/router';
import { RestApiService } from './services/rest-api.service';

@Component({
  imports: [RouterOutlet, RouterLink, MatButtonModule, MatToolbarModule, MatIconModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  restApiService = inject(RestApiService);

  onLogout(): void {
    this.restApiService.logout();
  }
}
