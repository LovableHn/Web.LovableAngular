import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0028p } from './zlo0028p';

describe('Zlo0028p', () => {
  let component: Zlo0028p;
  let fixture: ComponentFixture<Zlo0028p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0028p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0028p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
