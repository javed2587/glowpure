import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeroComponent } from '../hero/hero.component';
import { FeaturesComponent } from '../features/features.component';
import { ProductListComponent } from '../product-list/product-list.component';
import { VideoGalleryComponent } from '../video-gallery/video-gallery.component';
import { ReviewsComponent } from '../reviews/reviews.component';
import { FEATURES } from '../../config/site.config';

/** Home page = all sections stacked together. Re-order them here. */
@Component({
  selector: 'app-home',
  imports: [RouterLink, HeroComponent, FeaturesComponent, ProductListComponent, VideoGalleryComponent, ReviewsComponent],
  template: `
    @if(features.hero){<app-hero />} 
    @if(features.features){<app-features />}
     @if(features.productDetail){<app-product-list />}
     @if(features.videos){<app-video-gallery />}
    @if(features.reviews){<app-reviews />} 
    <section class="cta-band">
      <div class="container">
        <!-- <h2>Ready to start your glow journey?</h2>
        <p>Order today. Pay with Cash on Delivery.</p> -->
        <a routerLink="/products" class="btn btn-gold">Shop the Collection</a>
      </div>
    </section>
  `,
  styles: `
    .cta-band { background: linear-gradient(135deg, var(--rose), var(--gold)); text-align: center; padding: 80px 0; color: #fff; }
    .cta-band h2 { color: #fff; font-size: clamp(1.8rem, 4vw, 2.6rem); margin-bottom: 10px; }
    .cta-band p { margin-bottom: 26px; }
    .cta-band .btn { background: #fff; color: var(--dark); }
  `,
})
export class HomeComponent {
  features = FEATURES;
}
