import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComplianceSafetyaudits } from './compliance-safetyaudits';

describe('ComplianceSafetyaudits', () => {
  let component: ComplianceSafetyaudits;
  let fixture: ComponentFixture<ComplianceSafetyaudits>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComplianceSafetyaudits]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComplianceSafetyaudits);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
