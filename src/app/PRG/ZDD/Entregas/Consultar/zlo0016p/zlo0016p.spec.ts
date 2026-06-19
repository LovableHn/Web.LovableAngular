import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0016p } from './zlo0016p';

describe('Zlo0016p', () => {
  let component: Zlo0016p;
  let fixture: ComponentFixture<Zlo0016p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0016p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0016p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
