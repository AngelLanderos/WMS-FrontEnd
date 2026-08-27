import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShipmentPlanListComponent } from './shipment-plan-list.component';

describe('ShipmentPlanListComponent', () => {
  let component: ShipmentPlanListComponent;
  let fixture: ComponentFixture<ShipmentPlanListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ShipmentPlanListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShipmentPlanListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
