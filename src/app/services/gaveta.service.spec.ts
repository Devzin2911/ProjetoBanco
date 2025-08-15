import { TestBed } from '@angular/core/testing';

import { GavetaService } from './gaveta.service';

describe('GavetaService', () => {
  let service: GavetaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GavetaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
