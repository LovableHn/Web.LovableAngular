import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClientesRepetidos } from './clientes-repetidos';

describe('ClientesRepetidos', () => {
  let component: ClientesRepetidos;
  let fixture: ComponentFixture<ClientesRepetidos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClientesRepetidos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClientesRepetidos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
