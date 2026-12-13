export const GAME_URL = 'https://www.roblox.com/games/18550367405';

export const profileUrl = (userId: number) => `https://www.roblox.com/users/${userId}/profile`;
export const gameUrl = (placeId: string) => `https://www.roblox.com/games/${placeId}`;

/** CSS background-image value for an image URL, or null when there is none. */
export const bgImage = (url?: string) => (url ? `url("${url}")` : null);

export function timeAgo(date: Date, now: number): string {
  const s = Math.max(0, Math.round((now - date.getTime()) / 1000));
  if (s < 10) return 'just now';
  if (s < 60) return `${s}s ago`;
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 48) return `${h} hr ago`;
  return `${Math.round(h / 24)} days ago`;
}
