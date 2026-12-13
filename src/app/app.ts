import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LocationGrid } from './location-grid/location-grid';
import { SiteHeader } from './site-header/site-header';
import { SOCIAL_LINKS } from './socials';

@Component({
  selector: 'app-root',
  imports: [SiteHeader, LocationGrid],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly socialLinks = SOCIAL_LINKS;
}
