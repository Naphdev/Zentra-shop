import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BestSellerProducts } from './best-seller-products';

describe('BestSellerProducts', () => {
  let component: BestSellerProducts;
  let fixture: ComponentFixture<BestSellerProducts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BestSellerProducts]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BestSellerProducts);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
