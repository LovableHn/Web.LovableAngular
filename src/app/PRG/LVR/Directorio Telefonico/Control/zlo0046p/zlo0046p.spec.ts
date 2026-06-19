import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0046p } from './zlo0046p';

describe('Zlo0046p', () => {
  let component: Zlo0046p;
  let fixture: ComponentFixture<Zlo0046p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0046p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0046p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
