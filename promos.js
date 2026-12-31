(() => {
  "use strict";
  const BOOKS = window.BOOKS || [];
  const AUTHORS = window.AUTHORS || {};
  const BOOK_MAP = new Map(BOOKS.map(b => [b.slug, b]));
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s || "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Read URL params strictly in memory (zero cookies, zero browser storage)
  const params = new URLSearchParams(location.search);
  const initialPromoSlug = (params.get("promo") || "").toLowerCase().replace(/[^a-z0-9-]/g, "");
  const refSlug = (params.get("ref") || "").toLowerCase().replace(/[^a-z0-9-]/g, "");
  const refAuthor = refSlug && AUTHORS[refSlug] ? AUTHORS[refSlug] : null;

  // Consent-compliant GoatCounter helper (respects skipgc opt-out)
  function gcOptedOut() {
    try { return localStorage.getItem("skipgc") === "t"; } catch (e) { return false; }
  }
  function gcCount(vars) {
    if (gcOptedOut()) return;
    let tries = 0;
    const go = () => {
      if (gcOptedOut()) return;
      if (window.goatcounter && typeof window.goatcounter.count === "function") {
        window.goatcounter.count(vars);
        return;
      }
      if (++tries < 15) setTimeout(go, 400);
    };
    go();
  }

  // Deterministic daily rotation (equal weight, zero paid priority)
  function hashSeed(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }
  function dailyOrder(list, seedKey) {
    const today = new Date().toISOString().slice(0, 10);
    const items = list.slice();
    let s = hashSeed(today + "::" + seedKey);
    for (let i = items.length - 1; i > 0; i--) {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      const j = s % (i + 1);
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  }

  function eventStatus(promo) {
    const today = new Date().toISOString().slice(0, 10);
    if (promo.startDate && today < promo.startDate) return { code: "upcoming", label: "Upcoming" };
    if (promo.endDate && today > promo.endDate) return { code: "ended", label: "Ended" };
    return { code: "active", label: "Active now" };
  }

  function formatDate(iso) {
    if (!iso) return "";
    const d = new Date(iso + "T12:00:00Z");
    return isNaN(d.getTime()) ? iso : d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  }

  function amazonUrl(asin, domain) {
    return "https://www.amazon." + domain + "/dp/" + encodeURIComponent(asin);
  }

  // Accept only https Amazon URLs. Reject javascript:, http:, and non-Amazon hosts.
  function safeAmazonHttps(url) {
    if (!url || typeof url !== "string") return "";
    try {
      const u = new URL(url.trim());
      if (u.protocol !== "https:") return "";
      const host = u.hostname.toLowerCase();
      const ok = host === "amazon.co.uk" || host === "www.amazon.co.uk" || host === "amazon.com" || host === "www.amazon.com"
        || host.endsWith(".amazon.co.uk") || host.endsWith(".amazon.com");
      return ok ? u.href : "";
    } catch (e) { return ""; }
  }
  function validAsin(asin) {
    return typeof asin === "string" && /^[A-Z0-9]{10}$/i.test(asin.trim());
  }
  // Prefer a valid amazonUK / amazonUS override; otherwise build from a valid ASIN.
  function promoAmazonLinks(b) {
    const asin = validAsin(b.asin) ? b.asin.trim() : "";
    const uk = safeAmazonHttps(b.amazonUK) || (asin ? amazonUrl(asin, "co.uk") : "");
    const us = safeAmazonHttps(b.amazonUS) || (asin ? amazonUrl(asin, "com") : "");
    return { uk, us };
  }

  // Demonstration placeholders are preview-only: shown on localhost / 127.0.0.1, never on a public host.
  function isLocalPreview() {
    const h = location.hostname;
    return h === "localhost" || h === "127.0.0.1" || h === "::1" || h === "[::1]";
  }

  let promosData = [];
  let activeSlug = "";
  let kuOnly = false;
  let trackedRef = false;

  if (refAuthor) {
    const banner = $("#promoRefBanner");
    if (banner) {
      banner.hidden = false;
      banner.innerHTML = "Shared by <strong>" + esc(refAuthor.name) + "</strong> · Browse every participating indie book below.";
    }
  }

  function renderTabs() {
    const wrap = $("#promoTabs");
    if (!wrap) return;
    wrap.innerHTML = promosData.map(p => {
      const st = eventStatus(p);
      const isCurrent = p.slug === activeSlug;
      return `<button type="button" role="tab" aria-selected="${isCurrent ? "true" : "false"}" class="promo-tab ${isCurrent ? "is-active" : ""}" data-promo="${esc(p.slug)}">
        <span class="promo-status promo-status--${st.code}">${esc(st.label)}</span>
        <span class="promo-tab__title">${esc(p.title)}</span>
        <span class="promo-tab__dates">${esc(formatDate(p.startDate))} – ${esc(formatDate(p.endDate))}</span>
      </button>`;
    }).join("");
    wrap.querySelectorAll("[data-promo]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeSlug = btn.getAttribute("data-promo") || "";
        renderTabs();
        renderActivePromo();
      });
    });
  }

  function renderActivePromo() {
    const panel = $("#promoActivePanel");
    if (!panel) return;
    const promo = promosData.find(p => p.slug === activeSlug) || promosData[0];
    if (!promo) {
      panel.innerHTML = "<p class=\"section-sub\">No promotions are listed right now. Check back soon.</p>";
      return;
    }

    const st = eventStatus(promo);
    const resolved = (promo.books || []).map(slug => BOOK_MAP.get(slug)).filter(Boolean);
    const filtered = kuOnly ? resolved.filter(b => b.ku) : resolved;
    const ordered = dailyOrder(filtered, promo.slug);

    gcCount({ path: "/promo/" + promo.slug, title: promo.title + " — Indies Unbound" });
    if (refAuthor && !trackedRef) {
      trackedRef = true;
      gcCount({ path: "promo-ref/" + promo.slug + "/" + refSlug, title: "Promo share visit: " + promo.slug + " (" + refAuthor.name + ")", event: true });
    }

    const cardsHtml = ordered.length ? ordered.map(b => {
      const author = AUTHORS[b.author];
      const authorName = author ? author.name : b.author;
      const shortBlurb = (b.blurb || "").replace(/\s+/g, " ").trim().slice(0, 155);
      const blurbOut = shortBlurb.length >= 155 ? shortBlurb + "…" : shortBlurb;
      const links = promoAmazonLinks(b);
      return `<article class="promo-card">
        <a class="promo-card__cover" href="index.html#book/${esc(b.slug)}">
          <picture>
            <source srcset="assets/covers/${esc(b.cover)}.webp" type="image/webp">
            <img src="assets/covers/${esc(b.cover)}.jpg" alt="Cover of ${esc(b.title)}" width="600" height="900" loading="lazy" decoding="async">
          </picture>
          ${b.ku ? '<span class="promo-card__ku">Kindle+</span>' : ""}
        </a>
        <div class="promo-card__body">
          <p class="promo-card__subgenre">${esc(b.subgenre || promo.genre)}</p>
          <h3 class="promo-card__title"><a href="index.html#book/${esc(b.slug)}">${esc(b.title)}</a></h3>
          <p class="promo-card__author">by ${esc(authorName)}</p>
          <p class="promo-card__blurb">${esc(blurbOut)}</p>
          <div class="promo-card__actions">
            ${links.uk ? `<a class="btn btn--gold btn--sm js-promo-amz" data-book="${esc(b.slug)}" data-promo="${esc(promo.slug)}" href="${esc(links.uk)}" target="_blank" rel="noopener noreferrer">Amazon UK</a>` : ""}
            ${links.us ? `<a class="btn btn--ghost btn--sm js-promo-amz" data-book="${esc(b.slug)}" data-promo="${esc(promo.slug)}" href="${esc(links.us)}" target="_blank" rel="noopener noreferrer">Amazon US</a>` : ""}
            <a class="promo-card__more" href="index.html#book/${esc(b.slug)}">Full listing →</a>
          </div>
        </div>
      </article>`;
    }).join("") : '<p class="section-sub">No Kindle+ books match this filter in this showcase. Toggle "Kindle+ only" off to see all titles.</p>';

    panel.innerHTML = `
      <div class="promo-header">
        <div class="promo-header__meta">
          <span class="promo-status promo-status--${st.code}">${esc(st.label)}</span>
          <span class="promo-meta-pill">${esc(promo.genre)}</span>
          <span class="promo-meta-pill">${esc(promo.season)}</span>
          <span class="promo-meta-pill">${esc(formatDate(promo.startDate))} – ${esc(formatDate(promo.endDate))}</span>
        </div>
        <h2>${esc(promo.title)}</h2>
        <p class="promo-header__sub">${esc(promo.description)}</p>
        <p class="promo-header__fair">Showing ${ordered.length} of ${resolved.length} participating books · Equal-weight daily rotation · No paid placement</p>
        ${promo.isDemoPlaceholder ? `<p class="promo-demo-note" role="note">${esc(promo.placeholderNote || "Demonstration placeholder: these dates and participating books are examples only.")}</p>` : ""}
      </div>
      <div class="promo-grid">${cardsHtml}</div>
    `;

    if (promo.bookfunnelUrl && /^https:\/\/books\.bookfunnel\.com\//.test(promo.bookfunnelUrl)) {
      const more = document.createElement("p");
      more.className = "promo-header__sub";
      const a = document.createElement("a");
      a.href = promo.bookfunnelUrl;
      a.className = "inline-gold-link";
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = "See the full Dark Enchantment collection on BookFunnel";
      more.appendChild(a);
      const free = document.createElement("p");
      free.className = "promo-header__fair";
      free.textContent = "For authors: taking part is completely free and optional, including sharing. Choosing not to take part won't affect your existing listings.";
      const header = panel.querySelector(".promo-header");
      header.append(more, free);
    }

    panel.querySelectorAll(".js-promo-amz").forEach(a => {
      a.addEventListener("click", () => {
        const bSlug = a.getAttribute("data-book") || "";
        const pSlug = a.getAttribute("data-promo") || "";
        if (bSlug && pSlug) {
          gcCount({ path: "promo-amazon-click/" + pSlug + "/" + bSlug, title: "Promo Amazon click: " + pSlug + " / " + bSlug, event: true });
        }
      });
    });
  }

  function initShareTool() {
    const tools = $("#author-tools");
    if (!promosData.length) {
      // No genuine promotion: hide the share tool and leave no empty ?promo= link or Copy control.
      if (tools) tools.hidden = true;
      const out0 = $("#shareLinkOut"); if (out0) out0.textContent = "";
      return;
    }
    if (tools) tools.hidden = false;
    const pSel = $("#sharePromoSelect");
    const aSel = $("#shareAuthorSelect");
    const out = $("#shareLinkOut");
    const copyBtn = $("#copyPromoShareBtn");
    if (!pSel || !aSel || !out) return;

    pSel.innerHTML = promosData.map(p => `<option value="${esc(p.slug)}">${esc(p.title)}</option>`).join("");
    if (activeSlug) pSel.value = activeSlug;

    function populateAuthors() {
      const promo = promosData.find(p => p.slug === pSel.value) || promosData[0];
      const seen = new Set();
      const authorSlugs = [];
      for (const bSlug of (promo?.books || [])) {
        const b = BOOK_MAP.get(bSlug);
        if (b && b.author && !seen.has(b.author)) {
          seen.add(b.author);
          authorSlugs.push(b.author);
        }
      }
      authorSlugs.sort((a, b) => (AUTHORS[a]?.name || a).localeCompare(AUTHORS[b]?.name || b));
      aSel.innerHTML = authorSlugs.map(slug => `<option value="${esc(slug)}">${esc(AUTHORS[slug]?.name || slug)}</option>`).join("");
      updateLink();
    }

    function updateLink() {
      const base = "https://indies-unbound.github.io/promos.html";
      const url = pSel.value ? base + "?promo=" + encodeURIComponent(pSel.value) + (aSel.value ? "&ref=" + encodeURIComponent(aSel.value) : "") : "";
      out.textContent = url;
      if (copyBtn) copyBtn.disabled = !url;
    }

    pSel.addEventListener("change", populateAuthors);
    aSel.addEventListener("change", updateLink);
    populateAuthors();

    if (copyBtn) {
      const orig = copyBtn.textContent;
      const show = msg => {
        copyBtn.textContent = msg;
        clearTimeout(copyBtn._t);
        copyBtn._t = setTimeout(() => { copyBtn.textContent = orig; }, 2500);
      };
      const fallbackCopy = txt => {
        const ta = document.createElement("textarea");
        ta.value = txt; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        let ok = false;
        try { ok = document.execCommand("copy") === true; } catch (e) { ok = false; }
        ta.remove();
        return ok;
      };
      copyBtn.addEventListener("click", async () => {
        const txt = out.textContent || "";
        if (!txt) { show("No link to copy"); return; }
        let ok = false;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          try { await navigator.clipboard.writeText(txt); ok = true; } catch (e) { ok = false; }
        }
        if (!ok) ok = fallbackCopy(txt);
        show(ok ? "Copied!" : "Couldn't copy. Please copy the link manually.");
      });
    }
  }

  function initPrivacy() {
    const box = $("#privacyModal");
    if (!box) return;
    const status = $("#gcStatus"), btn = $("#gcToggle");
    function sync() {
      const off = gcOptedOut();
      if (status) status.textContent = off ? "Statistics: Off (opted out in this browser)" : "Statistics: On";
      if (btn) {
        btn.setAttribute("aria-pressed", off ? "true" : "false");
        btn.textContent = off ? "Turn statistics back on" : "Opt out of statistics";
      }
    }
    let opener = null;
    const open = a => { opener = a || document.activeElement; sync(); box.hidden = false; document.body.style.overflow = "hidden"; const c = $(".modal__close", box); if (c) c.focus(); };
    const close = () => { if (box.hidden) return; box.hidden = true; document.body.style.overflow = ""; if (opener && opener.focus) opener.focus({ preventScroll: true }); opener = null; };
    document.querySelectorAll(".js-privacy").forEach(a => a.addEventListener("click", e => { e.preventDefault(); open(a); }));
    box.addEventListener("click", e => { if (e.target.closest("[data-privacy-close]")) close(); });
    document.addEventListener("keydown", e => {
      if (box.hidden) return;
      if (e.key === "Escape") { close(); return; }
      if (e.key === "Tab") {
        const f = [...box.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])')].filter(x => !x.disabled && x.offsetParent !== null);
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (!box.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
        else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    if (btn) {
      btn.addEventListener("click", () => {
        try {
          if (gcOptedOut()) localStorage.removeItem("skipgc");
          else localStorage.setItem("skipgc", "t");
        } catch (e) {}
        sync();
      });
    }
    sync();
  }

  const kuToggle = $("#promoKuToggle");
  if (kuToggle) {
    kuToggle.addEventListener("change", () => {
      kuOnly = kuToggle.checked;
      renderActivePromo();
    });
  }

  initPrivacy();

  fetch("promos.json?v=20261231-dark-enchantment")
    .then(r => { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
    .then(data => {
      const rawPromos = Array.isArray(data.promos) ? data.promos : [];
      promosData = isLocalPreview() ? rawPromos : rawPromos.filter(p => !(p.isDemoPlaceholder || (p.isDemoPlaceholder == null && data.isDemoPlaceholder)));
      const match = promosData.find(p => p.slug === initialPromoSlug);
      activeSlug = match ? match.slug : (promosData[0]?.slug || "");
      renderTabs();
      renderActivePromo();
      initShareTool();
    })
    .catch(() => {
      const panel = $("#promoActivePanel");
      if (panel) panel.innerHTML = "<p class=\"section-sub\">Unable to load promotions right now. Please refresh.</p>";
    });
})();
