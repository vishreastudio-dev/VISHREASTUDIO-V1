const ILLUSTRATED_PLACEHOLDERS = [
  '/assets/placeholders/placeholder-editorial.jpg',
  '/assets/placeholders/placeholder-dress.jpg',
  '/assets/placeholders/placeholder-top.jpg',
  '/assets/placeholders/placeholder-knit.jpg',
];

const CATEGORY_PLACEHOLDER = {
  Tops: '/assets/placeholders/placeholder-top.jpg',
  Skirts: '/assets/placeholders/placeholder-top.jpg',
  'Crop Tops': '/assets/placeholders/placeholder-top.jpg',
  Dresses: '/assets/placeholders/placeholder-dress.jpg',
  'Party Dresses': '/assets/placeholders/placeholder-dress.jpg',
  Sweaters: '/assets/placeholders/placeholder-knit.jpg',
  'Long Coats & Shrugs': '/assets/placeholders/placeholder-knit.jpg',
  'Sweatshirts & Hoodies': '/assets/placeholders/placeholder-knit.jpg',
  Cardigans: '/assets/placeholders/placeholder-knit.jpg',
  Pants: '/assets/placeholders/placeholder-editorial.jpg',
  'Coord Sets': '/assets/placeholders/placeholder-editorial.jpg',
};

function stablePlaceholderFor(p) {
  const key = String(p?.id || p?.slug || p?.name || '');
  if (!key) return ILLUSTRATED_PLACEHOLDERS[0];
  let hash = 0;
  for (let i = 0; i < key.length; i += 1) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  return ILLUSTRATED_PLACEHOLDERS[hash % ILLUSTRATED_PLACEHOLDERS.length];
}

// Product image resolver: uses admin-uploaded image when present,
// otherwise falls back to bespoke Vishrea Studio editorial illustrations.
export const imageFor = (p) => {
  if (p?.image_url) return p.image_url;
  if (p?.category && CATEGORY_PLACEHOLDER[p.category]) {
    return CATEGORY_PLACEHOLDER[p.category];
  }
  return stablePlaceholderFor(p);
};

/**
 * `srcset` for image hosts that resize on request (Unsplash: `w=` with `auto=format` serves
 * WebP/AVIF), so phones download a card-sized image. Other URLs (uploads) are left as they are.
 */
export function srcSetFor(url, widths = [320, 480, 720, 960]) {
  try {
    const u = new URL(url);
    if (u.hostname !== 'images.unsplash.com') return undefined;
    if (!u.searchParams.has('auto')) u.searchParams.set('auto', 'format');
    return widths
      .map((w) => {
        u.searchParams.set('w', String(w));
        return `${u.toString()} ${w}w`;
      })
      .join(', ');
  } catch {
    return undefined;
  }
}
