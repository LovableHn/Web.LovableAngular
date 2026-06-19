import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0054p } from './zlo0054p';

describe('Zlo0054p', () => {
  let component: Zlo0054p;
  let fixture: ComponentFixture<Zlo0054p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0054p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0054p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
