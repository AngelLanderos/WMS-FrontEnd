import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewInboundOfEmptyEquipmentComponent } from './new-inbound-of-empty-equipment.component';

describe('NewInboundOfEmptyEquipmentComponent', () => {
  let component: NewInboundOfEmptyEquipmentComponent;
  let fixture: ComponentFixture<NewInboundOfEmptyEquipmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NewInboundOfEmptyEquipmentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewInboundOfEmptyEquipmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
