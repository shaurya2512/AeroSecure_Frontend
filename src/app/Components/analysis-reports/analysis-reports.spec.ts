import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnalysisReports } from './analysis-reports';

describe('AnalysisReports', () => {
  let component: AnalysisReports;
  let fixture: ComponentFixture<AnalysisReports>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnalysisReports]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AnalysisReports);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
