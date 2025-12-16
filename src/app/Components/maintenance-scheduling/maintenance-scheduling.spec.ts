import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaintenanceScheduling } from './maintenance-scheduling';

describe('MaintenanceScheduling', () => {
  let component: MaintenanceScheduling;
  let fixture: ComponentFixture<MaintenanceScheduling>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MaintenanceScheduling]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MaintenanceScheduling);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
