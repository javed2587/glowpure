import { Routes } from '@angular/router';

// Each page is lazy-loaded so the website opens fast.
export const routes: Routes = [
  { path: '', loadComponent: () => import('./components/home/home.component').then((m) => m.HomeComponent) },
  { path: 'products', loadComponent: () => import('./components/product-list/product-list.component').then((m) => m.ProductListComponent), data: { fullPage: true } },
  { path: 'product/:id', loadComponent: () => import('./components/product-detail/product-detail.component').then((m) => m.ProductDetailComponent) },
  { path: 'cart', loadComponent: () => import('./components/cart/cart.component').then((m) => m.CartComponent) },
  { path: 'checkout', loadComponent: () => import('./components/checkout/checkout.component').then((m) => m.CheckoutComponent) },
  { path: 'order-success', loadComponent: () => import('./components/order-success/order-success.component').then((m) => m.OrderSuccessComponent) },
  { path: '**', redirectTo: '' },
];
