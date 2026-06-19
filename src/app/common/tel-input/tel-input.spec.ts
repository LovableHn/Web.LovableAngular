import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TelInput } from './tel-input';

describe('TelInput', () => {
  let component: TelInput;
  let fixture: ComponentFixture<TelInput>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TelInput]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TelInput);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
