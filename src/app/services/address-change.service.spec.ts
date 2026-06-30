import { TestBed } from '@angular/core/testing';

import { AddressChangeService } from './address-change.service';

describe('AddressChangeService', () => {
  let service: AddressChangeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AddressChangeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
