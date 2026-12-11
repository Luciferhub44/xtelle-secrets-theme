# Xtelle Secrets — Shopify Theme

A complete, premium editorial Shopify theme (Online Store 2.0) for
**Xtelle Secrets** — Lagos, Nigeria, founded and curated by Esther.
**Shopify checkout is the only checkout.**

## Brand facts — verified 11 Dec 2026 (live Instagram profile read)

- Brand account: **@xtelle_secrets**, display name “Xtelle Secrets | Skincare & Beauty”,
  category Health/beauty, **2,385 posts, 4,482 followers, 469 following** (11 Dec 2026).
- Founder/curator: **Esther**. @queen_xtelle is her personal/collab account — do not
  attribute its followers to the brand.
- Bio (verbatim): “Skincare, beauty & glow secrets / 8 years of Nigerian-made skincare +
  beauty finds / Curated by Esther / Shop your next secret”. Tagline: **Ageless Skincare**.
- Logo: gold silhouette of a woman's profile with long flowing hair, “XTELLE SECRETS” +
  “Ageless Skincare” in gold serif on cream. Palette: metallic gold **#C9A227**, cream/ivory,
  white, black, soft peach/pink, pale green accents. Products: white/cream bottles with
  gold pumps/caps, cream boxes with gold text.
- Shop domain: **xtellesecrets.ng**. Delivery: **worldwide shipping with DHL Express,
  doorstep delivery** (Lagos is home base). Phone: +234 907 872 8561.
- Address customers as **Queens**. Copy lines: “Shop your next secret”, “Your glow is a
  promise we keep”, “A signature glow ritual”, and shop headline “THE LUMINOUS COLLECTION
  — Reveal. Restore. Radiate. Naturally.”

## Install on Shopify

1. Zip the theme folder (or use the Shopify CLI: `shopify theme push`).
2. In Shopify admin go to **Online Store → Themes → Add theme → Upload ZIP**.
3. Publish the theme, then import products (below).
4. Replace placeholder imagery with real Xtelle photos (see below).

Full instructions: see [SHOPIFY.md](SHOPIFY.md).

## Structure

```
layout/theme.liquid          Base layout (fonts, meta, JSON-LD, cart drawer, search overlay)
templates/                   111 files total: index / product / collection / cart / search / page / 404 / blog / article / list-collections / password / gift_card.liquid, plus customers/ (account, login, register, addresses, order, activate_account, reset_password)
config/settings_schema.json  Theme settings (colours, fonts, announcement, free-shipping, trust badges, contact)
config/settings_data.json    Default settings
locales/en.default.json      English strings
assets/theme.css, theme.js, theme-sections.css, theme-product.css   Styles + cart drawer, quick-add, bundles, search, variants, quick view, wishlist, recently viewed, countdown, popup, testimonials slider
snippets/                    product-card, price, stars, trust-badges, cart-drawer, bundle, upsell, meta-tags, quick-view, product-media, variant-picker, quantity-selector, accordion, rating-summary, review-card, breadcrumb, pagination, social-icons, payment-icons, share-buttons, wishlist-button, countdown, badge, skeleton, form-errors, announcement-message, recently-viewed
sections/                    45 sections: header, announcement-bar, announcement-countdown, hero, featured-collection, featured-product, rituals,
                             bundle-builder, story, benefits, reviews, testimonials-slider, faq, newsletter, newsletter-popup, footer,
                             main-product, main-collection, main-cart, main-search, main-page, main-404, main-account, main-login,
                             main-password, blog-list, article-main, collection-banner, image-with-text, video-section,
                             ingredient-spotlight, how-it-works, comparison-table, instagram-feed, lookbook, product-recommendations,
                             recently-viewed, gift-guide, glow-club, shipping-info, size-guide, marquee, contact-form, visit-us, list-collections
preview/                     Static multi-page preview (home, product, shop, rituals) — see "Preview without a Shopify store" in SHOPIFY.md
data/products.json           Catalogue reference (27 products, same as the CSV)
data/reviews-sample.json     6 SAMPLE reviews (clearly marked — replace with real reviews before launch)
public/shopify-products.csv  Shopify-ready product import (prices only where verified)
preview/index.html           Static single-page preview (host on Vercel for review — NOT the theme)
```

## High-converting features (all working in Liquid/JS)

1. Announcement bar — rotating messages, editable in theme settings
2. Sticky header, search overlay, slide-in cart drawer with free-shipping
   progress bar, quantity, remove, subtotal, **Checkout → Shopify checkout**
3. Editorial hero — huge Fraunces headline + italic accent, cream/cocoa/caramel
4. Trust badges row (settings-editable)
5. Bestsellers / featured collection — star ratings, badges (Bestseller / New /
   Back in stock / Sale), quick-add
6. Product page — gallery + thumbs, variant/size selector (Glow Oil 100ml /
   200ml), price + compare-at, stars + review count, sample reviews
   (clearly marked SAMPLE), benefits, how-to-use / ingredients / delivery
   accordions, low-stock note, quantity, Add to bag + **Buy it now**
   (goes straight to Shopify checkout)
7. Bundle builder — "Complete the Ritual": checkboxes, combined price,
   one-click add-all; the % saving is applied as a Shopify discount
   (see SHOPIFY.md)
8. Upsell / cross-sell — "Pairs well with" on product pages + "Frequently
   bought together" in the cart drawer
9. Reviews section (home + product), reusable `stars` snippet
10. Rituals (6), founder story, social proof (8 years, 4,482 followers), FAQ,
    newsletter, footer with Instagram @xtelle_secrets, +2349078728561,
    Lagos, Mon–Sat 09:00–17:00
11. Shopify-native — JSON templates, theme settings, SEO meta + Product
    JSON-LD, responsive/mobile-first, accessible (skip link, aria labels)
12. Quick view modal (fetches `/products/<handle>.js`), wishlist
    (localStorage, header count), recently viewed (localStorage), newsletter
    popup (once per session, gated by `popup_enabled`), countdown, rating
    breakdown bars, share buttons, gift wrap toggle (gated by
    `gift_wrap_enabled`), cart note, collection tag filters + pagination,
    payment badges (text only), breadcrumb, size-guide link, delivery
    estimate line, Glow Club settings, customer templates (login / register /
    account / addresses / order), gift card template, and a recommendations
    slot on product pages via the upsell snippet ("Pairs well with")

## Prices — verified vs placeholder (important)

- **Only two verified prices:** XS Skin Glow Oil — 200ml **₦20,000**, 100ml **₦10,500**;
  **Eye Revive Mask — ₦15,000** (reusable cooling eye mask, colours Lavender, Pink,
  Blue, Silver — 4 colour variants in the CSV, each ₦15,000).
- **All other 25 products have NO price.** The theme shows "Price on enquiry"
  and the CSV leaves `Variant Price` blank. Set prices in Shopify admin once
  Esther confirms them. **No prices were invented.**
- New in the catalogue: **Stretch Mark Soap** (no price) — “This isn't just a soap, it's a
  moment of care… gently melts away to reveal skin that feels softer, smoother and more
  confident.” **Goat Milk Cleansing Bar is 115g** (“Cleanses • Nourishes • Softens”).
  **XS Herbal Exfoliating Face Wash is 200ml, Product Code 103** — ingredients: African
  black soap, aloe vera, tea tree oil, lavender oil, honey, grapeseed oil, jojoba oil,
  salicylic acid, Aqua; benefits: deep cleanse, revitalizes, relieves sunburn, removes
  blackheads, whiteheads, acne scars, dark spots, hyperpigmentation. **XS Lightening
  Lotion is 200ml.** See `data/products.json` and the CSV for the full 27-product list.
- Sample reviews are marked SAMPLE everywhere and must be replaced with real
  reviews in the theme editor / a reviews app before launch.

## Imagery — placeholders, swap before launch

No generated logos, no invented product photos. Lifestyle imagery is Unsplash
(`images.unsplash.com`, in section settings defaults and `preview/index.html`).
Product cards show a warm gradient monogram tile until real product media is
uploaded in Shopify admin (Products → Media / Files).

## Brand notes (do not break)

- Voice: warm, founder-led, confident Nigerian English. Do not use
  "whitening" as a promise to change skin tone; frame benefits as
  brightening / even tone / refining (Oct 2026 rebrand).
- Rebrand: Whitening Body Oil → Tone Refining Body Oil ("Brightens. Evens.
  Refines."); Goat Milk Face Soap → Goat Milk Cleansing Bar (same gentle formula).
- Rituals: Glow, Even Tone, Clear Skin, Caramel Glow, Tone Refining,
  Skin Confidence Duo.
- Unboxing: boxes say "YOUR GLOW HAS ARRIVED"; inside lid: "You didn't just
  buy skincare. You chose to show up for yourself."
- Hours: Mon–Sat 09:00–17:00 · +234 907 872 8561 · @xtelle_secrets
