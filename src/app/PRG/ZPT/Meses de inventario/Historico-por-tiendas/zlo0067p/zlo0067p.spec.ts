import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0067p } from './zlo0067p';

describe('Zlo0067p', () => {
  let component: Zlo0067p;
  let fixture: ComponentFixture<Zlo0067p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0067p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0067p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
