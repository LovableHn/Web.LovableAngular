import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0052p } from './zlo0052p';

describe('Zlo0052p', () => {
  let component: Zlo0052p;
  let fixture: ComponentFixture<Zlo0052p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0052p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0052p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
