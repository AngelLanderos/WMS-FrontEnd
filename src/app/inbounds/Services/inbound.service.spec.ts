import { TestBed } from '@angular/core/testing';

import { InboundService } from './inbound.service';

describe('InboundService', () => {
  let service: InboundService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(InboundService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
