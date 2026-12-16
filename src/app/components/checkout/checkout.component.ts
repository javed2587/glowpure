import { Component, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';
import { SITE } from '../../config/site.config';

/**
 * Checkout page: customer fills details, order is sent to the Google Form.
 * No payment gateway: Cash on Delivery.
 */
@Component({
  selector: 'app-checkout',
  imports: [ReactiveFormsModule, RouterLink, DecimalPipe],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.scss',
})
export class CheckoutComponent {
  cart = inject(CartService);
  private orders = inject(OrderService);
  private router = inject(Router);
  private fb = inject(FormBuilder);
  site = SITE;
  submitting = signal(false);
  error = signal('');

  form = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(3)]],
    phone: ['', [Validators.required, Validators.pattern(/^[0-9+\-\s]{10,15}$/)]],
    email: ['', [Validators.email]],
    city: ['', Validators.required],
    address: ['', [Validators.required, Validators.minLength(10)]],
    notes: [''],
  });

  invalid(field: keyof typeof this.form.controls) {
    const c = this.form.controls[field];
    return c.invalid && (c.touched || c.dirty);
  }

  async placeOrder() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.error.set('');
    const orderId = 'GP-' + Date.now().toString().slice(-6);
    const orderDetails =
      `Order ID: ${orderId}\n` +
      this.cart.lines().map((l) => `${l.product.name} x ${l.quantity} = ${this.site.currency} ${l.total}`).join('\n') +
      `\nDelivery: ${this.site.currency} ${this.cart.delivery()}`;

    try {
      await this.orders.submit({
        ...this.form.getRawValue(),
        orderDetails,
        totalAmount: `${this.site.currency} ${this.cart.grandTotal()}`,
      });
      const name = this.form.controls.fullName.value;
      this.cart.clear();
      this.router.navigate(['/order-success'], { state: { orderId, name } });
    } catch {
      this.error.set('Something went wrong. Please check your internet and try again, or order on WhatsApp.');
    } finally {
      this.submitting.set(false);
    }
  }
}
