import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewCatalogComponent } from './new-catalog.component';

describe('NewCatalogComponent', () => {
  let component: NewCatalogComponent;
  let fixture: ComponentFixture<NewCatalogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NewCatalogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewCatalogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
