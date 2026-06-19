import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0055p } from './zlo0055p';

describe('Zlo0055p', () => {
  let component: Zlo0055p;
  let fixture: ComponentFixture<Zlo0055p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0055p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0055p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
