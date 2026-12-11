/* Xtelle Secrets — static preview shared JS. Demo cart only; real checkout is Shopify. */
(function () {
  "use strict";
  var FREE_SHIPPING = 50000;
  var fmt = function (n) { return "₦" + n.toLocaleString("en-NG"); };

  /* ---------- Announcement rotation ---------- */
  var ann = document.getElementById("ann");
  if (ann) {
    var msgs = ["Worldwide delivery via DHL Express — doorstep delivery", "Your skin. Your ritual. Your glow.", "New: Tone Refining Body Oil — Brightens. Evens. Refines."], i = 0;
    setInterval(function () { i = (i + 1) % msgs.length; ann.textContent = msgs[i]; }, 5000);
  }

  /* ---------- Countdown (only when a data-countdown deadline is present) ---------- */
  document.querySelectorAll("[data-countdown]").forEach(function (el) {
    var end = new Date(el.getAttribute("data-countdown")).getTime();
    if (isNaN(end)) return;
    var tick = function () {
      var d = Math.max(0, end - Date.now());
      var h = Math.floor(d / 3600000), m = Math.floor(d % 3600000 / 60000), s = Math.floor(d % 60000 / 1000);
      el.textContent = h + "h " + m + "m " + s + "s";
    };
    tick(); setInterval(tick, 1000);
  });

  /* ---------- Demo cart ---------- */
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem("xtelle-demo-cart") || "[]"); } catch (e) { cart = []; }
  var saveCart = function () { try { localStorage.setItem("xtelle-demo-cart", JSON.stringify(cart)); } catch (e) {} };
  var cartCount = function () { return cart.reduce(function (n, it) { return n + it.qty; }, 0); };
  var cartTotal = function () { return cart.reduce(function (n, it) { return n + it.price * it.qty; }, 0); };

  function renderCart() {
    var countEls = document.querySelectorAll("#bag-count");
    countEls.forEach(function (el) { el.textContent = cartCount(); });
    var title = document.getElementById("drawer-title");
    if (title) title.textContent = "Your bag (" + cartCount() + ")";
    var itemsEl = document.getElementById("cart-items");
    var subEl = document.getElementById("cart-subtotal");
    var msgEl = document.getElementById("ship-msg");
    var barEl = document.getElementById("ship-bar");
    if (!itemsEl) return;
    if (cart.length === 0) {
      itemsEl.innerHTML = '<p class="muted">Your bag is empty. Add the XS Skin Glow Oil to try the demo cart.</p>';
    } else {
      itemsEl.innerHTML = "";
      cart.forEach(function (it, idx) {
        var row = document.createElement("div");
        row.className = "cart-line";
        row.innerHTML = '<div><strong></strong><br><span class="muted small"></span><br>' +
          '<span class="qty"><button type="button" data-act="dec" aria-label="Decrease quantity">−</button><span></span>' +
          '<button type="button" data-act="inc" aria-label="Increase quantity">+</button></span></div>' +
          '<div style="text-align:right"><strong></strong><br><button type="button" data-act="remove" style="background:none;border:0;color:var(--burnt);text-decoration:underline;cursor:pointer">Remove</button></div>';
        row.querySelector("strong").textContent = it.name;
        row.querySelector(".muted").textContent = it.size + " · " + fmt(it.price) + " each";
        row.querySelector(".qty span").textContent = it.qty;
        row.querySelectorAll("strong")[1].textContent = fmt(it.price * it.qty);
        row.querySelector('[data-act="inc"]').addEventListener("click", function () { it.qty++; saveCart(); renderCart(); });
        row.querySelector('[data-act="dec"]').addEventListener("click", function () { if (it.qty > 1) { it.qty--; } else { cart.splice(idx, 1); } saveCart(); renderCart(); });
        row.querySelector('[data-act="remove"]').addEventListener("click", function () { cart.splice(idx, 1); saveCart(); renderCart(); });
        itemsEl.appendChild(row);
      });
    }
    var total = cartTotal();
    if (subEl) subEl.textContent = fmt(total);
    if (msgEl) msgEl.textContent = total >= FREE_SHIPPING ? "You have free delivery." : "You're " + fmt(FREE_SHIPPING - total) + " away from free delivery";
    if (barEl) barEl.style.width = Math.min(100, Math.round(total / FREE_SHIPPING * 100)) + "%";
  }

  window.openDrawer = function () { renderCart(); document.getElementById("drawer").classList.add("open"); };
  window.closeDrawer = function () { document.getElementById("drawer").classList.remove("open"); };

  window.addToBag = function (btn) {
    var d = btn.dataset || {};
    var price = parseInt(d.price || "0", 10);
    if (!price) { alert("Price on enquiry — this product is priced in the Shopify store."); return; }
    var key = (d.id || "product") + "|" + (d.size || "");
    var found = null;
    cart.forEach(function (it) { if (it.key === key) found = it; });
    if (found) { found.qty++; } else { cart.push({ key: key, id: d.id || "", name: d.name || "XS Skin Glow Oil", size: d.size || "200ml", price: price, qty: 1 }); }
    saveCart(); renderCart(); openDrawer();
  };

  window.checkoutDemo = function () { alert("Demo only — in the real theme this goes to Shopify checkout."); };
  window.buyNowDemo = function () { alert("Demo only — in the real theme, Buy it now goes straight to Shopify checkout."); };
  window.newsletterDemo = function () { alert("Newsletter signup is wired to Shopify customers in the real theme."); };

  /* Quick-add / add-to-bag buttons (shared) */
  document.querySelectorAll("[data-add-to-bag]").forEach(function (btn) {
    btn.addEventListener("click", function () { window.addToBag(btn); });
  });
  renderCart();

  /* ---------- Search ---------- */
  var searchBtn = document.getElementById("search-btn");
  if (searchBtn) {
    searchBtn.addEventListener("click", function () {
      var input = document.getElementById("shop-search");
      if (input) { input.focus(); input.scrollIntoView({ behavior: "smooth", block: "center" }); }
      else { window.location.href = "shop.html"; }
    });
  }

  /* ---------- Size selector (product page) ---------- */
  var priceEl = document.getElementById("pdp-price");
  document.querySelectorAll("[data-size-price]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll("[data-size-price]").forEach(function (p) { p.classList.remove("active"); });
      btn.classList.add("active");
      var price = parseInt(btn.getAttribute("data-size-price"), 10);
      if (priceEl) priceEl.textContent = fmt(price);
      var addBtn = document.getElementById("pdp-add");
      if (addBtn) { addBtn.setAttribute("data-price", price); addBtn.setAttribute("data-size", btn.getAttribute("data-size-label") || ""); }
      var bundleTotal = document.getElementById("bundle-total");
      if (bundleTotal) bundleTotal.textContent = "Total for priced items: " + fmt(price) + " + items priced in store";
    });
  });

  /* ---------- Gallery thumbs ---------- */
  var mainImg = document.getElementById("gallery-main-img");
  document.querySelectorAll(".gallery-thumbs button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".gallery-thumbs button").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      if (mainImg) { mainImg.src = btn.getAttribute("data-full"); mainImg.alt = btn.querySelector("img").alt || mainImg.alt; }
    });
  });

  /* ---------- Wishlist (localStorage, heart fills) ---------- */
  var WISH_KEY = "xtelle-wishlist";
  var wish = {};
  try { wish = JSON.parse(localStorage.getItem(WISH_KEY) || "{}"); } catch (e) { wish = {}; }
  document.querySelectorAll("[data-wishlist]").forEach(function (btn) {
    var id = btn.getAttribute("data-wishlist");
    if (wish[id]) { btn.classList.add("active"); btn.setAttribute("aria-pressed", "true"); }
    btn.addEventListener("click", function () {
      if (wish[id]) { delete wish[id]; btn.classList.remove("active"); btn.setAttribute("aria-pressed", "false"); }
      else { wish[id] = true; btn.classList.add("active"); btn.setAttribute("aria-pressed", "true"); }
      try { localStorage.setItem(WISH_KEY, JSON.stringify(wish)); } catch (e) {}
    });
  });

  /* ---------- Shop filters / search / sort ---------- */
  var grid = document.getElementById("shop-grid");
  if (grid) {
    var cards = Array.prototype.slice.call(grid.querySelectorAll(".card"));
    cards.forEach(function (c, idx) { c.setAttribute("data-index", idx); });
    var searchInput = document.getElementById("shop-search");
    var sortSelect = document.getElementById("sort-select");
    var countEl = document.getElementById("product-count");
    var emptyEl = document.getElementById("empty-state");
    var activeCat = "All";
    var applyFilters = function () {
      var q = searchInput ? searchInput.value.trim().toLowerCase() : "";
      var visible = 0;
      cards.forEach(function (c) {
        var name = (c.getAttribute("data-name") || "").toLowerCase();
        var cat = c.getAttribute("data-category") || "";
        var ok = (activeCat === "All" || cat === activeCat) && (!q || name.indexOf(q) !== -1);
        c.style.display = ok ? "" : "none";
        if (ok) visible++;
      });
      if (countEl) countEl.textContent = visible + (visible === 1 ? " product" : " products");
      if (emptyEl) emptyEl.style.display = visible === 0 ? "block" : "none";
    };
    document.querySelectorAll("[data-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll("[data-filter]").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        activeCat = btn.getAttribute("data-filter");
        applyFilters();
      });
    });
    if (searchInput) searchInput.addEventListener("input", applyFilters);
    if (sortSelect) {
      sortSelect.addEventListener("change", function () {
        var mode = sortSelect.value;
        var sorted = cards.slice();
        var priceOf = function (c) { var p = parseInt(c.getAttribute("data-price") || "", 10); return isNaN(p) ? null : p; };
        if (mode === "name") sorted.sort(function (a, b) { return (a.getAttribute("data-name") || "").localeCompare(b.getAttribute("data-name") || ""); });
        else if (mode === "price-asc") sorted.sort(function (a, b) { var pa = priceOf(a), pb = priceOf(b); if (pa === null && pb === null) return 0; if (pa === null) return 1; if (pb === null) return -1; return pa - pb; });
        else if (mode === "price-desc") sorted.sort(function (a, b) { var pa = priceOf(a), pb = priceOf(b); if (pa === null && pb === null) return 0; if (pa === null) return 1; if (pb === null) return -1; return pb - pa; });
        else sorted.sort(function (a, b) { return parseInt(a.getAttribute("data-index"), 10) - parseInt(b.getAttribute("data-index"), 10); });
        sorted.forEach(function (c) { grid.appendChild(c); });
        applyFilters();
      });
    }
    applyFilters();
  }

  /* ---------- Ritual chooser ---------- */
  document.querySelectorAll("[data-ritual-pick]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = document.querySelector('[data-ritual-card="' + btn.getAttribute("data-ritual-pick") + '"]');
      document.querySelectorAll("[data-ritual-card]").forEach(function (c) { c.classList.remove("highlight"); });
      if (target) { target.classList.add("highlight"); target.scrollIntoView({ behavior: "smooth", block: "start" }); }
    });
  });

  /* ---------- Share: copy link ---------- */
  document.querySelectorAll("[data-copy-link]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var url = btn.getAttribute("data-copy-link") || window.location.href;
      var done = function () { btn.textContent = "Link copied ✓"; setTimeout(function () { btn.textContent = "Copy link"; }, 2000); };
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(url).then(done, done); }
      else { done(); }
    });
  });

  /* ---------- Bundle checkboxes ---------- */
  document.querySelectorAll("[data-bundle]").forEach(function (box) {
    box.addEventListener("change", function () {
      var checked = document.querySelectorAll("[data-bundle]:checked").length;
      var note = document.getElementById("bundle-note");
      if (note) note.textContent = checked + " of 3 items selected. Add the set to your bag in the live store.";
    });
  });
})();
