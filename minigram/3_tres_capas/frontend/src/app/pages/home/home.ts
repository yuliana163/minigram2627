import { Component, inject, signal } from '@angular/core';
import { RestApiService } from '../../services/rest-api.service';
import { Post } from '../../components/post/post';

@Component({
  imports: [Post],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  restApiService = inject(RestApiService);
  posts = signal<any[]>([]);

  constructor() {
    if (this.restApiService.isLoggedIn()) {
      this.restApiService.listPosts().subscribe({
        next: (data) => this.posts.set(data),
        error: (error) => console.error(error)
      });
    }
  }

  removePost(id: number) {
    this.posts.update(posts => posts.filter(post => post.id !== id));
  }
}
