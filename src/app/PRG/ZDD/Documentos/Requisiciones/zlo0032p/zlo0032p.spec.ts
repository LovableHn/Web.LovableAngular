import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0032p } from './zlo0032p';

describe('Zlo0032p', () => {
  let component: Zlo0032p;
  let fixture: ComponentFixture<Zlo0032p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0032p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0032p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
