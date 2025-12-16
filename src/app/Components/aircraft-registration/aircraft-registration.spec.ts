import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AircraftRegistration } from './aircraft-registration';

describe('AircraftRegistration', () => {
  let component: AircraftRegistration;
  let fixture: ComponentFixture<AircraftRegistration>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AircraftRegistration]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AircraftRegistration);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
