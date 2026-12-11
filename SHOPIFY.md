# Shopify — install & migration guide for Xtelle Secrets

## 1. Install the theme

**Option A — ZIP upload (no CLI needed)**
1. Zip the contents of this folder (the folder itself must contain
   `layout/`, `templates/`, `sections/`, `assets/`, `config/`, `snippets/`,
   `locales/` at the top level — zip those, not a nested folder).
2. Shopify admin → **Online Store → Themes → Add theme → Upload ZIP**.
3. **Publish** when ready. Preview first with **Actions → Preview**.

**Option B — Shopify CLI**
```bash
cd xtelle-secrets
shopify theme push        # uploads as an unpublished theme
shopify theme check       # lint / validation
```

## 2. Import the products

1. Shopify admin → **Products → Import** → upload
   `public/shopify-products.csv` (also in the repo root copy).
2. The CSV has **27 products / 31 variant rows**, Vendor `Xtelle Secrets`,
   Type = category, Tags = category + ritual (+ badge).
3. `Variant Price` is filled for **only two products** — XS Skin Glow Oil:
   200ml **₦20,000**, 100ml **₦10,500**; and Eye Revive Mask:
   **₦15,000** in each of its 4 colours (Lavender, Pink, Blue, Silver).
   Every other variant is blank —
   fill prices in Shopify admin once Esther confirms them. Do not invent prices.
   Products with no price show "Price on enquiry" in the theme and should not
   be published for sale until priced.
4. `Image Src` is blank for every product: upload real Xtelle product photos
   in Shopify (Products → Media, or Settings → Files and add the URLs to the
   CSV and re-import). No invented product photos were used.
5. Handles/slugs in the CSV match `data/products.json`, so
   `/products/<handle>` links work 1:1.

## 3. Set up the store

- **Collections:** create "All products" (frontpage) plus one collection per
  ritual (Glow Ritual, Even Tone Ritual, Clear Skin Ritual, Caramel Glow
  Ritual, Tone Refining Ritual, Skin Confidence Duo) and assign products by
  tag. Point the home "Bundle builder" section at a ritual collection.
- **Navigation:** create a `main-menu` (Shop, Rituals, Our Story, Contact & FAQ)
  in Online Store → Navigation; the header falls back to those links if the
  menu is missing.
- **Pages:** create Rituals, Our Story and Contact & FAQ pages (copy from the
  theme's section text / README) — the header links to `/pages/rituals`,
  `/pages/our-story`, `/pages/contact`.
- **Theme settings** (Online Store → Themes → Customize → Theme settings):
  colours, announcement messages, free-shipping threshold
  (default ₦50,000, stored in kobo: 5000000), trust badges, phone, hours.
  New settings: heading scale (Typography), button style (Buttons),
  announcement countdown date + toggle, newsletter popup (enabled /
  heading / text), gift wrap (enabled / label), Glow Club (enabled /
  heading), social links (Instagram default
  https://instagram.com/xtelle_secrets/, TikTok blank), payment badges
  toggle, delivery estimate text.
- **Discounts:** the bundle builder shows a % saving; create the matching
  discount in Shopify admin → Discounts (e.g. "Ritual set — 10% off") and
  tell customers at checkout. The theme does not invent a discount code.
- **Reviews:** the theme ships with 4–6 SAMPLE reviews, clearly labelled.
  Replace them in the Reviews section blocks (theme editor) or install a
  reviews app and wire `product.metafields.reviews.rating` /
  `product.metafields.reviews.count`. Do not present samples as real.
  `data/reviews-sample.json` holds 6 sample reviews for reference only.
- **Quick view / wishlist / recently viewed:** the quick-view modal fetches
  `/products/<handle>.js`; the wishlist and recently-viewed lists live in
  the browser's localStorage (`xtelle-wishlist`, `xtelle-recently-viewed`).
- **Popup:** the newsletter popup shows once per session and only when
  `popup_enabled` is on in theme settings.
- **Gift wrap:** the cart gift-wrap checkbox only appears when
  `gift_wrap_enabled` is on; set up gift wrap in Shopify admin.
- **Customer templates & gift card:** `templates/customers/` (login,
  register, account, addresses, order) and `templates/gift_card.liquid`
  are included; enable customer accounts and gift cards in Shopify admin.
- **Verified-price rule:** only XS Skin Glow Oil (₦20,000 / 200ml, ₦10,500 / 100ml)
  and Eye Revive Mask (₦15,000) have verified prices. Every other product shows
  "Price on enquiry" until priced in Shopify admin. No prices, reviews,
  stock levels or delivery promises are invented anywhere in the theme.
- **Metafields (optional, product page accordions):**
  `custom.how_to_use` (text) and `custom.ingredients` (text). For XS Herbal
  Exfoliating Face Wash (200ml, Product Code 103), set `custom.ingredients` to:
  African black soap, aloe vera, tea tree oil, lavender oil, honey, grapeseed
  oil, jojoba oil, salicylic acid, Aqua. New products: Eye Revive Mask
  (₦15,000, colours Lavender/Pink/Blue/Silver) and Stretch Mark Soap (no price).
- **Payments & shipping:** set up Shopify Payments / your gateway and worldwide
  shipping zones (DHL Express, doorstep delivery; Lagos is home base) in
  Settings → Shipping and delivery. Shop domain: xtellesecrets.ng. Checkout is Shopify
  checkout only — the theme's "Buy it now" goes straight to `/checkout`.

## 4. Replace placeholder imagery

- Hero / founder photos default to Unsplash lifestyle images. In the theme
  editor, open the Hero and Founder story sections and pick real Xtelle
  photos (image picker).
- Logo: use the real Xtelle Secrets logo — gold silhouette of a woman's profile
  with long flowing hair, “XTELLE SECRETS” + “Ageless Skincare” in gold serif on
  cream — uploaded in Shopify (Theme settings → Logo). Do not generate a logo.
  Palette: metallic gold #C9A227, cream/ivory, white, black, soft peach/pink,
  pale green accents; products are white/cream bottles with gold pumps/caps.
- Product cards show a monogram tile until product media is uploaded.

## 5. Preview without a Shopify store

`preview/index.html` is a static single-page HTML mock of the home +
product look, for review on Vercel. It is **not the theme** — it has no
Liquid, no Shopify checkout, and its demo "Add to bag" only opens a demo
drawer. Deploy it as a static site; do not confuse it with the theme ZIP.

## What this theme is / is not

- **Is:** a complete Online Store 2.0 theme (Liquid + JSON templates).
- **Is not:** a headless site, a Shopify app, or a guarantee of any price,
  review, stock level or delivery promise — those all come from Shopify admin.
