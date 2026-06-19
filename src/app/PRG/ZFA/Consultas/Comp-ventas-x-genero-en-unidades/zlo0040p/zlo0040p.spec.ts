import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0040p } from './zlo0040p';

describe('Zlo0040p', () => {
  let component: Zlo0040p;
  let fixture: ComponentFixture<Zlo0040p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0040p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0040p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
