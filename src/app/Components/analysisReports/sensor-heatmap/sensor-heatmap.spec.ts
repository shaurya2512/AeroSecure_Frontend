import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SensorHeatmap } from './sensor-heatmap';

describe('SensorHeatmap', () => {
  let component: SensorHeatmap;
  let fixture: ComponentFixture<SensorHeatmap>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SensorHeatmap]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SensorHeatmap);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
