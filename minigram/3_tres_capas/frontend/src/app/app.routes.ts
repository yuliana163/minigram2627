import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Home } from './pages/home/home';
import { CreatePost } from './pages/create-post/create-post';

export const routes: Routes = [
    { path: '', pathMatch: 'full', loadComponent: () => Home},
    { path: 'login', pathMatch: 'full', loadComponent: () => Login },
    { path: 'createpost', pathMatch: 'full', loadComponent: () => CreatePost }
];
