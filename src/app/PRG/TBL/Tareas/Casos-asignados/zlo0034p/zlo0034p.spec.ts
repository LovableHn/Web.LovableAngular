import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0034p } from './zlo0034p';

describe('Zlo0034p', () => {
  let component: Zlo0034p;
  let fixture: ComponentFixture<Zlo0034p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0034p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0034p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
