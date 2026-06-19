import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0022p } from './zlo0022p';

describe('Zlo0022p', () => {
  let component: Zlo0022p;
  let fixture: ComponentFixture<Zlo0022p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0022p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0022p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
