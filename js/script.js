
// =======================================================
// NHORJANENE BEAUTY - MAIN JAVASCRIPT
// HTML5 + CSS3 + Vanilla JavaScript
// =======================================================

// -------------------------------------------------------
// 1. BUSINESS INFORMATION
// -------------------------------------------------------

const STORE = {
  name: "Nhorjanene Beauty",
  email: "nhorjanenebeauty@gmail.com",
  phone: "09950533844",
  location: "Dahican, City of Mati, Davao Oriental, Philippines",

  socials: {
    facebook:
      "https://www.facebook.com/profile.php?id=61596061664172",

    instagram:
      "https://www.instagram.com/nhorjanenebeautyofficial?cplk=MXFrc3hwdjgxNWdsZw==",

    youtube:
      "https://youtube.com/@nhorjanenebeautyofficial?si=LrBTQoE51OFs2Hho",

    tiktok:
      "https://www.tiktok.com/@nhorjanenebeauty?_r=1&_t=ZS-9BEjH5aTkWM"
  }
};

// -------------------------------------------------------
// 2. PRODUCT CATALOG
//
// Each product appears only once.
// Every variant has a separate image filename.
// -------------------------------------------------------

const PRODUCTS = [
  {
    id: "foundation",
    name: "Foundation",
    category: "face",
    price: 499,
    image: "foundation.png",
    description:
      "Create a beautiful-looking base with a shade that complements your makeup style.",
    shades: [
      {
        name: "Porcelain",
        color: "#f3d8c8",
        file: "foundation-porcelain.png"
      },
      {
        name: "Light Beige",
        color: "#e8c5ab",
        file: "foundation-light-beige.png"
      },
      {
        name: "Natural Beige",
        color: "#d7a982",
        file: "foundation-natural-beige.png"
      },
      {
        name: "Honey",
        color: "#bb8559",
        file: "foundation-honey.png"
      },
      {
        name: "Rich Tan",
        color: "#8d583c",
        file: "foundation-rich-tan.png"
      }
    ]
  },

  {
    id: "concealer",
    name: "Concealer",
    category: "face",
    price: 199,
    image: "concealer.png",
    description:
      "Complete your face makeup routine with your preferred concealer shade.",
    shades: [
      {
        name: "Porcelain",
        color: "#f5daca",
        file: "concealer-porcelain.png"
      },
      {
        name: "Ivory",
        color: "#ead0b8",
        file: "concealer-ivory.png"
      },
      {
        name: "Natural Beige",
        color: "#d7ad89",
        file: "concealer-natural-beige.png"
      },
      {
        name: "Warm Honey",
        color: "#b98454",
        file: "concealer-warm-honey.png"
      },
      {
        name: "Deep Caramel",
        color: "#845236",
        file: "concealer-deep-caramel.png"
      }
    ]
  },

  {
    id: "powder",
    name: "Powder",
    category: "face",
    price: 249,
    image: "powder.png",
    description:
      "An everyday powder option to complete your makeup collection.",
    shades: []
  },

  {
    id: "blush",
    name: "Blush",
    category: "face",
    price: 279,
    image: "blush.png",
    description:
      "Add a beautiful touch of color to your cheeks with your favorite blush shade.",
    shades: [
      {
        name: "Soft Petal",
        color: "#e8adb6",
        file: "blush-soft-petal.png"
      },
      {
        name: "Peach Bloom",
        color: "#efad96",
        file: "blush-peach-bloom.png"
      },
      {
        name: "Rosy Glow",
        color: "#d77d94",
        file: "blush-rosy-glow.png"
      },
      {
        name: "Mauve Kiss",
        color: "#a66c84",
        file: "blush-mauve-kiss.png"
      },
      {
        name: "Berry Flush",
        color: "#9e4764",
        file: "blush-berry-flush.png"
      }
    ]
  },

  {
    id: "bronzer-palette",
    name: "Bronzer Palette",
    category: "face",
    price: 289,
    image: "bronzer-palette.png",
    description:
      "Add warmth and dimension to your favorite makeup looks.",
    shades: []
  },

  {
    id: "highlighter",
    name: "Highlighter",
    category: "face",
    price: 229,
    image: "highlighter.png",
    description:
      "A lovely addition to your collection for glow-inspired makeup looks.",
    shades: []
  },

  {
    id: "eyeshadow-palette",
    name: "Eyeshadow Palette",
    category: "eyes",
    price: 349,
    image: "eyeshadow-palette.png",
    description:
      "Create beautiful eye makeup looks with a versatile eyeshadow palette.",
    shades: []
  },

  {
    id: "liquid-eyeliner",
    name: "Liquid Eyeliner",
    category: "eyes",
    price: 159,
    image: "liquid-eyeliner.png",
    description:
      "Define your eye makeup look with a liquid eyeliner.",
    shades: []
  },

  {
    id: "mascara",
    name: "Mascara",
    category: "eyes",
    price: 189,
    image: "mascara.png",
    description:
      "Complete your eye makeup routine with an everyday mascara.",
    shades: []
  },

  {
    id: "brow-pencil",
    name: "Brow Pencil",
    category: "eyes",
    price: 139,
    image: "brow-pencil.png",
    description:
      "Shape and define your brow look with a convenient brow pencil.",
    shades: []
  },

  {
    id: "lipstick",
    name: "Lipstick",
    category: "lips",
    price: 169,
    image: "lipstick.png",
    description:
      "Discover your signature lip color with beautiful everyday and statement shades.",
    shades: [
      {
        name: "Rose Nude",
        color: "#ad6573",
        file: "lipstick-rose-nude.png"
      },
      {
        name: "Bare Blush",
        color: "#d39a9d",
        file: "lipstick-bare-blush.png"
      },
      {
        name: "Peach Kiss",
        color: "#e69c85",
        file: "lipstick-peach-kiss.png"
      },
      {
        name: "Pink Mocha",
        color: "#a8797c",
        file: "lipstick-pink-mocha.png"
      },
      {
        name: "Berry Desire",
        color: "#853550",
        file: "lipstick-berry-desire.png"
      },
      {
        name: "Ruby Luxe",
        color: "#b92243",
        file: "lipstick-ruby-luxe.png"
      }
    ]
  },

  {
    id: "lip-gloss",
    name: "Lip Gloss",
    category: "lips",
    price: 199,
    image: "lip-gloss.png",
    description:
      "Complete your lip look with a beautiful gloss shade.",
    shades: [
      {
        name: "Clear Shine",
        color: "#f4e1e3",
        file: "lip-gloss-clear-shine.png"
      },
      {
        name: "Baby Pink",
        color: "#efbbd2",
        file: "lip-gloss-baby-pink.png"
      },
      {
        name: "Peach Glow",
        color: "#e9ab96",
        file: "lip-gloss-peach-glow.png"
      },
      {
        name: "Rosy Nude",
        color: "#bc7c84",
        file: "lip-gloss-rosy-nude.png"
      },
      {
        name: "Cherry Red",
        color: "#be4050",
        file: "lip-gloss-cherry-red.png"
      }
    ]
  },

  {
    id: "setting-spray",
    name: "Setting Spray",
    category: "essentials",
    price: 359,
    image: "setting-spray.png",
    description:
      "A useful finishing addition to your beauty routine.",
    shades: []
  },

  {
    id: "pouches",
    name: "Pouches",
    category: "essentials",
    price: 399,
    image: "pouches.png",
    description:
      "Keep your favorite beauty essentials organized in a stylish makeup pouch.",
    shades: [
      {
        name: "Blush Pink",
        color: "#efbdc7",
        file: "pouch-blush-pink.png"
      },
      {
        name: "Rose Pink",
        color: "#ce879b",
        file: "pouch-rose-pink.png"
      },
      {
        name: "Nude Beige",
        color: "#d9c1af",
        file: "pouch-nude-beige.png"
      },
      {
        name: "Mauve Pink",
        color: "#a98096",
        file: "pouch-mauve-pink.png"
      },
      {
        name: "Champagne Gold",
        color: "#dec9a7",
        file: "pouch-champagne-gold.png"
      }
    ]
  },

  {
    id: "makeup-brushes",
    name: "Brushes",
    category: "essentials",
    price: 159,
    image: "makeup-brushes.png",
    description:
      "Choose your preferred makeup brush for your beauty collection.",
    shades: [
      {
        name: "Brush 1",
        color: "#d3a18d",
        file: "makeup-brushes-brush-1.png"
      },
      {
        name: "Brush 2",
        color: "#bd8294",
        file: "makeup-brushes-brush-2.png"
      }
    ]
  },

  {
    id: "eyelash-curler",
    name: "Eyelash Curler",
    category: "essentials",
    price: 150,
    image: "eyelash-curler.png",
    description:
      "A handy beauty accessory for your daily makeup routine.",
    shades: []
  },

  {
    id: "beauty-sponges",
    name: "Beauty Sponges",
    category: "essentials",
    price: 150,
    image: "beauty-sponges.png",
    description:
      "A practical tool for applying and blending your makeup.",
    shades: []
  },

  {
    id: "powder-puffs",
    name: "Powder Puffs",
    category: "essentials",
    price: 150,
    image: "powder-puffs.png",
    description:
      "A useful beauty accessory for your powder application routine.",
    shades: []
  }
];

// -------------------------------------------------------
// 3. GLOBAL STATE
// -------------------------------------------------------

const CART_KEY = "nhorjanene_beauty_cart_v1";

let cart = loadCart();

const selectedVariants = {};

let activeCategory = "all";
let searchTerm = "";
let sortMode = "default";
let toastTimer;

// -------------------------------------------------------
// 4. HELPERS
// -------------------------------------------------------

const peso = amount =>
  new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 0
  }).format(amount);

function getProduct(id) {
  return PRODUCTS.find(product => product.id === id);
}

function getCategoryName(category) {
  const names = {
    face: "Face Makeup",
    eyes: "Eye Makeup",
    lips: "Lip Products",
    essentials: "Makeup Essentials"
  };

  return names[category] || category;
}

function getVariants(product) {
  return product.shades || [];
}

function getSelectedIndex(product) {
  const max = getVariants(product).length - 1;
  const stored = selectedVariants[product.id] || 0;

  return Math.max(0, Math.min(max, stored));
}

function getSelectedShade(product) {
  const variants = getVariants(product);

  if (!variants.length) return null;

  return variants[getSelectedIndex(product)];
}

function imagePath(product, shade = null) {
  const filename = shade ? shade.file : product.image;

  return "images/" + filename;
}

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY));

    if (!Array.isArray(saved)) return [];

    return saved.filter(item =>
      item &&
      typeof item.productId === "string" &&
      typeof item.quantity === "number" &&
      item.quantity > 0 &&
      item.quantity <= 100 &&
      PRODUCTS.some(p => p.id === item.productId)
    );
  } catch (error) {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch (error) {
    console.warn("Unable to save the shopping cart.", error);
  }

  updateCartCount();
}

function cartKey(productId, shadeName) {
  return productId + "::" + (shadeName || "default");
}

function cartQuantity() {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function cartSubtotal() {
  return cart.reduce((total, item) => {
    const product = getProduct(item.productId);

    return total + (product ? product.price * item.quantity : 0);
  }, 0);
}

function updateCartCount() {
  const count = document.getElementById("cart-count");

  if (count) count.textContent = cartQuantity();
}

function showToast(message) {
  const toast = document.getElementById("toast");

  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("visible");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("visible");
  }, 2600);
}

// -------------------------------------------------------
// 5. IMAGE FALLBACK
//
// When actual images are unavailable, create an SVG
// illustration so image areas are never broken.
//
// These illustrations are NOT actual product photos.
// Replace them with real images in the images folder.
// -------------------------------------------------------

function escapeSVG(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&apos;"
  })[char]);
}

function placeholderImage(product, shade = null) {
  const color = shade?.color || "#d69cad";
  const title = escapeSVG(product.name);
  const shadeLabel = escapeSVG(shade?.name || "Beauty Essential");

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg"
         width="650" height="720" viewBox="0 0 650 720">
      <defs>
        <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
          <stop stop-color="#fff7f7"/>
          <stop offset="1" stop-color="#f5dce1"/>
        </linearGradient>
        <linearGradient id="product" x1="0" y1="0" x2="1" y2="1">
          <stop stop-color="#ffffff"/>
          <stop offset=".55" stop-color="${color}"/>
          <stop offset="1" stop-color="#a66f7e"/>
        </linearGradient>
      </defs>

      <rect width="650" height="720" fill="url(#bg)"/>

      <circle cx="325" cy="312" r="225"
              fill="${color}" opacity=".20"/>

      <ellipse cx="325" cy="575" rx="142" ry="20"
               fill="#ab7c8b" opacity=".18"/>

      <rect x="235" y="220" width="180" height="330"
            rx="28" fill="url(#product)"
            stroke="#ffffff" stroke-width="5"/>

      <rect x="260" y="165" width="130" height="85"
            rx="12" fill="#aa7685"/>

      <rect x="277" y="143" width="96" height="35"
            rx="8" fill="#d4a4af"/>

      <rect x="258" y="325" width="134" height="145"
            rx="5" fill="#fffaf8" opacity=".88"/>

      <text x="325" y="365"
            text-anchor="middle"
            font-family="Georgia"
            font-size="19" fill="#8c3654">
        NHORJANENE
      </text>

      <text x="325" y="391"
            text-anchor="middle"
            font-family="Arial"
            letter-spacing="5"
            font-size="11" fill="#9e7180">
        BEAUTY
      </text>

      <text x="325" y="430"
            text-anchor="middle"
            font-family="Georgia"
            font-size="17" fill="#8c3654">
        ${title}
      </text>

      <text x="325" y="640"
            text-anchor="middle"
            font-family="Georgia"
            font-size="28" fill="#8c3654">
        ${shadeLabel}
      </text>

      <text x="325" y="680"
            text-anchor="middle"
            font-family="Arial"
            font-size="12" fill="#a17b86">
        TEMPORARY PRODUCT ILLUSTRATION
      </text>
    </svg>
  `;

  return "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(svg);
}

function setProductImage(img, product, shade = null) {
  const src = imagePath(product, shade);

  img.alt = product.name +
    (shade ? " - " + shade.name : "");

  // The actual image is attempted first.
  img.onerror = function () {
    img.onerror = null;
    img.src = placeholderImage(product, shade);
  };

  img.src = src;
}

// -------------------------------------------------------
// 6. SHARED NAVIGATION + FOOTER
// -------------------------------------------------------

function socialLinks() {
  const labels = {
    facebook: "Facebook",
    instagram: "Instagram",
    youtube: "YouTube",
    tiktok: "TikTok"
  };

  const icons = {
    facebook: "fa-brands fa-facebook",
    instagram: "fa-brands fa-instagram",
    youtube: "fa-brands fa-youtube",
    tiktok: "fa-brands fa-tiktok"
  };

  return Object.entries(STORE.socials)
    .map(([key, url]) => `
      <a href="${url}" target="_blank"
         rel="noopener noreferrer"
         class="social-${key}">
        <i class="${icons[key]}" aria-hidden="true"></i>
        <span>${labels[key]}</span>
      </a>
    `)
    .join("");
}

function renderHeader() {
  const target = document.getElementById("site-header");

  if (!target) return;

  const page = document.body.dataset.page;

  const nav = [
    ["home", "Home", "index.html"],
    ["about", "About Us", "about.html"],
    ["services", "Services", "services.html"],
    ["products", "Products", "products.html"],
    ["contact", "Contact Us", "contact.html"]
  ];

  target.innerHTML = `
    <div class="announcement-bar">
      DISCOVER YOUR BEAUTY, YOUR WAY ✦ NHORJANENE BEAUTY
    </div>

    <header class="site-header">
      <div class="container navbar">

        <a href="index.html" class="brand"
           aria-label="Nhorjanene Beauty Home">
          <span class="brand-main">Nhorjanene</span>
          <span class="brand-sub">BEAUTY</span>
        </a>

        <nav class="nav-links" id="nav-links"
             aria-label="Main navigation">
          ${nav.map(([id, label, url]) => `
            <a href="${url}"
               class="${page === id ? "active" : ""}"
               ${page === id ? 'aria-current="page"' : ""}>
              ${label}
            </a>
          `).join("")}
        </nav>

        <div class="nav-actions">
          <a
            href="products.html#catalog-search"
            class="icon-button"
            aria-label="Search products"
            title="Search products"
          >⌕</a>

          <button
            type="button"
            class="icon-button"
            id="open-cart"
            aria-label="Open shopping cart"
            title="Shopping cart"
          >
            ♡
            <span class="cart-count" id="cart-count">0</span>
          </button>

          <button
            type="button"
            class="icon-button menu-toggle"
            id="menu-toggle"
            aria-label="Toggle menu"
            aria-expanded="false"
          >☰</button>
        </div>
      </div>
    </header>
  `;

  document.getElementById("menu-toggle")
    .addEventListener("click", () => {
      const menu = document.getElementById("nav-links");
      const button = document.getElementById("menu-toggle");

      const open = menu.classList.toggle("open");
      button.setAttribute("aria-expanded", String(open));
    });

  document.getElementById("open-cart")
    .addEventListener("click", openCart);

  updateCartCount();
}

function renderFooter() {
  const target = document.getElementById("site-footer");

  if (!target) return;

  target.innerHTML = `
    <footer class="site-footer">
      <div class="container">

        <div class="footer-grid">
          <div>
            <a href="index.html" class="brand">
              <span class="brand-main">Nhorjanene</span>
              <span class="brand-sub">BEAUTY</span>
            </a>

            <p class="footer-description">
              Celebrating confidence, individuality, and
              self-expression through accessible beauty.
            </p>
          </div>

          <div class="footer-column">
            <h3>Quick Links</h3>
            <a href="index.html">Home</a>
            <a href="about.html">About Us</a>
            <a href="services.html">Services</a>
            <a href="products.html">Products</a>
            <a href="contact.html">Contact Us</a>
          </div>

          <div class="footer-column">
            <h3>Shop Beauty</h3>
            <a href="products.html?category=face">Face Makeup</a>
            <a href="products.html?category=eyes">Eye Makeup</a>
            <a href="products.html?category=lips">Lip Products</a>
            <a href="products.html?category=essentials">
              Beauty Essentials
            </a>
          </div>

          <div class="footer-column">
            <h3>Contact & Connect</h3>

            <a href="mailto:${STORE.email}">${STORE.email}</a>
            <a href="tel:+639950533844">${STORE.phone}</a>

            <p>${STORE.location}</p>

            ${Object.entries(STORE.socials).map(([name, url]) => `
              <a href="${url}" target="_blank"
                 rel="noopener noreferrer">
                ${name.charAt(0).toUpperCase() + name.slice(1)}
              </a>
            `).join("")}
          </div>
        </div>

        <div class="footer-bottom">
          <p>
            © ${new Date().getFullYear()} Nhorjanene Beauty.
            All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  `;
}

// -------------------------------------------------------
// 7. OVERLAY SHELLS
// -------------------------------------------------------

function createOverlay(id, panelClass = "") {
  const overlay = document.createElement("div");

  overlay.className = "overlay";
  overlay.id = id;
  overlay.hidden = true;

  overlay.innerHTML = `
    <div class="overlay-backdrop"
         data-close-overlay></div>
    <div class="overlay-panel ${panelClass}"
         role="dialog"
         aria-modal="true"></div>
  `;

  overlay.addEventListener("click", event => {
    if (event.target.closest("[data-close-overlay]")) {
      closeOverlay(id);
    }
  });

  document.body.appendChild(overlay);

  return overlay;
}

function openOverlay(id) {
  const overlay = document.getElementById(id);

  if (!overlay) return;

  // Only one modal is displayed at a time.
  document.querySelectorAll(".overlay").forEach(item => {
    item.hidden = true;
  });

  overlay.hidden = false;

  document.body.classList.add("no-scroll");

  overlay.querySelector(".close-panel")?.focus();
}

function closeOverlay(id) {
  const overlay = document.getElementById(id);

  if (!overlay) return;

  overlay.hidden = true;

  const stillOpen = [...document.querySelectorAll(".overlay")]
    .some(item => !item.hidden);

  if (!stillOpen) {
    document.body.classList.remove("no-scroll");
  }
}

function createGlobalUI() {
  createOverlay("cart-overlay", "drawer");
  createOverlay("detail-overlay");
  createOverlay("checkout-overlay");

  const toast = document.createElement("div");

  toast.id = "toast";
  toast.className = "toast";
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");

  document.body.appendChild(toast);

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      document.querySelectorAll(".overlay").forEach(item => {
        if (!item.hidden) closeOverlay(item.id);
      });
    }
  });
}

// -------------------------------------------------------
// 8. INTERACTIVE PRODUCT CARD
// -------------------------------------------------------

function createProductCard(product) {
  const article = document.createElement("article");

  article.className = "product-card";
  article.dataset.productId = product.id;

  const hasShades = product.shades.length > 0;

  article.innerHTML = `
    <div class="product-photo">
      <img class="variant-image" alt="" loading="lazy">

      ${hasShades ? `
        <button
          class="photo-arrow prev"
          type="button"
          aria-label="Previous shade"
          data-variant-step="-1"
        >‹</button>

        <button
          class="photo-arrow next"
          type="button"
          aria-label="Next shade"
          data-variant-step="1"
        >›</button>
      ` : ""}
    </div>

    <div class="product-body">
      <span class="product-category">
        ${getCategoryName(product.category)}
      </span>

      <h3 class="product-title">${product.name}</h3>

      <div class="product-price">${peso(product.price)}</div>

      ${hasShades ? `
        <div class="shade-label">
          Selected:
          <span class="shade-name"></span>
        </div>

        <div class="shade-options"
             aria-label="${product.name} shade options">
          ${product.shades.map((shade, index) => `
            <button
              type="button"
              class="shade-chip"
              data-shade-index="${index}"
              title="${shade.name}"
              aria-label="Select ${shade.name}"
              aria-pressed="false"
              style="background-color: ${shade.color}"
            ></button>
          `).join("")}
        </div>
      ` : `
        <div class="shade-label">Beauty Essential</div>
      `}

      <div class="product-actions">
        <button class="add-cart-btn" type="button">
          Add to Cart
        </button>

        <button class="details-btn" type="button">
          View Details
        </button>
      </div>
    </div>
  `;

  // The card's selection remains synced with gallery controls.
  setupVariantControls(article, product);

  article.querySelector(".add-cart-btn")
    .addEventListener("click", () => {
      addToCart(product.id);
    });

  article.querySelector(".details-btn")
    .addEventListener("click", () => {
      openProductDetails(product.id);
    });

  return article;
}

// -------------------------------------------------------
// 9. SHADE SELECTION + SWIPE GALLERY
//
// Changes the actual image src, selected shade name,
// and active shade button.
//
// Works with:
// - Shade clicks
// - Left/right arrow buttons
// - Mobile finger swipes
// -------------------------------------------------------

function setupVariantControls(container, product) {
  const variants = getVariants(product);
  const img = container.querySelector(".variant-image");
  const shadeName = container.querySelector(".shade-name");
  const chips = container.querySelectorAll(".shade-chip");
  const photo = container.querySelector(".product-photo");

  function updateDisplay() {
    const index = getSelectedIndex(product);

    const shade = variants.length
      ? variants[index]
      : null;

    setProductImage(img, product, shade);

    if (shadeName) {
      shadeName.textContent = shade ? shade.name : "";
    }

    chips.forEach((chip, chipIndex) => {
      const selected = chipIndex === index;

      chip.classList.toggle("selected", selected);

      chip.setAttribute(
        "aria-pressed",
        String(selected)
      );
    });
  }

  function chooseShade(index) {
    if (!variants.length) return;

    const total = variants.length;

    selectedVariants[product.id] =
      ((index % total) + total) % total;

    // Update all cards and open details for the same product.
    document
      .querySelectorAll(
        `[data-product-id="${product.id}"]`
      )
      .forEach(element => {
        if (typeof element.refreshVariant === "function") {
          element.refreshVariant();
        }
      });
  }

  // Attach a refresh function to this particular card.
  container.refreshVariant = updateDisplay;

  // Clickable shade circles.
  chips.forEach(chip => {
    chip.addEventListener("click", () => {
      chooseShade(Number(chip.dataset.shadeIndex));
    });
  });

  // Desktop and mobile arrow controls.
  container.querySelectorAll("[data-variant-step]")
    .forEach(button => {
      button.addEventListener("click", () => {
        chooseShade(
          getSelectedIndex(product) +
          Number(button.dataset.variantStep)
        );
      });
    });

  // Touch gesture detection for phones and tablets.
  let touchStartX = null;
  let touchStartY = null;

  photo.addEventListener("touchstart", event => {
    if (!variants.length) return;

    const touch = event.changedTouches[0];

    touchStartX = touch.clientX;
    touchStartY = touch.clientY;
  }, { passive: true });

  photo.addEventListener("touchend", event => {
    if (
      !variants.length ||
      touchStartX === null ||
      touchStartY === null
    ) return;

    const touch = event.changedTouches[0];

    const deltaX = touch.clientX - touchStartX;
    const deltaY = touch.clientY - touchStartY;

    // Only react to horizontal gestures.
    // Vertical scrolling remains natural.
    if (
      Math.abs(deltaX) > 40 &&
      Math.abs(deltaX) > Math.abs(deltaY)
    ) {
      const direction = deltaX < 0 ? 1 : -1;

      chooseShade(getSelectedIndex(product) + direction);
    }

    touchStartX = null;
    touchStartY = null;
  }, { passive: true });

  updateDisplay();
}

// -------------------------------------------------------
// 10. FEATURED PRODUCTS - HOME PAGE
// -------------------------------------------------------

function renderFeaturedProducts() {
  const container = document.getElementById("featured-products");

  if (!container) return;

  const featuredIds = [
    "foundation",
    "blush",
    "lipstick",
    "lip-gloss"
  ];

  featuredIds.forEach(id => {
    const product = getProduct(id);

    if (product) {
      container.appendChild(createProductCard(product));
    }
  });
}

// -------------------------------------------------------
// 11. PRODUCTS PAGE SEARCH / FILTER / SORT
// -------------------------------------------------------

function renderCatalog() {
  const container = document.getElementById("all-products");

  if (!container) return;

  let filtered = PRODUCTS.filter(product => {
    const matchesCategory =
      activeCategory === "all" ||
      product.category === activeCategory;

    const searchableText = [
      product.name,
      product.category,
      getCategoryName(product.category),
      ...product.shades.map(shade => shade.name)
    ].join(" ").toLowerCase();

    const matchesSearch =
      searchableText.includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  if (sortMode === "price-low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortMode === "price-high") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortMode === "name") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }

  container.replaceChildren();

  filtered.forEach(product => {
    container.appendChild(createProductCard(product));
  });

  const count = document.getElementById("product-count");

  if (count) {
    count.textContent =
      filtered.length +
      (filtered.length === 1 ? " product" : " products");
  }

  const empty = document.getElementById("no-products");

  if (empty) empty.hidden = filtered.length !== 0;
}

function initializeCatalog() {
  const catalog = document.getElementById("all-products");

  if (!catalog) return;

  const searchInput = document.getElementById("catalog-search");
  const sortSelect = document.getElementById("sort-products");
  const filters = document.querySelectorAll(".filter-btn");

  const urlParams = new URLSearchParams(window.location.search);
  const requestedCategory = urlParams.get("category");

  const allowed = [
    "all",
    "face",
    "eyes",
    "lips",
    "essentials"
  ];

  if (allowed.includes(requestedCategory)) {
    activeCategory = requestedCategory;
  }

  function syncFilterButtons() {
    filters.forEach(button => {
      const active = button.dataset.category === activeCategory;

      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  filters.forEach(button => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;

      syncFilterButtons();
      renderCatalog();
    });
  });

  searchInput.addEventListener("input", event => {
    searchTerm = event.target.value.trim();

    renderCatalog();
  });

  sortSelect.addEventListener("change", event => {
    sortMode = event.target.value;

    renderCatalog();
  });

  const clearButton = document.getElementById("clear-filters");

  clearButton?.addEventListener("click", () => {
    activeCategory = "all";
    searchTerm = "";
    sortMode = "default";

    searchInput.value = "";
    sortSelect.value = "default";

    syncFilterButtons();
    renderCatalog();
  });

  syncFilterButtons();
  renderCatalog();

  if (window.location.hash === "#catalog-search") {
    setTimeout(() => searchInput.focus(), 100);
  }
}

// -------------------------------------------------------
// 12. PRODUCT DETAILS MODAL
// -------------------------------------------------------

function openProductDetails(productId) {
  const product = getProduct(productId);

  if (!product) return;

  const overlay = document.getElementById("detail-overlay");
  const panel = overlay.querySelector(".overlay-panel");

  const hasShades = product.shades.length > 0;

  panel.dataset.productId = product.id;

  panel.innerHTML = `
    <div class="panel-header">
      <span class="eyebrow">PRODUCT DETAILS</span>

      <button class="close-panel"
              type="button"
              data-close-overlay
              aria-label="Close details">×</button>
    </div>

    <div class="detail-grid">
      <div class="product-photo">
        <img class="variant-image" alt="">

        ${hasShades ? `
          <button
            class="photo-arrow prev"
            type="button"
            data-variant-step="-1"
            aria-label="Previous shade"
          >‹</button>

          <button
            class="photo-arrow next"
            type="button"
            data-variant-step="1"
            aria-label="Next shade"
          >›</button>
        ` : ""}
      </div>

      <div class="detail-info">
        <span class="product-category">
          ${getCategoryName(product.category)}
        </span>

        <h2>${product.name}</h2>

        <div class="product-price">${peso(product.price)}</div>

        <p class="detail-description">
          ${product.description}
        </p>

        ${hasShades ? `
          <p class="shade-label">
            Selected Shade / Option:
            <span class="shade-name"></span>
          </p>

          <div class="shade-options">
            ${product.shades.map((shade, index) => `
              <button
                class="shade-chip"
                type="button"
                data-shade-index="${index}"
                title="${shade.name}"
                aria-label="Select ${shade.name}"
                aria-pressed="false"
                style="background-color:${shade.color}"
              ></button>
            `).join("")}
          </div>

          <p class="checkout-note">
            Swipe the image or use the arrows to explore
            all available options.
          </p>
        ` : ""}

        <div class="product-actions">
          <button class="add-cart-btn" type="button">
            Add to Cart — ${peso(product.price)}
          </button>
        </div>
      </div>
    </div>
  `;

  setupVariantControls(panel, product);

  panel.querySelector(".add-cart-btn")
    .addEventListener("click", () => {
      addToCart(product.id);
    });

  openOverlay("detail-overlay");
}

// -------------------------------------------------------
// 13. SHOPPING CART FUNCTIONS
// -------------------------------------------------------

function addToCart(productId) {
  const product = getProduct(productId);

  if (!product) return;

  const shade = getSelectedShade(product);
  const shadeName = shade ? shade.name : null;

  const key = cartKey(productId, shadeName);

  const existingItem = cart.find(item =>
    cartKey(item.productId, item.shadeName) === key
  );

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      productId,
      shadeName,
      quantity: 1
    });
  }

  saveCart();

  showToast(
    product.name +
    (shadeName ? " (" + shadeName + ")" : "") +
    " added to cart!"
  );

  if (!document.getElementById("cart-overlay").hidden) {
    renderCart();
  }
}

function removeFromCart(productId, shadeName) {
  const key = cartKey(productId, shadeName);

  cart = cart.filter(item =>
    cartKey(item.productId, item.shadeName) !== key
  );

  saveCart();
  renderCart();
}

function updateCartQuantity(productId, shadeName, change) {
  const key = cartKey(productId, shadeName);

  const item = cart.find(entry =>
    cartKey(entry.productId, entry.shadeName) === key
  );

  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    removeFromCart(productId, shadeName);
    return;
  }

  item.quantity = Math.min(item.quantity, 100);

  saveCart();
  renderCart();
}

function getCartShade(product, shadeName) {
  return product.shades.find(
    shade => shade.name === shadeName
  ) || null;
}

function renderCart() {
  const overlay = document.getElementById("cart-overlay");
  const panel = overlay.querySelector(".overlay-panel");

  if (!cart.length) {
    panel.innerHTML = `
      <div class="panel-header">
        <h2>Your Beauty Bag</h2>

        <button class="close-panel"
                type="button"
                data-close-overlay
                aria-label="Close cart">×</button>
      </div>

      <div class="empty-cart">
        <div class="empty-symbol">♡</div>
        <h3>Your bag is waiting for a little beauty.</h3>
        <p>Explore our collection and discover your favorites.</p>

        <a href="products.html" class="btn btn-primary">
          Start Shopping
        </a>
      </div>
    `;

    return;
  }

  panel.innerHTML = `
    <div class="panel-header">
      <h2>Your Beauty Bag (${cartQuantity()})</h2>

      <button class="close-panel"
              type="button"
              data-close-overlay
              aria-label="Close cart">×</button>
    </div>

    <div class="cart-items"></div>

    <div class="cart-summary">
      <div class="summary-row">
        <span>Subtotal</span>
        <strong>${peso(cartSubtotal())}</strong>
      </div>

      <div class="summary-row">
        <span>Delivery Fee</span>
        <span>To be confirmed</span>
      </div>

      <div class="summary-row total">
        <span>Products Total</span>
        <span>${peso(cartSubtotal())}</span>
      </div>

      <button type="button"
              id="proceed-checkout"
              class="btn btn-primary full-width">
        Proceed to Checkout
      </button>

      <button type="button"
              id="continue-shopping"
              class="btn btn-outline full-width"
              style="margin-top:10px">
        Continue Shopping
      </button>
    </div>
  `;

  const itemContainer = panel.querySelector(".cart-items");

  cart.forEach(item => {
    const product = getProduct(item.productId);

    if (!product) return;

    const shade = getCartShade(product, item.shadeName);

    const row = document.createElement("div");
    row.className = "cart-item";

    row.innerHTML = `
      <img alt="" class="cart-product-image">

      <div>
        <h3>${product.name}</h3>

        <p>
          ${shade ? "Shade: " + shade.name : "Standard Option"}
        </p>

        <p class="cart-price">
          ${peso(product.price)} each
        </p>

        <div class="quantity-controls">
          <button type="button"
                  class="decrease-quantity"
                  aria-label="Decrease quantity">−</button>

          <strong>${item.quantity}</strong>

          <button type="button"
                  class="increase-quantity"
                  aria-label="Increase quantity">+</button>

          <button type="button"
                  class="remove-item">
            Remove
          </button>
        </div>
      </div>
    `;

    setProductImage(
      row.querySelector(".cart-product-image"),
      product,
      shade
    );

    row.querySelector(".decrease-quantity")
      .addEventListener("click", () => {
        updateCartQuantity(
          item.productId,
          item.shadeName,
          -1
        );
      });

    row.querySelector(".increase-quantity")
      .addEventListener("click", () => {
        updateCartQuantity(
          item.productId,
          item.shadeName,
          1
        );
      });

    row.querySelector(".remove-item")
      .addEventListener("click", () => {
        removeFromCart(
          item.productId,
          item.shadeName
        );
      });

    itemContainer.appendChild(row);
  });

  panel.querySelector("#proceed-checkout")
    .addEventListener("click", openCheckout);

  panel.querySelector("#continue-shopping")
    .addEventListener("click", () => {
      closeOverlay("cart-overlay");
    });
}

function openCart() {
  renderCart();
  openOverlay("cart-overlay");
}

// -------------------------------------------------------
// 14. CHECKOUT INTERFACE
//
// This is a front-end order request checkout.
// It does not process payments or store orders online.
//
// The customer fills out the form and their email
// application opens with an order request prepared.
// -------------------------------------------------------

function openCheckout() {
  if (!cart.length) {
    openCart();
    return;
  }

  const overlay = document.getElementById("checkout-overlay");
  const panel = overlay.querySelector(".overlay-panel");

  const orderLines = cart.map(item => {
    const product = getProduct(item.productId);

    return {
      text:
        product.name +
        (item.shadeName ? " - " + item.shadeName : "") +
        " × " + item.quantity,
      total: product.price * item.quantity
    };
  });

  panel.innerHTML = `
    <div class="panel-header">
      <h2>Checkout</h2>

      <button class="close-panel"
              type="button"
              data-close-overlay
              aria-label="Close checkout">×</button>
    </div>

    <div class="checkout-grid">

      <form id="checkout-form">
        <span class="eyebrow">CUSTOMER INFORMATION</span>

        <div class="form-group">
          <label for="checkout-name">Full Name *</label>
          <input
            id="checkout-name"
            name="name"
            type="text"
            autocomplete="name"
            required
          >
        </div>

        <div class="form-group">
          <label for="checkout-email">Email Address *</label>
          <input
            id="checkout-email"
            name="email"
            type="email"
            autocomplete="email"
            required
          >
        </div>

        <div class="form-group">
          <label for="checkout-phone">Phone Number *</label>
          <input
            id="checkout-phone"
            name="phone"
            type="tel"
            autocomplete="tel"
            required
          >
        </div>

        <div class="form-group">
          <label for="checkout-address">Delivery Address *</label>
          <textarea
            id="checkout-address"
            name="address"
            rows="3"
            autocomplete="street-address"
            required
          ></textarea>
        </div>

        <div class="form-group">
          <label for="checkout-notes">
            Additional Notes (Optional)
          </label>
          <textarea
            id="checkout-notes"
            name="notes"
            rows="3"
          ></textarea>
        </div>

        <button
          type="submit"
          class="btn btn-primary full-width"
        >
          Prepare Email Order Request
        </button>

        <p class="form-note">
          No payment will be charged here. Your email app
          will open with your order details. Send the email
          to request order confirmation and delivery costs.
        </p>
      </form>

      <aside class="checkout-summary">
        <h3>Order Summary</h3>

        ${orderLines.map(line => `
          <div class="checkout-line">
            <span>${line.text}</span>
            <strong>${peso(line.total)}</strong>
          </div>
        `).join("")}

        <hr style="border:0;border-top:1px solid #efd5dc;
                   margin:20px 0">

        <div class="summary-row">
          <span>Products Subtotal</span>
          <strong>${peso(cartSubtotal())}</strong>
        </div>

        <div class="summary-row">
          <span>Shipping</span>
          <span>To be confirmed</span>
        </div>

        <div class="summary-row total">
          <span>Products Total</span>
          <strong>${peso(cartSubtotal())}</strong>
        </div>

        <p class="checkout-note">
          Your final order total and delivery arrangements
          must be confirmed by Nhorjanene Beauty.
        </p>
      </aside>

    </div>
  `;

  panel.querySelector("#checkout-form")
    .addEventListener("submit", submitCheckout);

  openOverlay("checkout-overlay");
}

function submitCheckout(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const data = new FormData(form);

  const customer = {
    name: String(data.get("name") || "").trim(),
    email: String(data.get("email") || "").trim(),
    phone: String(data.get("phone") || "").trim(),
    address: String(data.get("address") || "").trim(),
    notes: String(data.get("notes") || "").trim()
  };

  const items = cart.map(item => {
    const product = getProduct(item.productId);

    return (
      product.name +
      (item.shadeName ? " - " + item.shadeName : "") +
      " | Quantity: " + item.quantity +
      " | Unit Price: " + peso(product.price) +
      " | Line Total: " +
      peso(product.price * item.quantity)
    );
  });

  const body = [
    "NHORJANENE BEAUTY - ORDER REQUEST",
    "",
    "CUSTOMER INFORMATION",
    "Name: " + customer.name,
    "Email: " + customer.email,
    "Phone: " + customer.phone,
    "Delivery Address: " + customer.address,
    "",
    "ORDER ITEMS",
    ...items,
    "",
    "PRODUCTS SUBTOTAL: " + peso(cartSubtotal()),
    "DELIVERY FEE: To be confirmed",
    "",
    "ADDITIONAL NOTES",
    customer.notes || "None",
    "",
    "Please confirm availability, delivery charges,",
    "payment instructions, and the final total."
  ].join("\n");

  const subject = "New Order Request - " + customer.name;

  const mailto =
    "mailto:" + STORE.email +
    "?subject=" + encodeURIComponent(subject) +
    "&body=" + encodeURIComponent(body);

  // Email sending is completed by the customer
  // in their own email application.
  window.location.href = mailto;

  showToast(
    "Your email app should open. Please send the order request."
  );

  // Do not clear the cart automatically.
  // Opening a mailto link does not prove the order was sent.
}

// -------------------------------------------------------
// 15. CONTACT FORM
// -------------------------------------------------------

function initializeContactForm() {
  const form = document.getElementById("contact-form");

  if (!form) return;

  form.addEventListener("submit", event => {
    event.preventDefault();

    const data = new FormData(form);

    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const subject = String(data.get("subject") || "").trim();
    const message = String(data.get("message") || "").trim();

    const body = [
      "Name: " + name,
      "Email: " + email,
      "",
      "Message:",
      message
    ].join("\n");

    const url =
      "mailto:" + STORE.email +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);

    window.location.href = url;

    showToast("Please send the message from your email app.");
  });

  const socialTarget =
    document.getElementById("contact-socials");

  if (socialTarget) {
    socialTarget.innerHTML = socialLinks();
  }
}

// -------------------------------------------------------
// 16. HERO IMAGE FALLBACK
// -------------------------------------------------------

function initializeHero() {
  const banner = document.querySelector(".hero-banner");

  if (!banner) return;

  banner.addEventListener("error", () => {
    banner.src = placeholderImage({
      name: "Beauty Collection",
      image: "banner.png"
    });

    banner.onerror = null;
  }, { once: true });

  // Handles a missing image already marked complete.
  if (banner.complete && banner.naturalWidth === 0) {
    banner.dispatchEvent(new Event("error"));
  }
}

// -------------------------------------------------------
// 17. INITIALIZE WEBSITE
// -------------------------------------------------------

document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  renderFooter();

  createGlobalUI();

  renderFeaturedProducts();
  initializeCatalog();
  initializeContactForm();
  initializeHero();

  updateCartCount();

  console.log(
    "Nhorjanene Beauty website initialized successfully."
  );

  console.log(
    "Products loaded:",
    PRODUCTS.length
  );
});


// =======================================================
// SOCIAL MEDIA ICON FIX
// =======================================================

function socialLinks() {
  const labels = {
    facebook: "Facebook",
    instagram: "Instagram",
    youtube: "YouTube",
    tiktok: "TikTok"
  };

  const icons = {
    facebook: `
      <svg xmlns="http://www.w3.org/2000/svg"
           viewBox="0 0 24 24"
           width="20" height="20"
           fill="#1877F2"
           aria-hidden="true"
           style="display:inline-block;flex-shrink:0;">
        <path d="M24 12.073C24 5.405 18.627 0 12 0S0
          5.405 0 12.073C0 18.1 4.388 23.094 10.125
          24v-8.437H7.078v-3.49h3.047V9.413c0-3.025
          1.792-4.697 4.533-4.697 1.312 0 2.686.235
          2.686.235v2.953h-1.513c-1.491 0-1.956.931
          -1.956 1.887v2.282h3.328l-.532 3.49h-2.796
          V24C19.612 23.094 24 18.1 24 12.073z"/>
      </svg>
    `,

    instagram: `
      <svg xmlns="http://www.w3.org/2000/svg"
           viewBox="0 0 24 24"
           width="20" height="20"
           fill="none"
           stroke="#E4405F"
           stroke-width="2"
           aria-hidden="true"
           style="display:inline-block;flex-shrink:0;">
        <rect x="2" y="2" width="20" height="20" rx="6"/>
        <circle cx="12" cy="12" r="4.5"/>
        <circle cx="18" cy="6" r="1"
                fill="#E4405F" stroke="none"/>
      </svg>
    `,

    youtube: `
      <svg xmlns="http://www.w3.org/2000/svg"
           viewBox="0 0 24 24"
           width="20" height="20"
           aria-hidden="true"
           style="display:inline-block;flex-shrink:0;">
        <rect x="1" y="4" width="22" height="16"
              rx="5" fill="#FF0000"/>
        <path d="M10 8L16 12L10 16Z" fill="#FFFFFF"/>
      </svg>
    `,

    tiktok: `
      <svg xmlns="http://www.w3.org/2000/svg"
           viewBox="0 0 24 24"
           width="20" height="20"
           fill="#000000"
           aria-hidden="true"
           style="display:inline-block;flex-shrink:0;">
        <path d="M16.6 2c.4 2.5 1.8 4 4.4 4.2v3.6
          a9 9 0 0 1-4.4-1.3V16a6 6 0 1 1-6-6v3.7
          a2.4 2.4 0 1 0 2.4 2.4V2z"/>
      </svg>
    `
  };

  return Object.entries(STORE.socials)
    .map(([key, url]) => `
      <a href="${url}"
         target="_blank"
         rel="noopener noreferrer"
         class="social-${key}"
         style="
           display:inline-flex;
           align-items:center;
           justify-content:center;
           gap:8px;
         ">

        ${icons[key] || ""}

        <span>${labels[key] || key}</span>

      </a>
    `)
    .join("");
}
