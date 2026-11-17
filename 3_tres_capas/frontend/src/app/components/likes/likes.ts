import { Component, inject, input } from '@angular/core';
import { RestApiService } from '../../services/rest-api.service';

@Component({
  imports: [],
  selector: 'app-likes',
  styleUrl: './likes.css',
  templateUrl: './likes.html',
})
export class Likes {
  postId = input('');

  private readonly restApiService: RestApiService = inject(RestApiService);
  
}
