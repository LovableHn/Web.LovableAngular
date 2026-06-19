import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0007p } from './zlo0007p';

describe('Zlo0007p', () => {
  let component: Zlo0007p;
  let fixture: ComponentFixture<Zlo0007p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0007p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0007p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
