import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../../config/site.config';

@Component({
  selector: 'app-order-success',
  imports: [RouterLink],
  template: `
    <section class="section">
      <div class="container box fade-up">
        <div class="tick">✓</div>
        <h1>Thank you{{ name ? ', ' + name : '' }}!</h1>
        <p>Your order has been placed successfully.</p>
        @if (orderId) { <p class="id">Order ID: <strong>{{ orderId }}</strong></p> }
        <p class="muted">Our team will call you shortly to confirm your order. Payment: Cash on Delivery.</p>
        <div class="btns">
          <a routerLink="/products" class="btn btn-primary">Continue Shopping</a>
          <a [href]="'https://wa.me/' + site.whatsapp + '?text=' + whatsappText" target="_blank" rel="noopener" class="btn btn-outline">Confirm on WhatsApp</a>
        </div>
      </div>
    </section>
  `,
  styles: `
    .box { max-width: 600px; text-align: center; background: #fff; border-radius: var(--radius); padding: 60px 30px; box-shadow: var(--shadow); }
    .tick { width: 90px; height: 90px; margin: 0 auto 24px; border-radius: 50%; background: linear-gradient(135deg, var(--rose), var(--gold)); color: #fff; font-size: 3rem; display: grid; place-items: center; }
    h1 { margin-bottom: 10px; }
    .id { margin: 16px 0; font-size: 1.1rem; }
    .muted { color: var(--muted); }
    .btns { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; margin-top: 30px; }
  `,
})
export class OrderSuccessComponent {
  site = SITE;
  // Data passed from checkout page via router state
  private state = history.state as { orderId?: string; name?: string };
  orderId = this.state.orderId ?? '';
  name = this.state.name ?? '';
  whatsappText = encodeURIComponent(`Assalam o Alaikum, I just placed order ${this.orderId} on Glow Pure website.`);
}
