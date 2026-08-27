import { inject, Injectable } from '@angular/core';
import { CanDeactivateFn, Router, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';

export interface CanComponenetDeactive {
  canDeactivate: () => Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree;
}

export const stepBackGuard: CanDeactivateFn<unknown> = (component, currentRoute, currentState, nextState) => {
  
  return true;
};
