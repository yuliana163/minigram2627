import { Component, inject, signal } from '@angular/core';
import { Router, RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { RestApiService } from './services/rest-api.service';
import { MatIcon } from '@angular/material/icon';

@Component({
  imports: [RouterOutlet, MatToolbarModule, MatButtonModule, RouterLinkWithHref, MatIcon],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('frontend');
  restApiService = inject(RestApiService);
  private router = inject(Router);

  onLogout(): void {
    this.restApiService.logout();
    this.router.navigate(['/login']);
  }
}
