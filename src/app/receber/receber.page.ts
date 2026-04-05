import { Component } from '@angular/core';

@Component({
  selector: 'app-receber',
  templateUrl: './receber.page.html',
  styleUrls: ['./receber.page.scss'],
  standalone: false
})
export class ReceberPage {

  cliente = '';
  valor = '';

  lista: any[] = [];

  adicionar() {
    this.lista.unshift({
      cliente: this.cliente,
      valor: this.valor
    });

    this.cliente = '';
    this.valor = '';
  }

  excluir(i: number) {
    this.lista.splice(i, 1);
  }
}
