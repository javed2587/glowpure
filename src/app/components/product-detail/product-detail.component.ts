import { Component, computed, inject, input, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { VideoPlayerComponent } from '../video-gallery/video-player.component';
import { SITE } from '../../config/site.config';

@Component({
  selector: 'app-product-detail',
  imports: [RouterLink, DecimalPipe, VideoPlayerComponent],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.scss',
})
export class ProductDetailComponent {
  /** comes from the URL /product/:id */
  id = input.required<string>();

  private products = inject(ProductService);
  private cart = inject(CartService);
  private router = inject(Router);

  currency = SITE.currency;
  product = computed(() => this.products.getById(this.id()));
  related = computed(() => this.products.getAll().filter((p) => p.id !== this.id()).slice(0, 3));
  activeImage = signal(0);
  showVideo = signal(false);
  quantity = signal(1);
  added = signal(false);

  changeQty(step: number) {
    this.quantity.update((q) => Math.max(1, q + step));
  }

  addToCart() {
    this.cart.add(this.id(), this.quantity());
    this.added.set(true);
    setTimeout(() => this.added.set(false), 1500);
  }

  buyNow() {
    this.cart.add(this.id(), this.quantity());
    this.router.navigate(['/checkout']);
  }
}
