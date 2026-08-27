import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CyclicCountingRoutingModule } from './cyclic-counting-routing.module';
import { CyclicCountingListComponent } from './cyclic-counting-list/cyclic-counting-list.component';
import { CyclicCountingDetailComponent } from './cyclic-counting-detail/cyclic-counting-detail.component';
import { NewCyclicCountingComponent } from './new-cyclic-counting/new-cyclic-counting.component';
import { SharedModule } from '../shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';


@NgModule({
  declarations: [
    CyclicCountingListComponent,
    CyclicCountingDetailComponent,
    NewCyclicCountingComponent
  ],
  imports: [
    CommonModule,
    CyclicCountingRoutingModule,
    SharedModule,
    ReactiveFormsModule,
    FormsModule,
    NgxPaginationModule
  ]
})
export class CyclicCountingModule { }
