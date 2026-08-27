import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShipmentPlanDetailComponent } from './shipment-plan-detail.component';

describe('ShipmentPlanDetailComponent', () => {
  let component: ShipmentPlanDetailComponent;
  let fixture: ComponentFixture<ShipmentPlanDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ShipmentPlanDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShipmentPlanDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
