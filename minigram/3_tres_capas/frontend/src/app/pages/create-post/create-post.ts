import { Component, inject, signal } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { RestApiService } from '../../services/rest-api.service';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';

@Component({
  imports: [MatIconModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  selector: 'app-create-post',
  styleUrl: './create-post.css',
  templateUrl: './create-post.html',
})
export class CreatePost {
  private readonly api: RestApiService = inject(RestApiService);
  private readonly router: Router = inject(Router);
  protected caption = signal('');
  protected image = signal<File | null>(null);
  protected preview = signal<string | null>(null);
  protected error = signal('');
  protected uploading = signal(false);

  updateCaption(event: Event) {
    this.caption.set((event.target as HTMLInputElement).value);
  }

  updateImage(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0] ?? null;
    this.image.set(file);
    this.error.set('');
    if (!file) { this.preview.set(null); return; }
    if (!file.type.startsWith('image/')) {
      this.image.set(null);
      this.preview.set(null);
      this.error.set('Selecciona un archivo de imagen.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => this.preview.set(reader.result as string);
    reader.readAsDataURL(file);
  }

  async onSubmit(): Promise<void> {
    if (!this.image() || this.uploading()) return;
    this.uploading.set(true);
    this.error.set('');
    try {
      await firstValueFrom(this.api.createPost(this.caption(), this.image()!));
      await this.router.navigate(['/']);
    } catch (error) {
      console.error('Upload failed:', error);
      this.error.set('No se ha podido publicar el post. Inténtalo de nuevo.');
    } finally {
      this.uploading.set(false);
    }
  }
}
