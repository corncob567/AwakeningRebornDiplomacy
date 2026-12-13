import { DestroyRef, Injectable, computed, inject, signal } from '@angular/core';
import { GAME_PLACES, GAME_PLACE_IDS } from './game-places';

const API_URL = 'https://location-leaders.corncob567dh.workers.dev';
const POLL_MS = 30_000;
const CLOCK_MS = 5_000;

/** Real game places that are deliberately left off the page. */
const HIDDEN_PLACE_IDS: ReadonlySet<string> = new Set([
  '18550454237', // Code Island
]);

export interface LocationLeader {
  /** The API sends place IDs as strings. */
  placeId: string;
  placeName: string;
  userId: number;
  username: string;
  displayName: string;
  headshot?: string;
  /** Total treasury contributions for this location, from the TreasuryContributions data store. */
  treasury?: number;
}

export interface Ruler extends LocationLeader {
  places: string[];
}

interface LeaderboardResponse {
  locations: LocationLeader[];
  updated?: string;
  error?: string;
}

/** Polls the leaderboard API and exposes the results as signals. */
@Injectable({ providedIn: 'root' })
export class LeaderboardService {
  /** Latest successful response, or null until the first one arrives. */
  readonly data = signal<LeaderboardResponse | null>(null);
  /** placeId -> userId from the fetch before the latest one, to spot changed leaders. */
  readonly previousLeaders = signal<ReadonlyMap<string, number>>(new Map());
  readonly online = signal(true);
  readonly lastFetch = signal<Date | null>(null);
  /** Ticks every few seconds so "x min ago" labels stay current. */
  readonly now = signal(Date.now());

  /**
   * Leaders of places that really belong to Awakening Reborn (anything else is bad data),
   * minus the places we choose not to show.
   */
  readonly locations = computed(() =>
    (this.data()?.locations ?? [])
      .filter((l) => {
        const id = String(l.placeId);
        return GAME_PLACE_IDS.has(id) && !HIDDEN_PLACE_IDS.has(id);
      })
      // Use Roblox's own name for each place; the API sometimes sends "Place <id>" instead.
      .map((l) => ({ ...l, placeName: GAME_PLACES.get(String(l.placeId)) ?? l.placeName })),
  );

  /** Every leader, keyed by userId, with the names of the places they hold. */
  readonly byUser = computed(() => {
    const map = new Map<number, Ruler>();
    for (const l of this.locations()) {
      const ruler = map.get(l.userId) ?? { ...l, places: [] };
      ruler.places.push(l.placeName);
      map.set(l.userId, ruler);
    }
    return map;
  });

  constructor() {
    this.load();
    const poll = setInterval(() => this.load(), POLL_MS);
    const clock = setInterval(() => this.now.set(Date.now()), CLOCK_MS);
    inject(DestroyRef).onDestroy(() => {
      clearInterval(poll);
      clearInterval(clock);
    });
  }

  /** Forget the previous leaders so no cards flash as changed. */
  clearChanges(): void {
    this.previousLeaders.set(new Map());
  }

  private async load(): Promise<void> {
    try {
      const res = await fetch(API_URL, { cache: 'no-store' });
      const json: LeaderboardResponse = await res.json();
      if (json.error) throw new Error(json.error);

      const prev = this.data();
      this.previousLeaders.set(new Map(prev?.locations.map((l) => [l.placeId, l.userId]) ?? []));
      this.data.set(json);
      this.lastFetch.set(new Date());
      this.now.set(Date.now());
      this.online.set(true);
    } catch (e) {
      console.error(e);
      this.online.set(false);
    }
  }
}
