import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewInboundComponent } from './new-inbound.component';

describe('NewInboundComponent', () => {
  let component: NewInboundComponent;
  let fixture: ComponentFixture<NewInboundComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NewInboundComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewInboundComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
