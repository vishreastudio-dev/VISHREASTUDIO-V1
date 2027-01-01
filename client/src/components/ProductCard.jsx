import React from 'react';
import { Link } from 'react-router-dom';
import { imageFor, srcSetFor } from '../lib/imageFor';
import { formatINR } from '../lib/api';
import { useStore } from '../context/StoreContext';
import { useLikes, toggleLike } from '../lib/likes';
import { HeartIcon } from './NavIcons';

export const priceLabel = (p) => {
  if (p?.price_inr === null || p?.price_inr === undefined) return 'Price on request';
  return p.price_max_inr && p.price_max_inr > p.price_inr ? `From ${formatINR(p.price_inr)}` : formatINR(p.price_inr);
};

const altFor = (p) => `${p.name}${p.color ? ` in ${p.color.toLowerCase()}` : ''}${p.category ? ` - ${p.category}` : ''} — Vishrea Studio`;

const BADGE_ICON_PROPS = {
  width: 11,
  height: 11,
  viewBox: '0 0 16 16',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
  style: { flexShrink: 0 },
};

const BadgeIcon = ({ kind }) => {
  if (kind === 'home' || kind === 'sold') {
    return (
      <svg {...BADGE_ICON_PROPS}>
        <path d="M2.5 7.5 8 3l5.5 4.5" />
        <path d="M4.2 6.8V13h7.6V6.8" />
      </svg>
    );
  }
  if (kind === 'offer') {
    return (
      <svg {...BADGE_ICON_PROPS}>
        <path d="M2.5 8.2V3h5.2l5.8 5.8-5.2 5.2L2.5 8.2Z" />
        <circle cx="5.5" cy="5.8" r="0.9" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (kind === 'one') {
    return (
      <svg {...BADGE_ICON_PROPS}>
        <path d="M8 2 13 8l-5 6-5-6 5-6Z" />
      </svg>
    );
  }
  return (
    <svg {...BADGE_ICON_PROPS}>
      <path d="M8 2.2 9.4 6.6 13.8 8 9.4 9.4 8 13.8 6.6 9.4 2.2 8 6.6 6.6 8 2.2Z" />
    </svg>
  );
};

function badgeMetaFor(p) {
  const inline = { display: 'inline-flex', alignItems: 'center', gap: 5 };
  if (p.available === false) {
    return { label: 'Gone to a new home', kind: 'home', cls: 'product-badge is-sold-out', style: inline };
  }
  const hasOffer = Number(p.compare_at_price) > Number(p.price_inr) && Number(p.price_inr) > 0;
  if (p.badge) {
    const raw = String(p.badge).toLowerCase();
    const kind = raw.includes('sold') || raw.includes('home') ? 'home' : raw.includes('off') || raw.includes('sale') || raw.includes('deal') ? 'offer' : raw.includes('1 of 1') || raw.includes('one') || raw.includes('limit') ? 'one' : 'sparkle';
    return { label: p.badge, kind, cls: `product-badge${kind === 'home' ? ' is-sold-out' : kind === 'offer' ? ' is-offer' : ''}`, style: inline };
  }
  if (hasOffer) {
    const pct = Math.round(((Number(p.compare_at_price) - Number(p.price_inr)) / Number(p.compare_at_price)) * 100);
    return { label: pct >= 5 ? `${pct}% off` : 'Offer', kind: 'offer', cls: 'product-badge is-offer', style: inline };
  }
  if (p.is_one_of_one) {
    return { label: '1 of 1', kind: 'one', cls: 'product-badge one-of-one-badge', style: inline };
  }
  return null;
}

export const ProductCard = ({ product: p, className = 'product-card', showAvailability = false, eager = false }) => {
  const { user } = useStore();
  const { isLiked } = useLikes();
  const liked = Boolean(isLiked(p.id) || isLiked(p.slug));
  const badge = badgeMetaFor(p);

  const handleHeartClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleLike(p, user);
  };

  const productTitle = `${p.name}${p.category ? ` - ${p.category}` : ''}`;

  return (
    <Link
      className={`${className}${p.available === false ? ' is-sold' : ''}`}
      to={`/product/${encodeURIComponent(p.slug || p.id)}`}
      title={productTitle}
      aria-label={productTitle}
    >
      <div className="product-image">
        <img
          src={imageFor(p)}
          srcSet={srcSetFor(imageFor(p))}
          sizes="(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 25vw"
          alt={altFor(p)}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          width="400"
          height="500"
        />
        {/* Floating Heart / Like Button for quick saving */}
        <button
          type="button"
          className={`product-card-heart ${liked ? 'is-liked' : ''}`}
          onClick={handleHeartClick}
          aria-label={liked ? `Remove ${p.name} from Likes` : `Save ${p.name} to Likes`}
        >
          <HeartIcon filled={liked} size={16} color="var(--vs-gold, #b89560)" />
        </button>

        {badge ? (
          <span className={badge.cls} style={badge.style}>
            <BadgeIcon kind={badge.kind} />
            <span>{badge.label}</span>
          </span>
        ) : null}
      </div>
      <div className="product-meta">
        <small>{p.category || 'Vishrea Studio'}</small>
        <h3>{p.name}</h3>
        <p>
          {priceLabel(p)}
          {p.compare_at_price ? <span className="price-compare">{formatINR(p.compare_at_price)}</span> : null}
        </p>
        {showAvailability && p.available !== false && (
          <small className="product-sizes">{p.is_one_of_one ? `One of one${p.sizes?.length ? ` · ${p.sizes[0]}` : ''}` : p.sizes?.length ? p.sizes.join(' · ') : ''}</small>
        )}
      </div>
    </Link>
  );
};
