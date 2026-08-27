import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewOutboundComponent } from './new-outbound.component';

describe('NewOutboundComponent', () => {
  let component: NewOutboundComponent;
  let fixture: ComponentFixture<NewOutboundComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NewOutboundComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewOutboundComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
