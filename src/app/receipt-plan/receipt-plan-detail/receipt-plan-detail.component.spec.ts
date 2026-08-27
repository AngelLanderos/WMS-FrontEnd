import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReceiptPlanDetailComponent } from './receipt-plan-detail.component';

describe('ReceiptPlanDetailComponent', () => {
  let component: ReceiptPlanDetailComponent;
  let fixture: ComponentFixture<ReceiptPlanDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ReceiptPlanDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReceiptPlanDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
