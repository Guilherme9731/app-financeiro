import { Component } from '@angular/core';

@Component({
  selector: 'app-pagar',
  templateUrl: './pagar.page.html',
  styleUrls: ['./pagar.page.scss'],
  standalone: false
})
export class PagarPage {

  fornecedor = '';
  valor = '';

  lista: any[] = [];

  adicionar() {
    this.lista.unshift({
      fornecedor: this.fornecedor,
      valor: this.valor
    });

    this.fornecedor = '';
    this.valor = '';
  }

  excluir(i: number) {
    this.lista.splice(i, 1);
  }
}

