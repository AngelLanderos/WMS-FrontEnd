import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ShipmentPlanListComponent } from './shipment-plan-list/shipment-plan-list.component';
import { ShipmentPlanDetailComponent } from './shipment-plan-detail/shipment-plan-detail.component';
import { NewShipmentPlanComponent } from './new-shipment-plan/new-shipment-plan.component';
import { ShipmentPlanUpdateComponent } from './shipment-plan-update/shipment-plan-update.component';

const routes: Routes = [
  {
    path:"ShipmentPlanList",
    component:ShipmentPlanListComponent
  },{
    path:"ShipmentPlanDetail",
    component:ShipmentPlanDetailComponent
  },{
    path:"ShipmentPlanUpdate",
    component:ShipmentPlanUpdateComponent
  },{
    path:"NewShipmentPlan",
    component:NewShipmentPlanComponent
  },{
    path:"",redirectTo:"ShipmentPlanList",pathMatch:"full"
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ShipmentPlanRoutingModule { }
