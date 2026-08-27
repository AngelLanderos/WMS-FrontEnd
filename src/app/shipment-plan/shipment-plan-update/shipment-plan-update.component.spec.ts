import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShipmentPlanUpdateComponent } from './shipment-plan-update.component';

describe('ShipmentPlanUpdateComponent', () => {
  let component: ShipmentPlanUpdateComponent;
  let fixture: ComponentFixture<ShipmentPlanUpdateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ShipmentPlanUpdateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShipmentPlanUpdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
