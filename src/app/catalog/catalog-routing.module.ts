import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CatalogListComponent } from './catalog-list/catalog-list.component';
import { CatalogDetailComponent } from './catalog-detail/catalog-detail.component';
import { NewCatalogComponent } from './new-catalog/new-catalog.component';

const routes: Routes = [
  {
    path:"CatalogList",
    component:CatalogListComponent
  },{
    path:"CatalogDetail",
    component:CatalogDetailComponent
  },{
    path:"NewCatalog",
    component:NewCatalogComponent
  },{
    path:"", redirectTo:"CatalogList", pathMatch:"full"
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CatalogRoutingModule { }
