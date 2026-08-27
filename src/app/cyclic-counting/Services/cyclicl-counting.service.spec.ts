import { TestBed } from '@angular/core/testing';

import { CycliclCountingService } from './cyclicl-counting.service';

describe('CycliclCountingService', () => {
  let service: CycliclCountingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CycliclCountingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
