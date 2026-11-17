import { Login } from './pages/login/login';
import { Home } from './pages/home/home';
export const routes = [
    { path: '', loadComponent: () => Home },
    { path: 'login', loadComponent: () => Login }
];
