import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0044p } from './zlo0044p';

describe('Zlo0044p', () => {
  let component: Zlo0044p;
  let fixture: ComponentFixture<Zlo0044p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0044p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0044p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
