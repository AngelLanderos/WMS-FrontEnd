import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewShipmentPlanComponent } from './new-shipment-plan.component';

describe('NewShipmentPlanComponent', () => {
  let component: NewShipmentPlanComponent;
  let fixture: ComponentFixture<NewShipmentPlanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NewShipmentPlanComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewShipmentPlanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
