import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CyclicCountingDetailComponent } from './cyclic-counting-detail.component';

describe('CyclicCountingDetailComponent', () => {
  let component: CyclicCountingDetailComponent;
  let fixture: ComponentFixture<CyclicCountingDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CyclicCountingDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CyclicCountingDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
