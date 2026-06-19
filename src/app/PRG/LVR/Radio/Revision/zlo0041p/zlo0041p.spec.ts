import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0041p } from './zlo0041p';

describe('Zlo0041p', () => {
  let component: Zlo0041p;
  let fixture: ComponentFixture<Zlo0041p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0041p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0041p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
