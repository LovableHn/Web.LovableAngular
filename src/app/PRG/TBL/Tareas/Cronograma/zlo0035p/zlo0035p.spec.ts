import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0035p } from './zlo0035p';

describe('Zlo0035p', () => {
  let component: Zlo0035p;
  let fixture: ComponentFixture<Zlo0035p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0035p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0035p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
