import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'
import { Itemlista } from './itemlista'
import { NgClass } from "@angular/common";


@Component({
  selector: 'app-lista-compras',
  imports: [FormsModule, NgClass],
  templateUrl: './lista-compras.component.html',
  styleUrl: './lista-compras.component.scss'
})
export class ListaComprasComponent {

  item: string = '';
  lista: Itemlista[] = [];

  adicionarItem() {
    let itemLista = new Itemlista();
    itemLista.nome = this.item;
    itemLista.id = this.lista.length + 1;

    this.lista.push(itemLista);

    this.item = '';
  }

  riscarItem(itemLista: Itemlista){
    itemLista.comprado = !itemLista.comprado;
  }

  limparLista() {
    this.lista = [];
  }
}
