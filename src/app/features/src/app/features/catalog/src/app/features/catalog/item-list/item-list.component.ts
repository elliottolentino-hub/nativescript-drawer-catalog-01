import { Component, OnInit } from '@angular/core';
import { isAndroid } from '@nativescript/core';
import { CatalogService, ItemCatalogo } from '../catalog.service';

@Component({
  selector: 'ns-item-list',
  templateUrl: './item-list.component.html',
  styleUrls: ['./item-list.component.css'],
})
export class ItemListComponent implements OnInit {
  items: ItemCatalogo[] = [];
  etiquetaAndroid = '';

  constructor(private catalogService: CatalogService) {}

  ngOnInit(): void {
    this.items = this.catalogService.obtenerItems();

    if (isAndroid) {
      this.etiquetaAndroid = 'Dispositivo Android detectado';
    }
  }
}
