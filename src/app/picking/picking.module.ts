import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PickingRoutingModule } from './picking-routing.module';
import { PickingListComponent } from './picking-list/picking-list.component';
import { PickingDetailComponent } from './picking-detail/picking-detail.component';
import { NewPickingComponent } from './new-picking/new-picking.component';
import { NgxPaginationModule } from 'ngx-pagination';
import { SharedModule } from '../shared/shared.module.js';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    PickingListComponent,
    PickingDetailComponent,
    NewPickingComponent
  ],
  imports: [
    CommonModule,
    PickingRoutingModule,
    NgxPaginationModule,
    SharedModule,
    ReactiveFormsModule,
    FormsModule
  ]
})
export class PickingModule { }
