import { Component, inject } from '@angular/core';
import { RestApiService } from '../../services/rest-api.service';
import { Post } from '../../components/post/post';
import { toSignal } from '@angular/core/rxjs-interop';
import { of } from 'rxjs';

@Component({
  imports: [Post],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  restApiService = inject(RestApiService);
  posts = toSignal(this.restApiService.isLoggedIn()
    ? this.restApiService.listPosts()
    : of([]), { initialValue: [] });
}
