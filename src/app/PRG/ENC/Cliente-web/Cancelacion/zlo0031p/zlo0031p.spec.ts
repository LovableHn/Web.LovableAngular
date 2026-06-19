import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0031p } from './zlo0031p';

describe('Zlo0031p', () => {
  let component: Zlo0031p;
  let fixture: ComponentFixture<Zlo0031p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0031p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0031p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
