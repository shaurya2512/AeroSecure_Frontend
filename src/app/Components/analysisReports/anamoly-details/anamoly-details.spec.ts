import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnamolyDetails } from './anamoly-details';

describe('AnamolyDetails', () => {
  let component: AnamolyDetails;
  let fixture: ComponentFixture<AnamolyDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnamolyDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AnamolyDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
