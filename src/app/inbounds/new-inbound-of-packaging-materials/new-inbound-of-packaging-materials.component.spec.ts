import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewInboundOfPackagingMaterialsComponent } from './new-inbound-of-packaging-materials.component';

describe('NewInboundOfPackagingMaterialsComponent', () => {
  let component: NewInboundOfPackagingMaterialsComponent;
  let fixture: ComponentFixture<NewInboundOfPackagingMaterialsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NewInboundOfPackagingMaterialsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewInboundOfPackagingMaterialsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
