import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewCyclicCountingComponent } from './new-cyclic-counting.component';

describe('NewCyclicCountingComponent', () => {
  let component: NewCyclicCountingComponent;
  let fixture: ComponentFixture<NewCyclicCountingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NewCyclicCountingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewCyclicCountingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
