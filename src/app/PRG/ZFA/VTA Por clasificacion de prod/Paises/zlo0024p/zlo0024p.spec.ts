import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0024p } from './zlo0024p';

describe('Zlo0024p', () => {
  let component: Zlo0024p;
  let fixture: ComponentFixture<Zlo0024p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0024p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0024p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
