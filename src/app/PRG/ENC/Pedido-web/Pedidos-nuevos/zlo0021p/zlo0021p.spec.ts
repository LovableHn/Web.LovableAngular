import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0021p } from './zlo0021p';

describe('Zlo0021p', () => {
  let component: Zlo0021p;
  let fixture: ComponentFixture<Zlo0021p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0021p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0021p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
