import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0043p } from './zlo0043p';

describe('Zlo0043p', () => {
  let component: Zlo0043p;
  let fixture: ComponentFixture<Zlo0043p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0043p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0043p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
