import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Navbar } from '../navbar/navbar';
import { HeroSection } from '../hero-section/hero-section';
import { NewCollection } from '../new-collection/new-collection';
import { BestFashion } from '../best-fashion/best-fashion';
import { BestSellerProducts } from '../best-seller-products/best-seller-products';
import { OurNewProducts } from '../our-new-products/our-new-products';
import { DealOfDay } from '../deal-of-day/deal-of-day';
import { Testimonials } from '../testimonials/testimonials';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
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
  template: `
    <app-navbar></app-navbar>
    <app-hero-section></app-hero-section>
    <app-new-collection></app-new-collection>
    <app-best-fashion></app-best-fashion>
    <app-best-seller-products></app-best-seller-products>
    <app-our-new-products></app-our-new-products>
    <app-deal-of-day></app-deal-of-day>
    <app-testimonials></app-testimonials>
    <app-footer></app-footer>
  `,
  styles: []
})
export class Home {

}