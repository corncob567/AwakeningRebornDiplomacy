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
  host: { '(window:pointermove)': 'onPointerMove($event)' },
})
export class App {
  protected readonly socialLinks = SOCIAL_LINKS;

  private readonly reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  private frame = 0;

  /**
   * Background parallax: tell the CSS where the mouse is, as -1..1 from the
   * centre of the window. Mouse only (not touch), at most once per frame, and
   * not at all for people who prefer reduced motion.
   */
  protected onPointerMove(e: PointerEvent): void {
    if (e.pointerType !== 'mouse' || this.reduceMotion.matches || this.frame) return;
    this.frame = requestAnimationFrame(() => {
      this.frame = 0;
      const root = document.documentElement.style;
      root.setProperty('--parallax-x', ((e.clientX / innerWidth) * 2 - 1).toFixed(3));
      root.setProperty('--parallax-y', ((e.clientY / innerHeight) * 2 - 1).toFixed(3));
    });
  }
}
