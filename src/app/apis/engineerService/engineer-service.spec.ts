import { TestBed } from '@angular/core/testing';

import { EngineerService } from './engineer-service';

describe('MaintenanceService', () => {
  let service: EngineerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EngineerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
