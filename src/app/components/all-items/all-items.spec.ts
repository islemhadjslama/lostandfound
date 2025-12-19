import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllItems } from './all-items';

describe('AllItems', () => {
  let component: AllItems;
  let fixture: ComponentFixture<AllItems>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllItems]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllItems);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
