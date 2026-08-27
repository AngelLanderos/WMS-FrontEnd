import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { InboundListComponent } from './inbound-list/inbound-list.component';
import { InboundDetailComponent } from './inbound-detail/inbound-detail.component';
import { NewInboundComponent } from './new-inbound/new-inbound.component.js';
import { NewASNInboundComponent } from './new-asn-inbound/new-asn-inbound.component';
import { NewInboundOfPackagingMaterialsComponent } from './new-inbound-of-packaging-materials/new-inbound-of-packaging-materials.component';
import { NewInboundOfEmptyEquipmentComponent } from './new-inbound-of-empty-equipment/new-inbound-of-empty-equipment.component';
import { EditInboundsComponent } from './edit-inbounds/edit-inbounds.component';

const routes: Routes = [
  {
    path:"InboundList",
    component:InboundListComponent
  },{
    path:"InboundDetail",
    component:InboundDetailComponent
  },{
    path:"EditInbound",
    component:EditInboundsComponent
  },{
    path:"NewInbound",
    component:NewInboundComponent
  },{
    path:"NewInboundOfPackagingMaterials",
    component:NewInboundOfPackagingMaterialsComponent
  },{
    path:"NewInboundOfEmptyEquipment",
    component:NewInboundOfEmptyEquipmentComponent
  },{
    path:"NewASNInbound",
    component:NewASNInboundComponent
  },{
    path:'',redirectTo:'InboundList',pathMatch:'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class InboundsRoutingModule { }
