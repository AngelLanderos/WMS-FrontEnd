import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { InventoryListComponent } from './inventory-list/inventory-list.component.js';
import { InventoryDetailComponent } from './inventory-detail/inventory-detail.component.js';
import { NewInventoryComponent } from './new-inventory/new-inventory.component.js';
import { SpecialInventoryReportComponent } from './special-inventory-report/special-inventory-report.component.js';

const routes: Routes = [
  {
    path:"InventoryList",
    component:InventoryListComponent
  },{
    path:"InventoryDetail",
    component:InventoryDetailComponent
  },{
    path:"SpecialInventoryReport",
    component:SpecialInventoryReportComponent
  },{
    path:"NewInventory",
    component:NewInventoryComponent
  },{
    path:"",redirectTo:"InventoryList",pathMatch:"full"
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class InventoryRoutingModule { }
