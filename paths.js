/* Reader and author area pages: privacy notice + statistics opt-out (same behaviour as promos.js),
   footer year, and preview-only demonstration notes (shown on localhost only). */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const year = $("#year"); if (year) year.textContent = new Date().getFullYear();

  const host = location.hostname;
  const localPreview = host === "localhost" || host === "127.0.0.1" || host === "::1" || host === "[::1]";
  if (!localPreview) document.querySelectorAll(".demo-label").forEach(el => el.remove());

  const gcOptedOut = () => { try { return localStorage.getItem("skipgc") === "t"; } catch (e) { return false; } };
  const box = $("#privacyModal");
  if (!box) return;
  const status = $("#gcStatus"), btn = $("#gcToggle");
  let opener = null;
  function sync() {
    const off = gcOptedOut();
    if (status) status.textContent = off ? "Statistics: Off (opted out in this browser)" : "Statistics: On";
    if (btn) {
      btn.setAttribute("aria-pressed", off ? "true" : "false");
      btn.textContent = off ? "Turn statistics back on" : "Opt out of statistics";
    }
  }
  const open = a => { opener = a || null; sync(); box.hidden = false; document.body.style.overflow = "hidden"; const c = $(".modal__close", box); if (c) c.focus(); };
  const close = () => { box.hidden = true; document.body.style.overflow = ""; if (opener && opener.focus) opener.focus({ preventScroll: true }); opener = null; };
  document.querySelectorAll(".js-privacy").forEach(a => a.addEventListener("click", e => { e.preventDefault(); open(a); }));
  box.addEventListener("click", e => { if (e.target.closest("[data-privacy-close]")) close(); });
  document.addEventListener("keydown", e => {
    if (box.hidden) return;
    if (e.key === "Escape") { close(); return; }
    if (e.key === "Tab") {
      const f = [...box.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])')].filter(x => !x.disabled && x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  if (btn) {
    btn.addEventListener("click", () => {
      try { if (gcOptedOut()) localStorage.removeItem("skipgc"); else localStorage.setItem("skipgc", "t"); } catch (e) {}
      sync();
    });
  }
  if (location.hash === "#privacy") open(null);
  sync();
})();

/* Reader area discovery: genuine catalogue entries from books.js only. */
(() => {
  "use strict";
  const list = document.getElementById("readerBooks");
  if (!list || !Array.isArray(window.BOOKS) || !Array.isArray(window.GENRES)) return;
  const BOOKS = window.BOOKS.filter(b => !b.isDemoPlaceholder), GENRES = window.GENRES, AUTHORS = window.AUTHORS || {};
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const authorName = b => (AUTHORS[b.author] && AUTHORS[b.author].name) || b.author;
  const filters = document.getElementById("readerGenres"), status = document.getElementById("readerStatus");
  const heading = document.getElementById("readerDiscoverTitle"), more = document.getElementById("readerMore");
  const PAGE = 8;
  let genre = "all", limit = PAGE;
  // Catalogue order: the most recently added books come first.
  const ordered = BOOKS.slice();
  filters.innerHTML = '<button type="button" class="pill" data-g="all" aria-pressed="true">All genres</button>' +
    GENRES.map(g => '<button type="button" class="pill" data-g="' + esc(g.key) + '" aria-pressed="false" style="--a:' + esc(g.accent) + '">' + esc(g.name) + '</button>').join("");

  function bookHTML(b) {
    const author = authorName(b);
    const badge = b.ku ? '<span class="reader-books__badge">Kindle+</span>' : "";
    return '<li><a class="mini mini--new reader-book" href="index.html#book/' + encodeURIComponent(b.slug) + '">' +
      '<span class="mini__cover"><picture><source type="image/webp" srcset="assets/covers/' + esc(b.cover) + '.webp"><img src="assets/covers/' + esc(b.cover) + '.jpg" alt="Cover of ' + esc(b.title) + ' by ' + esc(author) + '" width="600" height="900" loading="lazy" decoding="async"></picture>' + badge + '</span>' +
      '<span class="mini__title">' + esc(b.title) + '</span><span class="mini__by">' + esc(author) + '</span>' +
      '</a></li>';
  }
  function render(appendFrom = 0) {
    const books = genre === "all" ? ordered : ordered.filter(b => b.genres.includes(genre));
    const html = books.slice(appendFrom, limit).map(bookHTML).join("");
    if (appendFrom) list.insertAdjacentHTML("beforeend", html); else list.innerHTML = html;
    filters.querySelectorAll("button").forEach(b => {
      const on = b.dataset.g === genre;
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    const g = GENRES.find(x => x.key === genre);
    heading.textContent = g ? g.name : "Discover books";
    status.textContent = g ? "Showing " + Math.min(limit, books.length) + " of " + books.length + " book" + (books.length === 1 ? "" : "s") : "";
    more.hidden = limit >= books.length;
    more.textContent = g ? "Show more from this genre" : "Show more books";
  }
  filters.addEventListener("click", e => {
    const b = e.target.closest("button[data-g]"); if (!b) return;
    genre = b.dataset.g; limit = PAGE; render();
  });
  more.addEventListener("click", () => {
    const from = limit; limit += PAGE; render(from);
    const next = list.children[from] && list.children[from].querySelector("a");
    if (next) next.focus({ preventScroll: true });
  });
  render();
})();
