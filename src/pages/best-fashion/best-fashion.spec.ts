import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BestFashion } from './best-fashion';

describe('BestFashion', () => {
  let component: BestFashion;
  let fixture: ComponentFixture<BestFashion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BestFashion]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BestFashion);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
