import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { NavBarComponent } from './nav-bar/nav-bar.component';
import { RouterModule } from '@angular/router';
import { FilterPipe } from './Pipes/filter.pipe';


@NgModule({
  declarations: [
    NavBarComponent,
    FilterPipe
  ],
  imports: [
    CommonModule,
    RouterModule
  ],
  exports: [
    NavBarComponent,
    FilterPipe
  ]
})
export class SharedModule { }
