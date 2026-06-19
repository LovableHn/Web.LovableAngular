import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0012p } from './zlo0012p';

describe('Zlo0012p', () => {
  let component: Zlo0012p;
  let fixture: ComponentFixture<Zlo0012p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0012p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0012p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
