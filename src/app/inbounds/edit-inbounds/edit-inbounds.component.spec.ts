import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditInboundsComponent } from './edit-inbounds.component';

describe('EditInboundsComponent', () => {
  let component: EditInboundsComponent;
  let fixture: ComponentFixture<EditInboundsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EditInboundsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditInboundsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
