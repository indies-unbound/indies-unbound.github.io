# Indies Unbound

**A reader-first indie author book showcase.** Hidden-gem indie books shelved by genre — Romance & Betrayal, Romantasy & Fantasy, Thrillers & Suspense, Horror & Supernatural, Sci-Fi & Speculative, and Mystery & Crime.

Live site: https://piddypids.github.io/indies-unbound/

## Founding Authors: Free for Year 1
Founding authors list free for the first year (no card needed). After Year 1 it's £15/year, only if they choose to stay. Every member shares their personal hub link (`?ref=author-slug`) so readers flow between everyone's books.

## How it's built
Pure static HTML/CSS/JS. No server, no build step, £0 hosting on GitHub Pages.

- `books.js`: the whole catalogue and site settings. Add an author by copying one book entry.
- `assets/covers/`: 600×900 covers (`.webp` + `.jpg`)
- `assets/promos/`: full promo artwork
- Book deep links: `#book/<slug>`
