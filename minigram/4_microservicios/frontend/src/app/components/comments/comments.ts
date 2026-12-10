import { Component, inject, Input, signal } from '@angular/core';
import { RestApiService } from '../../services/rest-api.service';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-comments',
  styleUrl: './comments.css',
  templateUrl: './comments.html',
  imports: [MatCardModule, MatButtonModule, MatIconModule],
})
export class Comments {
  readonly restApiService = inject(RestApiService);

  comments = signal<any[]>([]);
  newComment = signal<string>('');
  currentPostId = signal<string>('');

  @Input() set postId(value: string | undefined) {
    if (!value) return;

    this.currentPostId.set(value);

    this.restApiService.listComments(value).subscribe({
      next: (data) => this.comments.set(data),
      error: (error) => console.error('Error cargando comentarios:', error)
    });
  }

  deleteComment(commentId: number): void {
    this.restApiService.deleteComment(commentId).subscribe({
      next: () => {
        this.comments.update(comments =>
          comments.filter(comment => comment.id !== commentId)
        );
      },
      error: (error) => console.error(error)
    });
  }

  updateComment(event: Event) {
    const input = event.target as HTMLInputElement;
    this.newComment.set(input.value);
  }

  onCreateComment() {
    console.log('crear comentario: ', this.newComment());

    this.restApiService.createComment(
      this.currentPostId(),
      this.newComment()
    ).subscribe({
      next: () => {
        this.restApiService.listComments(this.currentPostId()).subscribe({
          next: (data) => this.comments.set(data)
        });

        this.newComment.set('');
      },
      error: (error) => console.error(error)
    });
  }
}