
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
    error = signal('');

    constructor() {
        if (this.restApiService.isLoggedIn()) this.cargarPosts();
    }

    cargarPosts() {
        this.restApiService.listPost().subscribe({
            next: (posts) => this.posts.set(posts),
            error: (err) => {
                if (err.status === 401) {
                    this.restApiService.logout();
                } else {
                    this.error.set('No se han podido cargar los posts. Comprueba que Docker está iniciado.');
                }
            }
        });
    }

    eliminarPost(id: number) {
        this.posts.update(posts => posts.filter(post => Number(post.id) !== id));
    }
}
