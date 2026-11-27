/* =====================================================================
   INDIES UNBOUND — CATALOGUE
   Add a new author in ~30 seconds: copy one book object, change the
   fields, drop the cover into assets/covers/ (600×900 .webp + .jpg).
   genres: one or more keys from GENRES below (first = primary shelf).
   asin:   leave "" if the book has no Amazon listing yet.
   ===================================================================== */
window.SITE_CONFIG = {
  brand: "Indies Unbound",
  // Founding Authors: FREE for Year 1 (no card). £15/year after Year 1, only if they stay.
  // Optional: a renewal/payment link for Year 2+. Leave "" — nothing is shown.
  renewalLink: "",
  // TODO(Richard): optional. An email address for submissions (opens the
  // visitor's email app), or a form endpoint URL (e.g. Formspree) for POST.
  submissionEmail: "richard-pidwell-books-899pry@mail.grokbot.com",
  submissionEndpoint: ""
};

window.GENRES = [
  { key: "romance",  name: "Romance & Betrayal",    tagline: "Broken vows, second chances and the women who rebuild.", accent: "#e0566f" },
  { key: "fantasy",  name: "Romantasy & Fantasy",   tagline: "Cursed gardens, crowns and magic with a cost.",           accent: "#b48cf0" },
  { key: "thriller", name: "Thrillers & Suspense",  tagline: "Quiet streets. Loud secrets. One more chapter.",           accent: "#e8b86d" },
  { key: "horror",   name: "Horror & Supernatural", tagline: "Things that should stay switched off. They won't.",       accent: "#c23b3b" },
  { key: "scifi",    name: "Sci-Fi & Speculative",  tagline: "Near futures, conspiracies and worlds just off-centre.",   accent: "#3ecf8e" },
  { key: "mystery",  name: "Mystery & Crime",       tagline: "Clues, detectives and the truth nobody wanted found.",    accent: "#5aa9e6" }
];

window.AUTHORS = {
  "richard-pidwell": {
    name: "Richard Pidwell",
    founder: true,
    website: "https://richard-pidwell-author.piddypids.chatgpt.site/",
    bio: "British indie author and founding member of Indies Unbound. Richard writes marriage-betrayal suspense and later-in-life romance set in the town of Bellweather, British psychological thrillers, occult horror and near-future conspiracy fiction."
  }
};

window.BOOKS = [
  {
    slug: "my-husband-promised",
    title: "My Husband Promised His Mistress My House",
    author: "richard-pidwell",
    series: "The Bellweather Betrayals · Book 1",
    genres: ["romance"],
    subgenre: "Marriage betrayal & domestic suspense",
    ku: true,
    asin: "B0HJHRQ1SY",
    cover: "my-husband-promised",
    featured: true,
    blurb: "A smart-lock alert reveals a stranger inside the lake cottage her mother left her. The woman is her husband's mistress—and the house is only the beginning. As promises made in her name threaten her home and career, one wife sets out to reclaim the life everyone else has been planning for her."
  },
  {
    slug: "my-husband-gave-his-mistress-my-wedding-vows",
    title: "My Husband Gave His Mistress My Wedding Vows",
    author: "richard-pidwell",
    series: "The Bellweather Betrayals · Book 2",
    genres: ["romance"],
    subgenre: "Later-in-life romance",
    ku: true,
    asin: "",
    link: "https://richard-pidwell-author.piddypids.chatgpt.site/books",
    cover: "my-husband-gave-his-mistress-my-wedding-vows",
    featured: true,
    blurb: "Claire Maddox discovers that her husband has given another woman the wedding vows she wrote twenty years ago. With an anniversary celebration approaching, she is expected to promise forever again. Then Ethan Rowe returns to Bellweather—and Claire must decide whether she can trust herself enough to love someone new."
  },
  {
    slug: "the-garden-of-broken-promises",
    title: "The Garden of Broken Promises",
    author: "richard-pidwell",
    series: "The Garden of Unkept Vows · Book 1",
    genres: ["fantasy"],
    subgenre: "Romantasy",
    ku: false,
    comingSoon: true,
    asin: "",
    link: "https://richard-pidwell-author.piddypids.chatgpt.site/",
    cover: "the-garden-of-broken-promises",
    featured: true,
    blurb: "In Bellweather, every broken promise grows a flower. But this rose has bloomed before the betrayal. Ivy Wren knows the poisonous flowers left behind by broken vows. Then a black rose predicts the unthinkable: before dawn, a mother will surrender her daughter to the Crown."
  },
  {
    slug: "the-neighbours-silence",
    title: "The Neighbour's Silence",
    author: "richard-pidwell",
    series: "",
    genres: ["thriller"],
    subgenre: "British psychological thriller",
    ku: true, // Richard's own advert artwork says "Read now on Kindle Unlimited"
    asin: "B0HJBFNPMM",
    cover: "the-neighbours-silence",
    featured: true,
    blurb: "A British psychological thriller where the quietest street hides the loudest secrets."
  },
  {
    slug: "clear-to-proceed",
    title: "Clear to Proceed",
    author: "richard-pidwell",
    series: "The Solen Trilogy · Prequel",
    genres: ["thriller", "scifi"],
    subgenre: "Near-future conspiracy thriller",
    ku: false,
    asin: "B0H3936BLK",
    cover: "clear-to-proceed",
    featured: true,
    blurb: "Discover the conspiracy before entering the aftermath. The standalone prequel to The Narrow Water and The Solen Trilogy."
  },
  {
    slug: "the-static-bride",
    title: "The Static Bride",
    author: "richard-pidwell",
    series: "",
    genres: ["horror"],
    subgenre: "Occult horror",
    ku: false,
    asin: "B0HCM9GL3D",
    cover: "the-static-bride",
    featured: true,
    blurb: "A waterlogged VHS tape rehearses a wedding that hasn't happened yet. Mara Wren is the bride. She has never worn the veil. She has never met the groom."
  }
];
