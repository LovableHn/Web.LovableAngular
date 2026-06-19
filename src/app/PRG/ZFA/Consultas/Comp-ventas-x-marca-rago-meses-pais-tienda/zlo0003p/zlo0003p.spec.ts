import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0003p } from './zlo0003p';

describe('Zlo0003p', () => {
  let component: Zlo0003p;
  let fixture: ComponentFixture<Zlo0003p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0003p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0003p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
