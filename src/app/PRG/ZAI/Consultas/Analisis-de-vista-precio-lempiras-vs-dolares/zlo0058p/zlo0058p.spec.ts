import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0058p } from './zlo0058p';

describe('Zlo0058p', () => {
  let component: Zlo0058p;
  let fixture: ComponentFixture<Zlo0058p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0058p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0058p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
