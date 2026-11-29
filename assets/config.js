/* ZeroCost Tools — central configuration.
   The site operator edits values here only; every page reads from this file.
   - ADSENSE_PUBLISHER_ID: paste your AdSense publisher id (e.g. "ca-pub-1234567890123456")
     and fill the three AD_SLOTS ids to switch the ad slots from house promos to real ads.
   - STRIPE_PRO_LINK: the Stripe payment link for the Pro unlock. Buyers return to any
     page with ?pro=1 appended, which turns Pro on in their browser. */
window.ZCT_CONFIG = {
  ADSENSE_PUBLISHER_ID: "ca-pub-9116006160856907",
  /* ADSENSE_LIVE stays false until Google approves the site. While false, every
     ad slot shows a house promo — even after a visitor accepts the consent
     banner — because AdSense serves blank units to unapproved sites. Flip to
     true only after approval, then redeploy. */
  ADSENSE_LIVE: false,
  AD_SLOTS: {
    leaderboard: "2824018500",
    incontent: "6601939422",
    bottom: "1107612152"
  },
  STRIPE_PRO_LINK: "https://buy.stripe.com/bJeeVe3BW400bhnbbx9AA09",
  HOUSE_PROMOS: [
    {
      name: "PitchForge",
      price: "$350 one-time",
      blurb: "Turn a rough idea into a named, priced offer — positioning, pricing tiers, guarantee and a full sales page, generated in minutes. Complete source code, yours forever.",
      url: "https://jaybaby8.gumroad.com/l/zumnto",
      cta: "Get PitchForge"
    },
    {
      name: "ContentForge Pro",
      price: "$9/mo",
      blurb: "Paste one piece of content and get a LinkedIn post, an X thread, an email newsletter, SEO meta and an Instagram caption back — every format, done at once.",
      url: "https://buy.stripe.com/fZubJ23BWcwwdpv5Rd9AA07",
      cta: "Try ContentForge"
    },
    {
      name: "RecapForge",
      price: "$29 one-time",
      blurb: "Paste a meeting transcript and get back a clean summary, the decisions made, action items with owners, and a ready-to-send recap email.",
      url: "https://jaybaby8.gumroad.com/l/recapforge",
      cta: "Get RecapForge"
    },
    {
      name: "LeadForge",
      price: "$49 one-time",
      blurb: "A cold outreach system that scores each lead's pain signals first, then writes the personalized pitch and the three follow-ups nobody else sends.",
      url: "https://jaybaby8.gumroad.com/l/leadforge",
      cta: "Get LeadForge"
    },
    {
      name: "ClauseForge",
      price: "$39 one-time",
      blurb: "Scan a freelance contract against 21 risky-clause checks and get a 0–100 safety score with the exact lines to push back on before you sign.",
      url: "https://jaybaby8.gumroad.com/l/clauseforge",
      cta: "Get ClauseForge"
    },
    {
      name: "RankForge",
      price: "$29 one-time",
      blurb: "Generate SEO articles with a live 0–100 optimization score — write, re-score and tighten until the piece is ready to rank.",
      url: "https://jaybaby8.gumroad.com/l/rankforge",
      cta: "Get RankForge"
    },
    {
      name: "BotForge",
      price: "$39 one-time",
      blurb: "Build your own website chatbot and export a ready-to-paste widget. Your bot, your site, no monthly subscription.",
      url: "https://jaybaby8.gumroad.com/l/botforge",
      cta: "Get BotForge"
    }
  ]
};
