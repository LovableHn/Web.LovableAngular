import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0053p } from './zlo0053p';

describe('Zlo0053p', () => {
  let component: Zlo0053p;
  let fixture: ComponentFixture<Zlo0053p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0053p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0053p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
