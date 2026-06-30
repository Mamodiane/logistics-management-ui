import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminPendingDriversComponent } from './admin-pending-drivers.component';

describe('AdminPendingDriversComponent', () => {
  let component: AdminPendingDriversComponent;
  let fixture: ComponentFixture<AdminPendingDriversComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminPendingDriversComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminPendingDriversComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
