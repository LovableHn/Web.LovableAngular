import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0036p } from './zlo0036p';

describe('Zlo0036p', () => {
  let component: Zlo0036p;
  let fixture: ComponentFixture<Zlo0036p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0036p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0036p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
