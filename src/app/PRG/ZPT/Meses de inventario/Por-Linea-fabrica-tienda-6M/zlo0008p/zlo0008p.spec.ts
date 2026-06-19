import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0008p } from './zlo0008p';

describe('Zlo0008p', () => {
  let component: Zlo0008p;
  let fixture: ComponentFixture<Zlo0008p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0008p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0008p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
