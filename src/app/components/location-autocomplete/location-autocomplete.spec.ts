import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LocationAutocomplete } from './location-autocomplete';

describe('LocationAutocomplete', () => {
  let component: LocationAutocomplete;
  let fixture: ComponentFixture<LocationAutocomplete>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LocationAutocomplete]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LocationAutocomplete);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
