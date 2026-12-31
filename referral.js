/* Indies Unbound: attributable author share-link visits (Community Spotlight measurement).
   Records one GoatCounter event "ref/<author-slug>/<source>" when a page LANDS via an author's
   personal share link. Uses the existing cookieless GoatCounter only. No cookies, no localStorage.
   sessionStorage (this browser tab only) remembers which authors were already credited, to avoid
   double counting on reloads and in-site navigation. Nothing is stored when statistics are opted out.
   Existing link formats are unchanged:
     homepage            /?ref=<author>
     author page         /?ref=<author>#author/<author>
     book listing share  /?ref=<book author>#book/<book>
     plain book/author   /#book/<book>  or  /#author/<author>   (still works; no referral credit without ?ref=)
     promo share link    /promos.html?promo=<promo>&ref=<author>
*/
(() => {
  "use strict";
  const AUTHORS = window.AUTHORS || {};
  const KEY = "iu-ref-credited";
  const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,59}$/;
  const knownAuthor = s => typeof s === "string" && SLUG_RE.test(s) && Object.prototype.hasOwnProperty.call(AUTHORS, s);
  const optedOut = () => { try { return localStorage.getItem("skipgc") === "t"; } catch (e) { return false; } };

  // Capture the landing URL once, before any in-site hash change can alter it.
  const landing = { search: location.search, hash: location.hash, path: location.pathname, referrer: document.referrer || "" };

  function decodeHash(h) {
    try { return decodeURIComponent(h || ""); } catch (e) { return null; } // malformed escape: ignore safely
  }

  // Internal navigation from another Indies Unbound page is not a share-link arrival.
  function fromOwnSite() {
    if (!landing.referrer) return false;
    try { return new URL(landing.referrer).origin === location.origin; } catch (e) { return false; }
  }

  function attribute() {
    const page = (landing.path.split("/").pop() || "index.html").toLowerCase();
    let params;
    try { params = new URLSearchParams(landing.search); } catch (e) { return null; }
    const rawRef = params.get("ref");
    const ref = rawRef == null ? null : rawRef.trim().toLowerCase();
    const refAuthor = ref && knownAuthor(ref) ? ref : null;
    if (!refAuthor) return null; // Only valid author-tagged links receive credit.
    const h = decodeHash(landing.hash);

    if (page === "promos.html") {
      // Collaborative promotion share links: ?promo=<promo>&ref=<author>. Counted even if no promotion is listed now.
      return refAuthor ? { author: refAuthor, source: "promo" } : null;
    }
    if (page !== "index.html" && page !== "") return null; // readers.html / authors.html have no share-link formats

    const m = h && /^#(book|author)\/([^\/?#]+)$/.exec(h);
    if (m) {
      return { author: refAuthor, source: m[1] };
    }
    // Homepage (with or without an unrelated hash such as #genres). A malformed hash with a valid ?ref= still credits the ref.
    return refAuthor ? { author: refAuthor, source: "home" } : null;
  }

  function credited() {
    try { const v = JSON.parse(sessionStorage.getItem(KEY) || "[]"); return Array.isArray(v) ? v : []; } catch (e) { return []; }
  }
  function markCredited(a) {
    try { const v = credited(); if (!v.includes(a)) v.push(a); sessionStorage.setItem(KEY, JSON.stringify(v.slice(-100))); } catch (e) { /* storage blocked: still counted once per load */ }
  }

  if (fromOwnSite()) return;
  const hit = attribute();
  if (!hit) return;
  if (optedOut()) return;            // opted out: send nothing and store nothing
  if (credited().includes(hit.author)) return;

  const vars = { path: "ref/" + hit.author + "/" + hit.source, title: "Author share visit: " + hit.author + " (" + hit.source + ")", event: true };
  let tries = 0;
  const fire = () => {
    if (optedOut()) return true;     // opted out while waiting: send nothing, store nothing
    if (window.goatcounter && typeof window.goatcounter.count === "function") {
      if (credited().includes(hit.author)) return true;
      window.goatcounter.count(vars);
      markCredited(hit.author);
      return true;
    }
    return false;
  };
  if (fire()) return;
  const t = setInterval(() => { if (fire() || ++tries >= 40) clearInterval(t); }, 250);
})();
