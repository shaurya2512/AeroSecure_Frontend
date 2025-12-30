import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllAnalysis } from './all-analysis';

describe('AllAnalysis', () => {
  let component: AllAnalysis;
  let fixture: ComponentFixture<AllAnalysis>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllAnalysis]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllAnalysis);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
