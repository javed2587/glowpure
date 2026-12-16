import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { CartItem, Product } from '../models/models';
import { ProductService } from './product.service';
import { SITE } from '../config/site.config';

const STORAGE_KEY = 'glowpure_cart';

export interface CartLine {
  product: Product;
  quantity: number;
  total: number;
}

/** Cart state using Angular signals. Saved in localStorage so it survives page refresh. */
@Injectable({ providedIn: 'root' })
export class CartService {
  private productService = inject(ProductService);
  private items = signal<CartItem[]>(this.load());

  /** Cart rows with full product info */
  readonly lines = computed<CartLine[]>(() =>
    this.items()
      .map((item) => {
        const product = this.productService.getById(item.productId);
        return product ? { product, quantity: item.quantity, total: product.price * item.quantity } : null;
      })
      .filter((l): l is CartLine => l !== null),
  );

  readonly count = computed(() => this.items().reduce((sum, i) => sum + i.quantity, 0));
  readonly subtotal = computed(() => this.lines().reduce((sum, l) => sum + l.total, 0));
  readonly delivery = computed(() =>
    this.subtotal() === 0 || this.subtotal() >= SITE.freeDeliveryAbove ? 0 : SITE.deliveryCharges,
  );
  readonly grandTotal = computed(() => this.subtotal() + this.delivery());

  constructor() {
    effect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items())));
  }

  add(productId: string, quantity = 1): void {
    this.items.update((items) => {
      const existing = items.find((i) => i.productId === productId);
      return existing
        ? items.map((i) => (i.productId === productId ? { ...i, quantity: i.quantity + quantity } : i))
        : [...items, { productId, quantity }];
    });
  }

  setQuantity(productId: string, quantity: number): void {
    if (quantity < 1) return this.remove(productId);
    this.items.update((items) => items.map((i) => (i.productId === productId ? { ...i, quantity } : i)));
  }

  remove(productId: string): void {
    this.items.update((items) => items.filter((i) => i.productId !== productId));
  }

  clear(): void {
    this.items.set([]);
  }

  private load(): CartItem[] {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    } catch {
      return [];
    }
  }
}
