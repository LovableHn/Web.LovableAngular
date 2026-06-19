import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0015p } from './zlo0015p';

describe('Zlo0015p', () => {
  let component: Zlo0015p;
  let fixture: ComponentFixture<Zlo0015p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0015p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0015p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
