import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AutomatedProcurement } from './automated-procurement';

describe('AutomatedProcurement', () => {
  let component: AutomatedProcurement;
  let fixture: ComponentFixture<AutomatedProcurement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AutomatedProcurement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AutomatedProcurement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
