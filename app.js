(() => {
  "use strict";
  const CFG = window.SITE_CONFIG, GENRES = window.GENRES, BOOKS = window.BOOKS, AUTHORS = window.AUTHORS;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const genreOf = k => GENRES.find(g => g.key === k);
  const authorOf = b => AUTHORS[b.author] || { name: b.author };
  const baseUrl = () => location.origin + location.pathname;
  const state = { genre: "all", q: "", ku: false };

  /* ---------- referral tracking ---------- */
  const REF_KEY = "iu_ref";
  function initReferral() {
    const params = new URLSearchParams(location.search);
    const raw = params.get("ref");
    if (raw) {
      const slug = raw.toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 60);
      if (slug) {
        try { localStorage.setItem(REF_KEY, JSON.stringify({ slug, firstSeen: new Date().toISOString(), landing: location.pathname + location.hash })); } catch (e) { /* storage blocked */ }
      }
    }
    let ref = null;
    try { ref = JSON.parse(localStorage.getItem(REF_KEY) || "null"); } catch (e) { ref = null; }
    if (ref && ref.slug) {
      const name = AUTHORS[ref.slug]?.name || ref.slug.split("-").map(w => w[0]?.toUpperCase() + w.slice(1)).join(" ");
      const badge = $("#refBadge");
      badge.innerHTML = `Referred by <b>${esc(name)}</b> · thanks for sharing`;
      badge.hidden = false;
      $("#f-ref").value = ref.slug;
      console.info("[Indies Unbound] referral recorded:", ref);
    }
  }

  /* ---------- covers ---------- */
  const coverHTML = (b, sizes = "(max-width:640px) 45vw, 220px") =>
    `<picture><source type="image/webp" srcset="assets/covers/${esc(b.cover)}.webp"><img src="assets/covers/${esc(b.cover)}.jpg" alt="Cover of ${esc(b.title)} by ${esc(authorOf(b).name)}" width="600" height="900" loading="lazy" decoding="async" sizes="${sizes}"></picture>`;
  const badgesHTML = (b, full) => [
    b.ku ? `<span class="badge badge--ku" title="Kindle+"><span class="lg">Kindle+</span><span class="sm">Kindle+</span></span>` : "",
    b.comingSoon ? `<span class="badge badge--soon${b.statusLabel ? " badge--status" : ""}">${b.statusLabel ? esc(b.statusLabel) : "Coming soon"}</span>` : "",
    full && authorOf(b).founder ? `<span class="badge badge--founder">Founding author</span>` : ""
  ].join("");

  /* ---------- hero ---------- */
  function renderStats() {
    const authors = new Set(BOOKS.map(b => b.author)).size;
    const open = GENRES.filter(g => !BOOKS.some(b => b.genres.includes(g.key))).length;
    $("#heroStats").innerHTML = [
      [BOOKS.length, "Founding titles"], [GENRES.length, "Genre shelves"], [authors, authors === 1 ? "Founding author" : "Authors"],
      ["£0", "For readers"]
    ].map(([n, l]) => `<li><b>${n}</b><span>${l}</span></li>`).join("") + (open ? "" : "");
  }

  let spotIdx = 0, spotTimer = null;
  const featured = BOOKS.filter(b => b.featured);
  function renderSpotlight() {
    const stage = $("#spotlightStage");
    stage.innerHTML = featured.map((b, i) =>
      `<a class="spot-cover" href="#book/${esc(b.slug)}" data-i="${i}" aria-label="Open ${esc(b.title)}">${coverHTML(b, "250px").replace('loading="lazy"', i < 3 ? 'loading="eager"' : 'loading="lazy"')}</a>`).join("");
    $("#spotPrev").addEventListener("click", () => { setSpot(spotIdx - 1); restartSpot(); });
    $("#spotNext").addEventListener("click", () => { setSpot(spotIdx + 1); restartSpot(); });
    $(".spotlight").addEventListener("keydown", e => {
      if (e.key === "ArrowLeft") { setSpot(spotIdx - 1); restartSpot(); }
      else if (e.key === "ArrowRight") { setSpot(spotIdx + 1); restartSpot(); }
    });
    stage.addEventListener("click", e => {
      const a = e.target.closest(".spot-cover"); if (!a) return;
      const i = +a.dataset.i;
      if (i !== spotIdx) { e.preventDefault(); setSpot(i); restartSpot(); }
    });
    const spot = $(".spotlight");
    spot.addEventListener("mouseenter", () => clearInterval(spotTimer));
    spot.addEventListener("mouseleave", restartSpot);
    setSpot(0); restartSpot();
  }
  function setSpot(i) {
    const n = featured.length; spotIdx = (i + n) % n;
    $$(".spot-cover").forEach(el => {
      let d = +el.dataset.i - spotIdx;
      if (d > n / 2) d -= n; if (d < -n / 2) d += n;
      el.dataset.pos = Math.abs(d) <= 1 ? String(d) : "hidden";
      el.tabIndex = d === 0 ? 0 : -1;
    });
    $("#spotCount").textContent = `${spotIdx + 1} of ${n}`;
    const b = featured[spotIdx], g = genreOf(b.genres[0]);
    $("#spotlightMeta").innerHTML = `<span class="tag" style="color:${g.accent}">${esc(g.name)}${b.comingSoon ? " · " + (b.statusLabel ? `<span class="status--sentence">${esc(b.statusLabel)}</span>` : "Coming soon") : ""}</span><h3>${esc(b.title)}</h3><p>${esc(b.series || b.subgenre)} · ${esc(authorOf(b).name)}</p>`;
  }
  function restartSpot() { clearInterval(spotTimer); if (!matchMedia("(prefers-reduced-motion: reduce)").matches) spotTimer = setInterval(() => setSpot(spotIdx + 1), 5000); }

  /* ---------- new on the shelves ---------- */
  // Newest first by real `added` date (day). Same-day books keep catalogue order
  // (the catalogue lists the most recently added first). Books without a date are skipped.
  function renderNewShelf() {
    const dated = BOOKS.map((b, i) => ({ b, i })).filter(x => x.b.added);
    dated.sort((x, y) => y.b.added.localeCompare(x.b.added) || x.i - y.i);
    const picks = dated.slice(0, 6).map(x => x.b);
    if (!picks.length) return;
    const fmt = d => new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
    $("#newShelfRow").innerHTML = picks.map(b =>
      `<button class="mini mini--new" type="button" data-slug="${esc(b.slug)}" aria-label="${esc(b.title)} by ${esc(authorOf(b).name)}, added ${fmt(b.added)} — view details"><span class="mini__cover">${coverHTML(b, "160px")}<span class="mini__new">New</span></span><span class="mini__title">${esc(b.title)}</span><span class="mini__by">${esc(authorOf(b).name)}</span><span class="mini__date">Added ${fmt(b.added)}</span></button>`).join("");
    $$(".mini", $("#newShelfRow")).forEach(m => m.addEventListener("click", () => { location.hash = "book/" + m.dataset.slug; }));
    $("#newShelf").hidden = false;
  }

  /* ---------- genres & shelves ---------- */
  function renderPills() {
    const count = k => BOOKS.filter(b => b.genres.includes(k)).length;
    $("#pills").innerHTML = `<button class="pill" role="tab" data-g="all" style="--a:var(--gold)">All Genres <span class="n">${BOOKS.length}</span></button>` +
      GENRES.map(g => `<button class="pill" role="tab" data-g="${g.key}" style="--a:${g.accent}">${esc(g.name)} <span class="n">${count(g.key) || "open"}</span></button>`).join("");
    $("#pills").addEventListener("click", e => {
      const p = e.target.closest(".pill"); if (!p) return;
      state.genre = p.dataset.g; renderShelves();
      const target = state.genre === "all" ? $("#genres") : $(`#shelf-${state.genre}`) || $("#genres");
      target.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    });
    const sel = $("#f-genre");
    GENRES.forEach(g => sel.insertAdjacentHTML("beforeend", `<option value="${g.key}">${esc(g.name)}</option>`));
  }

  const matches = b => {
    if (state.ku && !b.ku) return false;
    if (!state.q) return true;
    const hay = [b.title, b.series, b.subgenre, b.blurb, authorOf(b).name, ...b.genres.map(k => genreOf(k).name)].join(" ").toLowerCase();
    return state.q.split(/\s+/).every(t => hay.includes(t));
  };

  function cardHTML(b, g) {
    return `<button class="card" type="button" data-slug="${esc(b.slug)}" style="--a:${g.accent}" aria-label="${esc(b.title)} by ${esc(authorOf(b).name)} — view details">
      <div class="card__cover"><div class="badges">${badgesHTML(b)}</div>${coverHTML(b)}</div>
      <div class="card__info"><div class="card__genre">${esc(b.subgenre || g.name)}</div><div class="card__title">${esc(b.title)}</div><div class="card__author">${esc(authorOf(b).name)}${b.series ? " · " + esc(b.series.split("·")[1]?.trim() || "") : ""}</div></div>
    </button>`;
  }
  const openCardHTML = (g, wide) => wide
    ? `<a class="open-card open-card--wide" href="#join" data-claim="${g.key}"><div class="open-card__plus">+</div><div><strong>Open Indie Shelf — Claim a Founding Spot (Free Year 1)</strong><span>No ${esc(g.name.toLowerCase())} books are listed yet. Be the first name readers see on this shelf — free for Year 1, no card needed.</span><em>List your book →</em></div></a>`
    : `<a class="open-card" href="#join" data-claim="${g.key}"><div class="open-card__plus">+</div><strong>Your book here</strong><span>Open spot on this shelf</span><em>Free Year 1 · Join →</em></a>`;

  function renderShelves() {
    $$(".pill").forEach(p => p.setAttribute("aria-selected", p.dataset.g === state.genre));
    const filtering = !!state.q || state.ku;
    const list = state.genre === "all" ? GENRES : GENRES.filter(g => g.key === state.genre);
    let shown = 0, html = "";
    for (const g of list) {
      const all = BOOKS.filter(b => b.genres.includes(g.key));
      const books = all.filter(matches);
      if (filtering && !books.length) continue;
      shown += books.length;
      const cards = books.map(b => cardHTML(b, g)).join("");
      html += `<article class="shelf" id="shelf-${g.key}" style="--a:${g.accent}">
        <header class="shelf__head"><div><div class="shelf__kicker">Shelf · ${esc(g.name.split(" & ")[0])}</div><h3>${esc(g.name)}</h3><p class="shelf__tag">${esc(g.tagline)}</p></div>
        <div class="shelf__count">${all.length ? `${books.length} ${books.length === 1 ? "book" : "books"}` : "Open shelf"}</div></header>
        <div class="shelf__row">${cards}${filtering ? "" : openCardHTML(g, !all.length)}</div></article>`;
    }
    if (!html) html = `<div class="empty"><h3>No books match that yet</h3><p>Try a different word${state.ku ? " or switch off “Kindle+ only”" : ""}. Or — if you've written it — <a href="#join" style="color:var(--gold)">list it here</a>.</p></div>`;
    $("#shelves").innerHTML = html;
    const note = [];
    if (state.q) note.push(`“${state.q}”`);
    if (state.ku) note.push("Kindle+ only");
    $("#resultsNote").textContent = filtering ? `Showing ${shown} result${shown === 1 ? "" : "s"} for ${note.join(" · ")}` : "";
  }

  function initFilters() {
    let t;
    $("#search").addEventListener("input", e => {
      clearTimeout(t);
      t = setTimeout(() => {
        state.q = e.target.value.trim().toLowerCase(); renderShelves();
        if (state.q && window.scrollY < $("#genres").offsetTop - 200) $("#genres").scrollIntoView({ behavior: "smooth" });
      }, 120);
    });
    $("#kuToggle").addEventListener("change", e => { state.ku = e.target.checked; renderShelves(); });
    $("#shelves").addEventListener("click", e => {
      const c = e.target.closest(".card"); if (c) { location.hash = "book/" + c.dataset.slug; return; }
      const o = e.target.closest("[data-claim]"); if (o) $("#f-genre").value = o.dataset.claim;
    });
  }

  /* ---------- GoatCounter: per-book views + Amazon clicks ---------- */
  /* Default GoatCounter still records the ordinary page path (/). Book
     opens are recorded separately as /book/<slug>. Re-opening the same
     book without closing is not counted twice; a close then reopen is. */
  function gcCount(vars) {
    const fire = () => {
      try {
        if (window.goatcounter && typeof window.goatcounter.count === "function") {
          window.goatcounter.count(vars);
          return true;
        }
      } catch (e) { /* script not ready or blocked */ }
      return false;
    };
    if (fire()) return;
    let n = 0;
    const t = setInterval(() => { if (fire() || ++n >= 40) clearInterval(t); }, 250);
  }
  let gcOpenSlug = null;
  function trackBookView(b) {
    if (!b?.slug || gcOpenSlug === b.slug) return;
    gcOpenSlug = b.slug;
    gcCount({ path: "/book/" + b.slug, title: (b.title || b.slug) + " — Indies Unbound" });
  }
  let gcOpenAuthor = null;
  function trackAuthorView(slug, a) {
    if (!slug || gcOpenAuthor === slug) return;
    gcOpenAuthor = slug;
    gcCount({ path: "/author/" + slug, title: (a?.name || slug) + " (author) — Indies Unbound" });
  }
  function trackFacebookClick(where) {
    gcCount({ path: "facebook-click/" + where, title: "Facebook follow click: " + where, event: true });
  }
  function trackAmazonClick(b) {
    if (!b?.slug) return;
    gcCount({ path: "amazon-click/" + b.slug, title: "Amazon click: " + (b.title || b.slug), event: true });
  }
  function trackSampleClick(b) {
    if (!b?.slug) return;
    gcCount({ path: "sample_click/" + b.slug, title: "Sample click: " + (b.title || b.slug), event: true });
  }

  /* ---------- modal ---------- */
  let lastFocus = null;
  const amazon = (b, tld) => `https://www.amazon.${tld}/dp/${encodeURIComponent(b.asin)}`;
  // Optional per-book Amazon Attribution overrides (amazonUK / amazonUS); otherwise built from the ASIN as before.
  const amazonHref = (b, tld) => (tld === "co.uk" ? b.amazonUK : b.amazonUS) || amazon(b, tld);
  const defaultSampleUrl = b => `https://read.amazon.com/sample/${encodeURIComponent(b.asin)}?clientId=share`;
  function sampleHref(b) {
    if (b.sampleUrl) {
      try {
        const u = new URL(b.sampleUrl);
        if (u.protocol === "http:" || u.protocol === "https:") return u.href;
      } catch (e) { /* fall through to the ASIN default */ }
    }
    return b.asin ? defaultSampleUrl(b) : "";
  }
  const shareLink = b => `${baseUrl()}?ref=${encodeURIComponent(b.author)}#book/${encodeURIComponent(b.slug)}`;
  const authorLink = slug => `${baseUrl()}?ref=${encodeURIComponent(slug)}#author/${encodeURIComponent(slug)}`;
  const miniHTML = (b, showAuthor) =>
    `<button class="mini" type="button" data-slug="${esc(b.slug)}" aria-label="${esc(b.title)} by ${esc(authorOf(b).name)} — view details"><span class="mini__cover">${coverHTML(b, "112px")}</span><span class="mini__title">${esc(b.title)}</span>${showAuthor ? `<span class="mini__by">${esc(authorOf(b).name)}</span>` : ""}</button>`;
  /* Up to 3 books by other authors on the same primary shelf. One book per
     author first (so a single author can't fill the row), starting point
     varies per book so every title doesn't recommend the same neighbours. */
  function shelfPicks(b, exclude) {
    const pool = BOOKS.filter(x => x.slug !== b.slug && x.author !== b.author && x.genres[0] === b.genres[0] && !exclude.has(x.slug));
    let h = 0; for (const ch of b.slug) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const start = pool.length ? h % pool.length : 0;
    const rot = pool.slice(start).concat(pool.slice(0, start));
    const seen = new Set(), picks = [];
    for (const x of rot) {
      if (picks.length >= 3) break;
      if (!seen.has(x.author)) { seen.add(x.author); picks.push(x); }
    }
    return picks;
  }
  function moreHTML(b, g, a) {
    const others = BOOKS.filter(x => x.author === b.author && x.slug !== b.slug);
    const picks = shelfPicks(b, new Set(others.map(x => x.slug)));
    const sections = [];
    if (others.length) sections.push(`<section class="more"><h4>More by ${esc(a.name)} <a href="#author/${esc(b.author)}">View all ${others.length + 1} books →</a></h4><div class="more__row">${others.map(x => miniHTML(x, false)).join("")}</div></section>`);
    if (picks.length) sections.push(`<section class="more"><h4>Other books on the ${esc(g.name)} shelf</h4><div class="more__row">${picks.map(x => miniHTML(x, true)).join("")}</div></section>`);
    return sections.length ? `<div class="modal__more">${sections.join("")}</div>` : "";
  }
  function bindMini(root) {
    $$(".mini", root).forEach(m => m.addEventListener("click", () => { location.hash = "book/" + m.dataset.slug; }));
  }
  function openModal(slug) {
    const b = BOOKS.find(x => x.slug === slug); if (!b) return closeModal(true);
    const g = genreOf(b.genres[0]), a = authorOf(b);
    lastFocus = lastFocus || document.activeElement;
    const buy = (b.asin || (b.amazonUK && b.amazonUS))
      ? `<a class="btn btn--amazon" href="${esc(amazonHref(b, "co.uk"))}" target="_blank" rel="noopener">${b.amazonLabelUK ? esc(b.amazonLabelUK) : "🇬🇧 Amazon UK"}</a><a class="btn btn--amazon" href="${esc(amazonHref(b, "com"))}" target="_blank" rel="noopener">${b.amazonLabelUS ? esc(b.amazonLabelUS) : "🇺🇸 Amazon US"}</a>`
      : `<a class="btn btn--gold" href="${esc(b.link || a.website)}" target="_blank" rel="noopener">${b.comingSoon ? "Follow for release news" : "Find it on the author's site"} →</a>`;
    const sample = (b.asin && b.format !== "paperback" && sampleHref(b))
      ? `<a class="btn btn--sample" href="${esc(sampleHref(b))}" target="_blank" rel="noopener">Read a sample</a>`
      : "";
    $(".modal__panel").style.setProperty("--a", g.accent);
    $("#modalBody").innerHTML = `
      <div><div class="modal__cover">${coverHTML(b, "360px").replace('loading="lazy"', 'loading="eager"')}</div>
        ${b.promo ? `<p class="modal__promo"><a href="assets/promos/${esc(b.cover)}.webp" target="_blank" rel="noopener">View the author's promo artwork ↗</a></p>` : ""}</div>
      <div>
        <div class="modal__genre">${b.genres.map(k => esc(genreOf(k).name)).join(" · ")}${b.subgenre ? " · " + esc(b.subgenre) : ""}</div>
        <h2 id="modalTitle">${esc(b.title)}</h2>
        ${b.series ? `<span class="modal__series">${esc(b.series)}${b.comingSoon ? " · " + esc(b.statusLabel || "Coming soon") : ""}</span>` : b.comingSoon ? `<span class="modal__series">${esc(b.statusLabel || "Coming soon")}</span>` : ""}
        <div class="badges">${badgesHTML(b, true)}</div>
        <p class="modal__blurb">${esc(b.blurb)}</p>
        ${b.contentNote ? `<p class="modal__content-note">${esc(b.contentNote)}</p>` : ""}
        <div class="modal__actions">${buy}${sample}<button class="btn btn--ghost" type="button" id="copyShare"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg> Copy Share Link</button></div>
        <div class="author-spot"><div class="author-spot__avatar">${esc(a.name.split(" ").map(w => w[0]).join("").slice(0, 2))}</div>
          <div><h4>${esc(a.name)}${a.founder ? ` <span class="badge badge--founder" style="vertical-align:middle">Founding author</span>` : ""}</h4><p>${esc(a.bio || "")}</p><div class="author-spot__links">${a.website ? `<a href="${esc(a.website)}" target="_blank" rel="noopener">Visit ${esc(a.name.split(" ")[0])}'s website →</a>` : ""}<button type="button" id="copyAuthor">Copy author link</button></div></div></div>
      </div>${moreHTML(b, g, a)}`;
    $("#copyShare").addEventListener("click", () => copy(shareLink(b), "Share link copied — paste it anywhere!"));
    $("#copyAuthor").addEventListener("click", () => copy(authorLink(b.author), "Author link copied — paste it anywhere!"));
    bindMini($("#modalBody"));
    gcOpenAuthor = null;
    trackBookView(b);
    $$(".btn--amazon", $("#modalBody")).forEach(a => {
      a.addEventListener("click", () => trackAmazonClick(b));
    });
    $$(".btn--sample", $("#modalBody")).forEach(a => {
      a.addEventListener("click", () => trackSampleClick(b));
    });
    const m = $("#modal"); m.hidden = false; document.body.classList.add("modal-open");
    $(".modal__panel").scrollTop = 0;
    $(".modal__close").focus({ preventScroll: true });
    document.title = `${b.title} — Indies Unbound`;
  }
  function openAuthor(slug) {
    const a = AUTHORS[slug], list = BOOKS.filter(x => x.author === slug);
    if (!a || !list.length) return closeModal(true);
    lastFocus = lastFocus || document.activeElement;
    $(".modal__panel").style.setProperty("--a", "var(--gold)");
    const n = list.length;
    $("#modalBody").innerHTML = `
      <div class="author-view">
        <div class="author-view__head">
          <div class="author-spot__avatar">${esc(a.name.split(" ").map(w => w[0]).join("").slice(0, 2))}</div>
          <div>
            <p class="author-view__count">${n} ${n === 1 ? "book" : "books"} on Indies Unbound</p>
            <h2 id="modalTitle">${esc(a.name)}${a.founder ? ` <span class="badge badge--founder" style="vertical-align:middle">Founding author</span>` : ""}</h2>
            ${a.bio ? `<p class="author-view__bio">${esc(a.bio)}</p>` : ""}
            <div class="modal__actions"><button class="btn btn--gold btn--sm" type="button" id="copyAuthor">Copy author link</button>${a.website ? `<a class="btn btn--ghost btn--sm" href="${esc(a.website)}" target="_blank" rel="noopener">Author's website →</a>` : ""}</div>
          </div>
        </div>
        <div class="author-view__grid">${list.map(x => miniHTML(x, false)).join("")}</div>
      </div>`;
    $("#copyAuthor").addEventListener("click", () => copy(authorLink(slug), "Author link copied — paste it anywhere!"));
    bindMini($("#modalBody"));
    gcOpenSlug = null;
    trackAuthorView(slug, a);
    const m = $("#modal"); m.hidden = false; document.body.classList.add("modal-open");
    $(".modal__panel").scrollTop = 0;
    $(".modal__close").focus({ preventScroll: true });
    document.title = `${a.name} — Indies Unbound`;
  }
  function closeModal(fromRoute) {
    const m = $("#modal"); if (m.hidden) return;
    gcOpenSlug = null; gcOpenAuthor = null;
    m.hidden = true; document.body.classList.remove("modal-open");
    document.title = "Indies Unbound — Discover hidden-gem indie books";
    if (!fromRoute && (location.hash.startsWith("#book/") || location.hash.startsWith("#author/"))) history.replaceState(null, "", location.pathname + location.search);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true }); lastFocus = null;
  }
  function route() {
    const h = decodeURIComponent(location.hash);
    if (h.startsWith("#book/")) openModal(h.slice(6));
    else if (h.startsWith("#author/")) openAuthor(h.slice(8));
    else closeModal(true);
  }
  function initModal() {
    $("#modal").addEventListener("click", e => { if (e.target.closest("[data-close]")) closeModal(); });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") closeModal();
      if (e.key === "Tab" && !$("#modal").hidden) {
        const f = $$("#modal a, #modal button").filter(x => x.offsetParent); if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); }
        else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); }
      }
    });
    $$("#fbFollow, .js-fb").forEach(a => a.addEventListener("click", () => trackFacebookClick(a.id ? "band" : "footer")));
    window.addEventListener("hashchange", route);
    route();
  }

  /* ---------- utils ---------- */
  function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 2600); }
  async function copy(text, msg) {
    try { await navigator.clipboard.writeText(text); }
    catch (e) { const ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (_) {} ta.remove(); }
    toast(msg); return text;
  }
  /* FormSubmit: official docs support file attachments only on a native
     multipart POST (enctype="multipart/form-data") to /you@email. The /ajax/
     endpoint is documented for JSON/text fields only, not file uploads. */
  const INBOX = CFG.submissionEmail || "richard-pidwell-books-899pry@mail.grokbot.com";
  /* Native POST only: FormSubmit autoresponse does not fire on the AJAX endpoint. */
  const FORMSUBMIT_POST = "https://formsubmit.co/" + INBOX;
  const MAX_COVER_BYTES = 5 * 1024 * 1024;
  const COVER_TYPE_OK = { "image/png": 1, "image/jpeg": 1, "image/webp": 1 };
  const COVER_EXT_OK = /\.(png|jpe?g|webp)$/i;

  function showCopyableEmail(statusEl, message) {
    statusEl.className = "form__status bad";
    statusEl.innerHTML = `${message} You can email us at <button type="button" class="form__copy-email">${esc(INBOX)}</button>.`;
    statusEl.querySelector(".form__copy-email")?.addEventListener("click", () => copy(INBOX, "Email address copied"));
  }
  function setSending(statusEl, btn, sending) {
    if (btn) {
      if (!btn.dataset.label) btn.dataset.label = btn.textContent;
      btn.disabled = sending;
      btn.textContent = sending ? "Sending…" : btn.dataset.label;
    }
    if (sending && statusEl) {
      statusEl.className = "form__status";
      statusEl.textContent = "Sending your request…";
    }
  }
  function coverFileError(input) {
    const file = input?.files?.[0];
    if (!file) return "";
    if (file.size > MAX_COVER_BYTES) return "Please keep the cover image under 5 MB.";
    const typeOk = !file.type || COVER_TYPE_OK[file.type];
    const extOk = COVER_EXT_OK.test(file.name || "");
    if (!typeOk && !extOk) return "Please upload a PNG, JPG or WebP image.";
    return "";
  }
  function checkCover(input) {
    if (!input) return true;
    const field = input.closest(".field");
    const err = field?.querySelector(".err");
    const msg = coverFileError(input);
    const ok = !msg;
    field?.classList.toggle("invalid", !ok);
    if (err) err.textContent = msg;
    input.setAttribute("aria-invalid", !ok);
    return ok;
  }
  function submitViaNativePost(form, nextUrl) {
    const next = form.querySelector('input[name="_next"]');
    if (next) next.value = nextUrl;
    form.action = FORMSUBMIT_POST;
    form.method = "POST";
    form.setAttribute("enctype", "multipart/form-data");
    HTMLFormElement.prototype.submit.call(form);
  }
  function initSubmittedBanner() {
    const submitted = new URLSearchParams(location.search).get("submitted");
    if (submitted !== "join" && submitted !== "update") return;
    if (submitted === "update") {
      const panel = $("#updateListing");
      const status = $("#updateFormStatus");
      if (panel) panel.open = true;
      if (status) {
        status.className = "form__status ok";
        status.textContent = "Thank you — your update request is in. We'll email you once the listing is updated.";
      }
      requestAnimationFrame(() => (panel || $("#join"))?.scrollIntoView({ behavior: "smooth", block: "start" }));
    } else {
      const status = $("#formStatus");
      if (status) {
        status.className = "form__status ok";
        status.textContent = "Thank you! Your listing is in — we'll email you within 48 hours.";
      }
      requestAnimationFrame(() => $("#join")?.scrollIntoView({ behavior: "smooth", block: "start" }));
    }
    try {
      const url = new URL(location.href);
      url.searchParams.delete("submitted");
      history.replaceState({}, "", url.pathname + url.search + url.hash);
    } catch (e) { /* ignore */ }
  }

  /* ---------- join form ---------- */
  const ASIN_RE = /^[A-Z0-9]{10}$/i;
  const asinFrom = v => { v = v.trim(); if (ASIN_RE.test(v)) return v.toUpperCase(); const m = v.match(/\/(?:dp|gp\/product|d)\/([A-Z0-9]{10})/i); return m ? m[1].toUpperCase() : null; };
  const amazonOk = v => { const t = v.trim(); if (!t) return false; if (ASIN_RE.test(t)) return true; try { const u = new URL(/^https?:\/\//i.test(t) ? t : "https://" + t); return /(^|\.)amazon\./i.test(u.hostname) || /^(a\.co|amzn\.(to|eu))$/i.test(u.hostname); } catch (e) { return false; } };
  const slugify = s => s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 50);

  function initForm() {
    const form = $("#joinForm");
    // Founding offer: Year 1 free, no card. Renewal link only shown if configured.
    $("#payBox").innerHTML = `<p><strong style="color:var(--gold2)">Founding Authors: Free for Year 1.</strong> No card, no payment details. We're keeping it free while founding authors build reader traffic together.</p><p style="margin:0">After Year 1 it's £15/year — only if you choose to stay.${CFG.renewalLink ? ` <a href="${esc(CFG.renewalLink)}" target="_blank" rel="noopener" style="color:var(--gold)">Renewal details →</a>` : ""}</p>`;
    const updateShare = () => { const n = slugify($("#f-author").value) || "your-name"; $("#shareExample").textContent = `${baseUrl()}?ref=${n}`; };
    updateShare(); $("#f-author").addEventListener("input", updateShare);
    $("#f-blurb").addEventListener("input", e => $("#blurbCount").textContent = `${e.target.value.length} / 3000`);

    const rules = {
      author: v => v.trim().length >= 2 || "Please add your author name.",
      title: v => v.trim().length >= 1 || "Please add your book title.",
      amazon: v => !v.trim() ? ($("#f-coming-soon").checked || "Paste any Amazon link (UK, US, a.co, amzn.to) or a 10-character ASIN.") : (amazonOk(v) || "Paste any Amazon link (UK, US, a.co, amzn.to) or a 10-character ASIN."),
      email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || "Please enter a valid email so we can reach you.",
      social: v => v.length <= 80 || "Keep your handle under 80 characters."
    };
    const check = el => {
      const fn = rules[el.name]; if (!fn) return true;
      const r = fn(el.value, el), field = el.closest(".field"), err = field.querySelector(".err");
      const ok = r === true; field.classList.toggle("invalid", !ok); if (err) err.textContent = ok ? "" : r;
      el.setAttribute("aria-invalid", !ok); return ok;
    };
    const amazonLabel = form.querySelector('label[for="f-amazon"]');
    const comingSoonBox = $("#comingSoonBox");
    const AMAZON_LABEL_REQUIRED = "Amazon link or ASIN (UK, US, or any store) *";
    const AMAZON_LABEL_OPTIONAL = "Amazon link or ASIN (optional — not on Amazon yet)";
    const syncComingSoon = () => {
      const soon = $("#f-coming-soon").checked;
      const amazon = $("#f-amazon");
      amazon.required = !soon;
      if (amazonLabel) amazonLabel.textContent = soon ? AMAZON_LABEL_OPTIONAL : AMAZON_LABEL_REQUIRED;
      if (comingSoonBox) comingSoonBox.hidden = !soon;
      if (!soon) {
        const cover = $("#f-cover");
        if (cover) { cover.value = ""; checkCover(cover); }
      }
      const field = amazon.closest(".field");
      if (soon && !amazon.value.trim()) {
        field.classList.remove("invalid");
        const err = field.querySelector(".err");
        if (err) err.textContent = "";
        amazon.removeAttribute("aria-invalid");
      } else if (!soon && field.classList.contains("invalid")) {
        check(amazon);
      }
    };
    $("#f-coming-soon").addEventListener("change", syncComingSoon);
    syncComingSoon();

    form.addEventListener("blur", e => { if (rules[e.target.name] && e.target.value) check(e.target); }, true);
    form.addEventListener("input", e => { if (e.target.closest(".field.invalid")) check(e.target); });
    form.addEventListener("change", e => { if (e.target.type === "checkbox" || e.target.tagName === "SELECT") check(e.target); });

    const coverInput = $("#f-cover");
    coverInput?.addEventListener("change", () => checkCover(coverInput));

    form.addEventListener("submit", e => {
      e.preventDefault();
      const els = $$("input,select,textarea", form).filter(x => rules[x.name]);
      const bad = els.filter(x => !check(x));
      const comingSoon = $("#f-coming-soon").checked;
      if (!comingSoon && coverInput) { coverInput.value = ""; }
      const coverOk = comingSoon ? checkCover(coverInput) : true;
      const status = $("#formStatus");
      const btn = form.querySelector('button[type="submit"]');
      if (bad.length || !coverOk) {
        const n = bad.length + (coverOk ? 0 : 1);
        status.className = "form__status bad";
        status.textContent = `Nearly there — ${n} field${n > 1 ? "s need" : " needs"} a look.`;
        (bad[0] || coverInput)?.focus();
        return;
      }
      const comingLink = ($("#f-coming-link")?.value || "").trim();
      const amazonVal = ($("#f-amazon").value || "").trim();
      const title = $("#f-title").value.trim();
      const authorName = $("#f-author").value.trim();
      const entry = {
        slug: slugify(title), title, author: slugify(authorName), authorName,
        genres: $("#f-genre").value ? [$("#f-genre").value] : [], ku: $("#f-ku").checked,
        asin: asinFrom(amazonVal) || "", amazonLink: amazonVal,
        blurb: ($("#f-blurb").value || "").trim(), email: $("#f-email").value.trim(),
        social: ($("#f-social").value || "").trim(), referredBy: $("#f-ref").value || "",
        comingSoon, comingLink: comingSoon ? comingLink : "",
        coverAttached: !!(comingSoon && coverInput?.files?.[0])
      };
      const referral = ($("#f-referral")?.value || "").trim();
      if (referral) entry.fellow_author_referral = referral;
      const subject = comingSoon
        ? `Indies Unbound — Coming Soon listing: ${entry.title} (${entry.authorName})`
        : `Indies Unbound — New listing: ${entry.title} (${entry.authorName})`;
      const detailsParts = ["NEW INDIES UNBOUND LISTING"];
      if (comingSoon) detailsParts.push("Status: Coming soon (not on Amazon yet)");
      if (comingSoon && comingLink) detailsParts.push(`Pre-order / author link: ${comingLink}`);
      detailsParts.push("", JSON.stringify(entry, null, 2));
      const details = detailsParts.join("\n");
      const subjectEl = $("#join-subject");
      const detailsEl = $("#join-details");
      if (subjectEl) subjectEl.value = subject;
      if (detailsEl) detailsEl.value = details;
      $(".submission-preview")?.remove();
      setSending(status, btn, true);
      submitViaNativePost(form, `${baseUrl()}?submitted=join#join`);
    });
  }

  /* ---------- listing update form ---------- */
  function initUpdateForm() {
    const form = $("#updateForm"), panel = $("#updateListing");
    if (!form || !panel) return;
    const openUpdatePanel = () => {
      panel.open = true;
      panel.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    const openIfHash = () => { if (location.hash === "#updateListing") openUpdatePanel(); };
    openIfHash();
    window.addEventListener("hashchange", openIfHash);
    document.addEventListener("click", e => {
      const a = e.target.closest('a[href="#updateListing"]');
      if (!a) return;
      openUpdatePanel();
    });

    const rules = {
      author: v => v.trim().length >= 2 || "Please add your author name.",
      title: v => v.trim().length >= 1 || "Please add your book title.",
      email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || "Please enter a valid email so we can reach you."
    };
    const needsField = $("#u-needs-field");
    const checkNeeds = () => {
      const ok = $$("input[name=needs]:checked", form).length > 0;
      needsField.classList.toggle("invalid", !ok);
      const err = needsField.querySelector(".err");
      if (err) err.textContent = ok ? "" : "Choose at least one thing to update.";
      return ok;
    };
    const check = el => {
      const fn = rules[el.name]; if (!fn) return true;
      const r = fn(el.value), field = el.closest(".field"), err = field.querySelector(".err");
      const ok = r === true; field.classList.toggle("invalid", !ok); if (err) err.textContent = ok ? "" : r;
      el.setAttribute("aria-invalid", !ok); return ok;
    };
    form.addEventListener("blur", e => { if (rules[e.target.name] && e.target.value) check(e.target); }, true);
    form.addEventListener("input", e => { if (e.target.closest(".field.invalid") && rules[e.target.name]) check(e.target); });
    form.addEventListener("change", e => { if (e.target.name === "needs") checkNeeds(); });

    const coverInput = $("#u-cover");
    coverInput?.addEventListener("change", () => checkCover(coverInput));

    form.addEventListener("submit", e => {
      e.preventDefault();
      const els = $$("#u-author, #u-title, #u-email", form);
      const bad = els.filter(x => !check(x));
      const needsOk = checkNeeds();
      const coverOk = checkCover(coverInput);
      const status = $("#updateFormStatus");
      const btn = form.querySelector('button[type="submit"]');
      if (bad.length || !needsOk || !coverOk) {
        const n = bad.length + (needsOk ? 0 : 1) + (coverOk ? 0 : 1);
        status.className = "form__status bad";
        status.textContent = `Nearly there — ${n} field${n > 1 ? "s need" : " needs"} a look.`;
        (bad[0] || (!needsOk && needsField.querySelector("input")) || coverInput)?.focus();
        return;
      }
      const author = $("#u-author").value.trim();
      const title = $("#u-title").value.trim();
      const needs = $$("input[name=needs]:checked", form).map(x => x.value);
      const details = ($("#u-details").value || "").trim();
      const subject = `Indies Unbound — Listing update: ${title} (${author})`;
      const body = [
        "LISTING UPDATE REQUEST — Indies Unbound",
        "",
        `Author: ${author}`,
        `Book title: ${title}`,
        `Contact email: ${($("#u-email").value || "").trim()}`,
        "",
        "What needs updating:",
        ...needs.map(item => `- ${item}`),
        "",
        "Details:",
        details || "(none given — please pull the latest cover or blurb from Amazon if a new cover or updated blurb was requested)",
        "",
        coverInput?.files?.[0] ? `Cover image attached: ${coverInput.files[0].name}` : "No cover image attached.",
        "",
        "—"
      ].join("\n");
      const subjectEl = $("#update-subject");
      const needsSummary = $("#u-needs-summary");
      const detailsEl = $("#update-details-summary");
      if (subjectEl) subjectEl.value = subject;
      if (needsSummary) needsSummary.value = needs.join(", ");
      if (detailsEl) detailsEl.value = body;
      setSending(status, btn, true);
      submitViaNativePost(form, `${baseUrl()}?submitted=update#updateListing`);
    });
  }

  /* ---------- boot ---------- */
  $("#year").textContent = new Date().getFullYear();
  initReferral(); renderStats(); renderSpotlight(); renderNewShelf(); renderPills(); renderShelves(); initFilters(); initForm(); initUpdateForm(); initSubmittedBanner(); initModal();
})();
