/* ============================================================
   House of Fruits — product page generator
   Reads catalog.js (single source of truth) and stamps a full
   premium product page into product/<id>.html for every fruit.
   Run:  node generate-products.js
   ============================================================ */
const fs = require("fs");
const path = require("path");
const { PRODUCTS, CATEGORIES, WHATSAPP_NUMBER } = require("./catalog.js");

const OUT_DIR = path.join(__dirname, "product");
if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });

const inr = (n) => "₹" + Number(n).toLocaleString("en-IN");
const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

// WhatsApp icon path (reused)
const WA_PATH =
  "M20.5 3.5A11 11 0 0 0 3.6 17.4L2 22l4.7-1.5A11 11 0 1 0 20.5 3.5zM12 20a8 8 0 0 1-4.1-1.1l-.3-.2-2.8.9.9-2.7-.2-.3A8 8 0 1 1 12 20zm4.5-5.8c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1-.6.7-.7.9-.2.2-.4.1c-.7-.4-1.5-.7-2.5-1.8-.7-.7-1.1-1.5-1.3-1.8s0-.2.1-.3l.3-.4c.1-.1.2-.2.2-.3s.1-.2 0-.3c0 0-.5-1.3-.7-1.7s-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3.9 2.4 1.6 2.4 3.8 3.4c.5.2 1 .3 1.3.4.5.1 1 .1 1.4.1.4-.1 1.4-.6 1.6-1.1.2-.5.2-1 .1-1.1z";

function relatedFor(p) {
  // up to 4: same category first, then fill from others
  const same = PRODUCTS.filter((x) => x.cat === p.cat && x.id !== p.id);
  const others = PRODUCTS.filter((x) => x.cat !== p.cat && x.id !== p.id);
  return same.concat(others).slice(0, 4);
}

function relCard(r) {
  return `
        <a class="rel-card" href="${r.id}.html">
          <div class="rel-visual" style="--gradient:${r.gradient}; position: relative; overflow: hidden;">
            <img class="card-photo" src="../images/products/${r.id}.png" alt="${esc(r.name)}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:1;" loading="lazy" onerror="this.style.display='none'" />
          </div>
          <div class="rel-body">
            <h3 class="rel-name">${esc(r.name)}</h3>
            <span class="rel-price">${inr(r.price)} <span style="color:var(--ink-2);font-weight:500;">/ ${esc(r.unit)}</span></span>
          </div>
        </a>`;
}

function productSchema(p) {
  const productJSON = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: p.name,
    description: p.desc,
    category: CATEGORIES[p.cat],
    brand: { "@type": "Brand", name: "House of Fruits" },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: p.price,
      availability: "https://schema.org/InStock",
      areaServed: "IN",
    },
  };

  const faqJSON = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": `What does ${p.name} taste like?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `Our ${p.origin} ${p.name} has a Brix sweetness of ${p.brix}. Tasting notes include: ${p.tasting.join(", ")}.`
        }
      },
      {
        "@type": "Question",
        "name": `How to eat ${p.name}?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": p.howToEat
        }
      },
      {
        "@type": "Question",
        "name": `How to store ${p.name}?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": p.storage
        }
      }
    ]
  };

  return `[${JSON.stringify(productJSON)}, ${JSON.stringify(faqJSON)}]`;
}

function page(p) {
  const catName = CATEGORIES[p.cat];
  const related = relatedFor(p);
  const waOrderMsg = encodeURIComponent(
    `Hello House of Fruits! 🍇\n\nI'd like to order: ${p.name} (${inr(p.price)} / ${p.unit}).\n\nDelivery to: (please share city, pincode + address)`
  );

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <meta name="theme-color" content="#fafaf8" />
    <title>${esc(p.name)} — Buy Online, Delivered Across India | House of Fruits</title>
    <meta name="description" content="${esc(p.blurb)} ${esc(p.origin)}. ${esc(p.brix)}. Air-flown, cold-chain protected, delivered across India by House of Fruits." />
    <link rel="canonical" href="https://houseoffruits.in/product/${p.id}.html" />
    <meta property="og:type" content="product" />
    <meta property="og:title" content="${esc(p.name)} | House of Fruits" />
    <meta property="og:description" content="${esc(p.blurb)}" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
      rel="stylesheet"
    />
    <link rel="stylesheet" href="../product.css" />
    <script type="application/ld+json">${productSchema(p)}</script>
  </head>
  <body>
    <!-- NAV -->
    <nav class="nav" aria-label="Primary">
      <div class="container">
        <a href="../index.html" class="brand" aria-label="House of Fruits home">
          House of Fruits<small>Imported · Premium · All India</small>
        </a>
        <ul class="nav-links">
          <li><a href="../index.html#collection">Shop</a></li>
          <li><a href="../index.html#story">Our Story</a></li>
          <li><a href="../index.html#origins">Sourcing</a></li>
          <li><a href="../index.html#box">Gift Boxes</a></li>
        </ul>
        <div class="nav-right">
          <button class="cart-btn" id="cart-open" aria-label="Open cart" type="button">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span class="cart-badge" id="cart-badge" aria-live="polite">0</span>
          </button>
        </div>
      </div>
    </nav>

    <!-- MAIN -->
    <main class="product-main">
      <div class="container">
        <nav class="crumbs" aria-label="Breadcrumb">
          <a href="../index.html">Home</a>
          <span class="sep">/</span>
          <a href="../index.html#collection">${esc(catName)}</a>
          <span class="sep">/</span>
          <span aria-current="page">${esc(p.name)}</span>
        </nav>

        <div class="p-wrap">
          <!-- visual gallery -->
          <div class="p-gallery">
            <div class="p-hero" style="--gradient:${p.gradient};">
              <img id="hero-img" src="../images/products/${p.id}.png" alt="${esc(p.name)}" loading="lazy" />
              <span class="p-tag">${esc(p.tag)}</span>
            </div>
            <div class="p-thumbs">
              <button class="p-thumb active" type="button" data-src="../images/products/${p.id}.png">
                <img src="../images/products/${p.id}.png" alt="${esc(p.name)}" loading="lazy" />
              </button>
              <button class="p-thumb" type="button" data-src="../images/products/${p.id}_2.png">
                <img src="../images/products/${p.id}_2.png" alt="${esc(p.name)} — sliced" loading="lazy" onerror="this.parentElement.style.display='none'" />
              </button>
              <button class="p-thumb" type="button" data-src="../images/products/${p.id}_3.png">
                <img src="../images/products/${p.id}_3.png" alt="${esc(p.name)} — texture" loading="lazy" onerror="this.parentElement.style.display='none'" />
              </button>
              <button class="p-thumb" type="button" data-src="../images/products/${p.id}_4.png">
                <img src="../images/products/${p.id}_4.png" alt="${esc(p.name)} — lifestyle" loading="lazy" onerror="this.parentElement.style.display='none'" />
              </button>
            </div>
          </div>

          <!-- info -->
          <div class="p-info">
            <span class="eyebrow p-cat">${esc(catName)}</span>
            <h1 class="p-title">${esc(p.name)}</h1>
            <p class="p-blurb">${esc(p.blurb)}</p>

            <div class="p-price-row">
              <span class="p-price">${inr(p.price)}</span>
              <span class="p-unit">/ ${esc(p.unit)}</span>
            </div>
            <div class="p-stars">★★★★★ <span>Loved across India</span></div>

            <div class="buy-row">
              <div class="qty-pick" role="group" aria-label="Quantity">
                <button id="q-dec" type="button" aria-label="Decrease">−</button>
                <span class="n" id="q-n">1</span>
                <button id="q-inc" type="button" aria-label="Increase">+</button>
              </div>
              <button class="btn btn-dark" id="add-btn" type="button" data-id="${p.id}">Add to Cart</button>
            </div>
            <a class="wa-link" href="https://wa.me/${WHATSAPP_NUMBER}?text=${waOrderMsg}" target="_blank" rel="noopener">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${WA_PATH}" /></svg>
              Or order this on WhatsApp
            </a>

            <div class="trust-badges">
              <div class="trust-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>
                <span>100% Freshness Guarantee</span>
              </div>
              <div class="trust-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                <span>Secure Checkout via WhatsApp</span>
              </div>
              <div class="trust-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 3h15v13H1z"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
                <span>Cold-chain Protected Delivery</span>
              </div>
            </div>

            <!-- spec table -->
            <div class="specs">
              <div class="row"><span class="k">Origin</span><span>${esc(p.origin)}</span></div>
              <div class="row"><span class="k">Sweetness</span><span>${esc(p.brix)}</span></div>
              <div class="row"><span class="k">In Season</span><span>${esc(p.season)}</span></div>
              <div class="row"><span class="k">Pack</span><span>${esc(p.unit)}</span></div>
              <div class="row"><span class="k">Tasting</span>
                <span class="tasting-chips">${p.tasting.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- detail prose -->
        <div class="p-detail">
          <div class="detail-block">
            <h2>What is a ${esc(p.name)}?</h2>
            <p>${esc(p.desc)}</p>
          </div>
          <div class="detail-block">
            <h2>What does it taste like?</h2>
            <p>Sourced from ${esc(p.origin)} at a peak sweetness of ${esc(p.brix)}, this fruit features notes of ${esc(p.tasting.join(", "))}.</p>
          </div>
          <div class="detail-block">
            <h2>How to eat ${esc(p.name)}?</h2>
            <p>${esc(p.howToEat)}</p>
          </div>
          <div class="detail-block">
            <h2>How to store &amp; ripen?</h2>
            <p>${esc(p.storage)}</p>
          </div>
          <div class="detail-block">
            <h2>Why buy from House of Fruits?</h2>
            <p>${esc(p.story)}</p>
          </div>
        </div>

        <!-- related -->
        <section class="related">
          <h2>You may also like</h2>
          <div class="rel-grid">${related.map(relCard).join("")}</div>
        </section>
      </div>
    </main>

    <!-- FOOTER -->
    <footer class="site">
      <div class="container">
        <div class="brand serif" style="font-style:italic;">House of Fruits</div>
        <p>India&rsquo;s house of imported &amp; premium fruit. Air-flown weekly, cold-chain protected, delivered fresh to every major pincode across the country.</p>
        <div class="foot-bar">© 2026 House of Fruits. Imported &amp; premium fruit, delivered across India.</div>
      </div>
    </footer>

    <!-- CART DRAWER (shared markup) -->
    <div class="cart-overlay" id="cart-overlay" aria-hidden="true"></div>
    <aside class="cart-drawer" id="cart-drawer" aria-label="Shopping cart" role="dialog">
      <div class="cart-head">
        <h3>Your Selection</h3>
        <button class="cart-close" id="cart-close" aria-label="Close cart">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
            <line x1="6" y1="6" x2="18" y2="18" /><line x1="18" y1="6" x2="6" y2="18" />
          </svg>
        </button>
      </div>
      <div class="cart-body" id="cart-body"></div>
      <div class="cart-foot" id="cart-foot" hidden>
        <div class="cart-row"><span>Subtotal</span><span id="cart-sub">₹0</span></div>
        <div class="cart-row muted" style="color: var(--ink-2); font-size: 12px"><span>Delivery (calculated by pincode)</span><span>at checkout</span></div>
        <div class="cart-row total"><span>Total</span><span id="cart-total">₹0</span></div>
        <button class="wa-btn" id="wa-btn" type="button">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${WA_PATH}" /></svg>
          Place Order on WhatsApp
        </button>
        <a href="#" class="cart-link" id="checkout-link">Or checkout online →</a>
      </div>
    </aside>

    <!-- STICKY ADD TO CART BAR -->
    <div class="sticky-bar" id="sticky-bar">
      <div class="sticky-info">
        <span class="sticky-name">${esc(p.name)}</span>
        <span class="sticky-price">${inr(p.price)} / ${esc(p.unit)}</span>
      </div>
      <button class="btn btn-dark" id="sticky-add-btn" type="button" data-id="${p.id}">Add to Cart</button>
    </div>

    <!-- SHARED MODULES -->
    <script src="../catalog.js"></script>
    <script src="../store.js"></script>
    <script>
      // Gallery thumbnail switcher
      (function () {
        var hero = document.getElementById("hero-img");
        var thumbs = document.querySelectorAll(".p-thumb");
        thumbs.forEach(function (btn) {
          btn.addEventListener("click", function () {
            var src = btn.getAttribute("data-src");
            if (src && hero) {
              hero.style.opacity = "0";
              setTimeout(function () {
                hero.src = src;
                hero.style.opacity = "1";
              }, 180);
              thumbs.forEach(function (t) { t.classList.remove("active"); });
              btn.classList.add("active");
            }
          });
        });
      })();

      // quantity stepper + add-to-cart for this product
      (function () {
        var qty = 1;
        var n = document.getElementById("q-n");
        document.getElementById("q-inc").addEventListener("click", function () {
          qty++; n.textContent = qty;
        });
        document.getElementById("q-dec").addEventListener("click", function () {
          if (qty > 1) { qty--; n.textContent = qty; }
        });

        function addToCartFn() {
          window.HOF_CART.add(document.getElementById("add-btn").dataset.id, qty);
          window.HOF_CART.open();
          
          var addBtn = document.getElementById("add-btn");
          var orig = addBtn.textContent;
          addBtn.textContent = "✓ Added";
          addBtn.classList.add("added");
          setTimeout(function () {
            addBtn.textContent = orig;
            addBtn.classList.remove("added");
          }, 1600);
        }

        var addBtn = document.getElementById("add-btn");
        if (addBtn) addBtn.addEventListener("click", addToCartFn);
        
        var stickyBtn = document.getElementById("sticky-add-btn");
        if (stickyBtn) stickyBtn.addEventListener("click", addToCartFn);

        // Observer for sticky bar
        var observer = new IntersectionObserver(function(entries) {
          if (entries[0].isIntersecting) {
            document.getElementById("sticky-bar").classList.remove("visible");
          } else {
            document.getElementById("sticky-bar").classList.add("visible");
          }
        }, { threshold: 0 });
        observer.observe(addBtn);
      })();
    </script>
  </body>
</html>
`;
}

let count = 0;
for (const p of PRODUCTS) {
  const html = page(p);
  fs.writeFileSync(path.join(OUT_DIR, p.id + ".html"), html, "utf8");
  count++;
}
console.log("Generated " + count + " product pages into /product/");
