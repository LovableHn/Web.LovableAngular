import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0063p } from './zlo0063p';

describe('Zlo0063p', () => {
  let component: Zlo0063p;
  let fixture: ComponentFixture<Zlo0063p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0063p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0063p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
