import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Login } from './components/login/login';
import { QuienSoy } from './components/quien-soy/quien-soy';
import { TATETI } from './components/tateti/tateti';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', component: Login },
  { path: 'quien-soy', component: QuienSoy },
  { path: 'tateti', component: TATETI}
];

