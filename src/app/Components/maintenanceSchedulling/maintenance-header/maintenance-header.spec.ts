import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaintenanceHeader } from './maintenance-header';

describe('MaintenanceHeader', () => {
  let component: MaintenanceHeader;
  let fixture: ComponentFixture<MaintenanceHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MaintenanceHeader]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MaintenanceHeader);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
