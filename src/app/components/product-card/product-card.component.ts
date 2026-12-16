import { Component, inject, input, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product } from '../../models/models';
import { CartService } from '../../services/cart.service';
import { SITE } from '../../config/site.config';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink, DecimalPipe],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss',
})
export class ProductCardComponent {
  product = input.required<Product>();
  private cart = inject(CartService);
  currency = SITE.currency;
  added = signal(false);

  addToCart() {
    this.cart.add(this.product().id);
    this.added.set(true);
    setTimeout(() => this.added.set(false), 1500);
  }
}
