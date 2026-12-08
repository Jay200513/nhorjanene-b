// =======================================================
// NHORJANENE BEAUTY - MAIN JAVASCRIPT
// HTML5 + CSS3 + Vanilla JavaScript
// =======================================================

// 18 original products + 81 new unique products = 99.
// Eyelash Curler already exists in the original collection.
// It is included in Makeup Accessories without duplication.
//
// All external product image filenames use .png.
// Original images: images/
// New images: images/new-products/
//
// New prices and product information are editable samples.
// Upload the corresponding PNG images before publishing.
// This code has not been deployed to your live GitHub site.

// =======================================================
// 1. BUSINESS INFORMATION
// =======================================================

const STORE = {
  name: "Nhorjanene Beauty",
  email: "nhorjanenebeauty@gmail.com",
  phone: "09950533844",
  location: "Dahican, City of Mati, Davao Oriental, Philippines",

  socials: {
    facebook:
      "https://www.facebook.com/profile.php?id=61596061664172",

    instagram:
      "https://www.instagram.com/nhorjanenebeautyofficial?cplk=MXFrc3hwdjgxNWdsZw%3D%3D",

    youtube:
      "https://www.youtube.com/@nhorjanenebeautyofficial",

    tiktok:
      "https://www.tiktok.com/@nhorjanenebeauty?_r=1&_t=ZS-9BEjH5aTkWM"
  }
};

// =======================================================
// 2. ORIGINAL 18 PRODUCTS
// =======================================================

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

// =======================================================
// 3. NEW PRODUCT CREATOR
// =======================================================

// Automatically creates an individual PNG filename.
//
// Example:
// Facial Cleanser
// images/new-products/facial-cleanser.png

function createNewProduct(
  name,
  category,
  price,
  description,
  verifyClaims = false
) {
  const id = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-");

  return {
    id: id,
    name: name,
    category: category,
    price: price,
    image: "new-products/" + id + ".png",
    description: description,

    details:
      "Final size, packaging, formulation, available options and price are to be confirmed by Nhorjanene Beauty." +
      (verifyClaims
        ? " Product performance claims must be verified before publication or use."
        : ""),

    shades: [],
    sample: true,
    imageMockup: true
  };
}

// =======================================================
// 4. SKINCARE - 18 PRODUCTS
// =======================================================

const SKINCARE = [

  createNewProduct(
    "Facial Cleanser",
    "skincare",
    249,
    "A facial cleanser for your daily face-washing routine."
  ),

  createNewProduct(
    "Cleansing Foam",
    "skincare",
    229,
    "A foaming face wash for your skincare collection."
  ),

  createNewProduct(
    "Micellar Water",
    "skincare",
    279,
    "A liquid cleanser for removing everyday makeup and cleansing the face."
  ),

  createNewProduct(
    "Cleansing Balm",
    "skincare",
    349,
    "A balm-format cleanser for the makeup removal step of your routine."
  ),

  createNewProduct(
    "Facial Toner",
    "skincare",
    249,
    "A facial toner to use after cleansing, according to its directions."
  ),

  createNewProduct(
    "Hydrating Toner",
    "skincare",
    289,
    "A toner option for the hydration step of your skincare routine."
  ),

  createNewProduct(
    "Niacinamide Serum",
    "skincare",
    399,
    "A niacinamide serum option for your facial skincare collection."
  ),

  createNewProduct(
    "Hyaluronic Acid Serum",
    "skincare",
    399,
    "A hyaluronic acid serum option for your skincare routine."
  ),

  createNewProduct(
    "Vitamin C Serum",
    "skincare",
    429,
    "A vitamin C serum option for your facial skincare collection."
  ),

  createNewProduct(
    "Facial Moisturizer",
    "skincare",
    349,
    "A cream-format facial moisturizer for everyday skincare."
  ),

  createNewProduct(
    "Gel Moisturizer",
    "skincare",
    329,
    "A gel-format facial moisturizer for your skincare collection."
  ),

  createNewProduct(
    "Sunscreen SPF 50",
    "skincare",
    399,
    "A facial sunscreen option. Confirm the tested SPF rating and directions before use.",
    true
  ),

  createNewProduct(
    "Sunscreen Stick",
    "skincare",
    399,
    "A portable stick-format sunscreen option for your beauty bag.",
    true
  ),

  createNewProduct(
    "Eye Cream",
    "skincare",
    299,
    "A cream-format product intended for the eye-area skincare step."
  ),

  createNewProduct(
    "Facial Mist",
    "skincare",
    249,
    "A spray-format facial mist for your skincare collection."
  ),

  createNewProduct(
    "Sheet Mask",
    "skincare",
    99,
    "A single-use sheet mask format for a personal skincare routine."
  ),

  createNewProduct(
    "Clay Mask",
    "skincare",
    329,
    "A clay-format facial mask for your skincare collection."
  ),

  createNewProduct(
    "Makeup Remover",
    "skincare",
    249,
    "A liquid makeup remover for the cleansing step of your routine."
  )

];

// =======================================================
// 5. HAIR CARE - 18 PRODUCTS
// =======================================================

const HAIR_CARE = [

  createNewProduct(
    "Daily Shampoo",
    "hair-care",
    229,
    "An everyday shampoo option for your hair-washing routine."
  ),

  createNewProduct(
    "Moisturizing Shampoo",
    "hair-care",
    269,
    "A shampoo option for a moisture-focused hair routine."
  ),

  createNewProduct(
    "Anti-Dandruff Shampoo",
    "hair-care",
    299,
    "A shampoo option in the anti-dandruff category; check the confirmed formula and directions.",
    true
  ),

  createNewProduct(
    "Hair Conditioner",
    "hair-care",
    249,
    "A rinse-out conditioner option for use after shampooing."
  ),

  createNewProduct(
    "Deep Conditioning Treatment",
    "hair-care",
    349,
    "A conditioning treatment option for your hair care routine."
  ),

  createNewProduct(
    "Hair Mask",
    "hair-care",
    349,
    "A mask-format hair treatment for your personal care collection."
  ),

  createNewProduct(
    "Leave-In Conditioner",
    "hair-care",
    299,
    "A leave-in conditioner format for your hair styling routine."
  ),

  createNewProduct(
    "Hair Serum",
    "hair-care",
    329,
    "A serum-format product for your hair care collection."
  ),

  createNewProduct(
    "Hair Oil",
    "hair-care",
    299,
    "An oil-format product for your personal hair care routine."
  ),

  createNewProduct(
    "Scalp Serum",
    "hair-care",
    349,
    "A serum-format product intended for scalp care."
  ),

  createNewProduct(
    "Scalp Scrub",
    "hair-care",
    329,
    "A scrub-format product for a scalp care routine."
  ),

  createNewProduct(
    "Scalp Treatment",
    "hair-care",
    399,
    "A scalp care treatment option; follow the confirmed product directions."
  ),

  createNewProduct(
    "Heat Protectant Spray",
    "hair-care",
    329,
    "A spray-format styling product intended for use before heat styling; confirm its tested protection.",
    true
  ),

  createNewProduct(
    "Hair Mist",
    "hair-care",
    249,
    "A light mist-format product for your hair care collection."
  ),

  createNewProduct(
    "Hair Perfume",
    "hair-care",
    329,
    "A fragrance-format product intended for hair."
  ),

  createNewProduct(
    "Curl Defining Cream",
    "hair-care",
    329,
    "A cream-format styling option for curly hair routines."
  ),

  createNewProduct(
    "Anti-Frizz Cream",
    "hair-care",
    299,
    "A cream-format styling option for a frizz-focused hair routine."
  ),

  createNewProduct(
    "Dry Shampoo",
    "hair-care",
    329,
    "A dry shampoo format for your hair care collection."
  )

];

// =======================================================
// 6. BODY CARE - 15 PRODUCTS
// =======================================================

const BODY_CARE = [

  createNewProduct(
    "Body Wash",
    "body-care",
    249,
    "A liquid wash for your daily body-cleansing routine."
  ),

  createNewProduct(
    "Body Lotion",
    "body-care",
    299,
    "A lotion-format product for your body care routine."
  ),

  createNewProduct(
    "Body Butter",
    "body-care",
    349,
    "A butter-format moisturizer for your body care collection."
  ),

  createNewProduct(
    "Body Scrub",
    "body-care",
    329,
    "A scrub-format product for your body care routine."
  ),

  createNewProduct(
    "Body Oil",
    "body-care",
    349,
    "An oil-format product for your body care collection."
  ),

  createNewProduct(
    "Body Sunscreen",
    "body-care",
    449,
    "A sunscreen option intended for the body; confirm the tested protection and directions.",
    true
  ),

  createNewProduct(
    "Hand Cream",
    "body-care",
    149,
    "A cream-format product for your hand care routine."
  ),

  createNewProduct(
    "Foot Cream",
    "body-care",
    179,
    "A cream-format product for your foot care collection."
  ),

  createNewProduct(
    "Body Mist",
    "body-care",
    249,
    "A spray-format body mist for your personal fragrance routine."
  ),

  createNewProduct(
    "Deodorant",
    "body-care",
    179,
    "A stick-format deodorant option for daily personal care."
  ),

  createNewProduct(
    "Bath Soap",
    "body-care",
    99,
    "A bar soap option for your bathing routine."
  ),

  createNewProduct(
    "Shower Gel",
    "body-care",
    249,
    "A gel-format cleanser for your shower routine."
  ),

  createNewProduct(
    "Hand Wash",
    "body-care",
    179,
    "A liquid hand wash for everyday hand cleansing."
  ),

  createNewProduct(
    "Body Serum",
    "body-care",
    349,
    "A serum-format product intended for body care."
  ),

  createNewProduct(
    "Body Moisturizer",
    "body-care",
    349,
    "A moisturizer option for your everyday body care collection."
  )

];

// =======================================================
// 7. LIP CARE - 8 PRODUCTS
// =======================================================

const LIP_CARE = [

  createNewProduct(
    "Lip Balm",
    "lip-care",
    129,
    "A balm-format product for your everyday lip care routine."
  ),

  createNewProduct(
    "Lip Oil",
    "lip-care",
    199,
    "An oil-format lip product for your beauty collection."
  ),

  createNewProduct(
    "Lip Scrub",
    "lip-care",
    149,
    "A scrub-format option for a lip care routine."
  ),

  createNewProduct(
    "Lip Mask",
    "lip-care",
    199,
    "A mask-format product for your lip care collection."
  ),

  createNewProduct(
    "Lip Liner",
    "lip-care",
    129,
    "A lip pencil for outlining your preferred lip makeup look."
  ),

  createNewProduct(
    "Lip Stain",
    "lip-care",
    199,
    "A lip color option in a stain format."
  ),

  createNewProduct(
    "Lip Plumper",
    "lip-care",
    229,
    "A lip product in the plumper category; confirm the formula and expected effect.",
    true
  ),

  createNewProduct(
    "Lip Mousse",
    "lip-care",
    199,
    "A mousse-format lip color option for your makeup collection."
  )

];

// =======================================================
// 8. MAKEUP ACCESSORIES - 10 PRODUCTS
// =======================================================

// Nine new products plus the existing Eyelash Curler.

const MAKEUP_ACCESSORIES = [

  createNewProduct(
    "Makeup Sponge",
    "makeup-accessories",
    99,
    "A sponge for applying and blending makeup."
  ),

  createNewProduct(
    "Makeup Brush Set",
    "makeup-accessories",
    399,
    "A collection of makeup brushes for your beauty routine."
  ),

  createNewProduct(
    "Foundation Brush",
    "makeup-accessories",
    159,
    "A brush intended for applying foundation."
  ),

  createNewProduct(
    "Powder Brush",
    "makeup-accessories",
    179,
    "A brush intended for applying face powder."
  ),

  createNewProduct(
    "Blush Brush",
    "makeup-accessories",
    159,
    "A brush intended for applying blush."
  ),

  createNewProduct(
    "Makeup Bag",
    "makeup-accessories",
    349,
    "A makeup bag for organizing and carrying beauty products."
  ),

  createNewProduct(
    "Cosmetic Pouch",
    "makeup-accessories",
    249,
    "A pouch for storing your favorite cosmetics."
  ),

  createNewProduct(
    "Facial Cleansing Brush",
    "makeup-accessories",
    249,
    "A facial cleansing accessory for your skincare collection."
  ),

  // Eyelash Curler uses the original product record.
  // Do not add another Eyelash Curler here.

  createNewProduct(
    "Makeup Mirror",
    "makeup-accessories",
    399,
    "A mirror for your makeup and beauty routine."
  )

];

// =======================================================
// 9. FRAGRANCE & SELF-CARE - 13 PRODUCTS
// =======================================================

const FRAGRANCE_SELF_CARE = [

  createNewProduct(
    "Eau de Parfum",
    "fragrance-self-care",
    599,
    "A perfume option in the eau de parfum category."
  ),

  createNewProduct(
    "Eau de Toilette",
    "fragrance-self-care",
    499,
    "A fragrance option in the eau de toilette category."
  ),

  createNewProduct(
    "Roll-On Perfume",
    "fragrance-self-care",
    199,
    "A portable roll-on fragrance format."
  ),

  createNewProduct(
    "Perfume Oil",
    "fragrance-self-care",
    249,
    "An oil-format personal fragrance option."
  ),

  createNewProduct(
    "Fragrance Mist",
    "fragrance-self-care",
    249,
    "A spray-format fragrance mist for your collection."
  ),

  createNewProduct(
    "Hair Fragrance Mist",
    "fragrance-self-care",
    279,
    "A fragrance mist intended for use on hair."
  ),

  createNewProduct(
    "Scented Candle",
    "fragrance-self-care",
    349,
    "A decorative scented candle for your self-care space."
  ),

  createNewProduct(
    "Bath Bomb",
    "fragrance-self-care",
    129,
    "A bath bomb option for your bathing routine."
  ),

  createNewProduct(
    "Bath Salts",
    "fragrance-self-care",
    249,
    "Bath salts for your personal bath-time collection."
  ),

  createNewProduct(
    "Essential Oil Diffuser",
    "fragrance-self-care",
    499,
    "A diffuser for your home fragrance collection."
  ),

  createNewProduct(
    "Fragrance Gift Set",
    "fragrance-self-care",
    799,
    "A fragrance collection presented as a gift set; confirm the included items."
  ),

  createNewProduct(
    "Nail Polish",
    "fragrance-self-care",
    149,
    "A nail color option for your manicure collection."
  ),

  createNewProduct(
    "Nail Care Kit",
    "fragrance-self-care",
    399,
    "A set of nail care accessories; confirm the included tools."
  )

];

// =======================================================
// 10. COMBINE ALL PRODUCTS WITHOUT DUPLICATES
// =======================================================

const NEW_PRODUCTS = [
  ...SKINCARE,
  ...HAIR_CARE,
  ...BODY_CARE,
  ...LIP_CARE,
  ...MAKEUP_ACCESSORIES,
  ...FRAGRANCE_SELF_CARE
];

NEW_PRODUCTS.forEach(product => {

  const alreadyExists = PRODUCTS.some(existing =>
    existing.id === product.id ||
    existing.name.toLowerCase() === product.name.toLowerCase()
  );

  if (!alreadyExists) {
    PRODUCTS.push(product);
  }

});

// =======================================================
// 11. GLOBAL STATE
// =======================================================

const CART_KEY = "nhorjanene_beauty_cart_v1";

let cart = loadCart();

const selectedVariants = {};

let activeCategory = "all";
let searchTerm = "";
let sortMode = "default";
let toastTimer;

// =======================================================
// 12. HELPER FUNCTIONS
// =======================================================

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
    all: "All Products",
    makeup: "Makeup",
    face: "Face Makeup",
    eyes: "Eye Makeup",
    lips: "Lip Products",
    essentials: "Makeup Essentials",
    skincare: "Skincare",
    "hair-care": "Hair Care",
    "body-care": "Body Care",
    "lip-care": "Lip Care",
    "makeup-accessories": "Makeup Accessories",
    "fragrance-self-care": "Fragrance & Self-Care"
  };

  return names[category] || category;

}

function matchesCatalogCategory(product, category) {

  if (category === "all") {
    return true;
  }

  if (category === "makeup") {
    return [
      "face",
      "eyes",
      "lips",
      "essentials"
    ].includes(product.category);
  }

  if (
    category === "makeup-accessories" &&
    product.id === "eyelash-curler"
  ) {
    return true;
  }

  return product.category === category;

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

  if (!variants.length) {
    return null;
  }

  return variants[getSelectedIndex(product)];

}

function imagePath(product, shade = null) {

  const filename = shade
    ? shade.file
    : product.image;

  return "images/" + filename;

}

function escapeSVG(value) {

  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&apos;"
  })[character]);

}

// =======================================================
// 13. LOCAL STORAGE SHOPPING CART
// =======================================================

function loadCart() {

  try {

    const saved = JSON.parse(
      localStorage.getItem(CART_KEY)
    );

    if (!Array.isArray(saved)) {
      return [];
    }

    return saved.filter(item =>
      item &&
      typeof item.productId === "string" &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0 &&
      item.quantity <= 100 &&
      PRODUCTS.some(product =>
        product.id === item.productId
      )
    );

  } catch (error) {

    return [];

  }

}

function saveCart() {

  try {

    localStorage.setItem(
      CART_KEY,
      JSON.stringify(cart)
    );

  } catch (error) {

    console.warn(
      "Unable to save the shopping cart.",
      error
    );

  }

  updateCartCount();

}

function cartKey(productId, shadeName) {

  return productId + "::" +
    (shadeName || "default");

}

function cartQuantity() {

  return cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

}

function cartSubtotal() {

  return cart.reduce((total, item) => {

    const product = getProduct(item.productId);

    return total +
      (product ? product.price * item.quantity : 0);

  }, 0);

}

function updateCartCount() {

  const count = document.getElementById("cart-count");

  if (count) {
    count.textContent = cartQuantity();
  }

}

function showToast(message) {

  const toast = document.getElementById("toast");

  if (!toast) {
    return;
  }

  toast.textContent = message;
  toast.classList.add("visible");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("visible");
  }, 2600);

}

// =======================================================
// 14. PRODUCT IMAGE FALLBACK
// =======================================================

// All uploaded product images are PNG files.
// This built-in temporary illustration appears only
// when a requested image is missing or cannot load.
// No separate SVG image file needs to be uploaded.

function placeholderImage(product, shade = null) {

  const color = shade?.color || "#d69cad";
  const title = escapeSVG(product.name);
  const shadeLabel = escapeSVG(
    shade?.name || "Beauty Essential"
  );

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg"
         width="650"
         height="720"
         viewBox="0 0 650 720">

      <defs>

        <linearGradient id="bg"
                        x1="0"
                        x2="1"
                        y1="0"
                        y2="1">
          <stop stop-color="#fff7f7"/>
          <stop offset="1" stop-color="#f5dce1"/>
        </linearGradient>

        <linearGradient id="product"
                        x1="0"
                        x2="1"
                        y1="0"
                        y2="1">
          <stop stop-color="#ffffff"/>
          <stop offset=".55" stop-color="${color}"/>
          <stop offset="1" stop-color="#a66f7e"/>
        </linearGradient>

      </defs>

      <rect width="650"
            height="720"
            fill="url(#bg)"/>

      <circle cx="325"
              cy="312"
              r="225"
              fill="${color}"
              opacity=".20"/>

      <ellipse cx="325"
               cy="575"
               rx="142"
               ry="20"
               fill="#ab7c8b"
               opacity=".18"/>

      <rect x="235"
            y="220"
            width="180"
            height="330"
            rx="28"
            fill="url(#product)"
            stroke="#ffffff"
            stroke-width="5"/>

      <rect x="260"
            y="165"
            width="130"
            height="85"
            rx="12"
            fill="#aa7685"/>

      <rect x="277"
            y="143"
            width="96"
            height="35"
            rx="8"
            fill="#d4a4af"/>

      <rect x="258"
            y="325"
            width="134"
            height="145"
            rx="5"
            fill="#fffaf8"
            opacity=".88"/>

      <text x="325"
            y="365"
            text-anchor="middle"
            font-family="Georgia"
            font-size="19"
            fill="#8c3654">
        NHORJANENE
      </text>

      <text x="325"
            y="391"
            text-anchor="middle"
            font-family="Arial"
            letter-spacing="5"
            font-size="11"
            fill="#9e7180">
        BEAUTY
      </text>

      <text x="325"
            y="620"
            text-anchor="middle"
            font-family="Georgia"
            font-size="27"
            fill="#8c3654">
        ${title}
      </text>

      <text x="325"
            y="652"
            text-anchor="middle"
            font-family="Arial"
            font-size="17"
            fill="#8c3654">
        ${shadeLabel}
      </text>

      <text x="325"
            y="690"
            text-anchor="middle"
            font-family="Arial"
            font-size="12"
            fill="#a17b86">
        TEMPORARY PRODUCT ILLUSTRATION
      </text>

    </svg>
  `;

  return "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(svg);

}

function setProductImage(img, product, shade = null) {

  const src = imagePath(product, shade);

  img.alt =
    product.name +
    (shade ? " - " + shade.name : "");

  img.onerror = function () {

    img.onerror = null;
    img.src = placeholderImage(product, shade);

  };

  img.src = src;

}

// =======================================================
// 15. SOCIAL MEDIA ICONS AND LABELS
// =======================================================

// Homepage:
// Facebook, Instagram, YouTube, TikTok
//
// Footer:
// https://nhorjanenebeauty.facebook.com
// https://nhorjanenebeauty.instagram.com
// https://nhorjanenebeauty.youtube.com
// https://nhorjanenebeauty.tiktok.com
//
// Both sections use the actual social media destinations.

function socialLinks(showPlatformNames = false) {

  const platformNames = {
    facebook: "Facebook",
    instagram: "Instagram",
    youtube: "YouTube",
    tiktok: "TikTok"
  };

  const labels = {
    facebook: "https://nhorjanenebeauty.facebook.com",
    instagram: "https://nhorjanenebeauty.instagram.com",
    youtube: "https://nhorjanenebeauty.youtube.com",
    tiktok: "https://nhorjanenebeauty.tiktok.com"
  };

  const icons = {

    facebook: `
      <svg xmlns="http://www.w3.org/2000/svg"
           viewBox="0 0 24 24"
           width="22"
           height="22"
           aria-hidden="true">

        <circle cx="12"
                cy="12"
                r="12"
                fill="#1877F2"/>

        <path fill="#FFFFFF"
              d="M13.7 24V13h3l.5-3.5h-3.5V7.3
                 c0-1 .3-1.8 1.8-1.8h1.9V2.4
                 c-.4-.1-1.7-.2-2.8-.2
                 -2.9 0-4.8 1.7-4.8 4.9v2.4H7V13
                 h2.8v11z"/>

      </svg>
    `,

    instagram: `
      <svg xmlns="http://www.w3.org/2000/svg"
           viewBox="0 0 24 24"
           width="22"
           height="22"
           aria-hidden="true">

        <rect x="1"
              y="1"
              width="22"
              height="22"
              rx="6"
              fill="#E4405F"/>

        <rect x="5"
              y="5"
              width="14"
              height="14"
              rx="4"
              fill="none"
              stroke="#FFFFFF"
              stroke-width="1.8"/>

        <circle cx="12"
                cy="12"
                r="3.5"
                fill="none"
                stroke="#FFFFFF"
                stroke-width="1.8"/>

        <circle cx="16.5"
                cy="7.5"
                r="1"
                fill="#FFFFFF"/>

      </svg>
    `,

    youtube: `
      <svg xmlns="http://www.w3.org/2000/svg"
           viewBox="0 0 24 24"
           width="22"
           height="22"
           aria-hidden="true">

        <rect x="1"
              y="4"
              width="22"
              height="16"
              rx="5"
              fill="#FF0000"/>

        <path d="M10 8L16 12L10 16Z"
              fill="#FFFFFF"/>

      </svg>
    `,

    tiktok: `
      <svg xmlns="http://www.w3.org/2000/svg"
           viewBox="0 0 24 24"
           width="22"
           height="22"
           aria-hidden="true">

        <rect width="24"
              height="24"
              rx="5"
              fill="#000000"/>

        <path fill="#FFFFFF"
              d="M15.5 4c.3 2.1 1.5 3.4
                 3.5 3.6v2.8a7 7 0 0 1
                 -3.5-1.1V15a4.5 4.5 0 1 1
                 -4.5-4.5v2.9a1.6 1.6 0 1 0
                 1.6 1.6V4z"/>

      </svg>
    `

  };

  return Object.entries(STORE.socials)
    .map(([key, url]) => `

      <a href="${escapeSVG(url)}"
         target="_blank"
         rel="noopener noreferrer"
         class="social-${key}"
         aria-label="Nhorjanene Beauty on ${platformNames[key]}">

        ${icons[key]}

        <span>
          ${showPlatformNames
            ? platformNames[key]
            : labels[key]}
        </span>

      </a>

    `).join("");

}

// =======================================================
// 16. SHARED WEBSITE HEADER
// =======================================================

function renderHeader() {

  const target = document.getElementById("site-header");

  if (!target) {
    return;
  }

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

        <a href="index.html"
           class="brand"
           aria-label="Nhorjanene Beauty Home">

          <span class="brand-main">
            Nhorjanene
          </span>

          <span class="brand-sub">
            BEAUTY
          </span>

        </a>

        <nav class="nav-links"
             id="nav-links"
             aria-label="Main navigation">

          ${nav.map(([id, label, url]) => `

            <a href="${url}"
               class="${page === id ? "active" : ""}"
               ${page === id
                 ? 'aria-current="page"'
                 : ""}>

              ${label}

            </a>

          `).join("")}

        </nav>

        <div class="nav-actions">

          <a href="products.html#catalog-search"
             class="icon-button"
             aria-label="Search products"
             title="Search products">
            ⌕
          </a>

          <button type="button"
                  class="icon-button"
                  id="open-cart"
                  aria-label="Open shopping cart"
                  title="Shopping cart">

            ♡

            <span class="cart-count"
                  id="cart-count">
              0
            </span>

          </button>

          <button type="button"
                  class="icon-button menu-toggle"
                  id="menu-toggle"
                  aria-label="Toggle menu"
                  aria-expanded="false">
            ☰
          </button>

        </div>

      </div>

    </header>

  `;

  document.getElementById("menu-toggle")
    .addEventListener("click", () => {

      const menu =
        document.getElementById("nav-links");

      const button =
        document.getElementById("menu-toggle");

      const open =
        menu.classList.toggle("open");

      button.setAttribute(
        "aria-expanded",
        String(open)
      );

    });

  document.getElementById("open-cart")
    .addEventListener("click", openCart);

  updateCartCount();

}

// =======================================================
// 17. SHARED WEBSITE FOOTER
// =======================================================

function renderFooter() {

  const target =
    document.getElementById("site-footer");

  if (!target) {
    return;
  }

  target.innerHTML = `

    <footer class="site-footer">

      <div class="container">

        <div class="footer-grid">

          <div>

            <a href="index.html" class="brand">

              <span class="brand-main">
                Nhorjanene
              </span>

              <span class="brand-sub">
                BEAUTY
              </span>

            </a>

            <p class="footer-description">
              Celebrating confidence, individuality, and
              self-expression through accessible beauty.
            </p>

          </div>

          <div class="footer-column">

            <h3>Quick Links</h3>

            <a href="index.html">
              Home
            </a>

            <a href="about.html">
              About Us
            </a>

            <a href="services.html">
              Services
            </a>

            <a href="products.html">
              Products
            </a>

            <a href="contact.html">
              Contact Us
            </a>

          </div>

          <div class="footer-column">

            <h3>Shop Beauty</h3>

            <a href="products.html?category=face">
              Face Makeup
            </a>

            <a href="products.html?category=eyes">
              Eye Makeup
            </a>

            <a href="products.html?category=lips">
              Lip Products
            </a>

            <a href="products.html?category=essentials">
              Beauty Essentials
            </a>

            <a href="products.html?category=skincare">
              Skincare
            </a>

            <a href="products.html?category=hair-care">
              Hair Care
            </a>

            <a href="products.html?category=body-care">
              Body Care
            </a>

            <a href="products.html?category=lip-care">
              Lip Care
            </a>

            <a href="products.html?category=makeup-accessories">
              Makeup Accessories
            </a>

            <a href="products.html?category=fragrance-self-care">
              Fragrance &amp; Self-Care
            </a>

          </div>

          <div class="footer-column">

            <h3>Contact &amp; Connect</h3>

            <a href="mailto:${STORE.email}">
              ${STORE.email}
            </a>

            <a href="tel:+639950533844">
              ${STORE.phone}
            </a>

            <p>
              ${STORE.location}
            </p>

            <div class="footer-social-links">

              ${socialLinks(false)}

            </div>

          </div>

        </div>

        <div class="footer-bottom">

          <p>
            @2026. All rights reserved. Built by Jajane
          </p>

        </div>

      </div>

    </footer>

  `;

}

// =======================================================
// 18. OVERLAY AND MODAL WINDOWS
// =======================================================

function createOverlay(id, panelClass = "") {

  const overlay =
    document.createElement("div");

  overlay.className = "overlay";
  overlay.id = id;
  overlay.hidden = true;

  overlay.innerHTML = `

    <div class="overlay-backdrop"
         data-close-overlay>
    </div>

    <div class="overlay-panel ${panelClass}"
         role="dialog"
         aria-modal="true">
    </div>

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

  const overlay =
    document.getElementById(id);

  if (!overlay) {
    return;
  }

  document.querySelectorAll(".overlay")
    .forEach(item => {

      item.hidden = true;

    });

  overlay.hidden = false;

  document.body.classList.add("no-scroll");

  overlay.querySelector(".close-panel")?.focus();

}

function closeOverlay(id) {

  const overlay =
    document.getElementById(id);

  if (!overlay) {
    return;
  }

  overlay.hidden = true;

  const stillOpen = [
    ...document.querySelectorAll(".overlay")
  ].some(item => !item.hidden);

  if (!stillOpen) {

    document.body.classList.remove("no-scroll");

  }

}

function createGlobalUI() {

  createOverlay("cart-overlay", "drawer");
  createOverlay("detail-overlay");
  createOverlay("checkout-overlay");

  const toast =
    document.createElement("div");

  toast.id = "toast";
  toast.className = "toast";

  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");

  document.body.appendChild(toast);

  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

      document.querySelectorAll(".overlay")
        .forEach(item => {

          if (!item.hidden) {
            closeOverlay(item.id);
          }

        });

    }

  });

}

// =======================================================
// 19. PRODUCT CARD TEMPLATE
// =======================================================

function createProductCard(product) {

  const article =
    document.createElement("article");

  article.className = "product-card";
  article.dataset.productId = product.id;

  const hasShades =
    product.shades.length > 0;

  article.innerHTML = `

    <div class="product-photo">

      <img class="variant-image"
           alt=""
           loading="lazy">

      ${hasShades ? `

        <button class="photo-arrow prev"
                type="button"
                aria-label="Previous shade"
                data-variant-step="-1">
          ‹
        </button>

        <button class="photo-arrow next"
                type="button"
                aria-label="Next shade"
                data-variant-step="1">
          ›
        </button>

      ` : ""}

    </div>

    <div class="product-body">

      <span class="product-category">
        ${getCategoryName(product.category)}
      </span>

      <h3 class="product-title">
        ${escapeSVG(product.name)}
      </h3>

      <div class="product-price">

        ${peso(product.price)}

        ${product.sample
          ? '<span class="sample-price">Sample price</span>'
          : ""}

      </div>

      ${product.details ? `

        <p class="product-short-description">
          ${escapeSVG(product.description)}
        </p>

      ` : ""}

      ${product.imageMockup
        ? '<p class="mockup-label">Illustrative packaging</p>'
        : ""}

      ${hasShades ? `

        <div class="shade-label">

          Selected:

          <span class="shade-name"></span>

        </div>

        <div class="shade-options"
             aria-label="${escapeSVG(product.name)} shade options">

          ${product.shades.map((shade, index) => `

            <button type="button"
                    class="shade-chip"
                    data-shade-index="${index}"
                    title="${escapeSVG(shade.name)}"
                    aria-label="Select ${escapeSVG(shade.name)}"
                    aria-pressed="false"
                    style="background-color:${shade.color}">
            </button>

          `).join("")}

        </div>

      ` : `

        <div class="shade-label">
          Beauty Essential
        </div>

      `}

      <div class="product-actions">

        <button class="add-cart-btn"
                type="button">

          Add to Cart

        </button>

        <button class="details-btn"
                type="button">

          View Details

        </button>

      </div>

    </div>

  `;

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

// =======================================================
// 20. SHADE SELECTION AND SWIPE GALLERY
// =======================================================

function setupVariantControls(container, product) {

  const variants = getVariants(product);

  const img =
    container.querySelector(".variant-image");

  const shadeName =
    container.querySelector(".shade-name");

  const chips =
    container.querySelectorAll(".shade-chip");

  const photo =
    container.querySelector(".product-photo");

  function updateDisplay() {

    const index =
      getSelectedIndex(product);

    const shade =
      variants.length ? variants[index] : null;

    setProductImage(img, product, shade);

    if (shadeName) {

      shadeName.textContent =
        shade ? shade.name : "";

    }

    chips.forEach((chip, chipIndex) => {

      const selected =
        chipIndex === index;

      chip.classList.toggle(
        "selected",
        selected
      );

      chip.setAttribute(
        "aria-pressed",
        String(selected)
      );

    });

  }

  function chooseShade(index) {

    if (!variants.length) {
      return;
    }

    const total =
      variants.length;

    selectedVariants[product.id] =
      ((index % total) + total) % total;

    document.querySelectorAll(
      `[data-product-id="${product.id}"]`
    ).forEach(element => {

      if (
        typeof element.refreshVariant === "function"
      ) {
        element.refreshVariant();
      }

    });

  }

  container.refreshVariant = updateDisplay;

  chips.forEach(chip => {

    chip.addEventListener("click", () => {

      chooseShade(
        Number(chip.dataset.shadeIndex)
      );

    });

  });

  container.querySelectorAll("[data-variant-step]")
    .forEach(button => {

      button.addEventListener("click", () => {

        chooseShade(
          getSelectedIndex(product) +
          Number(button.dataset.variantStep)
        );

      });

    });

  let touchStartX = null;
  let touchStartY = null;

  photo.addEventListener("touchstart", event => {

    if (!variants.length) {
      return;
    }

    const touch =
      event.changedTouches[0];

    touchStartX = touch.clientX;
    touchStartY = touch.clientY;

  }, { passive: true });

  photo.addEventListener("touchend", event => {

    if (
      !variants.length ||
      touchStartX === null ||
      touchStartY === null
    ) {
      return;
    }

    const touch =
      event.changedTouches[0];

    const deltaX =
      touch.clientX - touchStartX;

    const deltaY =
      touch.clientY - touchStartY;

    if (
      Math.abs(deltaX) > 40 &&
      Math.abs(deltaX) > Math.abs(deltaY)
    ) {

      const direction =
        deltaX < 0 ? 1 : -1;

      chooseShade(
        getSelectedIndex(product) + direction
      );

    }

    touchStartX = null;
    touchStartY = null;

  }, { passive: true });

  updateDisplay();

}

// =======================================================
// 21. FEATURED HOMEPAGE PRODUCTS
// =======================================================

function renderFeaturedProducts() {

  const container =
    document.getElementById("featured-products");

  if (!container) {
    return;
  }

  const featuredIds = [
    "foundation",
    "blush",
    "lipstick",
    "lip-gloss"
  ];

  container.replaceChildren();

  featuredIds.forEach(id => {

    const product = getProduct(id);

    if (product) {

      container.appendChild(
        createProductCard(product)
      );

    }

  });

}

// =======================================================
// 22. PRODUCT SEARCH, FILTER AND SORT
// =======================================================

function renderCatalog() {

  const container =
    document.getElementById("all-products");

  if (!container) {
    return;
  }

  let filtered = PRODUCTS.filter(product => {

    const matchesCategory =
      matchesCatalogCategory(
        product,
        activeCategory
      );

    const searchableText = [

      product.name,
      product.category,
      getCategoryName(product.category),
      product.description,

      product.id === "eyelash-curler"
        ? "Makeup Accessories"
        : "",

      ...product.shades.map(shade => shade.name)

    ].join(" ").toLowerCase();

    const matchesSearch =
      searchableText.includes(
        searchTerm.toLowerCase()
      );

    return matchesCategory && matchesSearch;

  });

  if (sortMode === "price-low") {

    filtered.sort(
      (a, b) => a.price - b.price
    );

  } else if (sortMode === "price-high") {

    filtered.sort(
      (a, b) => b.price - a.price
    );

  } else if (sortMode === "newest") {

    // Newly added products appear first.

    filtered.sort(
      (a, b) =>
        PRODUCTS.indexOf(b) - PRODUCTS.indexOf(a)
    );

  } else if (sortMode === "name") {

    filtered.sort(
      (a, b) => a.name.localeCompare(b.name)
    );

  }

  container.replaceChildren();

  filtered.forEach(product => {

    container.appendChild(
      createProductCard(product)
    );

  });

  const count =
    document.getElementById("product-count");

  if (count) {

    count.textContent =
      filtered.length +
      (filtered.length === 1
        ? " product"
        : " products");

  }

  const empty =
    document.getElementById("no-products");

  if (empty) {

    empty.hidden =
      filtered.length !== 0;

  }

}

function initializeCatalog() {

  const catalog =
    document.getElementById("all-products");

  if (!catalog) {
    return;
  }

  const searchInput =
    document.getElementById("catalog-search");

  const sortSelect =
    document.getElementById("sort-products");

  const filters =
    document.querySelectorAll(".filter-btn");

  const urlParams =
    new URLSearchParams(window.location.search);

  const requestedCategory =
    urlParams.get("category");

  const allowed = [

    "all",
    "makeup",
    "face",
    "eyes",
    "lips",
    "essentials",
    "skincare",
    "hair-care",
    "body-care",
    "lip-care",
    "makeup-accessories",
    "fragrance-self-care"

  ];

  if (allowed.includes(requestedCategory)) {

    activeCategory = requestedCategory;

  }

  function syncFilterButtons() {

    filters.forEach(button => {

      const active =
        button.dataset.category === activeCategory;

      button.classList.toggle("active", active);

      button.setAttribute(
        "aria-pressed",
        String(active)
      );

    });

  }

  function resetFilters() {

    activeCategory = "all";
    searchTerm = "";
    sortMode = "default";

    searchInput.value = "";
    sortSelect.value = "default";

    syncFilterButtons();
    renderCatalog();

  }

  filters.forEach(button => {

    button.addEventListener("click", () => {

      activeCategory =
        button.dataset.category;

      if (activeCategory === "all") {

        resetFilters();
        return;

      }

      syncFilterButtons();
      renderCatalog();

    });

  });

  searchInput.addEventListener("input", event => {

    searchTerm =
      event.target.value.trim();

    renderCatalog();

  });

  sortSelect.addEventListener("change", event => {

    sortMode =
      event.target.value;

    renderCatalog();

  });

  const clearButton =
    document.getElementById("clear-filters");

  clearButton?.addEventListener(
    "click",
    resetFilters
  );

  syncFilterButtons();
  renderCatalog();

  if (window.location.hash === "#catalog-search") {

    setTimeout(() => searchInput.focus(), 100);

  }

}

// =======================================================
// 23. PRODUCT DETAILS MODAL
// =======================================================

function openProductDetails(productId) {

  const product =
    getProduct(productId);

  if (!product) {
    return;
  }

  const overlay =
    document.getElementById("detail-overlay");

  const panel =
    overlay.querySelector(".overlay-panel");

  const hasShades =
    product.shades.length > 0;

  panel.dataset.productId =
    product.id;

  panel.innerHTML = `

    <div class="panel-header">

      <span class="eyebrow">
        PRODUCT DETAILS
      </span>

      <button class="close-panel"
              type="button"
              data-close-overlay
              aria-label="Close details">

        ×

      </button>

    </div>

    <div class="detail-grid">

      <div class="product-photo">

        <img class="variant-image" alt="">

        ${hasShades ? `

          <button class="photo-arrow prev"
                  type="button"
                  data-variant-step="-1"
                  aria-label="Previous shade">

            ‹

          </button>

          <button class="photo-arrow next"
                  type="button"
                  data-variant-step="1"
                  aria-label="Next shade">

            ›

          </button>

        ` : ""}

      </div>

      <div class="detail-info">

        <span class="product-category">

          ${getCategoryName(product.category)}

        </span>

        <h2>
          ${escapeSVG(product.name)}
        </h2>

        <div class="product-price">

          ${peso(product.price)}

          ${product.sample
            ? '<span class="sample-price">Sample price</span>'
            : ""}

        </div>

        <p class="detail-description">

          ${escapeSVG(product.description)}

        </p>

        ${product.details ? `

          <div class="new-product-details">

            <h3>Product Details</h3>

            <p>
              ${escapeSVG(product.details)}
            </p>

            ${product.imageMockup ? `

              <p class="checkout-note">

                Illustrative packaging only.
                Label claims, listed ingredients,
                quantities and product specifications
                in mockups are not verified.
                Confirm actual product details
                before ordering.

              </p>

            ` : ""}

          </div>

        ` : ""}

        ${hasShades ? `

          <p class="shade-label">

            Selected Shade / Option:

            <span class="shade-name"></span>

          </p>

          <div class="shade-options">

            ${product.shades.map((shade, index) => `

              <button class="shade-chip"
                      type="button"
                      data-shade-index="${index}"
                      title="${escapeSVG(shade.name)}"
                      aria-label="Select ${escapeSVG(shade.name)}"
                      aria-pressed="false"
                      style="background-color:${shade.color}">
              </button>

            `).join("")}

          </div>

          <p class="checkout-note">

            Swipe the image or use the arrows
            to explore all available options.

          </p>

        ` : ""}

        <div class="product-actions">

          <button class="add-cart-btn"
                  type="button">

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

// =======================================================
// 24. ADD PRODUCTS TO SHOPPING CART
// =======================================================

function addToCart(productId) {

  const product =
    getProduct(productId);

  if (!product) {
    return;
  }

  const shade =
    getSelectedShade(product);

  const shadeName =
    shade ? shade.name : null;

  const key =
    cartKey(productId, shadeName);

  const existingItem = cart.find(item =>

    cartKey(
      item.productId,
      item.shadeName
    ) === key

  );

  if (existingItem) {

    if (existingItem.quantity >= 100) {

      showToast("Maximum quantity reached.");
      return;

    }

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

  const cartOverlay =
    document.getElementById("cart-overlay");

  if (cartOverlay && !cartOverlay.hidden) {

    renderCart();

  }

}

function removeFromCart(productId, shadeName) {

  const key =
    cartKey(productId, shadeName);

  cart = cart.filter(item =>

    cartKey(
      item.productId,
      item.shadeName
    ) !== key

  );

  saveCart();
  renderCart();

}

function updateCartQuantity(
  productId,
  shadeName,
  change
) {

  const key =
    cartKey(productId, shadeName);

  const item = cart.find(entry =>

    cartKey(
      entry.productId,
      entry.shadeName
    ) === key

  );

  if (!item) {
    return;
  }

  item.quantity += change;

  if (item.quantity <= 0) {

    removeFromCart(
      productId,
      shadeName
    );

    return;

  }

  item.quantity =
    Math.min(item.quantity, 100);

  saveCart();
  renderCart();

}

function getCartShade(product, shadeName) {

  return product.shades.find(
    shade => shade.name === shadeName
  ) || null;

}

// =======================================================
// 25. DISPLAY SHOPPING CART
// =======================================================

function renderCart() {

  const overlay =
    document.getElementById("cart-overlay");

  const panel =
    overlay.querySelector(".overlay-panel");

  if (!cart.length) {

    panel.innerHTML = `

      <div class="panel-header">

        <h2>Your Beauty Bag</h2>

        <button class="close-panel"
                type="button"
                data-close-overlay
                aria-label="Close cart">

          ×

        </button>

      </div>

      <div class="empty-cart">

        <div class="empty-symbol">
          ♡
        </div>

        <h3>
          Your bag is waiting for a little beauty.
        </h3>

        <p>
          Explore our collection and discover
          your favorites.
        </p>

        <a href="products.html"
           class="btn btn-primary">

          Start Shopping

        </a>

      </div>

    `;

    return;

  }

  panel.innerHTML = `

    <div class="panel-header">

      <h2>
        Your Beauty Bag (${cartQuantity()})
      </h2>

      <button class="close-panel"
              type="button"
              data-close-overlay
              aria-label="Close cart">

        ×

      </button>

    </div>

    <div class="cart-items"></div>

    <div class="cart-summary">

      ${cart.some(item =>
        getProduct(item.productId)?.sample
      ) ? `

        <p class="sample-cart-note">

          Your bag includes sample-priced products.
          Our team will confirm actual prices
          and availability before purchase.

        </p>

      ` : ""}

      <div class="summary-row">

        <span>Subtotal</span>

        <strong>
          ${peso(cartSubtotal())}
        </strong>

      </div>

      <div class="summary-row">

        <span>Delivery Fee</span>
        <span>To be confirmed</span>

      </div>

      <div class="summary-row total">

        <span>Products Total</span>

        <span>
          ${peso(cartSubtotal())}
        </span>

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

  const itemContainer =
    panel.querySelector(".cart-items");

  cart.forEach(item => {

    const product =
      getProduct(item.productId);

    if (!product) {
      return;
    }

    const shade =
      getCartShade(product, item.shadeName);

    const row =
      document.createElement("div");

    row.className = "cart-item";

    row.innerHTML = `

      <img alt=""
           class="cart-product-image">

      <div>

        <h3>
          ${escapeSVG(product.name)}
        </h3>

        <p>

          ${shade
            ? "Shade: " + escapeSVG(shade.name)
            : "Standard Option"}

        </p>

        <p class="cart-price">

          ${peso(product.price)} each

        </p>

        <div class="quantity-controls">

          <button type="button"
                  class="decrease-quantity"
                  aria-label="Decrease quantity">

            −

          </button>

          <strong>
            ${item.quantity}
          </strong>

          <button type="button"
                  class="increase-quantity"
                  aria-label="Increase quantity">

            +

          </button>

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

// =======================================================
// 26. CHECKOUT INTERFACE
// =======================================================

// This checkout prepares an email order request.
// It does not process online payments.

function openCheckout() {

  if (!cart.length) {

    openCart();
    return;

  }

  const overlay =
    document.getElementById("checkout-overlay");

  const panel =
    overlay.querySelector(".overlay-panel");

  const orderLines = cart.map(item => {

    const product =
      getProduct(item.productId);

    return {

      text:
        product.name +
        (item.shadeName
          ? " - " + item.shadeName
          : "") +
        " × " + item.quantity,

      total:
        product.price * item.quantity

    };

  });

  panel.innerHTML = `

    <div class="panel-header">

      <h2>Checkout</h2>

      <button class="close-panel"
              type="button"
              data-close-overlay
              aria-label="Close checkout">

        ×

      </button>

    </div>

    <div class="checkout-grid">

      <form id="checkout-form">

        <span class="eyebrow">
          CUSTOMER INFORMATION
        </span>

        <div class="form-group">

          <label for="checkout-name">
            Full Name *
          </label>

          <input id="checkout-name"
                 name="name"
                 type="text"
                 autocomplete="name"
                 required>

        </div>

        <div class="form-group">

          <label for="checkout-email">
            Email Address *
          </label>

          <input id="checkout-email"
                 name="email"
                 type="email"
                 autocomplete="email"
                 required>

        </div>

        <div class="form-group">

          <label for="checkout-phone">
            Phone Number *
          </label>

          <input id="checkout-phone"
                 name="phone"
                 type="tel"
                 autocomplete="tel"
                 required>

        </div>

        <div class="form-group">

          <label for="checkout-address">
            Delivery Address *
          </label>

          <textarea id="checkout-address"
                    name="address"
                    rows="3"
                    autocomplete="street-address"
                    required></textarea>

        </div>

        <div class="form-group">

          <label for="checkout-notes">
            Additional Notes (Optional)
          </label>

          <textarea id="checkout-notes"
                    name="notes"
                    rows="3"></textarea>

        </div>

        <button type="submit"
                class="btn btn-primary full-width">

          Prepare Email Order Request

        </button>

        <p class="form-note">

          No payment will be charged here.
          Your email app will open with your order details.
          Send the email to request order confirmation
          and delivery costs.

        </p>

      </form>

      <aside class="checkout-summary">

        <h3>Order Summary</h3>

        ${orderLines.map(line => `

          <div class="checkout-line">

            <span>
              ${escapeSVG(line.text)}
            </span>

            <strong>
              ${peso(line.total)}
            </strong>

          </div>

        `).join("")}

        <hr style="border:0;
                   border-top:1px solid #efd5dc;
                   margin:20px 0">

        <div class="summary-row">

          <span>Products Subtotal</span>

          <strong>
            ${peso(cartSubtotal())}
          </strong>

        </div>

        <div class="summary-row">

          <span>Shipping</span>
          <span>To be confirmed</span>

        </div>

        <div class="summary-row total">

          <span>Products Total</span>

          <strong>
            ${peso(cartSubtotal())}
          </strong>

        </div>

        ${cart.some(item =>
          getProduct(item.productId)?.sample
        ) ? `

          <p class="checkout-note">

            Some products have sample prices.
            Please confirm the actual prices
            before completing your order.

          </p>

        ` : ""}

        <p class="checkout-note">

          Your final order total and delivery
          arrangements must be confirmed
          by Nhorjanene Beauty.

        </p>

      </aside>

    </div>

  `;

  panel.querySelector("#checkout-form")
    .addEventListener("submit", submitCheckout);

  openOverlay("checkout-overlay");

}

// =======================================================
// 27. SEND CHECKOUT ORDER REQUEST
// =======================================================

function submitCheckout(event) {

  event.preventDefault();

  const form =
    event.currentTarget;

  const data =
    new FormData(form);

  const customer = {

    name:
      String(data.get("name") || "").trim(),

    email:
      String(data.get("email") || "").trim(),

    phone:
      String(data.get("phone") || "").trim(),

    address:
      String(data.get("address") || "").trim(),

    notes:
      String(data.get("notes") || "").trim()

  };

  const items = cart.map(item => {

    const product =
      getProduct(item.productId);

    return (

      product.name +

      (item.shadeName
        ? " - " + item.shadeName
        : "") +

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
    "",
    "Name: " + customer.name,
    "Email: " + customer.email,
    "Phone: " + customer.phone,
    "Delivery Address: " + customer.address,
    "",
    "ORDER ITEMS",
    "",
    ...items,
    "",
    "PRODUCTS SUBTOTAL: " + peso(cartSubtotal()),

    ...(cart.some(item =>
      getProduct(item.productId)?.sample
    ) ? [
      "Some prices are sample prices; please confirm actual prices."
    ] : []),

    "DELIVERY FEE: To be confirmed",
    "",
    "ADDITIONAL NOTES",
    customer.notes || "None",
    "",
    "Please confirm availability, delivery charges,",
    "payment instructions, and the final total.",
    "",
    "Thank you!"

  ].join("\n");

  const subject =
    "New Order Request - " + customer.name;

  const mailto =

    "mailto:" + STORE.email +

    "?subject=" + encodeURIComponent(subject) +

    "&body=" + encodeURIComponent(body);

  window.location.href = mailto;

  showToast(

    "Your email app should open. Please send the order request."

  );

  // Keep the cart until the customer removes its items.

}

// =======================================================
// 28. CONTACT FORM
// =======================================================

function initializeContactForm() {

  const form =
    document.getElementById("contact-form");

  if (!form) {
    return;
  }

  form.addEventListener("submit", event => {

    event.preventDefault();

    const data =
      new FormData(form);

    const name =
      String(data.get("name") || "").trim();

    const email =
      String(data.get("email") || "").trim();

    const subject =
      String(data.get("subject") || "").trim();

    const message =
      String(data.get("message") || "").trim();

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

    showToast(

      "Please send the message from your email app."

    );

  });

}

// =======================================================
// 29. HERO IMAGE FALLBACK
// =======================================================

function initializeHero() {

  const banner =
    document.querySelector(".hero-banner");

  if (!banner) {
    return;
  }

  function useFallback() {

    banner.onerror = null;

    banner.src = placeholderImage({
      name: "Beauty Collection",
      image: "banner.png"
    });

  }

  banner.addEventListener(
    "error",
    useFallback,
    { once: true }
  );

  if (
    banner.complete &&
    banner.naturalWidth === 0
  ) {

    banner.removeEventListener(
      "error",
      useFallback
    );

    useFallback();

  }

}

// =======================================================
// 30. HOMEPAGE SOCIAL MEDIA INITIALIZATION
// =======================================================

// Only the homepage displays the platform names.
// The footer keeps the website-style labels.

function initializeHomeSocials() {

  const homeSocials =
    document.getElementById("home-socials");

  if (homeSocials) {

    homeSocials.innerHTML =
      socialLinks(true);

  }

}

// =======================================================
// 31. INITIALIZE WEBSITE
// =======================================================

document.addEventListener("DOMContentLoaded", () => {

  renderHeader();

  renderFooter();

  createGlobalUI();

  renderFeaturedProducts();

  initializeCatalog();

  initializeContactForm();

  initializeHero();

  initializeHomeSocials();

  updateCartCount();

  console.log(
    "Nhorjanene Beauty website initialized successfully."
  );

  console.log(
    "Total unique products:",
    PRODUCTS.length
  );

  console.log(
    "All external product images use PNG filenames."
  );

});
