import { Component } from '@angular/core';

@Component({
  selector: 'app-features',
  templateUrl: './features.component.html',
  styleUrl: './features.component.scss',
})
export class FeaturesComponent {
  features = [
    { icon: '🌿', title: 'Natural Ingredients', text: 'Powered by plant extracts and vitamins your skin loves.' },
    { icon: '🧪', title: 'Dermatologist Tested', text: 'Safe and gentle for all skin types, even sensitive skin.' },
    { icon: '🚚', title: 'Fast Delivery', text: 'Nationwide delivery in 2-4 working days.' },
    { icon: '💵', title: 'Cash on Delivery', text: 'Pay when your order reaches your doorstep.' },
  ];
}
