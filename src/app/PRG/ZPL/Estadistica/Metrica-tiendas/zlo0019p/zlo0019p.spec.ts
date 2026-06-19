import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0019p } from './zlo0019p';

describe('Zlo0019p', () => {
  let component: Zlo0019p;
  let fixture: ComponentFixture<Zlo0019p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0019p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0019p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
