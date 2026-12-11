/* Xtelle Secrets theme JS — cart drawer, quick-add, bundles, search, accordions. No fake checkout: checkout goes to Shopify. */
(function () {
  'use strict';
  var routes = (window.theme && window.theme.routes) || {};
  var threshold = (window.theme && window.theme.freeShippingThreshold) || 5000000; // kobo
  var money = function (cents) {
    var fmt = (window.theme && window.theme.moneyFormat) || '₦{{amount}}';
    var n = (cents / 100).toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return fmt.replace('{{amount}}', n).replace('{{amount_no_decimals}}', Math.round(cents / 100).toLocaleString('en-NG'));
  };
  function fetchJSON(url, opts) { return fetch(url, opts).then(function (r) { if (!r.ok) throw new Error('Request failed'); return r.json(); }); }

  /* ---------- Cart drawer ---------- */
  var overlay = document.getElementById('cart-drawer');
  var itemsEl = document.getElementById('cart-drawer-items');
  var subtotalEl = document.getElementById('cart-subtotal');
  var barFill = document.getElementById('shipping-bar-fill');
  var barMsg = document.getElementById('shipping-bar-message');
  var countEls = document.querySelectorAll('[data-cart-count]');
  var emptyEl = document.getElementById('cart-empty');
  var footerEl = document.getElementById('cart-footer');
  function openDrawer() { if (overlay) { overlay.hidden = false; document.body.style.overflow = 'hidden'; refreshCart(); } }
  function closeDrawer() { if (overlay) { overlay.hidden = true; document.body.style.overflow = ''; } }
  document.querySelectorAll('[data-open-cart]').forEach(function (b) { b.addEventListener('click', openDrawer); });
  document.querySelectorAll('[data-close-cart]').forEach(function (b) { b.addEventListener('click', closeDrawer); });
  if (overlay) overlay.addEventListener('click', function (e) { if (e.target === overlay) closeDrawer(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeDrawer(); closeSearch(); } });

  function refreshCart() {
    fetchJSON('/cart.js').then(function (cart) {
      countEls.forEach(function (el) { el.textContent = cart.item_count; });
      if (subtotalEl) subtotalEl.textContent = money(cart.total_price);
      if (barFill) barFill.style.width = Math.min(100, cart.total_price / threshold * 100) + '%';
      if (barMsg) {
        barMsg.textContent = cart.total_price >= threshold
          ? "You've unlocked free delivery!"
          : "You're " + money(Math.max(0, threshold - cart.total_price)) + " away from free delivery";
      }
      if (emptyEl) emptyEl.hidden = cart.item_count > 0;
      if (footerEl) footerEl.hidden = cart.item_count === 0;
      if (!itemsEl) return;
      itemsEl.innerHTML = '';
      cart.items.forEach(function (item) {
        var li = document.createElement('li');
        li.innerHTML = '<img src="' + (item.image || '') + '" alt="">' +
          '<div style="flex:1"><strong>' + item.product_title + '</strong>' +
          (item.variant_title && item.variant_title !== 'Default Title' ? '<br><span class="muted small">' + item.variant_title + '</span>' : '') +
          '<br><span class="muted">' + money(item.final_price) + '</span>' +
          '<div class="qty" style="margin-top:6px"><button data-dec="' + item.key + '" aria-label="Decrease quantity">−</button><span>' + item.quantity + '</span><button data-inc="' + item.key + '" aria-label="Increase quantity">+</button></div></div>' +
          '<button class="link-btn" data-remove="' + item.key + '">Remove</button>';
        itemsEl.appendChild(li);
      });
    }).catch(function () {});
  }
  if (itemsEl) {
    itemsEl.addEventListener('click', function (e) {
      var t = e.target;
      var key = t.getAttribute('data-remove') || t.getAttribute('data-inc') || t.getAttribute('data-dec');
      if (!key) return;
      var qty = 0;
      if (t.hasAttribute('data-inc')) qty = parseInt(t.parentElement.querySelector('span').textContent, 10) + 1;
      if (t.hasAttribute('data-dec')) qty = parseInt(t.parentElement.querySelector('span').textContent, 10) - 1;
      if (t.hasAttribute('data-remove')) qty = 0;
      fetchJSON(routes.cartChange || '/cart/change.js', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: key, quantity: qty }) }).then(refreshCart);
    });
  }
  refreshCart();

  /* ---------- Add to cart / quick-add / buy it now ---------- */
  document.addEventListener('submit', function (e) {
    var form = e.target;
    if (!form.matches('form[action*="/cart/add"]')) return;
    e.preventDefault();
    var data = new FormData(form);
    var btn = form.querySelector('[type="submit"]');
    if (btn) { btn.disabled = true; btn.dataset.label = btn.textContent; btn.textContent = 'Adding…'; }
    fetchJSON(routes.cartAdd || '/cart/add.js', { method: 'POST', body: data })
      .then(function () { openDrawer(); })
      .catch(function () { form.submit(); })
      .finally(function () { if (btn) { btn.disabled = false; btn.textContent = btn.dataset.label || 'Add to bag'; } });
  });
  // Buy It Now: add then go straight to Shopify checkout
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-buy-now]');
    if (!btn) return;
    var form = btn.closest('form');
    if (!form) return;
    e.preventDefault();
    fetchJSON(routes.cartAdd || '/cart/add.js', { method: 'POST', body: new FormData(form) })
      .then(function () { window.location.href = '/checkout'; })
      .catch(function () { form.submit(); });
  });

  /* ---------- Variant price / availability update (product page) ---------- */
  var variantData = document.getElementById('variant-data');
  var priceEl = document.getElementById('product-price');
  var compareEl = document.getElementById('product-compare-price');
  var addBtn = document.getElementById('add-to-cart-btn');
  var variantInput = document.querySelector('input[name="id"]');
  var pills = document.querySelectorAll('.variant-pills button');
  if (variantData && priceEl) {
    var variants = JSON.parse(variantData.textContent);
    pills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        pills.forEach(function (p) { p.classList.remove('active'); });
        pill.classList.add('active');
        var v = variants.find(function (x) { return String(x.id) === pill.dataset.variantId; });
        if (!v) return;
        if (variantInput) variantInput.value = v.id;
        priceEl.innerHTML = v.price ? money(v.price) : 'Price on enquiry';
        if (compareEl) { compareEl.textContent = v.compare_at_price && v.compare_at_price > v.price ? money(v.compare_at_price) : ''; }
        if (addBtn) { addBtn.disabled = !v.available; addBtn.textContent = v.available ? 'Add to bag' : 'Sold out'; }
      });
    });
  }

  /* ---------- Bundle builder: one-click add all checked ---------- */
  var bundleBtn = document.getElementById('bundle-add-all');
  if (bundleBtn) {
    bundleBtn.addEventListener('click', function () {
      var checked = Array.prototype.slice.call(document.querySelectorAll('.bundle__item input[type="checkbox"]:checked'));
      var items = checked.map(function (c) { return { id: parseInt(c.dataset.variantId, 10), quantity: 1 }; });
      if (!items.length) return;
      bundleBtn.disabled = true; bundleBtn.textContent = 'Adding ritual…';
      var chain = Promise.resolve();
      items.forEach(function (it) { chain = chain.then(function () { return fetchJSON(routes.cartAdd || '/cart/add.js', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(it) }); }); });
      chain.then(openDrawer).catch(function () { window.location.href = '/cart'; })
        .finally(function () { bundleBtn.disabled = false; bundleBtn.textContent = 'Add ritual to bag'; });
    });
    document.querySelectorAll('.bundle__item input[type="checkbox"]').forEach(function (cb) {
      cb.addEventListener('change', function () {
        var total = 0, compare = 0, n = 0;
        document.querySelectorAll('.bundle__item input[type="checkbox"]:checked').forEach(function (c) { total += parseInt(c.dataset.price || '0', 10); compare += parseInt(c.dataset.compare || '0', 10); n++; });
        var t = document.getElementById('bundle-total'); if (t) t.textContent = money(total);
        var s = document.getElementById('bundle-save'); if (s) s.textContent = compare > total ? 'You save ' + money(compare - total) : '';
        if (bundleBtn) bundleBtn.textContent = 'Add ritual to bag (' + n + ' items)';
      });
    });
  }

  /* ---------- Announcement rotation ---------- */
  var ann = document.querySelector('[data-announcement-rotate]');
  if (ann) {
    var msgs = JSON.parse(ann.dataset.messages || '[]').filter(Boolean);
    var secs = parseInt(ann.dataset.seconds || '5', 10) * 1000;
    var i = 0;
    if (msgs.length > 1) setInterval(function () { i = (i + 1) % msgs.length; ann.textContent = msgs[i]; }, secs);
  }

  /* ---------- Search overlay ---------- */
  var searchOverlay = document.getElementById('search-overlay');
  function closeSearch() { if (searchOverlay) searchOverlay.hidden = true; }
  document.querySelectorAll('[data-open-search]').forEach(function (b) { b.addEventListener('click', function () { if (searchOverlay) { searchOverlay.hidden = false; var inp = searchOverlay.querySelector('input'); if (inp) inp.focus(); } }); });
  document.querySelectorAll('[data-close-search]').forEach(function (b) { b.addEventListener('click', closeSearch); });
  if (searchOverlay) searchOverlay.addEventListener('click', function (e) { if (e.target === searchOverlay) closeSearch(); });

  /* ---------- Gallery thumbs ---------- */
  document.querySelectorAll('.pdp__thumbs img').forEach(function (thumb) {
    thumb.addEventListener('click', function () {
      var main = document.getElementById('pdp-main-image');
      if (main) main.src = thumb.dataset.full || thumb.src;
      document.querySelectorAll('.pdp__thumbs img').forEach(function (t) { t.classList.remove('active'); });
      thumb.classList.add('active');
    });
  });

  /* ---------- Quick view ---------- */
  var qv = document.querySelector('[data-quick-view]');
  function openQuickView(handle) {
    if (!qv || !handle) return;
    fetchJSON('/products/' + handle + '.js').then(function (prod) {
      var img = qv.querySelector('[data-quick-view-image]');
      var mono = qv.querySelector('[data-quick-view-monogram]');
      if (img) { img.src = prod.featured_image || ''; img.alt = prod.title || ''; img.hidden = !prod.featured_image; }
      if (mono) mono.textContent = prod.featured_image ? '' : (prod.title || '').replace(/^XS\s*/i, '').slice(0, 2).toUpperCase();
      var t = qv.querySelector('[data-quick-view-title]'); if (t) t.textContent = prod.title || '';
      var pr = qv.querySelector('[data-quick-view-price]'); if (pr) pr.textContent = prod.price ? money(prod.price) : 'Price on enquiry';
      var d = qv.querySelector('[data-quick-view-description]'); if (d) d.textContent = (prod.description || '').replace(/<[^>]+>/g, '').slice(0, 200);
      var v = qv.querySelector('[data-quick-view-variant]'); if (v && prod.variants && prod.variants.length) v.value = prod.variants[0].id;
      var l = qv.querySelector('[data-quick-view-link]'); if (l) l.href = '/products/' + handle;
      qv.hidden = false; document.body.style.overflow = 'hidden';
    }).catch(function () {});
  }
  function closeQuickView() { if (qv) { qv.hidden = true; document.body.style.overflow = ''; } }
  document.querySelectorAll('[data-quick-view-open]').forEach(function (b) { b.addEventListener('click', function () { openQuickView(b.dataset.quickViewOpen); }); });
  if (qv) qv.querySelectorAll('[data-quick-view-close]').forEach(function (b) { b.addEventListener('click', closeQuickView); });

  /* ---------- Quantity stepper (delegated, for quantity-selector snippet) ---------- */
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-qty-minus],[data-qty-plus]');
    if (!btn) return;
    var input = btn.parentElement && btn.parentElement.querySelector('input[type="number"]');
    if (!input) return;
    if (btn.hasAttribute('data-qty-minus')) input.stepDown();
    if (btn.hasAttribute('data-qty-plus')) input.stepUp();
  });

  /* ---------- Copy link ---------- */
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-copy-link]');
    if (!btn) return;
    var url = btn.getAttribute('data-copy-link') || window.location.href;
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { btn.textContent = 'Copied!'; });
  });

  /* ---------- Wishlist ---------- */
  var WISH_KEY = 'xtelle-wishlist';
  function readWishlist() { try { return JSON.parse(localStorage.getItem(WISH_KEY) || '[]'); } catch (e) { return []; } }
  function saveWishlist(list) { try { localStorage.setItem(WISH_KEY, JSON.stringify(list)); } catch (e) {} }
  function syncWishlistUI() {
    var list = readWishlist();
    document.querySelectorAll('[data-wishlist]').forEach(function (b) {
      var on = list.indexOf(b.getAttribute('data-product-handle')) !== -1;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
      b.textContent = on ? '♥ Saved to wishlist' : '♡ Save to wishlist';
    });
    document.querySelectorAll('[data-wishlist-count]').forEach(function (el) { el.textContent = list.length; });
  }
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-wishlist]');
    if (!btn) return;
    var handle = btn.getAttribute('data-product-handle');
    if (!handle) return;
    var list = readWishlist();
    var i = list.indexOf(handle);
    if (i === -1) list.push(handle); else list.splice(i, 1);
    saveWishlist(list); syncWishlistUI();
  });
  syncWishlistUI();

  /* ---------- Recently viewed ---------- */
  var RECENT_KEY = 'xtelle-recently-viewed';
  function readRecent() { try { return JSON.parse(localStorage.getItem(RECENT_KEY) || '[]'); } catch (e) { return []; } }
  function saveRecent(list) { try { localStorage.setItem(RECENT_KEY, JSON.stringify(list)); } catch (e) {} }
  var pdpHandle = document.querySelector('[data-product-handle]');
  if (pdpHandle) {
    var h = pdpHandle.getAttribute('data-product-handle');
    if (h) { var rec = readRecent().filter(function (x) { return x !== h; }); rec.unshift(h); saveRecent(rec.slice(0, 8)); }
  }
  var recentEl = document.querySelector('[data-recently-viewed]');
  if (recentEl) {
    var recents = readRecent().filter(function (x) { return !(pdpHandle && x === pdpHandle.getAttribute('data-product-handle')); }).slice(0, 4);
    var emptyMsg = document.querySelector('[data-recently-viewed-empty]');
    if (!recents.length) { if (emptyMsg) emptyMsg.hidden = false; }
    else {
      if (emptyMsg) emptyMsg.hidden = true;
      recents.forEach(function (handle) {
        fetchJSON('/products/' + handle + '.js').then(function (prod) {
          var card = document.createElement('article');
          card.className = 'card';
          card.innerHTML = '<a class="card__media" href="/products/' + handle + '">' +
            (prod.featured_image ? '<img src="' + prod.featured_image + '" alt="" loading="lazy">' : '<span class="monogram">' + (prod.title || '').replace(/^XS\s*/i, '').slice(0, 2).toUpperCase() + '</span>') + '</a>' +
            '<h3><a href="/products/' + handle + '" style="text-decoration:none">' + (prod.title || handle) + '</a></h3>' +
            '<p class="price">' + (prod.price ? money(prod.price) : 'Price on enquiry') + '</p>';
          recentEl.appendChild(card);
        }).catch(function () {});
      });
    }
  }

  /* ---------- Countdown ---------- */
  document.querySelectorAll('[data-countdown]').forEach(function (el) {
    var target = new Date(el.getAttribute('data-countdown'));
    if (isNaN(target.getTime())) return;
    var dEl = el.querySelector('[data-countdown-days]'), hEl = el.querySelector('[data-countdown-hours]'),
        mEl = el.querySelector('[data-countdown-mins]'), sEl = el.querySelector('[data-countdown-secs]');
    function tick() {
      var diff = Math.max(0, target.getTime() - Date.now());
      var d = Math.floor(diff / 86400000), h = Math.floor(diff % 86400000 / 3600000),
          m = Math.floor(diff % 3600000 / 60000), s = Math.floor(diff % 60000 / 1000);
      if (dEl) dEl.textContent = d; if (hEl) hEl.textContent = h; if (mEl) mEl.textContent = m; if (sEl) sEl.textContent = s;
      if (diff <= 0) clearInterval(timer);
    }
    tick(); var timer = setInterval(tick, 1000);
  });

  /* ---------- Newsletter popup (once per session) ---------- */
  var popup = document.querySelector('[data-popup]');
  if (popup && window.theme && window.theme.popupEnabled) {
    try {
      if (!sessionStorage.getItem('xtelle-popup-shown')) {
        setTimeout(function () { popup.hidden = false; sessionStorage.setItem('xtelle-popup-shown', '1'); }, 4000);
      }
    } catch (e) {}
    popup.querySelectorAll('[data-popup-close]').forEach(function (b) { b.addEventListener('click', function () { popup.hidden = true; }); });
  }

  /* ---------- Testimonials slider ---------- */
  document.querySelectorAll('.testimonials').forEach(function (wrap) {
    var slides = wrap.querySelectorAll('.testimonial-slide');
    if (!slides.length) return;
    var idx = 0;
    function show(i) { idx = (i + slides.length) % slides.length; slides.forEach(function (s, j) { s.classList.toggle('active', j === idx); }); }
    var prev = wrap.querySelector('[data-testimonial-prev]'); if (prev) prev.addEventListener('click', function () { show(idx - 1); });
    var next = wrap.querySelector('[data-testimonial-next]'); if (next) next.addEventListener('click', function () { show(idx + 1); });
    show(0);
  });
})();
