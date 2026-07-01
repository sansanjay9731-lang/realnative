/* ============================================================
   House of Fruits — shared cart store (localStorage-backed)
   Drives the cart-drawer markup that appears on every page, so
   the basket survives navigation between index and product pages.
   Requires catalog.js to have loaded first (window.HOF_PRODUCTS,
   window.HOF_WHATSAPP).
   ============================================================ */
(function () {
  "use strict";

  var STORAGE_KEY = "hof_cart_v1";
  var WHATSAPP_NUMBER = window.HOF_WHATSAPP || "919999999999";
  var PRODUCTS = window.HOF_PRODUCTS || [];

  var $ = function (sel, root) {
    return (root || document).querySelector(sel);
  };
  var $$ = function (sel, root) {
    return [].slice.call((root || document).querySelectorAll(sel));
  };
  var inr = function (n) {
    return "₹" + Number(n).toLocaleString("en-IN");
  };
  var byId = function (id) {
    return PRODUCTS.find(function (p) {
      return p.id === id;
    });
  };

  // ─── state (load + persist) ───────────────────────────────
  var cart = load();

  function load() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }
  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
      /* storage may be unavailable (private mode) — degrade silently */
    }
  }

  function findInCart(id) {
    return cart.find(function (c) {
      return c.id === id;
    });
  }
  function totalQty() {
    return cart.reduce(function (s, c) {
      return s + c.qty;
    }, 0);
  }
  function subtotal() {
    return cart.reduce(function (s, c) {
      return s + c.qty * c.price;
    }, 0);
  }

  function addToCart(id, qty) {
    var p = byId(id);
    if (!p) return;
    qty = qty || 1;
    var existing = findInCart(id);
    if (existing) existing.qty += qty;
    else
      cart.push({
        id: p.id,
        name: p.name,
        price: p.price,
        qty: qty,
        gradient: p.gradient,
        unit: p.unit,
      });
    save();
    renderCart();
    updateBadge(true);
  }
  function updateQty(id, delta) {
    var item = findInCart(id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) return removeFromCart(id);
    save();
    renderCart();
    updateBadge();
  }
  function removeFromCart(id) {
    var i = cart.findIndex(function (c) {
      return c.id === id;
    });
    if (i >= 0) cart.splice(i, 1);
    save();
    renderCart();
    updateBadge();
  }

  // ─── badge ─────────────────────────────────────────────────
  function updateBadge(animate) {
    var badge = $("#cart-badge");
    if (!badge) return;
    var n = totalQty();
    badge.textContent = n;
    badge.classList.toggle("show", n > 0);
    if (animate && n > 0) {
      badge.classList.remove("pulse");
      void badge.offsetWidth; // restart animation
      badge.classList.add("pulse");
    }
  }

  // ─── drawer render ─────────────────────────────────────────
  function renderCart() {
    var cartBody = $("#cart-body");
    var cartFoot = $("#cart-foot");
    if (!cartBody) return;
    
    var currentSubtotal = subtotal();
    var threshold = 2000;
    var difference = threshold - currentSubtotal;
    var percentage = Math.min(100, (currentSubtotal / threshold) * 100);
    var shippingMsgHtml = "";
    
    if (currentSubtotal > 0) {
      if (difference > 0) {
        shippingMsgHtml = '<div style="margin-bottom: 16px; background: rgba(0,0,0,0.02); padding: 12px; border-radius: 4px;"><div style="font-size: 13px; font-weight: 600; text-align: center; margin-bottom: 8px;">Add ' + inr(difference) + ' more to unlock <span style="color:var(--jungle);">Free Delivery</span>! 🚚</div><div style="height: 4px; background: var(--border); border-radius: 999px; overflow: hidden;"><div style="height: 100%; background: var(--jungle); width: ' + percentage + '%; transition: width 0.3s var(--ease);"></div></div></div>';
      } else {
        shippingMsgHtml = '<div style="margin-bottom: 16px; background: rgba(37,211,102,0.1); color: var(--jungle); padding: 12px; border-radius: 4px; font-size: 13px; font-weight: 600; text-align: center;">You have unlocked Free Delivery! 🎉</div>';
      }
    }

    if (cart.length === 0) {
      cartBody.innerHTML =
        '<div class="cart-empty"><div class="ico">✦</div>' +
        "<p>Your basket is quiet.</p>" +
        '<p style="font-size:13px;margin-top:4px;">Add a fruit and we&rsquo;ll get it on the next reefer.</p></div>';
      if (cartFoot) cartFoot.hidden = true;
      return;
    }
    if (cartFoot) cartFoot.hidden = false;
    cartBody.innerHTML = shippingMsgHtml + cart
      .map(function (c) {
        return (
          '<div class="cart-item">' +
          '<div class="thumb" style="--gradient:' +
          c.gradient +
          ';">' +
          '<img src="images/products/' + c.id + '.png" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;" onerror="this.style.display=\'none\'" />' +
          '</div>' +
          "<div>" +
          '<p class="ci-name">' +
          c.name +
          "</p>" +
          '<p class="ci-price">' +
          inr(c.price) +
          " / " +
          c.unit +
          "</p>" +
          '<div class="qty" role="group" aria-label="Quantity for ' +
          c.name +
          '">' +
          '<button data-act="dec" data-id="' +
          c.id +
          '" aria-label="Decrease">−</button>' +
          '<span class="n">' +
          c.qty +
          "</span>" +
          '<button data-act="inc" data-id="' +
          c.id +
          '" aria-label="Increase">+</button>' +
          "</div>" +
          '<a class="ci-remove" data-act="rm" data-id="' +
          c.id +
          '">Remove</a>' +
          "</div>" +
          '<div class="ci-right"><div class="ci-line">' +
          inr(c.price * c.qty) +
          "</div></div>" +
          "</div>"
        );
      })
      .join("");
    var sub = $("#cart-sub");
    var tot = $("#cart-total");
    if (sub) sub.textContent = inr(subtotal());
    if (tot) tot.textContent = inr(subtotal());
  }

  // ─── WhatsApp checkout ─────────────────────────────────────
  function buildWhatsAppMessage() {
    if (cart.length === 0) return "";
    var lines = cart
      .map(function (c) {
        return "- " + c.name + " x" + c.qty + " = " + inr(c.price * c.qty);
      })
      .join("\n");
    var msg =
      "Hello House of Fruits! 🍇\n\nMy Order:\n" +
      lines +
      "\n\nTotal: " +
      inr(subtotal()) +
      "\n\nDelivery to: (please share city, pincode + address)";
    return encodeURIComponent(msg);
  }

  function openCart() {
    document.body.classList.add("cart-open");
    document.body.style.overflow = "hidden";
  }
  function closeCart() {
    document.body.classList.remove("cart-open");
    document.body.style.overflow = "";
  }

  // ─── wire up shared DOM (runs on every page) ───────────────
  function init() {
    var openBtn = $("#cart-open");
    var closeBtn = $("#cart-close");
    var overlay = $("#cart-overlay");
    var cartBody = $("#cart-body");
    var waBtn = $("#wa-btn");
    var checkoutLink = $("#checkout-link");

    if (openBtn) openBtn.addEventListener("click", openCart);
    if (closeBtn) closeBtn.addEventListener("click", closeCart);
    if (overlay) overlay.addEventListener("click", closeCart);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeCart();
    });

    if (cartBody)
      cartBody.addEventListener("click", function (e) {
        var t = e.target.closest("[data-act]");
        if (!t) return;
        var id = t.dataset.id;
        if (t.dataset.act === "inc") updateQty(id, +1);
        if (t.dataset.act === "dec") updateQty(id, -1);
        if (t.dataset.act === "rm") removeFromCart(id);
      });

    if (waBtn)
      waBtn.addEventListener("click", function () {
        if (cart.length === 0) return;
        window.open(
          "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + buildWhatsAppMessage(),
          "_blank",
          "noopener"
        );
      });

    if (checkoutLink)
      checkoutLink.addEventListener("click", function (e) {
        e.preventDefault();
        alert(
          "Online checkout coming soon — for now, place your order via WhatsApp."
        );
      });

    // keep cart in sync if changed in another tab
    window.addEventListener("storage", function (e) {
      if (e.key === STORAGE_KEY) {
        cart = load();
        renderCart();
        updateBadge();
      }
    });

    renderCart();
    updateBadge();
  }

  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", init);
  else init();

  // expose a tiny API for pages to use
  window.HOF_CART = {
    add: addToCart,
    open: openCart,
    close: closeCart,
    count: totalQty,
    waMessage: buildWhatsAppMessage,
    whatsapp: WHATSAPP_NUMBER,
  };
})();
