import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OutboundRoutingModule } from './outbound-routing.module';
import { OutboundListComponent } from './outbound-list/outbound-list.component';
import { OutboundDetailComponent } from './outbound-detail/outbound-detail.component';
import { NewOutboundComponent } from './new-outbound/new-outbound.component';
import { NgxPaginationModule } from 'ngx-pagination';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '../shared/shared.module.js';
import { NewShipmentPlanOutboundComponent } from './new-shipment-plan-outbound/new-shipment-plan-outbound.component';


@NgModule({
  declarations: [
    OutboundListComponent,
    OutboundDetailComponent,
    NewOutboundComponent,
    NewShipmentPlanOutboundComponent
  ],
  imports: [
    CommonModule,
    OutboundRoutingModule,
    NgxPaginationModule,
    FormsModule,
    ReactiveFormsModule,
    SharedModule
  ]
})
export class OutboundModule { }
