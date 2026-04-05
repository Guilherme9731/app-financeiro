import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false
})
export class LoginPage {

  nome: string = '';
  senha: string = '';

  constructor(private router: Router) {}

  avancar() {
    this.router.navigate(['/menu']);
  }
}

