import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink],
  template: `
    <h1>Página de Login</h1>
    <p>Ingresa tus datos</p>
    <button routerLink="/">Volver al Home</button>
  `
})
export class Login {}
