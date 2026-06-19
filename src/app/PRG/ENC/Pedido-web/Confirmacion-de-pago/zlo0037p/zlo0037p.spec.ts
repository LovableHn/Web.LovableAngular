import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0037p } from './zlo0037p';

describe('Zlo0037p', () => {
  let component: Zlo0037p;
  let fixture: ComponentFixture<Zlo0037p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0037p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0037p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
