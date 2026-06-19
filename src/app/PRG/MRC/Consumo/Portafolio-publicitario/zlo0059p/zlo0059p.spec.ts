import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0059p } from './zlo0059p';

describe('Zlo0059p', () => {
  let component: Zlo0059p;
  let fixture: ComponentFixture<Zlo0059p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0059p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0059p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
