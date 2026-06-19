import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0020p } from './zlo0020p';

describe('Zlo0020p', () => {
  let component: Zlo0020p;
  let fixture: ComponentFixture<Zlo0020p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0020p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0020p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
