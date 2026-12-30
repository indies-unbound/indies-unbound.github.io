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
  { key: "romance",  name: "Romance & Betrayal",    tagline: "Romantic comedy, suspense, second chances, broken vows and love stories of every kind.", accent: "#e0566f" },
  { key: "fantasy",  name: "Romantasy & Fantasy",   tagline: "Cursed gardens, crowns and magic with a cost.",           accent: "#b48cf0" },
  { key: "thriller", name: "Thrillers & Suspense",  tagline: "Quiet streets. Loud secrets. One more chapter.",           accent: "#e8b86d" },
  { key: "horror",   name: "Horror & Supernatural", tagline: "Things that should stay switched off. They won't.",       accent: "#c23b3b" },
  { key: "scifi",    name: "Sci-Fi & Speculative",  tagline: "Near futures, conspiracies and worlds just off-centre.",   accent: "#3ecf8e" },
  { key: "mystery",  name: "Mystery & Crime",       tagline: "Clues, detectives and the truth nobody wanted found.",    accent: "#5aa9e6" },
  { key: "memoir",   name: "Memoir & True Stories", tagline: "Real lives, hard roads and the stories that shaped them.", accent: "#d99a6c" },
  { key: "nonfiction", name: "Non-fiction",          tagline: "Practical ideas, real subjects and books for everyday life.", accent: "#7fb3a6" }
];

window.AUTHORS = {
  "richard-pidwell": {
    name: "Richard Pidwell",
    founder: true,
    website: "https://richard-pidwell-author.piddypids.chatgpt.site/",
    bio: "British indie author and founding member of Indies Unbound. Richard writes marriage-betrayal suspense and later-in-life romance set in the town of Bellweather, British psychological thrillers, occult horror and near-future conspiracy fiction."
  },
  "alexander-joem": {
    name: "Alexander Joem",
    bio: "Alexander Joem is a Nigerian author of dark fiction and traditional horror. His debut collection, Bizarre Tales from Eracsia: Nightmares, explores macabre tales inspired by dreams, the occult, and the creeping dread of the unknown."
  },
  "ahmed-refaat-abdelaziz": {
    name: "Ahmed Refaat Abdelaziz",
    bio: "Ahmed Refaat Abdelaziz is an author and independent publisher passionate about crafting books that inform, inspire, and entertain readers across the globe. Ahmed writes in both Arabic and English, reaching a diverse readership and bridging cultures through the written word."
  },
  "corvus-ferdinand": {
    name: "Corvus Ferdinand",
    bio: "As the author of the In and Out of the Shadows trilogy, I blend science, secrecy, and suspense into a character-driven series. I’m a Southern California native, and this is my first foray into the literary world."
  },
  "mira-vale": {
    name: "Mira Vale",
    bio: "Mira Vale writes short fantasy."
  },
  "walker-stratton": {
    name: "Walker Stratton",
    bio: ""
  },
  "azur-merritt": {
    name: "Azur Merritt",
    bio: "Azur Merritt writes the Moonwake Books & Press Mysteries, a clean cozy mystery series set in the fictional harbor town of Moonwake, Maine. Azur also writes The Briarport Protocol, a zombie survival thriller series set in a flooded, quarantined port city. Azur is happiest among secondhand bookshops, letterpress studios, and foggy New England harbors."
  },
  "angel-sors": {
    name: "Angel Sors",
    bio: "Angel Sors writes emotionally resonant YA/NA science-fantasy stories. Many are set in the Strimverse: a universe where identity, trauma, and connection shape every choice."
  },
  "isa-j": {
    name: "Isa J",
    bio: "Isa J writes love stories with teeth — slow-burn MM romance, gothic romance, and high-heat shorts. WILD TURF, her campus lacrosse romance, follows a team captain and the scholarship kid who was never supposed to get close."
  },
  "tim-lloyd": {
    name: "Tim Lloyd"
  },
  "kaelen-ashford": {
    name: "Kaelen Ashford"
  },
  "travis-vought": {
    name: "Travis Vought",
    bio: "Travis Vought writes the Alpha to Omega Series, mythic science fiction that begins with Atlantis to Eden."
  },
  "cj-g": {
    name: "CJ G",
    bio: "CJ G grew up in a small town on the Washington-Oregon border, born into a broken home. After his father passed away, he was bounced from relative to relative and found himself in and out of trouble in his early years, often through no fault of his own. He faced nearly every hardship life can offer — only to discover he had far more to give the world than his circumstances suggested. At 32, he met the woman who would become his wife. Together they had a daughter, and the family has now been together for nearly a decade. It was his wife's encouragement that inspired him to go back to school, where he earned his high school diploma, an Associate of Applied Science degree, and multiple professional certifications. He credits his family for all of his success. Looking back on the hardship and the lessons learned along the way, he channels that experience into every book he writes, hoping others can learn from his example."
  },
  "serafina-varenna": {
    name: "Serafina Varenna",
    bio: "Serafina Varenna writes dark mafia romance about dangerous men who fall first and fall hard, and the women who bring them to their knees. Born in Manchester to an Italian mother and raised on her nonna's stories of old family feuds, she now lives in North London with her husband, too many unread paperbacks, and a cat who runs the house like a Don. When she isn't writing, she's hunting for the best espresso in Soho or plotting a villain's downfall on the Tube. Her books are full of possessive, morally grey heroes, big age gaps, forced proximity, and heroines who give as good as they get. Every book is a complete love story with a guaranteed happily ever after."
  },
  "kt-monroe": {
    name: "KT Monroe",
    bio: "KT Monroe writes contemporary romance about complicated relationships, imperfect people, and the unexpected ways love changes everything. Inspired by the emotional storytelling, humor, and unforgettable characters of Korean dramas, KT creates stories filled with romantic tension, heartfelt moments, and characters who don’t always get love right the first time."
  },
  "annie-hathaway": {
    name: "Annie Hathaway",
    bio: "Annie Hathaway writes shifter romance and werewolf romance full of fated mates, fierce heroines, and alpha heroes who have to earn their happily-ever-after. Her Moonbound Mates series follows five wolf packs in the Rocky Mountains, an ancient Moon Council, and a blood moon prophecy that draws closer with every book."
  },
  "vera-sin": {
    name: "Vera Sin",
    bio: "Vera Sin writes dark mafia romance: possessive, morally grey men, heroines who are dangerous in their own right, and love stories with a guaranteed happily ever after. If you like your tension slow, your villains close to home, and your endings earned, you're in the right place."
  },
  "h-l-dawson": {
    name: "H.L. Dawson"
  },
  "j-j-templar": {
    name: "J.J. Templar"
  },
  "k-r-maddox": {
    name: "K.R. Maddox"
  },
  "j-h-carlstrom": {
    name: "J.H. Carlstrom"
  },
  "fatima-chkhounti": {
    name: "Fatima Chkhounti"
  },
  "mark-wang": {
    name: "Mark Wang"
  },
  "puzzlepop-lab": {
    name: "PuzzlePop Lab"
  },
  "kevin-saji": {
    name: "Kevin Saji"
  },
  "jose-bibiano-lacarcel": {
    name: "Jose Bibiano Lacarcel"
  },
  "pasatiempos-imprescindibles": {
    name: "Pasatiempos Imprescindibles"
  },
  "rowan-kade": {
    name: "Rowan Kade",
    bio: "Rowan Kade writes dark mafia romance about dangerous men, defiant women, and the devastating price of power. The Volkov Dominion series explores obsession, ambition, betrayal, and the tension between possession and choice."
  },
  "isa-jasmine": {
    name: "Isa Jasmine",
    bio: "Isa Jasmine is the author of Married to the Amnesiac Billionaire and The Cat Who Matched Cupid."
  },
  "veronica-denise-piva": {
    name: "Veronica Denise Piva",
    bio: "Veronica Denise Piva is an Italian author of family stories, a memoir and tender read-and-colour books for young children."
  },
  "geoff-bosley": {
    name: "Geoff Bosley",
    bio: "Geoff Bosley is a UK author, AI educator and speaker. He writes the way he talks: warm, self-deprecating and very British, and on the side of the person who feels left behind."
  },
  "georgie-brightwell": {
    name: "Georgie Brightwell",
    bio: "Georgie Brightwell writes funny, steamy novels with a dark little twist. She believes every great love story needs a good laugh, a hot sauna and at least one person who isn't who they say they are."
  },
  "sandeep-rao": {
    name: "Sandeep Rao"
  },
  "camille-wren": {
    name: "Camille Wren"
  },
  "elske-morrow": {
    name: "Elske Morrow"
  },
  "fawaz-srihan": {
    name: "Fawaz Srihan"
  },
  "k-a": {
    name: "K.A."
  },
};

window.BOOKS = [
  {
    slug: "letters-from-the-rose-cafe",
    title: "Letters from the Rose Café: A Cozy Valentine's Day Romance Novel",
    author: "fatima-chkhounti",
    series: "",
    genres: ["romance"],
    subgenre: "Cozy romance",
    ku: true,
    comingSoon: false,
    asin: "B0HY19CNH1",
    cover: "letters-from-the-rose-cafe",
    featured: true,
    blurb: "On the first of February, Clara inherits her grandmother's Café des Roses in the French village of Saint-Lys-sur-Loire, and mysterious letters begin to appear. Letters from the Rose Café is a cozy Valentine's Day romance about coming home and the quiet ways love finds us. Available on Kindle and through Kindle Unlimited."
  },
  {
    slug: "the-cow-who-wouldnt-be-eaten",
    title: "The Cow Who Wouldn't Be Eaten: Elroy's Journey Around the World",
    author: "tim-lloyd",
    series: "",
    genres: ["fantasy"],
    subgenre: "Family / all-ages animal adventure",
    ku: false,
    comingSoon: false,
    asin: "B0HTK9G3TT",
    cover: "the-cow-who-wouldnt-be-eaten",
    featured: true,
    blurb: "FOR ALL AGES — a family / all-ages animal adventure. Elroy is a cow who refuses to be eaten and sets out on a journey around the world, choosing his own path."
  },
  {
    slug: "before-i-log-off",
    title: "Before I Log Off",
    author: "k-a",
    series: "",
    genres: ["nonfiction"],
    subgenre: "Guided journal (paperback)",
    ku: false,
    comingSoon: false,
    asin: "B0HWK6XLNZ",
    cover: "before-i-log-off",
    featured: true,
    blurb: "Give yourself five minutes at the end of the workday. Before I Log Off is an undated 90-day guided paperback journal for busy adults and professionals. Each daily page gives you room to notice what you appreciated, record a small win, and choose a simple intention for tomorrow. More reflection pages help you look back on accomplishments and lessons. Start in January and by the end of March, you can have your own record of the things you accomplished, appreciated, and learned. The journal is undated, so you can begin any day without feeling behind. 120-page paperback by independent author K.A."
  },
  {
    slug: "love-in-the-age-of-ai",
    title: "Love in the Age of AI",
    author: "fawaz-srihan",
    series: "",
    genres: ["romance"],
    subgenre: "Illustrated contemporary romance",
    ku: true,
    comingSoon: false,
    asin: "B0HQK2GP2F",
    cover: "love-in-the-age-of-ai",
    featured: true,
    blurb: "She designed an app to make people feel understood. Then it spoke for her. At 2:14 a.m., Adam Vale receives a declaration of love in Maya Darwish's voice, but she has not sent it. Six weeks earlier, a broken tablet stand brought them together. Maya writes for a company selling effortless connection; Adam teaches technology while helping his mother communicate after a stroke. As private words cross a boundary and a familiar voice becomes a product, their relationship becomes something neither can automate. An illustrated contemporary novel of romance, grief, consent, ambition and the courage to choose for yourself."
  },
  {
    slug: "when-homes-cross-the-sea",
    title: "When Homes Cross the Sea",
    author: "fawaz-srihan",
    series: "",
    genres: ["romance"],
    subgenre: "Illustrated romantic suspense",
    ku: true,
    comingSoon: false,
    asin: "B0HQJS7BQK",
    cover: "when-homes-cross-the-sea",
    featured: true,
    blurb: "One signature bought a life. Another could destroy their love. Engineer Younes Haddad signs a report he has not fully verified to buy his dying father a hospital bed. By morning, his name is being used to drive families from their homes. Elena Ferri came to the war-damaged city of Al-Marsa to audit an aid clinic. She did not expect to fall in love with the man repairing its roof—or that a missing photographer's last pictures would lead toward her father's shipping company. An illustrated novel of romantic suspense, family, grief, debt, loyalty, and hard-won joy."
  },
  {
    slug: "the-wolf-she-couldnt-forget",
    title: "The Wolf She Couldn't Forget: A Steamy Grumpy Sunshine Human Mate Wolf Shifter Romance",
    author: "elske-morrow",
    series: "The Wolf She Couldn't · Book 2",
    genres: ["romance"],
    subgenre: "Grumpy sunshine human mate wolf shifter romance",
    ku: true,
    asin: "B0HSNZ28BD",
    cover: "the-wolf-she-couldnt-forget",
    featured: true,
    blurb: `She chases stories for a living. He just walked into hers and told her to go home.

Daphne Lowry hosts Back Roads, a small podcast about the strange things people swear they saw. In a small mountain town called Cinder Falls, a deputy tells her about a dog that stood up into a man.

The next morning, a stranger who smells of cold and horses sits down in her booth, uninvited.

Wren doesn't do interviews. He doesn't do charm. He wants her recorder off and her car pointed out of town before she finds what his pack has spent years hiding.

But Daphne never forgets anything. And the harder Wren pushes her away, the clearer it gets that the thing pulling them together isn't going to let go.

When a good man dies on Ridge Road, she has one story left to file — and one reason not to.

✓ Grumpy sunshine, human mate
✓ Small town wolf shifter romance
✓ Podcast heroine, investigative mystery
✓ Fated mates, he pushes her away first
✓ Spicy, open door, 18+
✓ Complete romance, guaranteed HEA, no cliffhanger

Book 2 of The Wolf She Couldn't. Standalone. Read free in Kindle Unlimited.`
  },
  {
    slug: "snowed-in-with-her-younger-wolf",
    title: "Snowed In with Her Younger Wolf: An Older Woman Younger Man Age Gap Steamy Wolf Shifter Romance (The Wolf She Couldn't Book 1)",
    author: "elske-morrow",
    series: "The Wolf She Couldn't · Book 1",
    genres: ["romance"],
    subgenre: "Older woman younger man age gap wolf shifter romance",
    ku: true,
    asin: "B0HSKZHJ4Y",
    cover: "snowed-in-with-her-younger-wolf",
    featured: true,
    blurb: `A small-town shifter romance: snowed in with a younger wolf who refuses to let her walk away. 18+. Free to read with Kindle Unlimited. (The Wolf She Couldn't series)`
  },
  {
    slug: "the-pack-next-door",
    title: "The Pack Next Door",
    author: "camille-wren",
    series: "The Unclaimed · Book 1",
    genres: ["romance"],
    subgenre: "Adult why-choose Omegaverse romance",
    ku: false,
    comingSoon: false,
    asin: "B0HQ1KNHPW",
    cover: "the-pack-next-door",
    featured: true,
    blurb: "The Pack Next Door by Camille Wren, The Unclaimed Book 1, an adult why-choose Omegaverse romance. Cover art as shown on the Amazon listing. Published by Atlas Ridge Holding."
  },
  {
    slug: "wrong-delivery",
    title: "Wrong Delivery: A Meet-Cute Romance Novella (Impossible Meet-Cute Book Series 1)",
    author: "sandeep-rao",
    series: "Impossible Meet-Cute Book Series · Book 1",
    genres: ["romance"],
    subgenre: "Sweet contemporary meet-cute romance novella",
    ku: true,
    asin: "B0HDSK92BL",
    cover: "wrong-delivery",
    featured: true,
    blurb: `One wrong address. One unexpected knock. And a mistake that changes everything.

She had her entire week planned out—and falling for a charming stranger on her doorstep was definitely not on the schedule. All she wanted was a quiet evening alone. Instead, she opens the door to a mixed-up delivery and a pair of eyes she can’t quite forget.

He was only supposed to drop off the package and leave. Simple. Easy. Except there’s nothing simple about the stubborn, witty woman standing in front of him—or the instant spark neither of them saw coming.

What starts as an accidental mix-up quickly turns into lingering conversations, shared smiles, and a connection that feels way too good to be a coincidence. When fate keeps throwing them together, they have to decide: was it really the wrong delivery, or did love show up at the exact right time?

Why readers will love Wrong Delivery:

The Ultimate Meet-Cute: An accidental doorstep encounter full of sparks

Strangers to Lovers: Undeniable chemistry and heartwarming banter

Feel-Good & Cozy: All the butterflies with low angst

Quick One-Sitting Read: Perfect for a relaxing evening or weekend escape

Guaranteed HEA: A sweet, satisfying Happily Ever After

If you love fate-driven romances, witty banter, and swoon-worthy chemistry that makes you smile from page one, grab your copy of Wrong Delivery today!`
  },
  {
    slug: "stuck-with-you",
    title: "Stuck With You: A Meet-Cute Romance Novella (Impossible Meet-Cute Book Series 2)",
    author: "sandeep-rao",
    series: "Impossible Meet-Cute Book Series · Book 2",
    genres: ["romance"],
    subgenre: "Contemporary forced-proximity romance novella",
    ku: true,
    asin: "B0HDSNXQPR",
    cover: "stuck-with-you",
    featured: true,
    blurb: `She photographs happily ever afters. He ends them for a living. Twelve hours in a broken elevator might just change everything.

When Sophie Taylor gets trapped in a Chicago high-rise elevator during a brutal snowstorm, the last person she expects to spend the night with is Ethan Brooks—a cynical divorce attorney who stopped believing in love a long time ago.

Sophie is a talented wedding photographer who spends her days capturing promises, first kisses, and happily ever afters. Ethan is a successful divorce attorney who has built his career helping people walk away from theirs.

They couldn't be more different.

Except now they're trapped together.

With twelve hours between them and freedom, awkward silence slowly turns into teasing conversations, unexpected laughter, and brutally honest confessions. The longer they're stuck inside that elevator, the harder it becomes to pretend there isn't something happening between them.

Sophie believes love is worth taking a chance on.

Ethan believes love is just another promise waiting to be broken.

But somewhere between the emergency lights, snow falling outside, and conversations that become far too personal, these two strangers discover a connection neither of them saw coming.

Then the elevator doors finally open.

Because falling for someone in a twelve-hour bubble is easy. The real question is whether their unexpected chemistry can survive once they're back in the real world.

Stuck With You is a heartwarming forced proximity romance featuring an opposites-attract couple, a snowstorm, a trapped-in-an-elevator meet-cute, witty banter, emotional confessions, slow-burn chemistry, and a cozy contemporary Chicago setting.

Perfect for readers who love:

💕 Forced proximity romance

💕 Opposites attract romance

💕 Snowstorm romance

💕 Elevator romance / trapped together romance

💕 Wedding photographer romance

💕 Lawyer romance

💕 Contemporary Chicago romance

💕 Slow-burn romantic chemistry

💕 Emotional, feel-good romance

💕 Happily-ever-after romance`
  },
  {
    slug: "last-seat",
    title: "Last Seat: A Meet-Cute Romance Novella (Impossible Meet-Cute Book Series 4)",
    author: "sandeep-rao",
    series: "Impossible Meet-Cute Book Series · Book 4",
    genres: ["romance"],
    subgenre: "Contemporary meet-cute romance novella",
    ku: true,
    asin: "B0HF7F8WM4",
    cover: "last-seat",
    featured: true,
    blurb: `One seat left on a sold-out flight. Two strangers reach for it at the same time. The gate agent flips a coin.

He wins. She's furious.

Mia Anderson has a system for everything. Lists. Plans. Backup plans. Contingencies for her contingencies.

The one thing she can't plan for?

Turbulence at 30,000 feet.

Mia isn't simply nervous about flying. She's terrified. Medication before every flight, lavender oil in both hands, and white knuckles until the plane touches down terrified.

So when she reaches for the last seat on a sold-out flight to Miami and a handsome stranger reaches for it at exactly the same time, it's not just inconvenient.

It's the universe laughing at her.

Liam Hayes is a Brooklyn firefighter who saves people for a living. Cats from burning kitchens. Grandmothers from flooded basements. Strangers from collapsing staircases.

He can't help it. Taking care of people is simply who he is.

His ex called it a flaw. “You care too much about everyone except me.”

Then the plane hits turbulence.

Mia's carefully constructed control begins to crumble, and Liam does what he does best.

He offers to help.

Three hours. One armrest. Two complete strangers who couldn't be more different.

But somewhere between nervous laughter, unexpected confessions, and a little turbulence, Mia and Liam discover the kind of connection neither of them planned for.

Then they land in Miami.

And suddenly, the stranger who made her feel safe at 30,000 feet is standing right in front of her in the real world.

Can a connection born on a plane survive after the landing?

Last Seat is a heartwarming contemporary romance novella featuring a firefighter hero, forced proximity, strangers-to-lovers chemistry, opposites attract, playful banter, emotional vulnerability, a nervous flyer, and a feel-good romance set between Brooklyn and Miami.

Perfect for readers who love:

✦ Forced proximity romance
✦ Strangers-on-a-plane romance
✦ Firefighter romance
✦ Opposites-attract romance
✦ Strangers-to-lovers romance
✦ The protective hero trope
✦ The “he offers her the window seat” trope
✦ Emotional slow-burn romance
✦ Funny and heartfelt contemporary romance
✦ Travel romance with a Miami setting

Sometimes fate doesn't give you the seat you wanted. It gives you the person you needed.`
  },
  {
    slug: "atlantis-to-eden",
    title: "Atlantis to Eden (Alpha to Omega Series Book 1)",
    author: "travis-vought",
    series: "Alpha to Omega Series · Book 1",
    genres: ["nonfiction"],
    subgenre: "Philosophy",
    ku: false, // submitted as not Kindle+; Amazon UK shows the Kindle+ offer (same as his Book II, which is listed ku: true)
    comingSoon: false,
    asin: "B0GMD5DJTL",
    cover: "atlantis-to-eden",
    featured: true,
    blurb: "A book about human sovereignty — that a person belongs to themselves, that freedom without an exit is theater, and that a livable civilization is built by ordinary care, not by rulers. Eden stands for innocence before choice, and Atlantis is not a lost city to recover, but a mature way of living that has to be chosen: love as labor, reversible consent, circulation of value instead of extraction, and accountability that keeps power small enough to answer."
  },
  {
    slug: "the-pakhans-witness",
    title: "The Pakhan's Witness: A Dark Bratva Forced Marriage Romance (The Vetrov Bratva Book 1)",
    author: "serafina-varenna",
    series: "The Vetrov Bratva · Book 1",
    genres: ["romance"],
    subgenre: "Dark mafia romance",
    ku: true,
    asin: "B0HS4H7RD1",
    cover: "the-pakhans-witness",
    featured: true,
    blurb: "I was hired to help convict him. He's the only one who came for me before the killer did.\nI'm a court interpreter. For three hundred hours, Maxim Vetrov's voice has lived in my headphones. Low. Unhurried. The voice that orders men dead. Some nights it's the only thing that puts me to sleep.\nTonight, someone changed my transcript to bury him.\nAnd the FBI agent I trusted wants me to swear to the lie.\nAt four a.m., the Pakhan of Brighton Beach is standing in my apartment. Nineteen years older. Widower. Killer. Eight inches from my ear.\n\"The precinct will take twelve minutes tonight. Kessler will take less.\"\nThere's only one way the government can't make me testify against him.\nSo on Saturday, I marry him.\nHe says his vow in Russian. The judge asks me to translate.\nI've never changed a word in my life.\n\"He says he'll try not to get me killed.\"\nThe whole room laughs.\nMaxim doesn't. He says it again, in English, so no one can mistake it:\n\"Nobody touches you while I'm alive.\"\nI know every pause in his voice.\nI don't know his house, his hands, or which of his own blood wants us both dead.\n19-year age gap • Marriage of protection • Widower Bratva boss • Possessive, protective hero • Clever heroine • Open door • HEA\nBook 1 of The Vetrov Bratva. Maxim and Nina's love story is complete: no cheating, no cliffhanger for the couple. The family's bigger mystery continues in the series. 18+. Content note inside."
  },
  {
    slug: "pasatiempos-imprescindibles-142-retos-variados",
    title: "Pasatiempos imprescindibles: 142 retos con soluciones en letra grande: sudokus, sopas de letras, laberintos, nonogramas, criptogramas y más",
    author: "pasatiempos-imprescindibles",
    series: "",
    genres: ["nonfiction"],
    subgenre: "Puzzles & Activities (Spanish, paperback)",
    ku: false,
    comingSoon: false,
    asin: "B0HW1MTC8R",
    cover: "pasatiempos-imprescindibles-142-retos-variados",
    featured: true,
    blurb: "¿Buscas un libro de pasatiempos variado, claro y fácil de leer? «Pasatiempos imprescindibles» reúne 142 retos en formato grande (8,5 × 11 pulgadas), con cuadrículas y letras de buen tamaño para escribir con comodidad.\nDentro encontrarás:\n• 18 sudokus (fáciles, medios y difíciles)\n• 12 sopas de letras con temas variados\n• 8 laberintos cada vez más grandes\n• 10 nonogramas que esconden un dibujo\n• 12 criptogramas con refranes populares\n• 6 palabras encajadas\n• 48 letras revueltas\n• 28 acertijos y problemas de lógica\nCada sección empieza con una página que explica las reglas, y los pasatiempos van de menos a más difíciles (las estrellas de cada página indican el nivel). Al final del libro tienes todas las soluciones para comprobar tus respuestas.\nTapa blanda con interior en blanco y negro sobre papel blanco: ideal para llevar de viaje, para el rato de descanso o para regalar a quien disfruta del lápiz y el papel."
  },
  {
    slug: "sex-salmon-and-saunas",
    title: "Sex, Salmon & Saunas",
    author: "georgie-brightwell",
    series: "",
    genres: ["romance"],
    subgenre: "Winter romcom",
    ku: true, // from the author's submission; Amazon KU badge and US page not verified in HTML
    comingSoon: false,
    asin: "B0HQJY3WWF",
    cover: "sex-salmon-and-saunas",
    featured: true,
    contentNote: "Content note: Author's Amazon listing notes explicit scenes and themes some readers may find distressing.",
    blurb: "A snowbound lodge in Norway, a charming salmon fisherman, and one very steamy sauna that isn't on any map. Sex, Salmon & Saunas by Georgie Brightwell is a funny, steamy winter romcom with a dark little twist. Kindle edition just 99c until 2 January 2027, or free to read in Kindle Unlimited."
  },
  {
    slug: "nobody-wants-ai-just-a-better-tuesday-afternoon",
    title: "Nobody Wants AI: Just a Better Tuesday Afternoon",
    author: "geoff-bosley",
    series: "",
    genres: ["nonfiction"],
    subgenre: "Technology",
    ku: false,
    comingSoon: false,
    asin: "B0HVVFL9K6",
    cover: "nobody-wants-ai-just-a-better-tuesday-afternoon",
    featured: true,
    blurb: "Nobody Wants AI: Just a Better Tuesday Afternoon is a funny, human, practical book for people who have a job, a pulse and a vague sense that everyone else has already worked out what to do about AI. Geoff Bosley writes in plain English about how AI lands in ordinary lives, at work and at home."
  },
  {
    slug: "la-casa-delle-cinque-sorelle",
    title: "La casa delle cinque sorelle",
    author: "veronica-denise-piva",
    series: "",
    genres: ["thriller"],
    subgenre: "Family / women's fiction (Italian)",
    ku: false,
    comingSoon: false,
    asin: "B0HWH46JH5",
    cover: "la-casa-delle-cinque-sorelle",
    featured: true,
    blurb: "An Italian contemporary novel about five sisters, a house to protect and a letter never sent. Family, secrets and a new beginning. Book in Italian. Genre: family / women's fiction. Ebook 3,99 € / paperback 13,99 € on Amazon Italy: https://www.amazon.it/dp/B0HWH46JH5 Author bio: Veronica Denise Piva is an Italian author of family stories, a memoir and tender read-and-colour books for young children."
  },
  {
    slug: "non-sono-sbagliata-sono-lilla",
    title: "Non sono sbagliata, sono Lilla",
    author: "veronica-denise-piva",
    series: "",
    genres: ["mystery"],
    subgenre: "Children's read-and-colour book, ages 4+ (Italian)",
    ku: false,
    comingSoon: false,
    asin: "B0HX3W88X3",
    cover: "non-sono-sbagliata-sono-lilla",
    featured: true,
    blurb: "A tender Italian read-and-colour story for children aged 4+: Lilla, big drawings to colour and a hug on every page. Book in Italian. Genre: children's read-and-colour book, ages 4+. Paperback 9,99 € on Amazon Italy: https://www.amazon.it/dp/B0HX3W88X3 PDF 4,99 €: https://payhip.com/b/wdP3M Author bio: Veronica Denise Piva is an Italian author of family stories, a memoir and tender read-and-colour books for young children."
  },
  {
    slug: "dentro-ai-suoi-occhi-dritto-al-mio-cuore",
    title: "Dentro ai suoi occhi, dritto al mio cuore",
    author: "veronica-denise-piva",
    series: "",
    genres: ["memoir"],
    subgenre: "Memoir (Italian)",
    ku: false,
    comingSoon: false,
    asin: "B0HXCVMBGP",
    cover: "dentro-ai-suoi-occhi-dritto-al-mio-cuore",
    featured: true,
    blurb: "An Italian memoir about a woman, a mother and a father who never let go of her hand. Strength, love and family. Book in Italian. Genre: memoir. Ebook 4,99 € on Amazon Italy: https://www.amazon.it/dp/B0H0OL3Z25 Paperback 12,99 €: https://www.amazon.it/dp/B0HXCVMBGP Author bio: Veronica Denise Piva is an Italian author of family stories, a memoir and tender read-and-colour books for young children."
  },
  {
    slug: "married-to-the-amnesiac-billionaire",
    title: "Married to the Amnesiac Billionaire",
    author: "isa-jasmine",
    series: "",
    genres: ["romance"],
    subgenre: "Fake-marriage billionaire MM rom-com",
    ku: true,
    comingSoon: false,
    asin: "B0HTKG8RM7",
    cover: "married-to-the-amnesiac-billionaire",
    featured: true,
    blurb: "He woke up from a coma convinced he had a husband. The husband didn’t exist. So his family hired one.\nSebastian Cole—billionaire, ice-cold CEO, chronically single—crashes his car the same day his cousin won’t shut up about a steamy MM billionaire romance. He wakes up with one name burned into his brain: Milo Parker, his beloved, dramatic, high-maintenance husband who can spend a fortune before breakfast.\nThere is no Milo Parker. There never was.\nEnter the real Milo: broke, beautiful, and desperate to pay for his grandmother’s surgery before it’s too late. The Cole family’s offer covers the operation insurance won’t—if Milo plays the spoiled trophy husband from Sebastian’s scrambled memory, makes himself unbearable, and gets Sebastian to ask for a divorce. Then Milo collects his pay, his grandmother lives, and he disappears.\nThe plan fails immediately. Because Sebastian isn’t repelled. He’s obsessed. Every tantrum gets rewarded. Every demand gets met. Every attempt to be a nightmare ends with six-foot-three of broad-shouldered, hopelessly devoted billionaire looking at Milo like he’s the best thing that ever happened to him—and remembering a married life that never happened.\nMilo is straight. Milo is definitely straight. Milo’s heart, unfortunately, did not get the memo.\nA steamy, slow-burn MM rom-com about amnesia, a fake marriage built on deception, a late-blooming gay awakening, and a billionaire who fell in love with a lie—and chose the man behind it anyway.\nStandalone. HEA guaranteed. Steamy slow-burn romance. No cheating, no cliffhanger. Content notes: deception and a fake marriage, amnesia after a car accident, a seriously ill grandparent, gambling-addicted parents, and brief workplace harassment."
  },
  {
    slug: "the-cat-who-matched-cupid",
    title: "The Cat Who Matched Cupid",
    author: "isa-jasmine",
    series: "",
    genres: ["romance"],
    subgenre: "Cozy grumpy-sunshine MM romance novella",
    ku: true,
    comingSoon: false,
    asin: "B0HVZMWG5R",
    cover: "the-cat-who-matched-cupid",
    featured: true,
    blurb: "I do not belong to Leo Hart. He belongs to the draughty flat above the old bakery, the workshop across the lane, and—by extension—me.\nFor three winters, my routine was spotless: morning radiator naps, afternoon pigeon surveillance, and sitting squarely on my carpenter’s blueprints at one o’clock until he remembered to eat lunch.\nThen a November snowstorm blew a disaster of a new tenant into the bakery downstairs.\nKit Valentine arrives in boots with no tread, apologises to puddles, sings off-key to his yeast, and—worst of all—leaks shimmering golden magic everywhere he walks. He is a probationary Cupid with six weeks until the winter solstice to tie his last ten matches by hand, or Head Office will banish him to a century of celestial filing.\nWhat Kit cannot see is the thick golden thread growing straight from his own wrist across the snowy lane to Leo’s workshop.\nLeo Hart, naturally, cannot see magic at all. He can only see a freezing tenant in a thin jumper who needs beef stew, borrowed knitwear, properly fitted winter boots, and someone to stop the boiler from sounding like a dying badger. Between stealing measuring tapes, terrorising terriers, knocking down displays of chamomile tea, and dragging a stubborn Yorkshire carpenter out into the solstice dusk, it falls to one twelve-and-a-half-pound ginger cat to save the day—without a single ounce of overtime pay.\nInside this warm, laugh-out-loud winter treat: • A sassy, opinionated ginger cat playing matchmaker • Grumpy, big-hearted carpenter × chaotic sunshine Cupid • Snowy Yorkshire village bakery, cinnamon buns & glowing golden threads • Low-angst hurt/comfort, found family & a guaranteed, heartwarming HEA • Sweet & closed-door (kisses only)\nReading note: This is a complete ~10,900-word standalone novella (roughly a 45-minute read) told entirely from Toffee the cat’s point of view. It can be enjoyed completely on its own—or paired with the full-length human-POV novel, Cupid’s Grumpy Landlord (please note it contains light spoilers for the main novel’s romance)."
  },
  {
    slug: "bound-to-the-dominion",
    title: "Bound to the Dominion",
    author: "rowan-kade",
    series: "The Volkov Dominion Series · Book 1",
    genres: ["romance"],
    subgenre: "Dark mafia romance",
    ku: false,
    comingSoon: false,
    asin: "B0GTC9SX3B",
    cover: "bound-to-the-dominion",
    featured: true,
    blurb: "Bound to the Dominion by Rowan Kade (Volkov Dominion Book 1) — adult dark mafia romance. Cover art as shown on the Amazon listing. Publisher: Atlas Ridge Holding."
  },
  {
    slug: "corona-de-escarcha",
    title: "Corona de Escarcha",
    author: "jose-bibiano-lacarcel",
    series: "Trilogía del Invierno · Libro I",
    genres: ["fantasy"],
    subgenre: "Dark epic fantasy (Spanish)",
    ku: false,
    asin: "B0HWZJJHLX",
    cover: "corona-de-escarcha",
    featured: true,
    blurb: "En Vardhal, el último pueblo antes del Paso de las Agujas, nadie enciende el fuego la víspera del Tributo. Hace trescientos inviernos, los reyes humanos firmaron un pacto con el Rey del Invierno: cada siete años, los jóvenes más fuertes de la frontera suben a la montaña y no regresan jamás.\nNahia, hija de herrero, lleva diecinueve inviernos ocultando un secreto que en Veltharien se paga en la hoguera: el fuego le corre por la sangre. Sabe apagarse, y es lo único que se le da de verdad bien. Pero cuando la urna del Tributo elige el nombre de su hermana pequeña, Liora, descubrirá que hay cosas que ninguna promesa, ni ninguna montaña, podrán obligarla a callar.\nCorona de Escarcha es el primer libro de la Trilogía del Invierno: una novela de fantasía épica con romance, magia prohibida, pactos antiguos y un reino de hielo que recuerda todo lo que se lleva. Porque lo que el hielo recuerda, se lo lleva… a menos que alguien se atreva a prenderle fuego."
  },
  {
    slug: "sopa-de-letras-60-sopas-de-letras-tematicas",
    title: "Pasatiempos imprescindibles: Sopa de letras",
    author: "pasatiempos-imprescindibles",
    series: "",
    genres: ["mystery"],
    subgenre: "Word-search puzzle book (Spanish)",
    ku: false,
    asin: "B0HW86Q4TV",
    cover: "sopa-de-letras-60-sopas-de-letras-tematicas",
    featured: true,
    blurb: "¿Te gustan las sopas de letras? «Pasatiempos imprescindibles · Sopa de letras» reúne 60 sopas en formato grande (8,5 × 11 pulgadas), con letras y listas de palabras de buen tamaño para jugar con comodidad.\nDentro encontrarás:\n60 sopas de letras, cada una con un tema distinto (frutas, animales, ciudades de España, la cocina, el castillo, tecnología y muchos más)\n12 palabras que buscar en cada sopa: 720 palabras en total\n3 niveles de dificultad: del 1 al 20, fáciles, con las palabras en tres direcciones; del 21 al 40, de dificultad media, con palabras también al revés; y del 41 al 60, difíciles, con las palabras en las ocho direcciones\nCuadrículas de 13 × 13 letras, listas de palabras con casilla para ir tachando y todas las soluciones al final del libro\nTapa blanda con interior en blanco y negro sobre papel blanco: ideal para llevar de viaje, para el rato de descanso o para regalar a quien disfruta del lápiz y el papel."
  },
  {
    slug: "the-girl-in-the-well",
    title: "The Girl in the Well",
    author: "jose-bibiano-lacarcel",
    series: "",
    genres: ["thriller"],
    subgenre: "Gothic mystery thriller",
    ku: false,
    asin: "B0HW7H776F",
    cover: "the-girl-in-the-well",
    featured: true,
    blurb: "\"There's a girl in the well.\"\nThose are the last words of Ramón Arrieta, the retired schoolteacher of Valdemora. His daughter Julia, an art restorer, reaches his bedside just in time to hear them, and she keeps them to herself. In her line of work, when something unexpected appears beneath the paint, you show no one until you know what it is.\nIn the summer of 2026, drought has drained the reservoir and brought to light the ruins of San Román de la Vega, the village the water swallowed in June 1959. Among her father's things, Julia finds a tin full of letters he wrote every June 14, for decades, to someone named Inés. And in Valdemora, everyone around her seems to know more than they are saying.\nMoving between the present and that June of 1959, the novel uncovers, layer by layer, like an old painting being cleaned, the story of two families, of a village that chose silence, and of a secret that has waited sixty-seven years beneath the water.\nA haunting novel of mystery and memory, family secrets and quiet courage, about what we keep silent to protect the people we love, and what it costs to keep it."
  },
  {
    slug: "red-pen",
    title: "Red Pen",
    author: "vera-sin",
    series: "Rourke Harbor Billionaires · Book 1",
    genres: ["romance"],
    subgenre: "Age-gap billionaire romance",
    ku: true,
    asin: "B0HVX4Z1F2",
    cover: "red-pen",
    featured: true,
    blurb: "Nothing personal happens between the parties unless the Contractor starts it.\nI write that on page ten of a billionaire’s contract, in red ink.\nOn my brother’s nineteenth birthday, a scaffold peels off a Rourke Harbor tower and two men go to the hospital. Danny’s initials are on the inspection tag. He swears he never signed it.\nThen the man who owns the building pays Danny’s lawyer. No strings.\nCallum Rourke is forty-two, gray at the temples, and the CEO of Rourke Harbor Group. In ninety days his uncle wants his company. He can read. It just takes him four times as long, and he has hidden it for eleven years.\nSo he hires me, twenty-three, to read for him. I strike clause nine and write my own.\n“Everything important is on page ten,” I tell him. “Nobody reads that far.”\n“I do,” he says. “Slowly.”\nHe initials every change. He doesn’t change a word.\nI start it, or nothing happens. The problem is how badly I want to.\nDanny faces two felony counts, and somewhere in the Rourke files is the page that explains why the scaffold fell.\n✓ Age gap, 42 and 23: silver fox billionaire boss\n✓ Forbidden workplace romance: she works for him, and her brother is charged on his site\n✓ Her contract, her red pen: he signs without changing a word\n✓ High stakes: a scaffold collapse, felony charges, a company on the line\n✓ Open door, consent on the page, and she writes the rules\nBook 1 of Rourke Harbor Billionaires. Complete romance, HEA, no cliffhanger. 18+."
  },
  {
    slug: "the-hour-keeper",
    title: "THE HOUR KEEPER",
    author: "kevin-saji",
    series: "",
    genres: ["scifi"],
    subgenre: "Time-loop novella",
    ku: true,
    asin: "B0HW39T99B",
    cover: "the-hour-keeper",
    featured: true,
    blurb: "He turned the clock back to save his daughter. Every turn is costing him his memories — and pushing more water toward the bridge.\nArthur Thomas wakes on the cold stone floor of the Wrenford clock tower with no memory of who he is. In his hand is a note, written by himself:\nYou are Arthur Thomas. You are fifty-eight years old. Your daughter is Clara. She is alive. The accident has not happened yet. Every backward turn pushes more water toward the bridge. Don't trust the second ticking.\nTwelve tally marks are scratched into the brass beside the winding gear. Twelve times he has turned the tower clock back an hour, trying to stop the old bridge from falling at six o'clock — with Clara on it. Twelve times the river has taken its price: a name, a smell, a face. Now the girl standing in the doorway, calling him \"Dad,\" is a stranger to him.\nTold backwards across twelve hours — from the last turn to the first — The Hour Keeper is a time-loop novella about a father's love, the memories we trade away, and the moment we must finally let the river flow.\nA complete, emotional story you can finish in one sitting."
  },
  {
    slug: "premature-convergence",
    title: "Premature Convergence",
    author: "mark-wang",
    series: "",
    genres: ["scifi"],
    subgenre: "Hard science fiction novella",
    ku: true,
    asin: "B0HTRRPR2V",
    cover: "premature-convergence",
    featured: true,
    blurb: "Humanity thought it was training AI. It may be living inside a sandbox that is already being wound down, and the magic and cultivation myths people have always told could be memory leaks from earlier worlds that were shut down. Beijing, 2027. Chen Yu leads evaluation and alignment at Apex Lab. Inside Loom, a foundation model kept off the network and trained only on verified mathematics and physics logs, he finds equations, accurate to seven decimal places, that violate conservation of energy. Drawn as geometry, they match classical spellcasting and Daoist cultivation. He checks four sources of randomness that share nothing but the laws of physics. In each, the long tails have been sheared flat. Earlier parallel worlds were shut down once the people inside stopped coming up with anything new. Now humanity's own world is on an 89-day countdown. A hard science fiction novella of about 24,000 words, readable in an evening."
  },
  {
    slug: "100-brain-teaser-challenge-visual-puzzles-eye-test",
    title: "100 Brain-Teaser Challenge: Visual Puzzles, Eye Tests, Shape Math & Logic Puzzles for Adults and Teens",
    author: "puzzlepop-lab",
    series: "",
    genres: ["mystery"],
    subgenre: "Puzzle & brain-teaser book",
    ku: true,
    asin: "B0HWYD8JMX",
    cover: "100-brain-teaser-challenge-visual-puzzles-eye-test",
    featured: true,
    blurb: "Test your focus, logic, and eyes with 100 original visual brain teasers! Packed with spot-the-odd-one-out eye tests, hidden number grids, shape math equations, and logic traps for adults and teens—with a complete answer key at the back. Screen-free fun for travel, coffee breaks, or daily brain training. Available on Amazon and Free with Kindle Unlimited."
  },
  {
    slug: "the-midnight-bookshop-of-lisbon-a-heartwarming-mystery-novel-of-second-chances-and-hidden-letters",
    title: "The Midnight Bookshop of Lisbon: A Heartwarming Mystery Novel of Second Chances & Hidden Letters",
    author: "fatima-chkhounti",
    series: "",
    genres: ["mystery"],
    subgenre: "Cozy mystery",
    ku: true,
    asin: "B0HX8RGMJP",
    cover: "the-midnight-bookshop-of-lisbon-a-heartwarming-mystery-novel-of-second-chances-and-hidden-letters",
    featured: true,
    blurb: "In a quiet cobblestone alley of Lisbon stands a bookshop that opens only at midnight. When a young woman discovers a hidden stack of unsent letters tucked inside vintage novels, she is drawn into a gentle mystery of lost love, family secrets, and second chances. A heartwarming cozy mystery set in enchanting Lisbon."
  },
  {
    slug: "a-log-on-the-beach",
    title: "A Log on the Beach",
    author: "j-h-carlstrom",
    series: "",
    genres: ["thriller"],
    subgenre: "Thriller",
    ku: false,
    asin: "B0H6KDP9WY",
    cover: "a-log-on-the-beach",
    featured: true,
    blurb: "Journalist Elias Thorne has talked his way out of captivity before. On an empty beach, a young interpreter gives him ten minutes. As the waves roll in, Elias starts counting. A short psychological thriller by J.H. Carlstrom, for a flight or a quiet evening."
  },
  {
    slug: "forced-disclosure-a-sci-fi-romantic-comedy",
    title: "Forced Disclosure: A Sci-Fi Romantic Comedy",
    author: "k-r-maddox",
    series: "",
    genres: ["scifi"],
    subgenre: "Science fiction",
    ku: true,
    asin: "B0HKF69TCC",
    cover: "forced-disclosure-a-sci-fi-romantic-comedy",
    featured: true,
    blurb: "Ben Rourke makes his living telling the internet that every UFO is a drone with good lighting. Four years in, he has yet to be wrong.\n\nThen, a few Kahlúas deep, he catches something over Lake Michigan that doesn't blur and doesn't care what he thinks of it. He goes live. Over four million people watch with him. Karen, the sharp-tongued editor he has been very carefully not staring at, stops cracking jokes and says, \"Ben, we aren't ready.\"\n\nShe's right. By 2:30 AM there are black SUVs in the driveway, and she's the only one in the house who doesn't ask who they are.\n\nThe men coming up his stairs have orders to seize every drive and bury the stream as a hoax.\n\n\"If they take you, you will disappear. Do you understand me? Not arrested. Gone.\"\n\nA funny, fast, romantic sci-fi for adult readers. Strong language and explicit sexual content."
  },
  {
    slug: "my-ex-wife-said-i-d-never-run-a-company-then-her-f",
    title: "My Ex-Wife Said I'd Never Run a Company—Then Her Father's Bank Called Me Instead",
    author: "walker-stratton",
    series: "",
    genres: ["thriller"],
    subgenre: "Thriller",
    ku: true,
    asin: "B0HSLKJL2W",
    cover: "my-ex-wife-said-i-d-never-run-a-company-then-her-f",
    featured: true,
    blurb: "Winning the contract was supposed to be the finish line. On Monday morning, available cash still read $0.00. Caleb Mercer and Dock Nine Logistics pulled off the upset nobody in Fort Worth freight thought possible—taking a twelve-million-dollar regional framework right off Grant Whitcomb's table. Yet a signed contract isn't cash in the bank. With forty-five-day retail payment terms, razor-thin lockbox covenants, and biweekly driver payroll ticking down, Dock Nine has to move tier-one freight across Texas and Oklahoma without a single margin for error. Across town, the Whitcomb dynasty isn't waiting quietly for its legacy contract to expire. Below-cost corridor rate cuts, poached partner fleets, and sudden regulatory traps are engineered toward one cold objective: starve Caleb's working capital until Dock Nine defaults before Day 121. Even Caleb's ex-wife warned him that running a loading dock isn't the same as running a company. She's about to learn who actually understands a balance sheet. High-stakes financial suspense meets gritty Texas concrete in Book 2 of The Ex-Husband They Couldn't Break—a propulsive corporate thriller where cash flow is oxygen and integrity hits harder than old money.\n\nSeries: The Ex-Husband They Couldn't Break, Book 2. Price: $0.99. Universal book link: https://books2read.com/u/MG12GX"
  },
  {
    slug: "the-unfaithful-the-christmas-collection-books-1-3",
    title: "The Unfaithful: The Christmas Collection: Books 1–3",
    author: "j-j-templar",
    series: "",
    genres: ["thriller"],
    subgenre: "Thriller",
    ku: false,
    asin: "B0HVTT65LV",
    cover: "the-unfaithful-the-christmas-collection-books-1-3",
    featured: true,
    blurb: "Sam goes to Ravenna on assignment and comes home with a secret that could cost him his marriage. As the consequences reach his family, the choices that once kept them safe give them reason to doubt him. This Christmas Collection brings together the first three novels of The Unfaithful in reading order. Kindle on Amazon US for $6.99. The initial manuscripts were AI-generated and substantially revised, and the cover includes AI-generated art."
  },
  {
    slug: "the-missing-printer-s-mark-a-bookshop-cozy-mystery",
    title: "The Missing Printer's Mark: A Bookshop Cozy Mystery (Moonwake Books & Press Mysteries Book 2)",
    author: "azur-merritt",
    series: "",
    genres: ["mystery"],
    subgenre: "Cozy mystery",
    ku: true,
    asin: "B0HQ923Y2P",
    cover: "the-missing-printer-s-mark-a-bookshop-cozy-mystery",
    featured: true,
    blurb: "An appraiser is dead on the morning of a charity auction, and an 1857 mariner's almanac is missing the printer's mark it should carry. Book conservator Mara Quinn and retired letter carrier Hazel Pike follow the paper trail — a museum exemplar, a forty-year-old shipping log, a master printer's register — to find the honest repair someone dressed up as a rarity. Clean, cozy, and every secret is on paper. It reads on its own, or start with Book 1."
  },
  {
    slug: "below-the-bones-of-gods",
    title: "Below the Bones of Gods",
    author: "h-l-dawson",
    series: "",
    genres: ["fantasy"],
    subgenre: "Dark Assassin Romantasy",
    ku: true,
    comingSoon: true,
    asin: "",
    link: "https://www.amazon.co.uk/dp/B0H1S8JYCT",
    // Clean Amazon links (ASIN B0H1S8JYCT) for this book's pre-order buttons
    amazonUK: "https://www.amazon.co.uk/dp/B0H1S8JYCT",
    amazonUS: "https://www.amazon.com/dp/B0H1S8JYCT",
    statusLabel: "Available to pre-order now — Released 30 January 2027",
    amazonLabelUK: "Pre-order on Amazon UK",
    amazonLabelUS: "Pre-order on Amazon US",
    cover: "below-the-bones-of-gods",
    featured: true,
    blurb: "The city of Dim, cursed with eternal night, haunted by the Gilded who descend each decade to steal mortals away. None ever return.\n\nStreet thief Los has no memories from before she was ten. When she slips her hand into the wrong pocket, death should follow. Instead, she is taken to the Scarlet Orphanage where children are sharpened into assassins.\n\nLos discovers her power and finds a fractured family among outcasts; amid blood and betrayal, she learns to fight, to belong... and to let something dangerously close to love take root in the ruin of her heart.\n\nBut when their mysterious benefactor summons them for a final mission, he expects few, if any, to crawl back.\n\nPerfect for fans of:\nSlow burn romance\nFound family\nMorally grey characters\nOrphans with memory loss\nChild assassins\nGodling powers\nCity oppressed by gods\nHe falls first\nChildhood friends to lovers\nBanter\nMute rep\nLGBT rep\nTouch her and die\nWho did this to you\nHealing past trauma\nShadow daddies"
  },
  {
    slug: "the-hemlock-bride-a-dark-mafia-arranged-marriage-romance-marzo-brothers-book-1",
    title: "The Hemlock Bride: A Dark Mafia Arranged Marriage Romance (Marzo Brothers Book 1)",
    author: "vera-sin",
    series: "Marzo Brothers · Book 1",
    genres: ["romance"],
    subgenre: "Dark mafia romance",
    ku: true,
    asin: "B0HTZ17B4W",
    cover: "the-hemlock-bride-a-dark-mafia-arranged-marriage-romance-marzo-brothers-book-1",
    featured: true,
    blurb: "She was sent to poison him. She never expected to fall for him.\n\nMy brother gave me two wedding gifts: a white dress, and a vial of hemlock for my husband.\n\nNINA\nI count pills for a living. I know exactly what hemlock does. It climbs from your feet to your lungs, and you stay awake for all of it.\n\nTo seal a truce, my brother is handing me to Leo Marzo, the Don whose family he swears murdered our mother. Marry him. Poison him. Or my nineteen-year-old cousin is the next girl he sells.\n\nSo I sew the vial into my wedding dress.\n\nLEO\n\nI felt it during our first dance.\n\nI didn't say a word.\n\nThat night I poured two glasses of whiskey, told my wife to choose, and stepped out into the rain. I don't sleep next to hostages. If she wants me dead, she can decide it with her eyes open.\n\nMy father's heart stopped eight years ago. I have never believed it stopped on its own. My youngest brother wants her gone, and if poison ever reaches my glass, every gun in New Orleans will turn on her.\n\nEveryone thinks she's the weapon.\n\nI want to know whose hand is on it.\n\nThe Hemlock Bride is a standalone dark mafia romance in dual POV: enemy families, a Don who is ruthless to everyone but her, and a guaranteed HEA. No cheating. No cliffhanger.\n\nFor adult readers (18+): on-page violence, torture and murder by the hero, poisoning, explicit consensual sex with light power play, and controlling behavior. Full content warnings are inside the book."
  },
  {
    slug: "rejected-by-the-alpha-a-rejected-mate-shifter-romance-moonbound-mates-book-1",
    title: "Rejected by the Alpha: A Rejected Mate Shifter Romance (Moonbound Mates Book 1)",
    author: "annie-hathaway",
    series: "Moonbound Mates · Book 1",
    genres: ["romance"],
    subgenre: "Shifter romance",
    ku: true,
    asin: "B0HNF6TQ4G",
    cover: "rejected-by-the-alpha-a-rejected-mate-shifter-romance-moonbound-mates-book-1",
    featured: true,
    blurb: "On Ascension night, in front of fifty watching wolves, Alpha Kane Silverpine rejected his fated mate, and Ivy Hale, the girl who never shifted, looked him in the eye and said no. At twenty-two, Ivy is four years past due for a first shift that never came. She waits tables at Marla's Diner, smiles through the jokes she can't hear on the mind-link, and saves every tip for nursing school in Denver."
  },
  {
    slug: "claimed-by-the-wolf-king-a-marriage-of-convenience-fated-mates-shifter-romance-moonbound-mates-book-3",
    title: "Claimed by the Wolf King: A Marriage of Convenience Fated Mates Shifter Romance (Moonbound Mates Book 3)",
    author: "annie-hathaway",
    series: "Moonbound Mates · Book 3",
    genres: ["romance"],
    subgenre: "Shifter romance",
    ku: true,
    asin: "B0HQ5MLJ54",
    cover: "claimed-by-the-wolf-king-a-marriage-of-convenience-fated-mates-shifter-romance-moonbound-mates-book-3",
    featured: true,
    blurb: "Sera of Ironwood knocked on her enemy’s door in the snow, and in the black glass of his storm door she watched her own eyes burn gold. Thirteen years ago a girl drowned under the ice at the Narrows, and the war that followed took both packs’ parents. Rhys of Blackwater made the truce that ended it. He hasn’t smiled since, and no wolf has crossed the middle of the lake on his watch."
  },
  {
    slug: "the-alphas-bargain-a-fake-mate-shifter-romance-moonbound-mates-book-4",
    title: "The Alpha's Bargain: A Fake Mate Shifter Romance (Moonbound Mates Book 4)",
    author: "annie-hathaway",
    series: "Moonbound Mates · Book 4",
    genres: ["romance"],
    subgenre: "Shifter romance",
    ku: true,
    asin: "B0HP7CP2V7",
    cover: "the-alphas-bargain-a-fake-mate-shifter-romance-moonbound-mates-book-4",
    featured: true,
    blurb: "She stormed into the Council’s ring of standing stones to beg for her dying brother’s cure, and the Winter Alpha put a hand on her back and told five packs she was his chosen mate. Lark Whitlow mixes the remedies at the Silverpine Clinic, and she’s out of time. Her little brother is wasting away from silverlung, and the only cure grows in one place: the frozen glasshouse of Soren Ravenmoor, the Winter Alpha of a mountain pack that has answered two years of her letters with the same curt refusal."
  },
  {
    slug: "perfect-exception-an-emotional-k-drama-inspired-contemporary-romance-about-love-commitment-and-family-perfect-hearts-book-2",
    title: "Perfect Exception : An Emotional K-Drama Inspired Contemporary Romance About Love, Commitment, and Family (Perfect Hearts Book 2)",
    author: "kt-monroe",
    series: "Perfect Hearts Series",
    genres: ["romance"],
    subgenre: "Contemporary romance",
    ku: true,
    asin: "B0HPH599D6",
    cover: "perfect-exception-an-emotional-k-drama-inspired-contemporary-romance-about-love-commitment-and-family-perfect-hearts-book-2",
    featured: true,
    blurb: "Yoon Mi-ra doesn’t do relationships. She’s confident, outspoken, and perfectly happy keeping romance uncomplicated. Great chemistry? Absolutely. Commitment? Set in South Korea, PERFECT EXCEPTION is a passionate, funny, emotionally layered contemporary romance about unexpected love, irresistible chemistry, and choosing someone even when life gets messy."
  },
  {
    slug: "perfect-filter-a-k-drama-second-chance-slow-burn-romance-novel-about-social-media-influencers-perfect-hearts-book-1",
    title: "Perfect Filter: A K-drama Second-Chance Slow-Burn Romance Novel About Social Media Influencers (Perfect Hearts Book 1)",
    author: "kt-monroe",
    series: "Perfect Hearts Series",
    genres: ["romance"],
    subgenre: "Contemporary romance",
    ku: true,
    asin: "B0HMYGX86Z",
    cover: "perfect-filter-a-k-drama-second-chance-slow-burn-romance-novel-about-social-media-influencers-perfect-hearts-book-1",
    featured: true,
    blurb: "Two million followers believed they were the perfect couple. Nobody knew they were falling apart. For nearly a decade, Han Soo-ah and Lim Woo-jin have shared their love story with the world. Romantic dinners, extravagant vacations, and intimate moments have made them one of Seoul's most adored influencer couples. Perfect Filter is an emotionally layered contemporary romance filled with second chances, forced proximity, slow-burn tension, found family, and a hard-earned happily-ever-after."
  },
  {
    slug: "vows-laced-with-poison",
    added: "2026-12-10",
    title: "Vows Laced with Poison: A Dark Mafia Arranged Marriage Romance",
    author: "serafina-varenna",
    series: "The Castevari Brothers · Book 1",
    genres: ["romance"],
    subgenre: "Dark mafia romance",
    ku: true,
    asin: "B0HQSL3F9N",
    cover: "vows-laced-with-poison",
    featured: true,
    blurb: "He married his enemy's daughter to end a war. Then someone put a bomb under the wedding car.\n\nVERA\nI'm twenty-four. I work ICU nights. And my father just traded me to the man who has wanted him dead for twenty-six years.\n\nEttore Castevari. Forty-one. Acting boss of the Castevari family. A man who breaks a hand as calmly as other men sign a check.\n\nI have one condition: my little brother never enters this life.\nMy father has a secret one: Watch Vincent.\n\nAt the altar, Ettore kisses me like a warning to every man in the church.\n\"Now they know.\"\n\nETTORE\nI own every key in this house. I still knock on her door.\n\"You'll hear me knock. You'll never hear the key.\"\n\nThe drunk who grabs her in my restaurant learns her name the hard way. The doctor who walks her to her car gets a thank-you he won't forget.\n\"Thank you for walking my wife to her car, Doctor. She won't need it again.\"\n\nVERA\nI know what a stroke looks like. This isn't one.\nSomeone in this house is poisoning Ettore's father, one cup of tea at a time.\nAnd the Yermolov girl who says it out loud will be the first one they blame.\n\n17-year age gap • Arranged marriage • Enemy's daughter • Possessive, protective mafia boss • Smart nurse heroine • Open door • HEA\n\nBook 1 of The Castevari Brothers. Ettore and Vera's love story is complete, and the poisoning is solved in this book. The hunt for the man behind his mother's murder continues across the series. No cheating. 18+. Content note inside."
  },
  {
    slug: "sketch-of-a-sinner",
    added: "2026-12-10",
    title: "Sketch of a Sinner: A Forced Proximity, Age Gap Protective Mafia Romantic Suspense",
    author: "serafina-varenna",
    series: "The Castevari Brothers · Book 2",
    genres: ["romance"],
    subgenre: "Dark mafia romance",
    ku: true,
    asin: "B0HR5ZN5Y4",
    cover: "sketch-of-a-sinner",
    featured: true,
    blurb: "The man I accused of murder is sixteen years older than me. Now he's the only one keeping me alive.\n\nI watched a man die under a streetlight.\nThe next day, I picked his killer out of six photographs.\n\nI picked the wrong man.\n\nRemo Castevari.\nThe brother his family sends when something has to stop.\nDangerous. Silent. Innocent, this time.\n\nThen a man claiming to be a cop breaks through my chained door.\nAnd the one who comes up the stairs to save me…\nis the man I accused of murder.\n\nHe takes me to a lake cabin in the Wisconsin woods. Nobody knows it exists but one brother.\nI ask for the car key. He puts it in my hand.\n\nHis rules: stay inside the chain across the lane. If he says down, I go down.\nMy rule: when I ask a question, he tells me the truth.\n\nIt costs him more than the others. He agrees anyway.\nI can't stop drawing his hands.\n\nBut the real killer is still hunting me.\nSomeone with a badge is helping him.\nAnd every night closer to Remo is one more thing I can't say under oath.\n\n\"When someone owes my family and won't pay, or hurts somebody who's ours, they send me.\"\n\nAge gap (16 years) • Protective mafia hero • Forced proximity • Wrong man accused • Open door • HEA\nBook 2 of The Castevari Brothers. A complete love story, best read in order: no cheating, no cliffhanger. 18+.\nContent note: explicit sex, murder and an on-page torture scene, kidnapping at gunpoint and assault of the heroine, a hero who watches her home before they meet, police corruption, grief and references to a parent's violent death. Full list at the front of the book."
  },
  {
    slug: "audit-of-sins",
    added: "2026-12-10",
    title: "Audit of Sins: An Enemies to Lovers Dark Mafia Romance",
    author: "serafina-varenna",
    series: "The Castevari Brothers · Book 3",
    genres: ["romance"],
    subgenre: "Dark mafia romance",
    ku: true,
    asin: "B0HRNRW6RZ",
    cover: "audit-of-sins",
    featured: true,
    blurb: "He's thirteen years older. He breaks a man's finger for taking his picture. And he puts the bolt on my side of the door.\n\nI've chased one name since the night my father's bar burned.\nNow it's on a federal subpoena.\nAnd the man who signs for it just hired me.\n\nTommaso Castevari.\nThe quiet brother. The one nobody photographs.\nHe builds the companies. He makes problems disappear.\n\nI'm a forensic accountant. I don't do mob families.\nI came to bury his.\n\nHe's lying about why he hired me.\nI'm lying about why I said yes.\n\nWe're falling anyway.\n\nThen the money leads somewhere neither of us expected:\nthe bomb that killed his mother twenty-six years ago.\n\nTo find who paid for it, the man nobody photographs has to step into the light.\nWith me right beside him.\n\n\"Tell whoever paid you,\" he says to the man on my stairs, \"that the next one loses the hand.\"\n\nThen he installs a bolt on my door with his own drill, so I'm the one who decides who comes in, and he works through the night on the floor of the hall outside it.\n\nAge gap (13 years) • Protective mafia hero • Enemies to lovers • Both of them lying • Open door • HEA\nBook 3 of The Castevari Brothers. A complete love story, best read in order: no cheating, no cliffhanger. 18+.\nContent note: explicit sex including consensual restraint, graphic violence (a broken finger, a gunshot wound), arson, a break-in and stalking, an elderly man held at gunpoint, betrayal by a family elder, references to a parent's death in a car bombing. Full list at the front of the book."
  },
  {
    slug: "broken-breaking-a-generational-curse",
    added: "2026-12-10",
    title: "Broken: Breaking a generational curse",
    author: "cj-g",
    series: "Broken, dealing with the pain and trauma · Book 1",
    genres: ["memoir"],
    subgenre: "Self-help",
    ku: true,
    asin: "B0GPSJ8V2F",
    cover: "broken-breaking-a-generational-curse",
    featured: true,
    blurb: "I wrote this book to inspire people to be better than their parents. To show that you can be more than what your upbringing and your station in life mold you into. I talk about life experiences, to show people there is a better path. I hope that this book can be inspirational and help people with past trauma."
  },
  {
    slug: "laughing-at-my-pain-a-memoir-of-rage-survival-and-the-absurdity-of-it-all",
    added: "2026-12-10",
    title: "Laughing at My pain: A memoir of rage, survival, and the absurdity of it all",
    author: "cj-g",
    series: "Broken, dealing with the pain and trauma",
    genres: ["memoir"],
    subgenre: "Memoir",
    ku: true,
    asin: "B0H75WPGNZ",
    cover: "laughing-at-my-pain-a-memoir-of-rage-survival-and-the-absurdity-of-it-all",
    featured: true,
    blurb: "I wrote the book Laughing at My pain is a brutally honest memoir about abuse survival and the rage that became your only companion when everything else is taken from you. It is the true story of a man who has every reason to quit and kept going anyways, through loss incarceration, betrayal, and grief. Held together by dark humor, support and the love he found in a true family that gave him a reason to go on."
  },
  {
    slug: "unwanted",
    added: "2026-12-10",
    title: "Unwanted",
    author: "cj-g",
    series: "Broken, dealing with the pain and trauma · Book 3",
    genres: ["memoir"],
    subgenre: "Memoir",
    ku: true,
    asin: "B0HMNX71C3",
    cover: "unwanted",
    featured: true,
    blurb: "I wrote the book unwanted as the third in the series to round out and finish my story .this book talks about my feelings of always trying to find belonging but never quite getting there until I met my wife and had our daughter and documents feelings that people like myself go through and finally wraps up all three books."
  },
  {
    slug: "atlantis-to-eden-book-ii-the-covenant-of-exit-alpha-to-omega-series-2",
    title: "Atlantis to Eden — Book II: The Covenant of Exit (Alpha to Omega Series 2)",
    author: "travis-vought",
    series: "",
    genres: ["scifi"],
    subgenre: "Mythic metaphysical science fiction",
    ku: true,
    asin: "B0GM68M1Q2",
    cover: "atlantis-to-eden-book-ii-the-covenant-of-exit-alpha-to-omega-series-2",
    featured: true,
    blurb: "In the shadow of a drowned Atlantis, survivors call themselves Keepers—not of power, but of limits. Abigal, born after the fall, is hungry for answers but allergic to worship. When a key of dark metal calls forth Ezekiel—a Watcher bound by an ancient covenant never to rule—she steps into a Middle World still being born. Stormy, a radiant Fallen Immortal, arrives with a different promise: certainty as mercy, Eden made secure and permanent, control disguised as compassion. Freedom is expensive. Control is worse. The choice is not between safety and chaos, but between exit and cage."
  },
  {
    slug: "the-nvidia-book-the-founders-the-infestations",
    added: "2026-12-08",
    title: "The NVidia book: the founders the infestations",
    author: "tim-lloyd",
    series: "",
    genres: ["thriller"],
    subgenre: "True story (roman à clef)",
    ku: false,
    asin: "B0HV7SS8KT",
    cover: "the-nvidia-book-the-founders-the-infestations",
    featured: true,
    blurb: "Jensen Hwang co-founded Nvidia in a Denny's booth in 1993 with the two other founders, Chris Malachowski and Curtis Preim, and ran it without interruption for more than three decades - until November 12, 2026, when he resigned as CEO, and eleven days later, when he returned to the job. In between, more than two trillion dollars of market value rose and fell with one man's fate. There is no modern precedent for a founder's life being this tightly fused with a company's."
  },
  {
    slug: "the-door-keeper-a-novel-of-shadows-and-light",
    added: "2026-12-05", // real date: first commit that listed this book in books.js (git history)
    title: "The Door Keeper: A Novel of Shadows and Light",
    author: "ahmed-refaat-abdelaziz",
    series: "",
    genres: ["fantasy"],
    subgenre: "Contemporary fantasy",
    ku: true,
    asin: "B0HTKGJ935",
    cover: "the-door-keeper-a-novel-of-shadows-and-light",
    featured: true,
    blurb: "He was nine when he heard the door close. He spent the rest of his life learning to open it. Adrian Vale has always heard what silence hides. When a mysterious teacher arrives with ash-colored eyes and a cane, Adrian discovers that his strange gift is not a curse—it is a door. But every door has a shadow, and a man named Silas Vane has learned to cut shadows away. From a well beneath a tannery to a room built of smoke, from a school hidden in memory to a stable by the river where the door is always open, Adrian must choose: become the weapon the world wants, or become the man who knocks. The Door Keeper is a sweeping novel of grief and light, of mentors and betrayals, and of the terrifying, necessary act of feeling everything."
  },
  {
    slug: "the-memory-thieves-a-novel-of-the-mind-wars",
    added: "2026-12-05", // real date: first commit that listed this book in books.js (git history)
    title: "The Memory Thieves: A Novel of the Mind Wars",
    author: "ahmed-refaat-abdelaziz",
    series: "",
    genres: ["scifi"],
    subgenre: "Science fiction",
    ku: false,
    asin: "B0HTVJ2D5P",
    format: "paperback",
    cover: "the-memory-thieves-a-novel-of-the-mind-wars",
    featured: true,
    blurb: "They called it the Mnemosyne Device. Not a bomb. Not a plague. A frequency. An invisible wave that erased memory, dissolved identity, and left behind millions of perfectly obedient, perfectly empty shells. Governments fell. Cities went silent. Humanity forgot itself. But one man remembered. Dr. Alistair Thorne — a genius neuroscientist haunted by a truth no one else could see — built a sanctuary of memory in a world of oblivion. Spanning five centuries, from the ruins of the Great Cognitive War to the birth of a new human consciousness among the stars, The Memory Thieves is a sweeping, mind-bending epic of love, loss, and the terrifying power of the human mind."
  },
  {
    slug: "the-architects-of-the-infinite-a-novel-of-genius-sacrifice-and-the-unconquerable-human-spirit",
    added: "2026-12-05", // real date: first commit that listed this book in books.js (git history)
    title: "THE ARCHITECTS OF THE INFINITE: A Novel of Genius, Sacrifice, and the Unconquerable Human Spirit",
    author: "kaelen-ashford",
    series: "",
    genres: ["fantasy"],
    subgenre: "Epic fantasy",
    ku: true,
    asin: "B0H8TRLHPR",
    cover: "the-architects-of-the-infinite-a-novel-of-genius-sacrifice-and-the-unconquerable-human-spirit",
    featured: true,
    blurb: "Kaelen Ashford is seventeen years old, brilliant beyond measure, and haunted by whispers only he can hear. When he enters the legendary Blackwood Academy for Spiritual Sciences, he discovers a world where consciousness shapes reality—and where an ancient darkness is stirring. Armed with impossible genius and an unshakeable belief in the power of compassion, Kaelen gathers an unlikely alliance: Amaris, the headmaster's daughter whose healing gifts rival his own; Lira, a shadow-artist who sees what others cannot; and a cast of dreamers, inventors, and outcasts who refuse to accept the limits of the possible. Spanning twenty chapters of breathtaking invention, heart-stopping romance, and philosophical wonder, The Architects of the Infinite is a love letter to every dreamer who ever looked at the stars and believed they could touch them."
  },
  {
    slug: "today-a-boy-became-a-man",
    added: "2026-12-05", // real date: first commit that listed this book in books.js (git history)
    title: "Today a boy becomes a man",
    author: "tim-lloyd",
    series: "",
    genres: ["thriller"],
    subgenre: "Thriller",
    ku: true,
    asin: "B00IIEG2QQ",
    cover: "today-a-boy-became-a-man",
    featured: true,
    blurb: "A boy who lost his father goes on a journey to find him and find himself."
  },
  {
    slug: "wild-turf-an-mm-second-chance-sports-romance",
    added: "2026-12-02", // real date: first commit that listed this book in books.js (git history)
    title: "Wild Turf: An MM Second-Chance Sports Romance",
    author: "isa-j",
    series: "",
    genres: ["romance"],
    subgenre: "Contemporary romance",
    ku: true,
    asin: "B0HNS4HTB7",
    cover: "wild-turf-an-mm-second-chance-sports-romance",
    featured: true,
    blurb: "College linebacker Ethan (#44) never misses a tackle — until Noah, the quiet boy with the books, takes him down. Free to read on Kindle Unlimited."
  },
  {
    slug: "where-the-lights-return-a-novel-of-loss-and-chosen-family",
    added: "2026-12-02", // real date: first commit that listed this book in books.js (git history)
    title: "Where the Lights Return: A Novel of Loss and Chosen Family",
    author: "isa-j",
    series: "",
    genres: ["romance"],
    subgenre: "Contemporary romance",
    ku: true,
    asin: "B0GZ2VG8SY",
    cover: "where-the-lights-return-a-novel-of-loss-and-chosen-family",
    featured: true,
    blurb: "Ten years apart, one light left on: Graham comes back to Owen, the man who never stopped waiting. Free to read on Kindle Unlimited."
  },
  {
    slug: "one-night-with-the-race-car-driver-a-short-possessive-mm-sports-romance",
    added: "2026-12-02", // real date: first commit that listed this book in books.js (git history)
    title: "ONE NIGHT WITH THE RACE CAR DRIVER: A Short Possessive MM Sports Romance",
    author: "isa-j",
    series: "",
    genres: ["romance"],
    subgenre: "Contemporary romance",
    ku: true,
    asin: "B0HCP52WM3",
    cover: "one-night-with-the-race-car-driver-a-short-possessive-mm-sports-romance",
    featured: true,
    blurb: "Luca Ferrer, a painter who posts anonymously online, breaks his own rules for Dario Marchetti, a race car driver — one night in Barcelona that refuses to stay one night. FREE Nov 30–Dec 4, 2026 ($2.99 otherwise); free to read on Kindle Unlimited."
  },
  {
    slug: "labelled-by-blood-definitive-edition-birds-of-a-feather-series",
    added: "2026-12-01", // real date: first commit that listed this book in books.js (git history)
    title: "Labelled by Blood: Definitive Edition (Birds of a Feather (Series))",
    author: "angel-sors",
    series: "",
    genres: ["horror"],
    subgenre: "Horror",
    ku: true,
    asin: "B0GZQRYHG6",
    cover: "labelled-by-blood-definitive-edition-birds-of-a-feather-series",
    featured: true,
    blurb: "One identity. One truth.\nNeither buried.\n\nIn a world where identity defines legacy, Alex thinks they have it figured it out.\nUntil a faceless, water‑quiet entity comes from the static to watch, follow, hunt.\n\nReality glitches. Confessions cut deeper than wounds. Every action threatens the social tightrope Alex balances on every day.\n\nArmed with a pressure‑sharp instinct, Will Alex be crushed by mountainous weight? Or walk free from societal norms?\n\nSometimes, truths haunt you.\nOther times, they set you free.\n\nLabelled by Blood is a YA urban fantasy novel about identity, what it means to be seen, and how family can be redefined by actions and not just blood relations. Perfect for readers who love emotional intensity, character-driven storytelling, and worlds where the greatest battles are fought in the heart.\nA standalone companion novel set in the Strimverse."
  },
  {
    slug: "birds-of-a-feather-birds-of-a-feather-series-book-1",
    added: "2026-12-01", // real date: first commit that listed this book in books.js (git history)
    title: "Birds of a Feather (Birds of a Feather (Series) Book 1)",
    author: "angel-sors",
    series: "",
    genres: ["scifi"],
    subgenre: "Science fiction",
    ku: true,
    asin: "B0GJPZDMJF",
    cover: "birds-of-a-feather-birds-of-a-feather-series-book-1",
    featured: true,
    blurb: "Two siblings. One impossible bond. A world built to break them.\n\nEvan and Ava Adams have already shared everything together: art projects, school reports, friendships. Their world is small, safe, and theirs.\n\nUntil Harvesters drag them away.\n\nThrust into the Games, a brutal, televised competition governed by the cold whims of the Grand Juror, the twins are forced into a cosmic trial that demands far more than raw strength.\n\nArmed with lethal vestiges and forced to navigate an arena where every strength is twisted into a weapon, Evan fights with ice-honed instinct, while Ava relies on gale-force compassion.\n\nBut inside the trial, no bond is safe. As hidden truths emerge and allies turn, Evan and Ava must master their terrifying new abilities before the games shatter their family. And their humanity.\n\nBirds of a Feather is a YA science‑fantasy novel about trauma, survival, and the unbreakable threads of family. Perfect for readers who love emotional intensity, character‑driven storytelling, and worlds where the greatest battles are fought in the heart.\n\nSome truths save you. Others remake you.\nBook 1 of the Birds of a Feather Series. Set in the Strimverse."
  },
  {
    slug: "the-missing-page-at-wrenwick-library",
    added: "2026-11-30", // real date: first commit that listed this book in books.js (git history)
    title: "The Missing Page at Wrenwick Library",
    author: "mira-vale",
    series: "",
    genres: ["mystery"],
    subgenre: "Cozy mystery",
    ku: false,
    asin: "B0HNF2XH7Z",
    cover: "the-missing-page-at-wrenwick-library",
    featured: true,
    blurb: "Beth Fenwick has approved a library exhibit label claiming a local woman never returned twenty-four books. The day before opening, she checks the old ledger and finds page 49 where page 47 should be. A leaf is missing, and a family’s reputation hangs on a claim Beth still has to verify.\n\nFollow the paper trail to the answer in one short, standalone cozy mystery.\n\nThe story text, cover, and interior illustrations were generated with AI."
  },
  {
    slug: "five-small-rings-an-illustrated-cozy-fantasy-short-story",
    added: "2026-11-30", // real date: first commit that listed this book in books.js (git history)
    title: "Five Small Rings: An Illustrated Cozy Fantasy Short Story",
    author: "mira-vale",
    series: "",
    genres: ["fantasy"],
    subgenre: "Cozy fantasy",
    ku: false,
    asin: "B0HMZLTVY8",
    cover: "five-small-rings-an-illustrated-cozy-fantasy-short-story",
    featured: true,
    blurb: "The night bell wakes Brin and opens the flowers that light the harbor steps. Bell mender Nella holds an empty bracket higher against the wall while Brin tests the turn with her laundry basket. Would the basket clear a pot with one glowing flower?\n\nAn illustrated cozy fantasy short story. Read the opening text in the official Kindle sample.\n\nThe story text, cover art, and interior illustrations were generated with AI."
  },
  {
    slug: "the-invitation-printed-twice-a-bookshop-cozy-mystery-moonwake-books-and-press-mysteries-book-1",
    added: "2026-11-30", // real date: first commit that listed this book in books.js (git history)
    title: "The Invitation Printed Twice: A Bookshop Cozy Mystery (Moonwake Books & Press Mysteries Book 1)",
    author: "azur-merritt",
    series: "",
    genres: ["mystery"],
    subgenre: "Cozy mystery",
    ku: true,
    asin: "B0HQ7JJQMJ",
    cover: "the-invitation-printed-twice-a-bookshop-cozy-mystery-moonwake-books-and-press-mysteries-book-1",
    featured: true,
    blurb: "When festival benefactor Grant Hollis is found dead on the floor of her letterpress workshop, book conservator Mara Quinn becomes the keeper of two dangerous things: a bookshop the police have sealed as a crime scene, and an invitation card that should not exist — one bearing the same words as a card printed in 1986, the year of Moonwake Harbor's unsolved waterfront fraud.\n\nWith her shop closed and suspicion drifting her way, Mara teams up with retired letter carrier Hazel Pike, following the paper trail through harbor ledgers and festival accounts that don't balance. The Invitation Printed Twice is Book 1 of the Moonwake Books & Press Mysteries, a clean cozy mystery series set on the Maine coast."
  },
  {
    slug: "the-dead-follow-her-father-the-briarport-protocol-book-1",
    added: "2026-11-30", // real date: first commit that listed this book in books.js (git history)
    title: "The Dead Follow Her Father (The Briarport Protocol Book 1)",
    author: "azur-merritt",
    series: "",
    genres: ["horror"],
    subgenre: "Science fiction adventure",
    ku: true,
    asin: "B0HQVZNJRY",
    cover: "the-dead-follow-her-father-the-briarport-protocol-book-1",
    featured: true,
    blurb: "A city under quarantine. A rescue machine that cannot tell who is alive. A father who remembers his daughter—and leads the dead.\n\nWhen the dead start walking in Briarport, ER doctor Mo Chen has one job: get twelve-year-old Ella out alive. Her father Daniel is gone into the flooded streets—and the dead are following him. Mo's only ally is ECHO-7, a damaged rescue robot running on low power, unable to tell the living from the dead, and forbidden from making promises it cannot keep. Together they must cross a drowning city, outrun the quarantine, and reach the last boat before the water takes the high ground too.\n\nBut Daniel remembers his daughter. And the dead follow him—all the way to the waterline.\n\nThe Dead Follow Her Father is a zombie survival thriller about the distance between saving someone and keeping them safe, and what a father will do—even after death—to draw the danger away from his child.\n\n“If it starts dreaming, don't let it connect.”"
  },
  {
    slug: "my-wife-fired-me-at-her-fathers-gala-then-her-family-lost-its-biggest-client-the-ex-husband-they-couldnt-break-book-1",
    added: "2026-11-30", // real date: first commit that listed this book in books.js (git history)
    title: "My Wife Fired Me at Her Father’s Gala—Then Her Family Lost Its Biggest Client (The Ex-Husband They Couldn’t Break Book 1)",
    author: "walker-stratton",
    series: "",
    genres: ["thriller"],
    subgenre: "Legal thriller",
    ku: true,
    asin: "B0HSLKF38B",
    cover: "my-wife-fired-me-at-her-fathers-gala-then-her-family-lost-its-biggest-client-the-ex-husband-they-couldnt-break-book-1",
    featured: true,
    blurb: "At a black-tie gala in front of three hundred industry insiders, Caleb Mercer's father-in-law called him dead weight—and his wife handed him a pre-signed termination letter.\n\nFor three years at Whitcomb Freight & Storage, Caleb stayed out of the spotlight, working midnight loading docks and fixing broken dispatch boards so his wife's hundred-and-thirty-million-dollar family empire never missed a promise. The Whitcombs mistook his quiet loyalty for weakness. Within twenty-four hours, they cut his badge, served divorce papers at his highway motel, and circulated an internal memo hinting he walked out with company data.\n\nThey forgot one thing: Caleb Mercer always keeps the signed receipt.\n\nArmed with nothing but ten years of North Texas floor instincts and a clean chain of custody, Caleb steps onto the concrete at Dock Nine Logistics—a battered two-yard Fort Worth cross-dock bleeding cash twelve days short of payroll. When Whitcomb's crown-jewel twelve-million-dollar retail contract opens for public bid for the first time in six years, everyone expects a coronation.\n\nInstead, Caleb puts seventy-four working-class jobs, real receiver timestamps, and an eighty-load trial by fire up against the family that threw him away. Grant Whitcomb has country-club influence, Dallas litigators, and predatory pricing. Caleb has a handwritten dispatch board, steel-toed grit, and the one weapon his former family can't afford to face in daylight: audited truth.\n\nNo secret billionaire inheritance. No overnight miracles. Just cold ledger math, relentless operational competence, and a slow-burn corporate takedown earned one signed bill of lading at a time."
  },
  {
    slug: "the-weight-of-tirren-a-short-fantasy",
    added: "2026-11-29", // real date: first commit that listed this book in books.js (git history)
    title: "The Weight of Tirren: A Short Fantasy",
    author: "mira-vale",
    series: "",
    genres: ["fantasy"],
    subgenre: "Short Fantasy",
    ku: false,
    asin: "B0HNNR41K6",
    cover: "the-weight-of-tirren-a-short-fantasy",
    featured: true,
    blurb: "A town rides through the salt marsh on a six-legged creature’s back. When the town lurches, the kitchen slides sideways and the stairs are too damaged to use. Ista has to cross between roofs on a rope rigged by the daughter she came to visit.\n\nPart of Chapter 1 is available in the free illustrated Kindle sample.\n\nThe text, cover, and illustrations were generated with AI."
  },
  {
    slug: "shadow-works",
    added: "2026-11-28", // real date: first commit that listed this book in books.js (git history)
    title: "Shadow Works",
    author: "corvus-ferdinand",
    series: "",
    genres: ["thriller"],
    subgenre: "Technothriller",
    ku: true,
    asin: "B0HLQ25GSS",
    cover: "shadow-works",
    featured: true,
    blurb: "It’s getting harder to hide within the shadows... She built it to protect him. Now others will stop at nothing to claim it. Annabelle Finley never meant to change the world. She only wanted to help the boy who means everything. Shadow Works is the first book in the In and Out of the Shadows trilogy: a slow-burn fusion of science, loyalty, and the quiet terror of being seen."
  },
  {
    slug: "the-luminous-years-a-novel",
    added: "2026-11-28", // real date: first commit that listed this book in books.js (git history)
    title: "THE LUMINOUS YEARS: A Novel",
    author: "ahmed-refaat-abdelaziz",
    series: "",
    genres: ["thriller"],
    subgenre: "Literary contemporary fiction",
    ku: true,
    asin: "B0HRSJKT6Y",
    cover: "the-luminous-years-a-novel",
    featured: true,
    blurb: "Two women. One devastating secret. A brightness that could consume them both. At twenty-seven, Clara thought her life was settled: a steady engagement, a clear future, and a weekend trip to help her friend pull off the perfect island wedding. But when Iris—the magnetic, brilliant girl from her past—steps off the ferry, Clara’s carefully constructed world begins to crack. The Luminous Years is a sweeping, emotionally charged novel about the friendships that define us, the betrayals that break us, and the courage it takes to finally choose ourselves."
  },
  {
    slug: "currents-of-steel-and-fire-a-high-stakes-second-chance-and-corporate-suspense-romance",
    added: "2026-11-28", // real date: first commit that listed this book in books.js (git history)
    title: "Currents of Steel and Fire: A High-Stakes Second Chance & Corporate Suspense Romance",
    author: "ahmed-refaat-abdelaziz",
    series: "",
    genres: ["romance"],
    subgenre: "Second-chance romantic suspense",
    ku: true,
    asin: "B0HSLTVBHF",
    cover: "currents-of-steel-and-fire-a-high-stakes-second-chance-and-corporate-suspense-romance",
    featured: true,
    blurb: "Five years ago, he broke her heart to save her future. Tonight, in the deadliest waters on Earth, she holds his life—and his empire—in her hands. Currents of Steel and Fire is an electrifying, high-stakes romantic thriller about second chances, family betrayal, and the undeniable pull of a love built to weather any storm."
  },
  {
    slug: "the-beast-within-a-chronicle-of-transformation",
    added: "2026-11-28", // real date: first commit that listed this book in books.js (git history)
    title: "THE BEAST WITHIN: A Chronicle of Transformation",
    author: "ahmed-refaat-abdelaziz",
    series: "",
    genres: ["fantasy"],
    subgenre: "Speculative fantasy",
    ku: true,
    asin: "B0HSLZBS5C",
    cover: "the-beast-within-a-chronicle-of-transformation",
    featured: true,
    blurb: "When the animals of the world begin to transform—rising on two legs, speaking in human tongues, becoming something terrifyingly between beast and man—the world is plunged into chaos. But the true horror lies deeper: these hybrids can sense human emotion, exploit our compassion, turn our own hearts against us. The Beast Within is a sweeping epic of transformation, sacrifice, and the undying power of love."
  },
  {
    slug: "bizarre-tales-from-eracsia-nightmares",
    added: "2026-11-28", // real date: first commit that listed this book in books.js (git history)
    title: "Bizarre Tales from Eracsia: Nightmares",
    author: "alexander-joem",
    series: "Bizarre Tales from Eracsia · Volume 1",
    genres: ["horror"],
    subgenre: "Horror anthology",
    ku: false,
    asin: "B0HDL3XHV6",
    cover: "bizarre-tales-from-eracsia-nightmares",
    featured: true,
    blurb: "Some nightmares begin when you wake. Bizarre Tales from Eracsia: Nightmares is the first volume in an anthology of original horror stories inspired by dreams of the occult and paranormal terror. From slow-burning supernatural suspense to ritual horror and supernatural mystery, each tale explores ordinary people caught in extraordinary nightmares."
  },
  {
    slug: "my-husband-promised",
    added: "2026-11-27", // real date: first commit that listed this book in books.js (git history)
    title: "My Husband Promised His Mistress My House",
    author: "richard-pidwell",
    series: "The Bellweather Betrayals · Book 1",
    genres: ["thriller"],
    subgenre: "Marriage betrayal & domestic suspense",
    ku: true,
    asin: "B0HJHRQ1SY",
    cover: "my-husband-promised",
    promo: true,
    featured: true,
    blurb: "A smart-lock alert reveals a stranger inside the lake cottage her mother left her. The woman is her husband's mistress—and the house is only the beginning. As promises made in her name threaten her home and career, one wife sets out to reclaim the life everyone else has been planning for her."
  },
  {
    slug: "my-husband-gave-his-mistress-my-wedding-vows",
    added: "2026-11-27", // real date: first commit that listed this book in books.js (git history)
    title: "My Husband Gave His Mistress My Wedding Vows",
    author: "richard-pidwell",
    series: "The Bellweather Betrayals · Book 2",
    genres: ["romance"],
    subgenre: "Later-in-life romance",
    ku: true,
    asin: "B0HMJQWRLH",
    cover: "my-husband-gave-his-mistress-my-wedding-vows",
    promo: true,
    featured: true,
    blurb: "Claire Maddox discovers that her husband has given another woman the wedding vows she wrote twenty years ago. With an anniversary celebration approaching, she is expected to promise forever again. Then Ethan Rowe returns to Bellweather—and Claire must decide whether she can trust herself enough to love someone new."
  },
  {
    slug: "the-garden-of-broken-promises",
    added: "2026-11-27", // real date: first commit that listed this book in books.js (git history)
    title: "The Garden of Broken Promises",
    author: "richard-pidwell",
    series: "The Garden of Unkept Vows · Book 1",
    genres: ["fantasy"],
    subgenre: "Romantasy",
    ku: true,
    comingSoon: false,
    asin: "B0HVR4D1CX",
    link: "https://richard-pidwell-author.piddypids.chatgpt.site/",
    // Amazon Attribution links (Indies Unbound Website) — used for this book's Amazon UK/US pre-order buttons
    amazonUK: "https://www.amazon.co.uk/dp/B0HVR4D1CX?maas=maas_adg_C782EC42A609F202CA5E2D450A01095E_afap_abs&ref_=aa_maas&tag=maas",
    amazonUS: "https://www.amazon.com/dp/B0HVR4D1CX?maas=maas_adg_5424A15E452ECD27728158B53CC726B0_afap_abs&ref_=aa_maas&tag=maas",
    // Garden-only wording: replaces "Coming soon" text and the Amazon button labels for this book only (new release, 18 December 2026)
    statusLabel: "New release — Out now",
    amazonLabelUK: "Buy now on Amazon UK",
    amazonLabelUS: "Buy now on Amazon US",
    cover: "the-garden-of-broken-promises",
    promo: true,
    featured: true,
    blurb: "In Bellweather, every broken promise grows a flower. But this rose has bloomed before the betrayal. Ivy Wren knows the poisonous flowers left behind by broken vows. Then a black rose predicts the unthinkable: before dawn, a mother will surrender her daughter to the Crown."
  },
  {
    slug: "the-neighbours-silence",
    added: "2026-11-27", // real date: first commit that listed this book in books.js (git history)
    title: "The Neighbour's Silence",
    author: "richard-pidwell",
    series: "",
    genres: ["thriller"],
    subgenre: "British psychological thriller",
    ku: false, // Richard's own advert artwork says "Read now on Kindle Unlimited"
    asin: "B0HJBFNPMM",
    cover: "the-neighbours-silence-v2",
    promo: true,
    featured: true,
    blurb: `Her new neighbours barely speak to her. But someone is already putting words in her mouth.
Clare Harding moves into Flat 6 at Hatherley Court hoping for a fresh start.
Instead, conversations stop when she approaches. Doors close. Even the friendliest neighbours seem reluctant to say more than a few words.
Then a sheet of paper appears beneath her door.
CONTACT RECORD.
Someone has written down a conversation Clare had that evening. Almost word for word.
Except one sentence is attributed to her that she never said.
The neighbour who wrote it has already signed. Now Clare is being asked to sign too.
She refuses. She corrects the mistake instead.
By the following afternoon, another CONTACT RECORD arrives.
This one documents the conversation in which she challenged the first.
And there's a blank form attached for whatever she says next.
As Clare searches for an explanation, her questions lead to Elliot Kent, the previous tenant of Flat 6, and a history of disagreements nobody remembers quite the same way.
The more she discovers, the more she understands why her neighbours would rather stay silent.
Because at Hatherley Court, even correcting the record becomes part of the record.
A quietly unsettling British psychological suspense short read about memory, mistrust and the dangerous distance between what someone said and what someone believes they heard.`
  },
  {
    slug: "clear-to-proceed",
    added: "2026-11-27", // real date: first commit that listed this book in books.js (git history)
    title: "Clear to Proceed",
    author: "richard-pidwell",
    series: "The Solen Trilogy · Prequel",
    genres: ["thriller", "scifi"],
    subgenre: "Near-future conspiracy thriller",
    ku: false,
    asin: "B0H3936BLK",
    cover: "clear-to-proceed",
    promo: true,
    featured: true,
    blurb: "Discover the conspiracy before entering the aftermath. The standalone prequel to The Narrow Water and The Solen Trilogy."
  },
  {
    slug: "the-narrow-water",
    added: "2026-11-27", // real date: first commit that listed this book in books.js (git history)
    title: "The Narrow Water",
    author: "richard-pidwell",
    series: "The Solen Trilogy · Book 1",
    genres: ["scifi", "thriller", "horror"],
    subgenre: "British post-apocalyptic thriller",
    ku: true,
    asin: "B0HP76F9CD",
    cover: "the-narrow-water-v2",
    featured: true,
    blurb: `Previously published as The Narrow Water by Richard Pidwell.
The vaccine was supposed to protect her son. Now she's counting the days.
The ferries stop. Dover falls silent. The last government broadcast cuts off mid-sentence. And some of those vaccinated against a deadly outbreak are changing into something barely recognisable as human.
For twenty years, Karen Ashworth worked at the British border, trained to notice what others missed. Now a confidential government briefing raises a possibility she cannot bear to contemplate.
Her sixteen-year-old son, Tyler, has already been vaccinated.
As civilisation collapses, the residents of Archer’s Lane must depend on one another to survive. Food is running short. Medicine is scarce. Clean water is almost gone.
Then someone starts helping them.
Water-filtration equipment appears at a local health depot, allocated specifically to their street.
Someone knows where they are.
Someone is keeping count.
As vital supplies continue to arrive, Karen pieces together fragments of official records and begins to suspect something more terrifying than the collapse itself.
They cannot afford to refuse the help. But can they afford to trust it?
What if keeping them alive is part of the plan?
The Narrow Water is the first book in The SOLEN Trilogy, a British post-apocalyptic thriller combining psychological horror, family survival and a deeply unsettling conspiracy.`
  },
  {
    slug: "the-static-bride",
    added: "2026-11-27", // real date: first commit that listed this book in books.js (git history)
    title: "The Static Bride",
    author: "richard-pidwell",
    series: "",
    genres: ["horror"],
    subgenre: "Occult horror",
    ku: true,
    asin: "B0HCM9GL3D",
    cover: "the-static-bride-v2",
    promo: true,
    featured: true,
    blurb: `Some vows are recorded before you speak them.

In 1983, a wedding was recorded in a village that no longer appears on any map.

More than forty years later, the bride finally sees the tape.

Deep beneath Whitehall, the Office of Dead Letters holds the things the Crown cannot safely destroy.

Archivist Mara Wren has survived seven years by following one rule: Never agree to anything you don't understand.

Then an unregistered crate arrives.

Inside is a wet VHS cassette labelled:

BRIDE SERVICE — GREEN HOLLOW — 1983.

Before Mara can play it, a disconnected monitor flickers to life.

On the screen, she watches herself walking down the aisle towards a man she has never met.

She has never visited Green Hollow. Never worn the veil. Never agreed to marry anyone.

Then the groom steps out of the screen.

His name is Rowan ap Vale, a knight bound by the ancient laws of the Briar Court. He insists the wedding was never completed.

But something is determined to finish it.

Screens begin showing moments that haven't happened. Official records identify Mara as the bride. And every attempt to refuse the ceremony becomes further proof that she has already agreed.

Green Hollow has been erased from history.

The wedding hasn't.

To escape, Mara must uncover what really happened in 1983. But the only man who might help her is the groom himself — and she cannot know whether he's trying to save her or lead her back to the altar.

Because the Bride Service doesn't need her permission.

It only needs a record that says she gave it.

The Static Bride is a British occult horror novel of cursed recordings, impossible bargains, dark fae secrets and a wedding that refuses to stay in the past.`
  },
  {
    slug: "mindscript",
    added: "2026-11-27", // real date: first commit that listed this book in books.js (git history)
    title: "Mindscript",
    author: "richard-pidwell",
    series: "Mindscript",
    genres: ["horror", "thriller"],
    subgenre: "Psychological horror thriller",
    ku: true,
    asin: "B0GJPSQYKQ",
    cover: "mindscript",
    featured: true,
    blurb: `You’re already reading. That’s how it starts.

The book has no author. Nina’s name is already inside.

Nina Kade finds a black paperback among donations at a flood shelter. Its cover bears a strange title, stamped in dull silver:

ATTEMPT ONE: CLEAN NARRATIVE.

The first page is dedicated to her. The next pages recount conversations she's just had. Then the book describes her younger sibling, Sol, reaching into the donation box.

Sol reaches in.

They pull out a cassette tape.

A new sentence appears, letter by letter:

If you keep reading, I can keep writing.

Soon the book stops recording their lives. It starts deciding what happens next.

A mother forgets her own son's name. A janitor's closet opens onto a corridor that shouldn't exist.

Sol has been sober for eleven months. Nina has only just begun to believe her sibling might be safe.

Now the book knows exactly what Nina stands to lose.

Every attempt to protect Sol gives the story another way to use her. And the harder Nina fights, the less she can tell whether she's resisting the book — or doing exactly what it wants.

Then the warning appears:

READ, OR LOSE THEM.

Nina snaps the book shut.

Across the shelter, a child begins to cry.

Their mouth is open, but no sound comes out.

The crying continues.

The child looks straight at Nina.

When they speak, the voice isn't their own.

“Read.”`
  },
  {
    slug: "the-grammar-of-attention",
    added: "2026-11-27", // real date: first commit that listed this book in books.js (git history)
    title: "The Grammar of Attention",
    author: "richard-pidwell",
    series: "Mindscript · Prequel",
    genres: ["horror", "thriller"],
    subgenre: "Psychological horror thriller",
    ku: true,
    asin: "B0GY64Q34N",
    cover: "the-grammar-of-attention",
    featured: true,
    blurb: `Edmund Vane writes in his dead wife’s notebook because grief needs somewhere to go.

Then the notebook answers in his own handwriting.

For forty-three years, Edmund taught his students that language leads to truth. After his wife’s death, he begins a private manuscript in the notebook she left behind—part mourning ritual, part academic discipline, part desperate attempt to keep her voice from disappearing.

At first, the changes are small.

A sentence repairs itself. A word is struck through in ink Edmund does not own. A footnote appears, revealing something he never confessed. Soon, the manuscript is anticipating him: his memories, his omissions, the small cowardices grief refuses to bury.

Edmund tells himself it is exhaustion. Madness. A scholar’s mind collapsing under the weight of its own vocabulary.

But the manuscript is not mistaken.

It knows what he loved.
It knows what he refused to say.
And it is learning that grief makes people easy to read.

Before Mindscript, there was the book that should not have existed.

A standalone prequel to Mindscript for readers of cursed-book horror, haunted manuscript fiction, literary psychological horror, academic dread, supernatural suspense, and grief-haunted stories about language, memory, and obsession.`
  }
];
