import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewASNInboundComponent } from './new-asn-inbound.component';

describe('NewASNInboundComponent', () => {
  let component: NewASNInboundComponent;
  let fixture: ComponentFixture<NewASNInboundComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NewASNInboundComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewASNInboundComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
