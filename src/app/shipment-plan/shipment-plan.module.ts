import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ShipmentPlanRoutingModule } from './shipment-plan-routing.module';
import { ShipmentPlanListComponent } from './shipment-plan-list/shipment-plan-list.component';
import { ShipmentPlanDetailComponent } from './shipment-plan-detail/shipment-plan-detail.component';
import { NewShipmentPlanComponent } from './new-shipment-plan/new-shipment-plan.component';
import { SharedModule } from '../shared/shared.module';
import { NgxPaginationModule } from 'ngx-pagination';
import { FormsModule } from '@angular/forms';
import { ShipmentPlanUpdateComponent } from './shipment-plan-update/shipment-plan-update.component';


@NgModule({
  declarations: [
    ShipmentPlanListComponent,
    ShipmentPlanDetailComponent,
    NewShipmentPlanComponent,
    ShipmentPlanUpdateComponent
  ],
  imports: [
    CommonModule,
    ShipmentPlanRoutingModule,
    SharedModule,
    NgxPaginationModule,
    FormsModule
  ]
})
export class ShipmentPlanModule { }
