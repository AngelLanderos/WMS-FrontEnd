import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PutAwayRoutingModule } from './put-away-routing.module';
import { PutAwayListComponent } from './put-away-list/put-away-list.component';
import { PutAwayDetailComponent } from './put-away-detail/put-away-detail.component';
import { NewPutAwayComponent } from './new-put-away/new-put-away.component';
import { SharedModule } from '../shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';


@NgModule({
  declarations: [
    PutAwayListComponent,
    PutAwayDetailComponent,
    NewPutAwayComponent
  ],
  imports: [
    CommonModule,
    PutAwayRoutingModule,
    SharedModule,
    ReactiveFormsModule,
    FormsModule,
    NgxPaginationModule
  ]
})
export class PutAwayModule { }
