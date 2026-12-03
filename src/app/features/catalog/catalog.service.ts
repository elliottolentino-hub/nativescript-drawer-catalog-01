import { Injectable } from '@angular/core';

export interface ItemCatalogo {
  id: number;
  titulo: string;
  descripcion: string;
}

@Injectable({
  providedIn: 'root',
})
export class CatalogService {
  private items: ItemCatalogo[] = [
    { id: 1, titulo: 'Módulo Inicial', descripcion: 'Primer elemento del catálogo' },
    { id: 2, titulo: 'Navegación Lateral', descripcion: 'Integrado con side drawer' },
    { id: 3, titulo: 'Estilos por Plataforma', descripcion: 'Soporte Android e iOS' },
  ];

  obtenerItems(): ItemCatalogo[] {
    return this.items;
  }

  obtenerItemPorId(id: number): ItemCatalogo | undefined {
    return this.items.find((item) => item.id === id);
  }
}
