import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OurNewProducts } from './our-new-products';

describe('OurNewProducts', () => {
  let component: OurNewProducts;
  let fixture: ComponentFixture<OurNewProducts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OurNewProducts]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OurNewProducts);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
