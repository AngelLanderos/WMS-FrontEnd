import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RequirementRoutingModule } from './requirement-routing.module';
import { RequirementListComponent } from './requirement-list/requirement-list.component';
import { RequirementDetailComponent } from './requirement-detail/requirement-detail.component';
import { NewRequirementComponent } from './new-requirement/new-requirement.component';
import { NgxPaginationModule } from 'ngx-pagination';
import { FormsModule } from '@angular/forms';
import { SharedModule } from '../shared/shared.module.js';


@NgModule({
  declarations: [
    RequirementListComponent,
    RequirementDetailComponent,
    NewRequirementComponent
  ],
  imports: [
    CommonModule,
    RequirementRoutingModule,
    NgxPaginationModule,
    FormsModule,
    SharedModule
  ]
})
export class RequirementModule { }
