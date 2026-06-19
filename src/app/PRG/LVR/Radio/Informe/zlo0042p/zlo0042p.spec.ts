import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0042p } from './zlo0042p';

describe('Zlo0042p', () => {
  let component: Zlo0042p;
  let fixture: ComponentFixture<Zlo0042p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0042p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0042p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
