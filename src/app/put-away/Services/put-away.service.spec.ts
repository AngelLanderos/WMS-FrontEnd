import { TestBed } from '@angular/core/testing';

import { PutAwayService } from './put-away.service';

describe('PutAwayService', () => {
  let service: PutAwayService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PutAwayService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
