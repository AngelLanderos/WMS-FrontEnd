import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReceiptPlanListComponent } from './receipt-plan-list.component';

describe('ReceiptPlanListComponent', () => {
  let component: ReceiptPlanListComponent;
  let fixture: ComponentFixture<ReceiptPlanListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ReceiptPlanListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReceiptPlanListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
