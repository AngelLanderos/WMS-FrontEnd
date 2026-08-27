import { TestBed } from '@angular/core/testing';

import { ReceiptPlanService } from './receipt-plan.service';

describe('ReceiptPlanService', () => {
  let service: ReceiptPlanService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ReceiptPlanService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
