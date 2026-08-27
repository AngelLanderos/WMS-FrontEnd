import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewPutAwayComponent } from './new-put-away.component';

describe('NewPutAwayComponent', () => {
  let component: NewPutAwayComponent;
  let fixture: ComponentFixture<NewPutAwayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NewPutAwayComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewPutAwayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
