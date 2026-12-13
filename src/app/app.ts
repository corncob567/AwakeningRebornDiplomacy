import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LocationGrid } from './location-grid/location-grid';
import { GAME_URL } from './roblox';
import { SiteHeader } from './site-header/site-header';

@Component({
  selector: 'app-root',
  imports: [SiteHeader, LocationGrid],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly gameUrl = GAME_URL;
}
