import React, { lazy, Suspense, useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { ShoppingProfileSwitcher } from './ShoppingProfileSwitcher';
import { WhatsAppFloatingButton } from './WhatsAppFloatingButton';
import { useLikes } from '../lib/likes';

// The search panel loads on first use; hovering or focusing the button fetches it early. If it
// cannot load (offline, or a tab left open across a deploy), the full catalogue page opens instead.
const loadSearch = () => import('./SearchOverlay');
const prefetchSearch = () => {
  loadSearch().catch(() => {});
};
const OpenCatalogue = () => {
  useEffect(() => window.location.assign('/catalogue'), []);
  return null;
};
const SearchOverlay = lazy(() =>
  loadSearch().then(
    (m) => ({ default: m.SearchOverlay }),
    () => ({ default: OpenCatalogue })
  )
);

const SearchIcon = () => (
  <svg className="search-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4.5 4.5" />
  </svg>
);

const NAV = [
  ['/catalogue', 'Shop'],
  ['/catalogue?collection=premium', 'Premium'],
  ['/membership', 'Membership'],
  ['/skin-tone', 'Find your colours'],
  ['/gifting', 'Gifting'],
];

const FOOTER_CATEGORIES = [
  ['tops', 'Tops & Blouses'],
  ['dresses', 'Bespoke Dresses'],
  ['coord-sets', 'Co-ord Sets'],
  ['pants', 'Tailored Trousers'],
  ['party-dresses', 'Party & Occasion Wear'],
  ['crop-tops', 'Crop Tops'],
  ['cardigans', 'Cardigans & Knitwear'],
  ['long-coats-shrugs', 'Long Coats & Shrugs'],
  ['sweatshirts-hoodies', 'Sweatshirts & Hoodies'],
  ['skirts', 'Skirts'],
];

export const Header = () => {
  const { cartCount, user, myOffers } = useStore();
  const { count: likesCount } = useLikes();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const onToast = (e) => {
      const payload = typeof e.detail === 'object' && e.detail !== null ? e.detail : { text: String(e.detail) };
      setToast(payload);
      const timer = setTimeout(() => setToast(null), 2500);
      return () => clearTimeout(timer);
    };
    window.addEventListener('vishrea_toast', onToast);
    return () => window.removeEventListener('vishrea_toast', onToast);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search]);
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const activeOffers = (myOffers || []).filter((o) => !o.is_redeemed);

  return (
    <>
      <a href="#main-content" className="skip-to-content">Skip to main content</a>
      {user && activeOffers.length > 0 ? (
        <div className="announcement announcement-vip" style={{ background: '#1c1b1a', color: '#e8ded2' }}>
          <span style={{ color: '#d4af37', fontWeight: 700, whiteSpace: 'nowrap', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            ✦ STUDIO PRIVILEGE
          </span>
          <span style={{ whiteSpace: 'nowrap' }}>
            USE CODE <strong style={{ color: '#fff', letterSpacing: '0.08em', padding: '0 3px', textDecoration: 'underline' }}>{activeOffers[0].code}</strong> FOR {activeOffers[0].discount_type === 'percentage' ? `${activeOffers[0].discount_value}% OFF` : `₹${activeOffers[0].discount_value} OFF`}
          </span>
          <span style={{ opacity: 0.4, margin: '0 2px' }}>·</span>
          <Link to="/account#studio-offers" style={{ color: '#d4af37', textDecoration: 'underline', fontWeight: 600, whiteSpace: 'nowrap' }}>
            VIEW OFFER →
          </Link>
        </div>
      ) : (
        <div className="announcement">
          <span className="announcement-pickup">Free studio pickup in Bengaluru</span>
          <span className="announcement-sep" aria-hidden="true"> · </span>
          <span className="announcement-delivery">₹99 delivery across India · Free delivery above ₹1,000</span>
        </div>
      )}
      <header className="site-header">
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>
        <Link className="wordmark" to="/">
          VISHREA <span>STUDIO</span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          {NAV.map(([to, label]) => (
            <NavLink key={to} to={to} end>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="header-actions">
          <button
            type="button"
            className="search-trigger"
            aria-label="Search"
            aria-haspopup="dialog"
            aria-expanded={searchOpen}
            onPointerEnter={prefetchSearch}
            onFocus={prefetchSearch}
            onClick={() => {
              setMenuOpen(false);
              setSearchOpen(true);
            }}
          >
            <SearchIcon />
            <span className="search-trigger-label" aria-hidden="true">Search</span>
          </button>
          <ShoppingProfileSwitcher />
          <Link
            className="likes-button"
            to="/wardrobe"
            aria-label={`Likes (${likesCount} saved)`}
            title="Saved & Liked Pieces"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill={likesCount > 0 ? '#7B1426' : 'none'} stroke={likesCount > 0 ? '#7B1426' : 'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            <span className="likes-label">Likes</span>
            {likesCount > 0 && <span className="likes-count-badge">{likesCount}</span>}
          </Link>
          <Link className="account-link" to={user ? '/account' : '/login'}>{user ? 'Account' : 'Sign in'}</Link>
          <Link className="bag-button" to="/cart" aria-label={`Shopping bag, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}>
            Bag <span id="bagCount">{cartCount}</span>
          </Link>
        </div>
      </header>
      {toast && (
        <div className="vishrea-global-toast" role="status" aria-live="polite">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="#7B1426" stroke="#7B1426" strokeWidth="2" aria-hidden="true">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
          <span>{toast.text}</span>
        </div>
      )}
      {menuOpen && (
        <div className="mobile-menu" id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu" onClick={(e) => e.target === e.currentTarget && setMenuOpen(false)}>
          <nav aria-label="Mobile navigation">
            <div style={{ padding: '0 0 16px 0', borderBottom: '1px solid var(--line, #e2dcd7)', marginBottom: 12 }}>
              <ShoppingProfileSwitcher isMobile />
            </div>
            <button
              type="button"
              className="mobile-search-btn"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                width: '100%',
                padding: '10px 0',
                background: 'none',
                border: 'none',
                borderBottom: '1px solid var(--line, #e2dcd7)',
                color: 'inherit',
                font: 'inherit',
                fontSize: 15,
                fontWeight: 500,
                cursor: 'pointer',
                textAlign: 'left',
                marginBottom: 8,
              }}
              onClick={() => {
                setMenuOpen(false);
                setSearchOpen(true);
              }}
            >
              <SearchIcon />
              <span>Search collection…</span>
            </button>
            {NAV.map(([to, label]) => (
              <Link key={to} to={to}>{label}</Link>
            ))}
            <Link to="/wardrobe" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span>Wardrobe &amp; Likes</span>
              {likesCount > 0 && <span style={{ background: '#7B1426', color: '#fff', fontSize: 11, padding: '2px 8px', borderRadius: 10, fontWeight: 700 }}>{likesCount}</span>}
            </Link>
            <Link to="/orders">Orders</Link>
            <Link className="account-link" to={user ? '/account' : '/login'}>{user ? 'Account' : 'Sign in'}</Link>
            {user?.is_admin && <Link to="/admin">Admin studio</Link>}
            <Link to="/contact">Contact</Link>
          </nav>
        </div>
      )}
      {searchOpen && (
        <Suspense fallback={null}>
          <SearchOverlay onClose={() => setSearchOpen(false)} />
        </Suspense>
      )}
    </>
  );
};

export const Footer = () => (
  <>
    <footer className="footer">
      <div>
        <Link className="wordmark" to="/">
          VISHREA <span>STUDIO</span>
        </Link>
        <p>Vishrea Studio is a boutique womenswear studio in Bengaluru creating one-of-one pieces and timeless designs — tops, dresses, co-ord sets and layers — with studio pickup and delivery across India.</p>
        <address style={{ fontStyle: 'normal', marginTop: 14, fontSize: 13, color: '#b8adaf', lineHeight: 1.6 }}>
          <strong style={{ color: '#ffffff', display: 'block', marginBottom: 2 }}>Bengaluru Atelier &amp; Studio</strong>
          <span>16, 4th Cross, Kammasandra Rd, Hebbagodi,</span><br />
          <span>Electronic City Phase 2, Bengaluru, Karnataka 560100</span><br />
          <span style={{ color: '#ded6d9' }}>WhatsApp: <a href="https://wa.me/916364116567" target="_blank" rel="noopener noreferrer" style={{ color: '#ffffff', textDecoration: 'none' }}>+91 6364116567</a> · Phone: <a href="tel:+916364116567" style={{ color: '#ffffff', textDecoration: 'none' }}>+91 6364116567</a></span><br />
          <span style={{ color: '#ded6d9' }}>Hours: 10:30 AM – 8:30 PM (Monday–Sunday)</span><br />
          <a
            href="https://www.google.com/search?kgmid=%2Fg%2F11mlpxsxf5"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: '#e5c583',
              fontWeight: 500,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              marginTop: 6,
              textDecoration: 'none',
              borderBottom: '1px solid rgba(229, 197, 131, 0.45)',
              paddingBottom: 2,
              transition: 'all 0.2s ease',
            }}
          >
            <span style={{ color: '#f59e0b', fontWeight: 600 }}>5.0 ★</span>
            <span style={{ color: '#f3ecee' }}>(47 Google Reviews)</span>
            <span style={{ color: 'rgba(255, 255, 255, 0.35)' }}>·</span>
            <span style={{ color: '#e5c583' }}>Open in Google Maps ↗</span>
          </a>
        </address>
      </div>
      <nav className="footer-links" aria-label="Footer">
        <div>
          <h2 className="footer-title">Shop Collections</h2>
          <Link to="/catalogue">All Collections</Link>
          {FOOTER_CATEGORIES.map(([slug, name]) => (
            <Link key={slug} to={`/catalogue/${slug}`}>{name}</Link>
          ))}
        </div>
        <div>
          <h2 className="footer-title">Studio &amp; Styling</h2>
          <Link to="/membership">Walkin Wardrobe Membership</Link>
          <Link to="/skin-tone">Colour &amp; Style Analysis</Link>
          <Link to="/gifting">Studio Gift Experiences</Link>
          <Link to="/contact">Atelier Contact &amp; Appointments</Link>
        </div>
        <div>
          <h2 className="footer-title">Customer Care</h2>
          <Link to="/orders">Orders &amp; Exchanges</Link>
          <Link to="/account">My Account</Link>
          <Link to="/legal/returns">Refunds &amp; Exchange Policy</Link>
          <Link to="/legal/shipping">Shipping &amp; Pan-India Delivery</Link>
          <Link to="/legal/exchange-damage">Damage Policy Window</Link>
          <Link to="/legal/privacy">Privacy Policy</Link>
          <Link to="/legal/terms">Terms of Service</Link>
        </div>
      </nav>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Vishrea Studio · Hebbagodi, Bengaluru</span>
        <span>Prices in INR, including GST</span>
      </div>
    </footer>
    <WhatsAppFloatingButton />
  </>
);
