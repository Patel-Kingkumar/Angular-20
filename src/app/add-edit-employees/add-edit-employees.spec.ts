import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditEmployees } from './add-edit-employees';

describe('AddEditEmployees', () => {
  let component: AddEditEmployees;
  let fixture: ComponentFixture<AddEditEmployees>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddEditEmployees]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddEditEmployees);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
