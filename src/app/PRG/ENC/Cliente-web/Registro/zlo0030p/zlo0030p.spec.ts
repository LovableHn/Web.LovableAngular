import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0030p } from './zlo0030p';

describe('Zlo0030p', () => {
  let component: Zlo0030p;
  let fixture: ComponentFixture<Zlo0030p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0030p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0030p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
