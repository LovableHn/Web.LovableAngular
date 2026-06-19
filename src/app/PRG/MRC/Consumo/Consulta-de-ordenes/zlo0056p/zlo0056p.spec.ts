import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0056p } from './zlo0056p';

describe('Zlo0056p', () => {
  let component: Zlo0056p;
  let fixture: ComponentFixture<Zlo0056p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0056p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0056p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
