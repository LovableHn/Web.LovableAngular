import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0045p } from './zlo0045p';

describe('Zlo0045p', () => {
  let component: Zlo0045p;
  let fixture: ComponentFixture<Zlo0045p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0045p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0045p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
