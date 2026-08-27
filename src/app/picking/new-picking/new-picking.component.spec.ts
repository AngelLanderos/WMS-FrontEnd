import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewPickingComponent } from './new-picking.component';

describe('NewPickingComponent', () => {
  let component: NewPickingComponent;
  let fixture: ComponentFixture<NewPickingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NewPickingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewPickingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
