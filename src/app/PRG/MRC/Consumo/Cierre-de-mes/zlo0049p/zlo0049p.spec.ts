import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0049p } from './zlo0049p';

describe('Zlo0049p', () => {
  let component: Zlo0049p;
  let fixture: ComponentFixture<Zlo0049p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0049p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0049p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
