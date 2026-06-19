import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0050p } from './zlo0050p';

describe('Zlo0050p', () => {
  let component: Zlo0050p;
  let fixture: ComponentFixture<Zlo0050p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0050p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0050p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
