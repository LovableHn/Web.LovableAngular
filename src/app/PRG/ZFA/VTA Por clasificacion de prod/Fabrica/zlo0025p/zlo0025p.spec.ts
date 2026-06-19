import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0025p } from './zlo0025p';

describe('Zlo0025p', () => {
  let component: Zlo0025p;
  let fixture: ComponentFixture<Zlo0025p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0025p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0025p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
