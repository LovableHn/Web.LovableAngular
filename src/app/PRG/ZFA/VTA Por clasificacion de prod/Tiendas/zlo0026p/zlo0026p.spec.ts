import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zlo0026p } from './zlo0026p';

describe('Zlo0026p', () => {
  let component: Zlo0026p;
  let fixture: ComponentFixture<Zlo0026p>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zlo0026p]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Zlo0026p);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
