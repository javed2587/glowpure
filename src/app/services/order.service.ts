import { Injectable } from '@angular/core';
import { GOOGLE_FORM, GOOGLE_FORM_ACTION, isGoogleFormConfigured } from '../config/google-form.config';

export interface OrderData {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  orderDetails: string;
  totalAmount: string;
  notes: string;
}

/**
 * Sends the order to Google Forms (no payment gateway).
 * Every order appears in Google Form > Responses (and the linked Google Sheet).
 */
@Injectable({ providedIn: 'root' })
export class OrderService {
  async submit(order: OrderData): Promise<void> {
    if (!isGoogleFormConfigured()) {
      console.warn('Google Form is not configured yet. Order data:', order);
      return;
    }
    const body = new URLSearchParams();
    (Object.keys(GOOGLE_FORM.fields) as (keyof OrderData)[]).forEach((key) =>
      body.append(GOOGLE_FORM.fields[key], order[key] ?? ''),
    );
    // Google Forms does not send CORS headers, so we use 'no-cors'.
    // The response cannot be read, but the entry is saved in the form.
    await fetch(GOOGLE_FORM_ACTION, { method: 'POST', mode: 'no-cors', body });
  }
}
