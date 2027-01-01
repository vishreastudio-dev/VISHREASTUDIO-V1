// Short, factual introductions and SEO keywords for category pages. Shown on the page and used as the
// meta description, so they must describe what is actually sold.

export const CATEGORY_COPY = {
  tops: {
    heading: "Women's Tops & Shirts",
    shortTail: "Women's Tops & Cotton Shirts",
    intro: 'Everyday and occasion tops — structured shirts, soft blouses and knits that work as hard with denim as they do with tailoring.',
    complementary: ['pants', 'skirts', 'cardigans'],
  },
  dresses: {
    heading: 'Day Dresses & Evening Silhouettes',
    shortTail: 'Women’s Designer Dresses & Slips',
    intro: 'Day dresses, slip dresses and evening silhouettes. Most are one-of-one, so the size you see is the size we have.',
    complementary: ['long-coats-shrugs', 'cardigans'],
  },
  skirts: {
    heading: 'Midi & Maxi Skirts',
    shortTail: 'Midi & A-Line Skirts',
    intro: 'Midi, maxi and A-line skirts in fabrics that move well — easy to pair with the tops and knits in the edit.',
    complementary: ['tops', 'crop-tops', 'sweaters'],
  },
  pants: {
    heading: 'Tailored Pants & Wide-Leg Trousers',
    shortTail: 'Tailored Wide-Leg Pants & Trousers',
    intro: 'Wide-leg trousers, tailored pants and relaxed fits, cut to sit well from desk to dinner.',
    complementary: ['tops', 'crop-tops', 'sweaters'],
  },
  'crop-tops': {
    heading: 'Crop Tops & Structured Tees',
    shortTail: 'Women’s Fitted Crop Tops & Tees',
    intro: 'Cropped layers and fitted tops, designed to sit neatly over high-waisted skirts and trousers.',
    complementary: ['pants', 'skirts', 'cardigans'],
  },
  'party-dresses': {
    heading: 'Party & Evening Dresses',
    shortTail: 'Evening Party Dresses & Satin Slips',
    intro: 'Dresses for evenings out — satin, sequin and fluid fabrics in deeper colours.',
    complementary: ['long-coats-shrugs', 'cardigans'],
  },
  'coord-sets': {
    heading: 'Co-ord Sets & Matching Outfits',
    shortTail: 'Women’s Two-Piece Co-ord Sets',
    intro: 'Matching sets you can wear together or split — a top and bottom chosen to work on their own too.',
    complementary: ['long-coats-shrugs', 'cardigans'],
  },
  sweaters: {
    heading: 'Knitwear Sweaters & Pullovers',
    shortTail: 'Women’s Knitwear Sweaters & Pullovers',
    intro: 'Knitwear for cooler days and air-conditioned offices, from fine-gauge pullovers to chunkier knits.',
    complementary: ['pants', 'skirts'],
  },
  'long-coats-shrugs': {
    heading: 'Long Coats & Lightweight Shrugs',
    shortTail: 'Women’s Long Coats, Capes & Shrugs',
    intro: 'Long layers, shrugs and light coats to finish an outfit without adding bulk.',
    complementary: ['dresses', 'pants'],
  },
  'sweatshirts-hoodies': {
    heading: 'Sweatshirts & Relaxed Hoodies',
    shortTail: 'Cotton Sweatshirts & Relaxed Hoodies',
    intro: 'Relaxed sweatshirts and hoodies in soft, heavier jersey for off-duty days.',
    complementary: ['pants', 'tops'],
  },
  cardigans: {
    heading: 'Knit Cardigans & Fine Layers',
    shortTail: 'Fine Knit Cardigans & Layers',
    intro: 'Cardigans in soft knits — easy layers for travel, offices and evenings.',
    complementary: ['dresses', 'crop-tops', 'tops'],
  },
};

export const categoryIntro = (slug, name) =>
  CATEGORY_COPY[slug]?.intro || (name ? `${name} from Vishrea Studio — one-of-one and small-run pieces, with studio pickup in Bengaluru and delivery across India.` : null);

export const categoryShortTail = (slug, fallback) =>
  CATEGORY_COPY[slug]?.shortTail || fallback || 'Curated Womenswear';

export const categoryHeading = (slug, fallback) =>
  CATEGORY_COPY[slug]?.heading || fallback || 'Curated Collection';

export const complementaryCategories = (slug) =>
  CATEGORY_COPY[slug]?.complementary || [];

