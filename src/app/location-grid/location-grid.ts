import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { LeaderboardService, LocationLeader } from '../leaderboard.service';
import { NATIONS, UNALIGNED } from '../nations';
import { placeThumb } from '../place-thumbs';
import { gameUrl, bgImage, profileUrl } from '../roblox';

@Component({
  selector: 'app-location-grid',
  templateUrl: './location-grid.html',
  styleUrl: './location-grid.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LocationGrid {
  private readonly leaderboard = inject(LeaderboardService);

  protected readonly loaded = computed(() => this.leaderboard.data() !== null);
  protected readonly total = computed(() => this.leaderboard.locations().length);
  protected readonly query = signal('');

  /** Bar widths (%) for the placeholder cards shown before the first load. */
  protected readonly skeletons = [
    [60, 45],
    [75, 35],
    [50, 40],
  ];

  /**
   * Matching locations, with each leader's locations side by side.
   * Leaders holding the most locations come first (ties by name), and each
   * leader's locations are in alphabetical order.
   */
  protected readonly visible = computed(() => {
    const q = this.query().trim().toLowerCase();
    return this.leaderboard
      .locations()
      .filter((l) => !q || [l.placeName, l.displayName, l.username].some((v) => String(v).toLowerCase().includes(q)))
      .sort(
        (a, b) =>
          this.held(b) - this.held(a) ||
          a.displayName.localeCompare(b.displayName) ||
          a.userId - b.userId ||
          a.placeName.localeCompare(b.placeName),
      );
  });

  /** The matching locations split by nation, in nation order. Nations with no matches are left out. */
  protected readonly sections = computed(() => {
    const locations = this.visible();
    const sections: { name: string; color: string; icon?: string; locations: LocationLeader[] }[] = NATIONS.map((n) => ({
      name: n.name,
      color: n.color,
      icon: n.icon,
      locations: locations.filter((l) => n.placeIds.has(String(l.placeId))),
    }));
    sections.push({
      ...UNALIGNED,
      locations: locations.filter((l) => !NATIONS.some((n) => n.placeIds.has(String(l.placeId)))),
    });
    return sections.filter((s) => s.locations.length);
  });

  private readonly amountFormat = new Intl.NumberFormat(undefined, { maximumFractionDigits: 0 });

  /** A treasury amount rounded down to a whole number, with thousands separators, e.g. 25.75 → 25. */
  protected formatAmount(amount: number): string {
    return this.amountFormat.format(Math.floor(amount));
  }

  protected readonly profileUrl = profileUrl;
  protected readonly gameUrl = gameUrl;
  protected readonly bgImage = bgImage;
  protected readonly placeThumb = placeThumb;

  protected search(value: string): void {
    this.leaderboard.clearChanges();
    this.query.set(value);
  }

  /** How many locations this location's leader holds in total (used for ordering). */
  protected held(l: LocationLeader): number {
    return this.leaderboard.byUser().get(l.userId)?.places.length ?? 1;
  }

  /** True when this location had a different leader on the previous fetch. */
  protected changed(l: LocationLeader): boolean {
    const prev = this.leaderboard.previousLeaders().get(l.placeId);
    return prev !== undefined && prev !== l.userId;
  }
}
