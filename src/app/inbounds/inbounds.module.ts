import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { InboundsRoutingModule } from './inbounds-routing.module';
import { InboundListComponent } from './inbound-list/inbound-list.component';
import { SharedModule } from '../shared/shared.module';
import { InboundDetailComponent } from './inbound-detail/inbound-detail.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NewInboundComponent } from './new-inbound/new-inbound.component';
import { FilterPipe } from '../shared/Pipes/filter.pipe.js';
import { NgxPaginationModule } from 'ngx-pagination';
import { NewASNInboundComponent } from './new-asn-inbound/new-asn-inbound.component';
import { NewInboundOfPackagingMaterialsComponent } from './new-inbound-of-packaging-materials/new-inbound-of-packaging-materials.component';
import { NewInboundOfEmptyEquipmentComponent } from './new-inbound-of-empty-equipment/new-inbound-of-empty-equipment.component';
import { EditInboundsComponent } from './edit-inbounds/edit-inbounds.component';


@NgModule({
  declarations: [
    InboundListComponent,
    InboundDetailComponent,
    NewInboundComponent,
    NewASNInboundComponent,
    NewInboundOfPackagingMaterialsComponent,
    NewInboundOfEmptyEquipmentComponent,
    EditInboundsComponent
  ],
  imports: [
    CommonModule,
    InboundsRoutingModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule,
    NgxPaginationModule
  ]
})
export class InboundsModule { }
