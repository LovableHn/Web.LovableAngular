import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0010p } from './zlo0010p';

describe('Zlo0010p', () => {
  let component: Zlo0010p;
  let fixture: ComponentFixture<Zlo0010p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0010p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0010p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
