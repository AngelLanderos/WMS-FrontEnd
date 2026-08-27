import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PickingListComponent } from './picking-list/picking-list.component.js';
import { PickingDetailComponent } from './picking-detail/picking-detail.component.js';
import { NewPickingComponent } from './new-picking/new-picking.component.js';

const routes: Routes = [
  {
    path:"PickingList",
    component:PickingListComponent
  },{
    path:"PickingDetail",
    component:PickingDetailComponent
  },{
    path:"NewPicking",
    component:NewPickingComponent
  },{
    path:"",redirectTo:"PickingList",pathMatch:"full"
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PickingRoutingModule { }
