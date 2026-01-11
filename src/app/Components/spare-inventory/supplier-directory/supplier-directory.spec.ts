import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SupplierDirectory } from './supplier-directory';

describe('SupplierDirectory', () => {
  let component: SupplierDirectory;
  let fixture: ComponentFixture<SupplierDirectory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SupplierDirectory]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SupplierDirectory);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
