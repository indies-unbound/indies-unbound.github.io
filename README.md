# Indies Unbound

**A reader-first indie author book showcase.** Hidden-gem indie books shelved across 8 genres — Romance & Betrayal, Romantasy & Fantasy, Thrillers & Suspense, Horror & Supernatural, Sci-Fi & Speculative, Mystery & Crime, Memoir & True Stories, and Non-fiction.

Live site: https://indies-unbound.github.io/

## Permanent Free Membership & Listings
Independent authors helping independent authors: membership and book listings are permanently free, with no commissions, no paid priority placement, and no compulsory sharing. Optional voluntary support only.

## How it's built
Pure static HTML/CSS/JS. No server, no build step, £0 hosting on GitHub Pages.

- `books.js`: the whole catalogue and site settings.
- `promos.json` & `promos.html`: free genre and seasonal community book promotions with fair daily rotation and optional author share links (`?promo=<slug>&ref=<author-slug>`).
- `spotlight.json`: free, optional monthly Community Spotlight. New for 2027: the Indies Unbound Community Spotlight. We'll count visits that arrive through each author's personal Indies Unbound sharing links. The author who generates the most eligible visits during the monthly competition will receive additional visibility in our homepage Community Spotlight the following month. Share your links as often as you like. We count visits rather than individual readers and will take reasonable steps to exclude artificial traffic. Participation is entirely free, completely optional and will never affect your existing book listings. The first competition's start date will be announced.
- `assets/covers/`: 600×900 covers (`.webp` + `.jpg`)
- `AGENTS.md`: canonical operational, compliance, testing, backup, and production-lock instructions.

## Static book and author pages (SEO, January 2027)
Every book and author also has its own crawlable page, generated from `books.js`:

- `books/<slug>.html`: one page per book (title, author, genre, blurb, cover, Amazon/sample links, Book structured data)
- `authors/<author-slug>.html`: one page per author, listing their books
- `books/index.html`: plain list of all books and authors, linked from the homepage footer ("All Books") and from each book pop-up ("View book page")
- `sitemap.xml`: regenerated to include all of these pages

After adding, editing or removing a book in `books.js`, regenerate and commit the result:

```
node tools/generate-book-pages.js
node tools/generate-book-pages.js --check   # exits 2 if the generated pages are out of date
```

Do not edit files in `books/` or `authors/` by hand; they are overwritten. The generator only deletes stale pages that it created itself. Existing referral links (`/?ref=<author>`, `/?ref=<author>#book/<slug>`, `/?ref=<author>#author/<slug>`) and `referral.js` are unchanged.
