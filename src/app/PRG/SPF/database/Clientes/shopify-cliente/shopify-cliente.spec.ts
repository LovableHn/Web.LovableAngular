import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShopifyCliente } from './shopify-cliente';

describe('ShopifyCliente', () => {
  let component: ShopifyCliente;
  let fixture: ComponentFixture<ShopifyCliente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShopifyCliente]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShopifyCliente);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
