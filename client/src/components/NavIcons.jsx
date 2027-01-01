import React from 'react';

const base = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.45,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
};

export const NavSearchIcon = () => (
  <svg className="search-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4.5 4.5" />
  </svg>
);

export const CloseIcon = () => (
  <svg {...base} width={18} height={18}>
    <path d="M18 6 6 18" />
    <path d="M6 6 18 18" />
  </svg>
);

export const ArrowIcon = () => (
  <svg {...base} width={15} height={15}>
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

export const ShopIcon = () => (
  <svg {...base}>
    <path d="M6 8h12l1.2 12H4.8L6 8Z" />
    <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    <path d="M10 13.5h4" />
  </svg>
);

export const PremiumIcon = () => (
  <svg {...base}>
    <path d="M12 3 4.5 9.5 12 21l7.5-11.5L12 3Z" />
    <path d="M4.5 9.5h15" />
    <path d="m9 9.5 3-6.5 3 6.5" />
    <path d="m9 9.5 3 11.5 3-11.5" />
  </svg>
);

export const MembershipIcon = () => (
  <svg {...base}>
    <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
    <path d="M2.5 9.5h19" />
    <path d="M7 14.5h4" />
    <path
      d="m16.5 12.2.7 1.5 1.6.2-1.2 1.1.3 1.6-1.4-.8-1.4.8.3-1.6-1.2-1.1 1.6-.2.7-1.5Z"
      fill="var(--vs-gold, #b89560)"
      stroke="var(--vs-gold, #b89560)"
      strokeWidth="0.6"
    />
  </svg>
);

export const ColourPaletteIcon = () => (
  <svg {...base} viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="9" stroke="#d5c9b8" strokeWidth="1.1" />
    <circle cx="12" cy="7.3" r="2.2" fill="#d9a594" stroke="none" />
    <circle cx="16.4" cy="10.4" r="2.2" fill="#b89560" stroke="none" />
    <circle cx="14.7" cy="15.5" r="2.2" fill="#6f8072" stroke="none" />
    <circle cx="9.3" cy="15.5" r="2.2" fill="#7a4c56" stroke="none" />
    <circle cx="7.6" cy="10.4" r="2.2" fill="#c9b49c" stroke="none" />
  </svg>
);

export const GiftingIcon = () => (
  <svg {...base}>
    <rect x="3.5" y="9" width="17" height="11.5" rx="1.5" />
    <path d="M2.5 9h19v3.2h-19z" />
    <path d="M12 9v11.5" />
    <path d="M12 9c-1.8 0-4.2-1.1-4.2-3a2 2 0 0 1 3.4-1.4L12 5.5l.8-.9A2 2 0 0 1 16.2 6c0 1.9-2.4 3-4.2 3Z" />
  </svg>
);

export const WardrobeIcon = () => (
  <svg {...base}>
    <path d="M12 5.5a2 2 0 1 1 2 2c0 1-1.3 1.4-2 2.2v1.3" />
    <path d="M3.5 18.2 12 11l8.5 7.2a1.2 1.2 0 0 1-.8 2.1H4.3a1.2 1.2 0 0 1-.8-2.1Z" />
    <path d="M12 15.2c.7-.8 2-.6 2.1.4.1.9-1.1 1.7-2.1 2.4-1-.7-2.2-1.5-2.1-2.4.1-1 1.4-1.2 2.1-.4Z" stroke="var(--vs-gold, #b89560)" fill="var(--vs-gold-soft, rgba(184,149,96,0.18))" />
  </svg>
);

export const OrdersIcon = () => (
  <svg {...base}>
    <path d="m12 3 8 4.3v9.4L12 21l-8-4.3V7.3L12 3Z" />
    <path d="m12 12 8-4.7" />
    <path d="M12 12v9" />
    <path d="m12 12-8-4.7" />
    <path d="m8 5.2 8 4.5" stroke="var(--vs-gold, #b89560)" />
  </svg>
);

export const AccountIcon = () => (
  <svg {...base}>
    <circle cx="12" cy="8.2" r="3.6" />
    <path d="M4.8 19.5a7.2 7.2 0 0 1 14.4 0" />
  </svg>
);

export const ContactIcon = () => (
  <svg {...base}>
    <path d="M12 21s6.5-5.6 6.5-10.8a6.5 6.5 0 1 0-13 0C5.5 15.4 12 21 12 21Z" />
    <circle cx="12" cy="10" r="2.2" />
  </svg>
);

export const AdminIcon = () => (
  <svg {...base}>
    <rect x="3.5" y="3.5" width="7" height="7" rx="1.2" />
    <rect x="13.5" y="3.5" width="7" height="7" rx="1.2" />
    <rect x="3.5" y="13.5" width="7" height="7" rx="1.2" />
    <rect x="13.5" y="13.5" width="7" height="7" rx="1.2" stroke="var(--vs-gold, #b89560)" />
  </svg>
);

export const MenuIcon = () => (
  <svg {...base} width={19} height={19}>
    <path d="M4 7h16" />
    <path d="M4 12h12" />
    <path d="M4 17h16" />
  </svg>
);

export const HeartIcon = ({ filled = false, size = 17, color }) => (
  <svg
    {...base}
    width={size}
    height={size}
    fill={filled ? color || 'var(--vs-charcoal, #1a1719)' : 'none'}
    stroke={filled ? color || 'var(--vs-charcoal, #1a1719)' : 'currentColor'}
    strokeWidth={1.5}
  >
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" />
  </svg>
);

export const CheckIcon = ({ size = 14 }) => (
  <svg {...base} width={size} height={size} stroke="var(--vs-gold, #b89560)" strokeWidth={1.8}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

export const SparkleIcon = ({ size = 13 }) => (
  <svg
    {...base}
    width={size}
    height={size}
    fill="var(--vs-gold, #b89560)"
    stroke="var(--vs-gold, #b89560)"
    strokeWidth={0.75}
  >
    <path d="M12 2.5 14.3 9.7 21.5 12l-7.2 2.3L12 21.5l-2.3-7.2L2.5 12l7.2-2.3L12 2.5Z" />
  </svg>
);

export const StarIcon = ({ size = 13, filled = true }) => (
  <svg
    {...base}
    width={size}
    height={size}
    fill={filled ? 'var(--vs-gold, #b89560)' : 'none'}
    stroke="var(--vs-gold, #b89560)"
    strokeWidth={1.2}
  >
    <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 16.9 6.6 19.8l1-6.1-4.4-4.3 6.1-.9L12 3Z" />
  </svg>
);

export const FilterIcon = ({ size = 15 }) => (
  <svg {...base} width={size} height={size}>
    <path d="M4 7h10" />
    <path d="M18 7h2" />
    <circle cx="16" cy="7" r="2" />
    <path d="M4 17h4" />
    <path d="M12 17h8" />
    <circle cx="10" cy="17" r="2" />
  </svg>
);

export const ShieldIcon = ({ size = 15 }) => (
  <svg {...base} width={size} height={size}>
    <path d="M12 3 4.5 6.2v5.6c0 4.6 3.2 8.2 7.5 9.2 4.3-1 7.5-4.6 7.5-9.2V6.2L12 3Z" />
    <path d="m9 12.2 2 2 4-4.2" stroke="var(--vs-gold, #b89560)" />
  </svg>
);
