import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'Inbound',
    loadChildren: () =>
      import('./inbounds/inbounds.module').then((m) => m.InboundsModule),
  },
  {
    path: 'Login',
    loadChildren: () =>
      import('./Login/login.module').then((m) => m.LoginModule),
  },
  {
    path: 'Customer',
    loadChildren: () =>
      import('./customer/customer.module').then((m) => m.CustomerModule),
  },
  {
    path: 'Warehouse',
    loadChildren: () =>
      import('./warehouse/warehouse.module').then((m) => m.WarehouseModule),
  },
  {
    path: 'Catalog',
    loadChildren: () =>
      import('./catalog/catalog.module').then((m) => m.CatalogModule),
  },
  {
    path: 'User',
    loadChildren: () => import('./user/user.module').then((m) => m.UserModule),
  },
  {
    path: 'Home',
    loadChildren: () => import('./home/home.module').then((m) => m.HomeModule),
  },
  {
    path: 'Inventory',
    loadChildren: () =>
      import('./Inventory/inventory.module').then((m) => m.InventoryModule),
  },
  {
    path: 'Requirement',
    loadChildren: () =>
      import('./requirement/requirement.module').then(
        (m) => m.RequirementModule,
      ),
  },
  {
    path: 'Picking',
    loadChildren: () =>
      import('./picking/picking.module.js').then((m) => m.PickingModule),
  },
  {
    path: 'Inspection',
    loadChildren: () =>
      import('./inspection/inspection.module.js').then(
        (m) => m.InspectionModule,
      ),
  },
  {
    path: 'Outbound',
    loadChildren: () =>
      import('./outbound/outbound.module.js').then((m) => m.OutboundModule),
  },
  {
    path: 'ShipmentPlan',
    loadChildren: () =>
      import('./shipment-plan/shipment-plan.module').then(
        (m) => m.ShipmentPlanModule,
      ),
  },
  {
    path: 'ReceiptPlan',
    loadChildren: () =>
      import('./receipt-plan/receipt-plan.module').then(
        (m) => m.ReceiptPlanModule,
      ),
  },
  {
    path: 'PutAway',
    loadChildren: () =>
      import('./put-away/put-away.module').then((m) => m.PutAwayModule),
  },
  {
    path: 'CyclicCounting',
    loadChildren: () =>
      import('./cyclic-counting/cyclic-counting.module').then(
        (m) => m.CyclicCountingModule,
      ),
  },
  {
    path: '**',
    redirectTo: 'Login',
    pathMatch: 'full',
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
