import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpecialInventoryReportComponent } from './special-inventory-report.component';

describe('SpecialInventoryReportComponent', () => {
  let component: SpecialInventoryReportComponent;
  let fixture: ComponentFixture<SpecialInventoryReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SpecialInventoryReportComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SpecialInventoryReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
