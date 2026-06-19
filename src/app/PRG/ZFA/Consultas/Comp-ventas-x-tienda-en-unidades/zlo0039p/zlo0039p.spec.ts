import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0039p } from './zlo0039p';

describe('Zlo0039p', () => {
  let component: Zlo0039p;
  let fixture: ComponentFixture<Zlo0039p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0039p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0039p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
