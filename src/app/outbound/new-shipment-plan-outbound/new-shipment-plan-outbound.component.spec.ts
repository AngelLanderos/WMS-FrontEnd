import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewShipmentPlanOutboundComponent } from './new-shipment-plan-outbound.component';

describe('NewShipmentPlanOutboundComponent', () => {
  let component: NewShipmentPlanOutboundComponent;
  let fixture: ComponentFixture<NewShipmentPlanOutboundComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NewShipmentPlanOutboundComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewShipmentPlanOutboundComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
