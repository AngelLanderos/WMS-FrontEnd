import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewReceiptPlanComponent } from './new-receipt-plan.component';

describe('NewReceiptPlanComponent', () => {
  let component: NewReceiptPlanComponent;
  let fixture: ComponentFixture<NewReceiptPlanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NewReceiptPlanComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewReceiptPlanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
