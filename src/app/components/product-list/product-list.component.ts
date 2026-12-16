import { Component, inject, input } from '@angular/core';
import { ProductCardComponent } from '../product-card/product-card.component';
import { ProductService } from '../../services/product.service';
import { FEATURES } from '../../config/site.config';


/** Product grid. Used on the home page and as the full /products page. */
@Component({
  selector: 'app-product-list',
  imports: [ProductCardComponent],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss',
})
export class ProductListComponent {
  /** true when opened as the /products page (set from route data) */
  fullPage = input(false);
  products = inject(ProductService).getAll();
  features = FEATURES
}
