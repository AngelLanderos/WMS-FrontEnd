import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WarehouseListComponent } from './warehouse-list/warehouse-list.component';
import { WarehouseDetailComponent } from './warehouse-detail/warehouse-detail.component';
import { NewWarehouseComponent } from './new-warehouse/new-warehouse.component';

const routes: Routes = [
  {
    path:"WarehouseList",
    component:WarehouseListComponent
  },{
    path:"WarehouseDetail",
    component:WarehouseDetailComponent
  },{
    path:"NewWarehouse",
    component:NewWarehouseComponent
  },{
    path:"",
    redirectTo:"WarehouseList",
    pathMatch:"full"
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class WarehouseRoutingModule { }
