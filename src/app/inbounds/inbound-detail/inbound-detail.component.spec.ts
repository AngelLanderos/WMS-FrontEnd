import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InboundDetailComponent } from './inbound-detail.component';

describe('InboundDetailComponent', () => {
  let component: InboundDetailComponent;
  let fixture: ComponentFixture<InboundDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [InboundDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InboundDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
