import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminAddressRequestsComponent } from './admin-address-requests.component';

describe('AdminAddressRequestsComponent', () => {
  let component: AdminAddressRequestsComponent;
  let fixture: ComponentFixture<AdminAddressRequestsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminAddressRequestsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminAddressRequestsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
