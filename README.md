# Location Leaders · Awakening Reborn

A live leaderboard of who rules each location in the Roblox game
[Awakening Reborn](https://www.roblox.com/games/18550367405). Built with Angular.

## Requirements

Node.js 22.22+, 24.15+ or 26+.

## Commands

| Command          | What it does                                                    |
| ---------------- | --------------------------------------------------------------- |
| `npm install`    | Install dependencies (once, and after pulling new ones).        |
| `npm start`      | Run locally at http://localhost:4200, reloading on every save.  |
| `npm run build`  | Build the site into `dist/location-leaders/browser`.            |
| `npm run update-places` | Refresh the list of Awakening Reborn places (run after the game adds a location). |

## Where things live

- `src/app/leaderboard.service.ts`: fetches the leaderboard every 30 seconds.
- `src/app/site-header/`, `location-grid/`: the two parts of the page, each with its own template and styles.
- `src/styles.scss`: global styles (font, colours, page basics).
- `src/styles/_theme.scss`: Sass font variables and mixins, used by components with `@use 'theme' as *;`.
- `src/fonts/AR_Font.ttf`: the heading font.

## Deploying

Every push to `main` builds the site and publishes it to GitHub Pages
(`.github/workflows/deploy.yml`). In the repository's **Settings → Pages**,
**Source** must be set to **GitHub Actions**.
