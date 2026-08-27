import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OutboundListComponent } from './outbound-list/outbound-list.component.js';
import { OutboundDetailComponent } from './outbound-detail/outbound-detail.component.js';
import { NewOutboundComponent } from './new-outbound/new-outbound.component.js';
import { NewShipmentPlanOutboundComponent } from './new-shipment-plan-outbound/new-shipment-plan-outbound.component.js';

const routes: Routes = [
  {
    path:"OutboundList",
    component:OutboundListComponent
  },{
    path:"OutboundDetail",
    component:OutboundDetailComponent
  },{
    path:"NewOutbound",
    component:NewOutboundComponent
  },{
    path:"NewShipmentPlanOutbound",
    component:NewShipmentPlanOutboundComponent
  },{
    path:"",redirectTo:"OutboundList",pathMatch:"full"
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OutboundRoutingModule { }
