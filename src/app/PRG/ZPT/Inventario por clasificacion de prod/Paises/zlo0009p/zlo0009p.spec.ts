import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0009p } from './zlo0009p';

describe('Zlo0009p', () => {
  let component: Zlo0009p;
  let fixture: ComponentFixture<Zlo0009p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0009p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0009p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
