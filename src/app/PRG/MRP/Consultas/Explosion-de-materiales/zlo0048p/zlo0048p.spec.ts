import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0048p } from './zlo0048p';

describe('Zlo0048p', () => {
  let component: Zlo0048p;
  let fixture: ComponentFixture<Zlo0048p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0048p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0048p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
