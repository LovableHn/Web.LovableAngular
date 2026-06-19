import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0018p } from './zlo0018p';

describe('Zlo0018p', () => {
  let component: Zlo0018p;
  let fixture: ComponentFixture<Zlo0018p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0018p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0018p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
