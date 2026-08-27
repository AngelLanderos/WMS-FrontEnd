import { TestBed } from '@angular/core/testing';

import { ShipmentPlanService } from './shipment-plan.service';

describe('ShipmentPlanService', () => {
  let service: ShipmentPlanService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ShipmentPlanService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
