import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FEATURES, SITE } from '../../config/site.config';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  site = SITE;
  year = new Date().getFullYear();
  features = FEATURES
}
