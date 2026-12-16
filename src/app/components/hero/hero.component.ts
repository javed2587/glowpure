import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-hero',
  imports: [RouterLink],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent {
  // Scrolling text strip under the hero
  marquee = ['Cruelty Free', 'Dermatologist Tested', 'Paraben Free', 'Natural Ingredients', 'Cash on Delivery', 'Made for Every Skin'];
}
