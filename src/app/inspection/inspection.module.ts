import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { InspectionRoutingModule } from './inspection-routing.module';
import { NewInspectionComponent } from './new-inspection/new-inspection.component';
import { InspectionDetailComponent } from './inspection-detail/inspection-detail.component';
import { InspectionListComponent } from './inspection-list/inspection-list.component';
import { SharedModule } from '../shared/shared.module';
import { NgxPaginationModule } from 'ngx-pagination';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    NewInspectionComponent,
    InspectionDetailComponent,
    InspectionListComponent
  ],
  imports: [
    CommonModule,
    InspectionRoutingModule,
    SharedModule,
    NgxPaginationModule,
    ReactiveFormsModule,
    FormsModule
  ]
})
export class InspectionModule { }
