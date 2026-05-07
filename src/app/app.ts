import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from '../pages/navbar/navbar';
import { HeroSection } from '../pages/hero-section/hero-section';
import { NewCollection } from '../pages/new-collection/new-collection';
import { BestFashion } from '../pages/best-fashion/best-fashion';
import { BestSellerProducts } from '../pages/best-seller-products/best-seller-products';
import { OurNewProducts } from '../pages/our-new-products/our-new-products';
import { DealOfDay } from '../pages/deal-of-day/deal-of-day';
import { Testimonials } from '../pages/testimonials/testimonials';
import { Footer } from '../pages/footer/footer';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    Navbar,
    HeroSection,
    NewCollection,
    BestFashion,
    BestSellerProducts,
    OurNewProducts,
    DealOfDay,
    Testimonials,
    Footer
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('zentra-shop');
}
