import { Component, input, output, inject, signal, effect } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Timestamp } from 'rxjs';
import { Comments } from '../comments/comments';
import { RestApiService } from '../../services/rest-api.service';


type DataPost = {
    id: number;
    username: string;
    caption: string;
    image_filename: string;
    created_at: Timestamp<string>;
    avatar_filename: string;
}

@Component({
  imports: [MatCardModule, MatButtonModule, MatIconModule, Comments],
  selector: 'app-post',
  styleUrl: './post.css',
  templateUrl: './post.html',
})
export class Post {
    post = input<DataPost | undefined>()
    postDeleted = output<number>();
    deletingPost = signal(false);

    restApiService = inject(RestApiService);
    likes = signal<number>(0);
    liked = signal(false);
    loadingLike = signal(false);

constructor() {
    effect(() => {
        const id = this.post()?.id;

        if (id) {
            this.restApiService.countLikes(id).subscribe({
                next: (data) => this.likes.set(Number(data.count)),
                error: (error) => console.error(error)
            });
            this.restApiService.doILike(id).subscribe({
                next: (data) => this.liked.set(data === 'true'),
                error: (error) => console.error(error)
            });
        }
    });
}
    toggleLike() {
        const id = this.post()?.id;
        if (!id || this.loadingLike()) return;
        this.loadingLike.set(true);
        this.restApiService.switchLike(id).subscribe({
            next: (data) => {
                this.liked.set(data === 'Like');
                this.restApiService.countLikes(id).subscribe({
                    next: (result) => {
                        this.likes.set(Number(result.count));
                        this.loadingLike.set(false);
                    },
                    error: (error) => {
                        console.error(error);
                        this.loadingLike.set(false);
                    }
                });
            },
            error: (error) => {
                console.error(error);
                this.loadingLike.set(false);
            }
        });
    }

    deletePost() {
        const id = this.post()?.id;
        if (!id || this.deletingPost()) return;
        if (!confirm('¿Seguro que quieres eliminar esta publicación?')) return;
        this.deletingPost.set(true);
        this.restApiService.deletePost(id).subscribe({
            next: () => {
                this.postDeleted.emit(id);
                this.deletingPost.set(false);
            },
            error: (error) => {
                console.error(error);
                this.deletingPost.set(false);
            }
        });
    }

}
