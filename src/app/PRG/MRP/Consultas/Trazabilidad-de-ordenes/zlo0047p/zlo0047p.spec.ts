import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0047p } from './zlo0047p';

describe('Zlo0047p', () => {
  let component: Zlo0047p;
  let fixture: ComponentFixture<Zlo0047p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0047p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0047p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
