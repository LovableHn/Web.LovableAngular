import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0006p } from './zlo0006p';

describe('Zlo0006p', () => {
  let component: Zlo0006p;
  let fixture: ComponentFixture<Zlo0006p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0006p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0006p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
