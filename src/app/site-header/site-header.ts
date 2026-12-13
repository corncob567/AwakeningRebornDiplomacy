import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { LeaderboardService } from '../leaderboard.service';
import { GAME_URL, timeAgo } from '../roblox';
import { SOCIAL_LINKS } from '../socials';

@Component({
  selector: 'app-site-header',
  templateUrl: './site-header.html',
  styleUrl: './site-header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteHeader {
  private readonly leaderboard = inject(LeaderboardService);

  protected readonly gameUrl = GAME_URL;
  protected readonly socialLinks = SOCIAL_LINKS;
  protected readonly online = this.leaderboard.online;

  protected readonly status = computed(() => {
    if (!this.online()) return "Can't reach the leaderboard right now. Retrying…";
    const fetched = this.leaderboard.lastFetch();
    if (!fetched) return 'Connecting…';
    const now = this.leaderboard.now();
    const updated = this.leaderboard.data()?.updated;
    const changed = updated ? ` · last change ${timeAgo(new Date(updated), now)}` : '';
    return `Live · checked ${timeAgo(fetched, now)}${changed}`;
  });
}
