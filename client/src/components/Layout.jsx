import React, { lazy, Suspense, useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { ShoppingProfileSwitcher } from './ShoppingProfileSwitcher';
import { WhatsAppFloatingButton } from './WhatsAppFloatingButton';
import { useLikes } from '../lib/likes';
import { ScrollProgressBar } from './ScrollProgressBar';
import {
  NavSearchIcon as SearchIcon,
  CloseIcon,
  ArrowIcon,
  ShopIcon,
  PremiumIcon,
  MembershipIcon,
  ColourPaletteIcon,
  GiftingIcon,
  WardrobeIcon,
  OrdersIcon,
  AccountIcon,
  ContactIcon,
  AdminIcon,
  MenuIcon,
  HeartIcon,
  SparkleIcon,
  StarIcon,
} from './NavIcons';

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

const NAV = [
  ['/catalogue', 'Shop'],
  ['/catalogue?collection=premium', 'Premium'],
  ['/membership', 'Membership'],
  ['/skin-tone', 'Find your colours'],
  ['/gifting', 'Gifting'],
];

const DRAWER_COLLECTIONS = [
  { to: '/catalogue', num: '01', label: 'Shop', desc: 'All curated pieces', Icon: ShopIcon },
  { to: '/catalogue?collection=premium', num: '02', label: 'Premium', desc: 'Signature 1-of-1 edit', Icon: PremiumIcon, accent: 'gold' },
];

const DRAWER_EXPERIENCES = [
  { to: '/membership', num: '03', label: 'Membership', desc: 'Walkin Wardrobe access', Icon: MembershipIcon, accent: 'gold' },
  { to: '/skin-tone', num: '04', label: 'Find Your Colours', desc: 'On-device colour palette', Icon: ColourPaletteIcon, accent: 'palette' },
  { to: '/gifting', num: '05', label: 'Gifting', desc: 'Prepaid gift experiences', Icon: GiftingIcon },
  { to: '/wardrobe', num: '06', label: 'Wardrobe & Likes', desc: 'Saved silhouettes', Icon: WardrobeIcon, showLikes: true },
  { to: '/orders', num: '07', label: 'Orders', desc: 'Tracking & exchanges', Icon: OrdersIcon },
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
  const [scrolled, setScrolled] = useState(false);
  const [toast, setToast] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled((window.scrollY || 0) > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
          <span style={{ color: 'var(--vs-gold, #b89560)', fontWeight: 700, whiteSpace: 'nowrap', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <SparkleIcon size={12} />
            STUDIO PRIVILEGE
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
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <ScrollProgressBar />
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
        <Link className="wordmark vs-wordmark-logo" to="/" aria-label="Vishrea Studio Home">
          <img
            src="/assets/vishrea-logo.jpg"
            alt="Vishrea Studio"
            className="vs-header-logo"
            width="180"
            height="62"
            loading="eager"
            decoding="async"
          />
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
            <HeartIcon filled={likesCount > 0} size={17} color="var(--vs-gold, #b89560)" />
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
          <HeartIcon filled size={15} color="var(--vs-gold, #b89560)" />
          <span>{toast.text}</span>
        </div>
      )}
      {menuOpen && (
        <div
          className="mobile-menu vs-drawer-overlay"
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          onClick={(e) => e.target === e.currentTarget && setMenuOpen(false)}
        >
          <nav className="vs-drawer-panel" aria-label="Mobile navigation">
            <div className="vs-drawer-header">
              <div>
                <Link className="wordmark vs-wordmark-logo" to="/" onClick={() => setMenuOpen(false)} aria-label="Vishrea Studio Home">
                  <img
                    src="/assets/vishrea-logo.jpg"
                    alt="Vishrea Studio"
                    className="vs-header-logo"
                    width="160"
                    height="55"
                    loading="eager"
                    decoding="async"
                  />
                </Link>
                <p className="vs-drawer-subtitle">Bengaluru Atelier</p>
              </div>
              <button
                type="button"
                className="vs-drawer-close"
                aria-label="Close navigation menu"
                onClick={() => setMenuOpen(false)}
              >
                <CloseIcon />
              </button>
            </div>

            <div className="vs-drawer-body">
              <div className="vs-drawer-utilities">
                <ShoppingProfileSwitcher isMobile />
                <button
                  type="button"
                  className="vs-drawer-search"
                  onClick={() => {
                    setMenuOpen(false);
                    setSearchOpen(true);
                  }}
                >
                  <SearchIcon />
                  <span>Search collection…</span>
                </button>
              </div>

              <div className="vs-drawer-section">
                <p className="vs-drawer-group-label">Collections</p>
                <div className="vs-drawer-list">
                  {DRAWER_COLLECTIONS.map(({ to, num, label, desc, Icon, accent }, idx) => {
                    const isActive =
                      to.includes('?')
                        ? `${location.pathname}${location.search}` === to
                        : location.pathname === to && !location.search;
                    return (
                      <Link
                        key={to}
                        to={to}
                        className={`vs-drawer-item${isActive ? ' is-active' : ''}${accent ? ` is-${accent}` : ''}`}
                        style={{ '--vs-idx': idx }}
                      >
                        <span className="vs-drawer-num">{num}</span>
                        <span className="vs-drawer-icon"><Icon /></span>
                        <span className="vs-drawer-copy">
                          <strong>{label}</strong>
                          <small>{desc}</small>
                        </span>
                        <span className="vs-drawer-arrow"><ArrowIcon /></span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="vs-drawer-section">
                <p className="vs-drawer-group-label">Atelier &amp; You</p>
                <div className="vs-drawer-list">
                  {DRAWER_EXPERIENCES.map(({ to, num, label, desc, Icon, accent, showLikes }, idx) => {
                    const isActive = location.pathname === to || location.pathname.startsWith(`${to}/`);
                    return (
                      <Link
                        key={to}
                        to={to}
                        className={`vs-drawer-item${isActive ? ' is-active' : ''}${accent ? ` is-${accent}` : ''}`}
                        style={{ '--vs-idx': idx + 2 }}
                      >
                        <span className="vs-drawer-num">{num}</span>
                        <span className="vs-drawer-icon"><Icon /></span>
                        <span className="vs-drawer-copy">
                          <strong>{label}</strong>
                          <small>{desc}</small>
                        </span>
                        {showLikes && likesCount > 0 ? (
                          <span className="vs-drawer-badge">{likesCount}</span>
                        ) : (
                          <span className="vs-drawer-arrow"><ArrowIcon /></span>
                        )}
                      </Link>
                    );
                  })}

                  <Link
                    to={user ? '/account' : '/login'}
                    className={`vs-drawer-item${location.pathname === '/account' || location.pathname === '/login' ? ' is-active' : ''}`}
                    style={{ '--vs-idx': 7 }}
                  >
                    <span className="vs-drawer-num">08</span>
                    <span className="vs-drawer-icon"><AccountIcon /></span>
                    <span className="vs-drawer-copy">
                      <strong>{user ? 'Account' : 'Sign in'}</strong>
                      <small>{user ? 'Profile & wearer sizes' : 'One-time email access'}</small>
                    </span>
                    <span className="vs-drawer-arrow"><ArrowIcon /></span>
                  </Link>

                  <Link
                    to="/contact"
                    className={`vs-drawer-item${location.pathname === '/contact' ? ' is-active' : ''}`}
                    style={{ '--vs-idx': 8 }}
                  >
                    <span className="vs-drawer-num">09</span>
                    <span className="vs-drawer-icon"><ContactIcon /></span>
                    <span className="vs-drawer-copy">
                      <strong>Contact</strong>
                      <small>Studio &amp; appointments</small>
                    </span>
                    <span className="vs-drawer-arrow"><ArrowIcon /></span>
                  </Link>

                  {user?.is_admin && (
                    <Link
                      to="/admin"
                      className={`vs-drawer-item is-gold${location.pathname.startsWith('/admin') ? ' is-active' : ''}`}
                      style={{ '--vs-idx': 9 }}
                    >
                      <span className="vs-drawer-num">10</span>
                      <span className="vs-drawer-icon"><AdminIcon /></span>
                      <span className="vs-drawer-copy">
                        <strong>Admin Studio</strong>
                        <small>Store &amp; orders panel</small>
                      </span>
                      <span className="vs-drawer-arrow"><ArrowIcon /></span>
                    </Link>
                  )}
                </div>
              </div>
            </div>

            <div className="vs-drawer-footer">
              <span>10:30 AM – 8:30 PM · Bengaluru</span>
              <a href="https://wa.me/916364116567" target="_blank" rel="noopener noreferrer">
                WhatsApp Studio ↗
              </a>
            </div>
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

const BotanicalFlourish = () => (
  <svg className="vs-footer-botanical" viewBox="0 0 110 170" fill="none" aria-hidden="true" focusable="false">
    <path d="M52 162C56 128 62 96 58 64C55 44 48 26 42 14" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    <path d="M56 118C74 108 92 94 98 76C80 78 65 92 56 118Z" stroke="currentColor" strokeWidth="0.95" strokeLinejoin="round" />
    <path d="M56 118C70 100 84 89 96 77" stroke="currentColor" strokeWidth="0.6" strokeOpacity="0.6" />
    <path d="M58 92C42 84 26 70 20 52C38 56 50 70 58 92Z" stroke="currentColor" strokeWidth="0.95" strokeLinejoin="round" />
    <path d="M58 92C44 76 32 65 22 54" stroke="currentColor" strokeWidth="0.6" strokeOpacity="0.6" />
    <path d="M50 56C64 44 72 28 70 12C56 20 48 36 50 56Z" stroke="currentColor" strokeWidth="0.95" strokeLinejoin="round" />
    <path d="M46 42C36 30 22 24 10 24C20 36 32 42 46 42Z" stroke="currentColor" strokeWidth="0.9" strokeLinejoin="round" />
    <path d="M59 138C72 136 86 128 92 116C78 118 67 126 59 138Z" stroke="currentColor" strokeWidth="0.85" strokeLinejoin="round" />
  </svg>
);

export const Footer = () => (
  <>
    <footer className="footer vs-footer-luxury">
      <div className="vs-footer-top">
        <div className="vs-footer-brand">
          <Link className="wordmark vs-footer-wordmark" to="/">
            VISHREA <i aria-hidden="true">|</i> <span>STUDIO</span>
          </Link>
          <p className="vs-footer-desc">
            Vishrea Studio is a boutique womenswear studio in Bengaluru creating one-of-a-kind pieces and timeless designs — tops, dresses, co-ord sets and layers — with studio pickup and delivery across India.
          </p>
          <div className="vs-footer-socials" aria-label="Social links">
            <a href="https://www.instagram.com/vishrea_studio/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href="https://wa.me/916364116567" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp Studio">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.7-5.4A8.4 8.4 0 1 1 21 11.5Z" />
              </svg>
            </a>
            <a href="https://www.google.com/search?kgmid=%2Fg%2F11mlpxsxf5" target="_blank" rel="noopener noreferrer" aria-label="Google Maps & Reviews" title="5.0 Stars on Google">
              <StarIcon size={13} />
            </a>
            <a href="tel:+916364116567" aria-label="Call Studio" title="Call +91 6364116567">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
              </svg>
            </a>
          </div>
          <a
            href="https://www.google.com/search?kgmid=%2Fg%2F11mlpxsxf5"
            target="_blank"
            rel="noopener noreferrer"
            className="vs-footer-rating"
          >
            <span className="vs-footer-rating-score">5.0 <StarIcon size={11} /></span>
            <span>(47 Google Reviews)</span>
            <span className="vs-footer-rating-sep">·</span>
            <span className="vs-footer-rating-link">Google Maps ↗</span>
          </a>
        </div>

        <span className="vs-footer-vrule" aria-hidden="true" />

        <nav className="footer-links vs-footer-nav" aria-label="Footer">
          <div>
            <h2 className="footer-title">Shop Collections</h2>
            <Link to="/catalogue">All Collections</Link>
            {FOOTER_CATEGORIES.slice(0, 6).map(([slug, name]) => (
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
          </div>
        </nav>

        <span className="vs-footer-vrule" aria-hidden="true" />

        <div className="vs-footer-signature" aria-hidden="true">
          <p className="vs-footer-tagline">
            WEAR<br />
            YOUR<br />
            STORY
          </p>
          <span className="vs-footer-tagline-rule" />
          <BotanicalFlourish />
        </div>
      </div>

      <div className="footer-bottom vs-footer-bottom">
        <span>© {new Date().getFullYear()} VISHREA STUDIO · Hebbagodi, Bengaluru. All rights reserved.</span>
        <div className="vs-footer-legal-links">
          <Link to="/legal/privacy">Privacy Policy</Link>
          <span aria-hidden="true">|</span>
          <Link to="/legal/terms">Terms &amp; Conditions</Link>
          <span aria-hidden="true">|</span>
          <Link to="/contact">Contact Us</Link>
        </div>
      </div>
    </footer>
    <WhatsAppFloatingButton />
  </>
);
