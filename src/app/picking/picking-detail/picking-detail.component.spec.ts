import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PickingDetailComponent } from './picking-detail.component';

describe('PickingDetailComponent', () => {
  let component: PickingDetailComponent;
  let fixture: ComponentFixture<PickingDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PickingDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PickingDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
