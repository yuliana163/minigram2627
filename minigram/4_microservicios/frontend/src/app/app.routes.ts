import { Routes, Router } from '@angular/router';
import { inject } from '@angular/core';
import { RestApiService } from './services/rest-api.service';
import { Login } from './pages/login/login';
import { Home } from './pages/home/home';
import { CreatePost } from './pages/create-post/create-post';
import { Register } from './pages/register/register';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'create-post', component: CreatePost, canActivate: [() => inject(RestApiService).isLoggedIn() || inject(Router).createUrlTree(['/login'])] },
  { path: 'createpost', redirectTo: 'create-post', pathMatch: 'full' }
];