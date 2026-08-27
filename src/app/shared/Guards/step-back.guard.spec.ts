import { TestBed } from '@angular/core/testing';
import { CanDeactivateFn } from '@angular/router';

import { stepBackGuard } from './step-back.guard';

describe('stepBackGuard', () => {
  const executeGuard: CanDeactivateFn<unknown> = (...guardParameters) => 
      TestBed.runInInjectionContext(() => stepBackGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
