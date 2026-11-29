/* ZeroCost Tools — shared site system: Pro unlock, consent, ads / house promos.
   Loaded on every page after assets/config.js. Exposes window.ZCT for the tools. */
(function () {
  var CFG = window.ZCT_CONFIG || { AD_SLOTS: {}, HOUSE_PROMOS: [] };

  /* ---------- storage helpers (private-mode safe) ---------- */
  function lsGet(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* ignore */ } }

  /* ---------- Pro unlock via ?pro=1 (Stripe success redirect) ---------- */
  try {
    var params = new URLSearchParams(window.location.search);
    if (params.get("pro") === "1") {
      lsSet("zct_pro", "1");
      params.delete("pro");
      var qs = params.toString();
      var clean = window.location.pathname + (qs ? "?" + qs : "") + window.location.hash;
      window.history.replaceState({}, "", clean);
    }
  } catch (e) { /* ignore */ }

  function isPro() { return lsGet("zct_pro") === "1"; }

  /* ---------- clipboard helper with fallback ---------- */
  function copyText(text, btn) {
    function done() {
      if (btn) {
        var old = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(function () { btn.textContent = old; }, 1500);
      }
    }
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); done(); } catch (e) { /* ignore */ }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else {
      fallback();
    }
  }

  window.ZCT = { isPro: isPro, copyText: copyText, config: CFG };

  /* ---------- house promos ---------- */
  function promoCard(p) {
    return '<div class="house-promo">' +
      '<div class="hp-tag">More tools from us</div>' +
      '<div class="hp-name">' + p.name + "</div>" +
      '<p class="hp-blurb">' + p.blurb + "</p>" +
      '<div class="hp-row"><span class="hp-price">' + p.price + "</span>" +
      '<a class="btn btn-small" href="' + p.url + '" target="_blank" rel="noopener">' + p.cta + "</a></div>" +
      "</div>";
  }

  function fillHousePromo(slot, startIndex) {
    var promos = CFG.HOUSE_PROMOS || [];
    if (!promos.length) { slot.style.display = "none"; return; }
    var idx = startIndex % promos.length;
    slot.innerHTML = promoCard(promos[idx]);
    setInterval(function () {
      var card = slot.querySelector(".house-promo");
      if (!card) return;
      card.classList.add("fade");
      setTimeout(function () {
        idx = (idx + 1) % promos.length;
        slot.innerHTML = promoCard(promos[idx]);
      }, 460);
    }, 12000);
  }

  /* ---------- AdSense ---------- */
  var adsenseLoaded = false;
  function loadAdsenseLoader() {
    if (adsenseLoaded || !CFG.ADSENSE_PUBLISHER_ID) return;
    adsenseLoaded = true;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + encodeURIComponent(CFG.ADSENSE_PUBLISHER_ID);
    s.crossOrigin = "anonymous";
    document.head.appendChild(s);
  }

  function renderAds() {
    var slots = document.querySelectorAll(".ad-slot");
    if (isPro()) {
      slots.forEach(function (s) { s.remove(); });
      return;
    }
    var consent = lsGet("zct_consent");
    var useAdsense = CFG.ADSENSE_LIVE === true && !!CFG.ADSENSE_PUBLISHER_ID && consent === "accepted";
    if (useAdsense) loadAdsenseLoader();
    slots.forEach(function (slot, i) {
      var name = slot.getAttribute("data-slot");
      var slotId = (CFG.AD_SLOTS || {})[name] || "";
      if (useAdsense && slotId) {
        var ins = document.createElement("ins");
        ins.className = "adsbygoogle";
        ins.setAttribute("data-ad-client", CFG.ADSENSE_PUBLISHER_ID);
        ins.setAttribute("data-ad-slot", slotId);
        ins.setAttribute("data-ad-format", "auto");
        ins.setAttribute("data-full-width-responsive", "true");
        slot.appendChild(ins);
        try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) { /* ignore */ }
      } else {
        fillHousePromo(slot, i);
      }
    });
  }

  /* ---------- consent banner ---------- */
  function showConsentBanner() {
    if (lsGet("zct_consent")) return;
    var bar = document.createElement("div");
    bar.className = "consent";
    bar.innerHTML =
      "<p>We use cookies to run this site and, if you accept, to show ads through Google AdSense. " +
      "Your tool data never leaves your browser either way. See our " +
      '<a href="privacy.html">Privacy Policy</a>.</p>' +
      '<div class="btn-row">' +
      '<button type="button" class="btn btn-ghost" data-consent="declined">Decline</button>' +
      '<button type="button" class="btn" data-consent="accepted">Accept</button></div>';
    document.body.appendChild(bar);
    bar.querySelectorAll("[data-consent]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        lsSet("zct_consent", btn.getAttribute("data-consent"));
        bar.remove();
        if (btn.getAttribute("data-consent") === "accepted" && CFG.ADSENSE_PUBLISHER_ID) {
          /* Re-render: while ADSENSE_LIVE is false this refills house promos
             (AdSense serves blank units to unapproved sites); after approval
             it swaps in real ad units. */
          document.querySelectorAll(".ad-slot").forEach(function (s) { s.innerHTML = ""; });
          renderAds();
        }
      });
    });
  }

  /* ---------- header Pro state + Pro links ---------- */
  function initHeader() {
    document.querySelectorAll("[data-pro-link]").forEach(function (a) {
      if (CFG.STRIPE_PRO_LINK) a.setAttribute("href", CFG.STRIPE_PRO_LINK);
    });
    if (isPro()) {
      document.querySelectorAll("[data-pro-cta]").forEach(function (el) { el.style.display = "none"; });
      document.querySelectorAll("[data-pro-badge]").forEach(function (el) { el.removeAttribute("hidden"); });
    } else {
      document.querySelectorAll("[data-pro-badge]").forEach(function (el) { el.setAttribute("hidden", ""); });
    }
  }

  function init() {
    initHeader();
    renderAds();
    showConsentBanner();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
