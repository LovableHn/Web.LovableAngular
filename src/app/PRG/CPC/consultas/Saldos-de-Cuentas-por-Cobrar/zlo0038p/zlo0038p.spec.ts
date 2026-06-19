import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ZLO0038P } from './zlo0038p';

describe('ZLO0038P', () => {
  let component: ZLO0038P;
  let fixture: ComponentFixture<ZLO0038P>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ZLO0038P]
    })
      .compileComponents();

    fixture = TestBed.createComponent(ZLO0038P);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
