import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0005p } from './zlo0005p';

describe('Zlo0005p', () => {
  let component: Zlo0005p;
  let fixture: ComponentFixture<Zlo0005p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0005p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0005p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
