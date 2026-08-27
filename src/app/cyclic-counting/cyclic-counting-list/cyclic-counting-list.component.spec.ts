import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CyclicCountingListComponent } from './cyclic-counting-list.component';

describe('CyclicCountingListComponent', () => {
  let component: CyclicCountingListComponent;
  let fixture: ComponentFixture<CyclicCountingListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CyclicCountingListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CyclicCountingListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
