import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0029p } from './zlo0029p';

describe('Zlo0029p', () => {
  let component: Zlo0029p;
  let fixture: ComponentFixture<Zlo0029p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0029p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0029p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
