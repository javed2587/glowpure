import { Component } from '@angular/core';
import { REVIEWS } from '../../data/reviews';
import { FEATURES } from '../../config/site.config';

@Component({
  selector: 'app-reviews',
  templateUrl: './reviews.component.html',
  styleUrl: './reviews.component.scss',
})
export class ReviewsComponent {
  features = FEATURES
  reviews = REVIEWS;
  average = (REVIEWS.reduce((s, r) => s + r.rating, 0) / REVIEWS.length).toFixed(1);

  stars(n: number) {
    return '★'.repeat(n) + '☆'.repeat(5 - n);
  }
  initials(name: string) {
    return name.split(' ').map((w) => w[0]).join('').slice(0, 2);
  }
}
