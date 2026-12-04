import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptCommonModule } from '@nativescript/angular';
import { CatalogRoutingModule } from './catalog-routing.module';
import { CatalogService } from './catalog.service';
import { ItemListComponent } from './item-list/item-list.component';
import { ItemDetailComponent } from './item-detail/item-detail.component';

@NgModule({
  imports: [
    NativeScriptCommonModule,
    CatalogRoutingModule,
  ],
  declarations: [
    ItemListComponent,
    ItemDetailComponent,
  ],
  providers: [
    CatalogService,
  ],
  schemas: [NO_ERRORS_SCHEMA],
})
export class CatalogModule {}
