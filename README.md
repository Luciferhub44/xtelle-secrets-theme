# Xtelle Secrets — Shopify Theme

A complete, premium editorial Shopify theme (Online Store 2.0) for
**Xtelle Secrets** — Lagos, Nigeria, founded by Adaeze (Queen Xtelle,
@queen_xtelle). **Shopify checkout is the only checkout.** There is no
WhatsApp checkout and no Next.js code in this theme.

## Install on Shopify

1. Zip the theme folder (or use the Shopify CLI: `shopify theme push`).
2. In Shopify admin go to **Online Store → Themes → Add theme → Upload ZIP**.
3. Publish the theme, then import products (below).
4. Replace placeholder imagery with real Xtelle photos (see below).

Full instructions: see [SHOPIFY.md](SHOPIFY.md).

## Structure

```
layout/theme.liquid          Base layout (fonts, meta, JSON-LD, cart drawer, search overlay)
templates/                   index / product / collection / cart / search / page / 404 (.json)
config/settings_schema.json  Theme settings (colours, fonts, announcement, free-shipping, trust badges, contact)
config/settings_data.json    Default settings
locales/en.default.json      English strings
assets/theme.css, theme.js   Styles + cart drawer, quick-add, bundles, search, variants
snippets/                    product-card, price, stars, trust-badges, cart-drawer, bundle, upsell, meta-tags
sections/                    header, announcement-bar, hero, featured-collection, rituals,
                             bundle-builder, story, benefits, reviews, faq, newsletter, footer,
                             main-product, main-collection, main-cart, main-search, main-page, main-404
data/products.json           Catalogue reference (25 products, same as the CSV)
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
10. Rituals (6), founder story, social proof (8 years, 23K community), FAQ,
    newsletter, footer with Instagram @xtelle_secrets, +2349078728561,
    Lagos, Mon–Sat 09:00–17:00
11. Shopify-native — JSON templates, theme settings, SEO meta + Product
    JSON-LD, responsive/mobile-first, accessible (skip link, aria labels)

## Prices — verified vs placeholder (important)

- **Only verified price:** XS Skin Glow Oil — 200ml **₦20,000**, 100ml **₦10,500**
  (variants in the CSV).
- **All other 24 products have NO price.** The theme shows "Price on enquiry"
  and the CSV leaves `Variant Price` blank. Set prices in Shopify admin once
  Adaeze confirms them. **No prices were invented.**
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
