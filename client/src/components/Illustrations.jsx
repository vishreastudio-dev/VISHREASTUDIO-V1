import React from 'react';

const ink = 'var(--vs-charcoal, #1a1719)';
const gold = 'var(--vs-gold, #b89560)';
const sand = 'var(--vs-line-strong, #d5c9b8)';
const cream = 'var(--vs-cream, #f7f2ea)';
const ivory = 'var(--vs-ivory, #fdfaf7)';

const svgProps = (size, className) => ({
  width: size,
  height: Math.round(size * 0.78),
  viewBox: '0 0 160 124',
  fill: 'none',
  xmlns: 'http://www.w3.org/2000/svg',
  'aria-hidden': true,
  focusable: false,
  className: `vs-illustration ${className || ''}`.trim(),
});

/** Bespoke atelier membership pass with subtle gold monogram seal. */
export const MembershipIllustration = ({ size = 148, className }) => (
  <svg {...svgProps(size, className)}>
    <circle cx="80" cy="62" r="52" fill={cream} stroke={sand} strokeWidth="0.9" strokeDasharray="3 4" />
    <g transform="rotate(-5 80 62)">
      <rect x="24" y="34" width="112" height="66" rx="8" fill={ink} />
      <rect x="29" y="39" width="102" height="56" rx="5" stroke={gold} strokeWidth="0.8" strokeOpacity="0.65" />
      <path d="M24 52h112" stroke={gold} strokeWidth="0.9" strokeOpacity="0.45" />
      <path d="M40 72h32" stroke={ivory} strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.65" />
      <path d="M40 80h20" stroke={gold} strokeWidth="1.1" strokeLinecap="round" />
      <circle cx="112" cy="75" r="10" stroke={gold} strokeWidth="1.1" />
      <path d="M112 69.5 113.5 73.5 117.5 75l-4 1.5L112 80.5l-1.5-4-4-1.5 4-1.5 1.5-4Z" fill={gold} />
    </g>
    <path d="M132 28l1.6 4.4L138 34l-4.4 1.6L132 40l-1.6-4.4L126 34l4.4-1.6L132 28Z" fill={gold} />
  </svg>
);

/** Overlapping couture colour swatch fan representing seasonal analysis. */
export const ColourPaletteIllustration = ({ size = 148, className }) => (
  <svg {...svgProps(size, className)}>
    <circle cx="80" cy="64" r="50" fill={cream} stroke={sand} strokeWidth="0.9" />
    <g transform="translate(80 96)">
      <rect x="-12" y="-68" width="24" height="66" rx="12" transform="rotate(-38)" fill="#d8a898" stroke={ink} strokeWidth="0.9" />
      <rect x="-12" y="-72" width="24" height="70" rx="12" transform="rotate(-19)" fill="#c9b49c" stroke={ink} strokeWidth="0.9" />
      <rect x="-12" y="-74" width="24" height="72" rx="12" fill={gold} stroke={ink} strokeWidth="0.9" />
      <rect x="-12" y="-72" width="24" height="70" rx="12" transform="rotate(19)" fill="#6f8072" stroke={ink} strokeWidth="0.9" />
      <rect x="-12" y="-68" width="24" height="66" rx="12" transform="rotate(38)" fill={ink} stroke={ink} strokeWidth="0.9" />
      <circle cx="0" cy="-6" r="6" fill={ivory} stroke={ink} strokeWidth="1.2" />
      <circle cx="0" cy="-6" r="2.2" fill={gold} />
    </g>
  </svg>
);

/** Ribboned luxury atelier gift box with handwritten card silhouette. */
export const GiftIllustration = ({ size = 148, className }) => (
  <svg {...svgProps(size, className)}>
    <circle cx="80" cy="62" r="50" fill={cream} stroke={sand} strokeWidth="0.9" />
    <rect x="40" y="54" width="80" height="44" rx="4" fill={ivory} stroke={ink} strokeWidth="1.3" />
    <rect x="35" y="42" width="90" height="14" rx="3" fill={cream} stroke={ink} strokeWidth="1.3" />
    <path d="M80 42v56" stroke={gold} strokeWidth="3.2" />
    <path d="M80 42c-7 0-18-5-18-13 0-4.4 3.5-8 8-8 5.2 0 8.3 5.2 10 9.5C81.7 26.2 84.8 21 90 21c4.5 0 8 3.6 8 8 0 8-11 13-18 13Z" stroke={gold} strokeWidth="1.6" strokeLinejoin="round" />
    <rect x="94" y="64" width="20" height="14" rx="2" transform="rotate(8 104 71)" fill={ivory} stroke={gold} strokeWidth="1" />
    <path d="M98 70h10M98 74h6" stroke={sand} strokeWidth="0.9" strokeLinecap="round" transform="rotate(8 104 71)" />
  </svg>
);

/** Minimalist wardrobe rail with curated draped garment silhouettes. */
export const WardrobeIllustration = ({ size = 148, className }) => (
  <svg {...svgProps(size, className)}>
    <circle cx="80" cy="62" r="50" fill={cream} stroke={sand} strokeWidth="0.9" />
    <path d="M26 30h108" stroke={ink} strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="28" cy="30" r="2.5" fill={gold} />
    <circle cx="132" cy="30" r="2.5" fill={gold} />
    {/* Left hanger & top */}
    <path d="M54 30v10M44 48l10-8 10 8" stroke={ink} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M44 48l-4 34h28l-4-34" fill={ivory} stroke={ink} strokeWidth="1.2" strokeLinejoin="round" />
    {/* Center hanger & slip dress */}
    <path d="M80 30v10M69 48l11-8 11 8" stroke={gold} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M72 48l-7 48c9 3 21 3 30 0l-7-48" fill={ink} stroke={ink} strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M80 56v34" stroke={gold} strokeWidth="0.9" strokeOpacity="0.6" strokeDasharray="2 3" />
    {/* Right hanger & jacket */}
    <path d="M106 30v10M96 48l10-8 10 8" stroke={ink} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M96 48l-4 38h28l-4-38" fill={cream} stroke={ink} strokeWidth="1.2" strokeLinejoin="round" />
  </svg>
);

/** Tailored parcel box with gold seal and subtle dispatch arc. */
export const OrderIllustration = ({ size = 148, className }) => (
  <svg {...svgProps(size, className)}>
    <circle cx="80" cy="64" r="50" fill={cream} stroke={sand} strokeWidth="0.9" />
    <path d="M40 50 80 32l40 18v38l-40 18-40-18V50Z" fill={ivory} stroke={ink} strokeWidth="1.3" strokeLinejoin="round" />
    <path d="M40 50l40 18 40-18" stroke={ink} strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M80 68v38" stroke={ink} strokeWidth="1.2" />
    <path d="M60 41l40 18" stroke={gold} strokeWidth="2.4" strokeLinecap="round" />
    <circle cx="80" cy="68" r="7" fill={ink} stroke={gold} strokeWidth="1.2" />
    <path d="m77 68 2.2 2.2 4-4.2" stroke={gold} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Minimalist atelier dress-form bust representing personal wearer profile. */
export const AccountIllustration = ({ size = 148, className }) => (
  <svg {...svgProps(size, className)}>
    <circle cx="80" cy="62" r="50" fill={cream} stroke={sand} strokeWidth="0.9" />
    <circle cx="80" cy="24" r="3" fill={gold} />
    <path d="M80 27v7" stroke={ink} strokeWidth="1.3" />
    <path d="M64 38c6-5 26-5 32 0l-5 22c-2 8-4 14 2 24H67c6-10 4-16 2-24l-5-22Z" fill={ivory} stroke={ink} strokeWidth="1.3" strokeLinejoin="round" />
    <path d="M68 58c8 2.5 16 2.5 24 0" stroke={gold} strokeWidth="1.4" strokeLinecap="round" />
    <path d="M80 35v49" stroke={sand} strokeWidth="0.9" strokeDasharray="2 3" />
    <path d="M80 84v18M66 102h28" stroke={ink} strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

/** Empty state: shopping tote awaiting its first piece. */
export const EmptyBagIllustration = ({ size = 124, className }) => (
  <svg {...svgProps(size, className)}>
    <circle cx="80" cy="62" r="46" fill={cream} stroke={sand} strokeWidth="0.9" strokeDasharray="3 4" />
    <path d="M54 48h52l5 50H49l5-50Z" fill={ivory} stroke={ink} strokeWidth="1.3" strokeLinejoin="round" />
    <path d="M66 48v-7a14 14 0 0 1 28 0v7" stroke={ink} strokeWidth="1.3" strokeLinecap="round" />
    <path d="M80 65l2 5.2 5.2 2-5.2 2L80 79.4l-2-5.2-5.2-2 5.2-2L80 65Z" fill={gold} />
  </svg>
);

/** Empty state: single resting hanger awaiting saved silhouettes. */
export const EmptyWardrobeIllustration = ({ size = 124, className }) => (
  <svg {...svgProps(size, className)}>
    <circle cx="80" cy="62" r="46" fill={cream} stroke={sand} strokeWidth="0.9" strokeDasharray="3 4" />
    <path d="M80 42a8 8 0 1 1 8 8c0 4-5.2 5.6-8 8.8v5.2" stroke={ink} strokeWidth="1.4" strokeLinecap="round" />
    <path d="M36 90 80 62l44 28a4 4 0 0 1-2.2 7.4H38.2A4 4 0 0 1 36 90Z" fill={ivory} stroke={ink} strokeWidth="1.3" strokeLinejoin="round" />
    <path d="M80 78c2.6-3.2 7.6-2.4 7.8 1.5.2 3.2-4 6.2-7.8 9-3.8-2.8-8-5.8-7.8-9 .2-3.9 5.2-4.7 7.8-1.5Z" fill={gold} fillOpacity="0.28" stroke={gold} strokeWidth="1.1" />
  </svg>
);

/** Empty state: parcel resting gently awaiting first order. */
export const EmptyOrdersIllustration = ({ size = 124, className }) => (
  <svg {...svgProps(size, className)}>
    <circle cx="80" cy="62" r="46" fill={cream} stroke={sand} strokeWidth="0.9" strokeDasharray="3 4" />
    <rect x="48" y="44" width="64" height="48" rx="4" fill={ivory} stroke={ink} strokeWidth="1.3" />
    <path d="M48 58h64" stroke={ink} strokeWidth="1.2" />
    <path d="M80 44v14" stroke={gold} strokeWidth="2.4" />
    <path d="M64 74h32" stroke={sand} strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

/** Empty state: minimalist rack for filtered catalogue results. */
export const EmptyCatalogueIllustration = ({ size = 124, className }) => (
  <svg {...svgProps(size, className)}>
    <circle cx="80" cy="62" r="46" fill={cream} stroke={sand} strokeWidth="0.9" strokeDasharray="3 4" />
    <circle cx="76" cy="58" r="21" fill={ivory} stroke={ink} strokeWidth="1.3" />
    <path d="m91 73 16 16" stroke={gold} strokeWidth="2.2" strokeLinecap="round" />
    <path d="M68 58h16" stroke={sand} strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

/** Rich editorial visual for the Walkin Wardrobe Membership hero banner. */
export const MembershipHeroVisual = ({ className }) => (
  <svg
    viewBox="0 0 420 280"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    focusable="false"
    className={`vs-illustration vs-mship-hero-art ${className || ''}`.trim()}
  >
    {/* Subtle editorial aura */}
    <circle cx="215" cy="142" r="118" fill={cream} stroke={sand} strokeWidth="1" strokeDasharray="4 6" />
    <circle cx="215" cy="142" r="88" stroke={gold} strokeWidth="0.8" strokeOpacity="0.45" />

    {/* Background garment rack card */}
    <g transform="translate(222 24) rotate(6)">
      <rect x="0" y="0" width="150" height="196" rx="12" fill={ivory} stroke={sand} strokeWidth="1.2" />
      <path d="M22 36h106" stroke={ink} strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="24" cy="36" r="2.5" fill={gold} />
      <circle cx="126" cy="36" r="2.5" fill={gold} />
      {/* Left piece */}
      <path d="M52 36v14M40 60l12-10 12 10" stroke={ink} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M40 60l-6 58h36l-6-58" fill={cream} stroke={ink} strokeWidth="1.15" strokeLinejoin="round" />
      {/* Right dress */}
      <path d="M98 36v14M84 60l14-10 14 10" stroke={gold} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M88 60l-10 82c12 4 28 4 40 0l-10-82" fill={ink} stroke={ink} strokeWidth="1.15" strokeLinejoin="round" />
      <path d="M98 72v62" stroke={gold} strokeWidth="0.8" strokeOpacity="0.55" strokeDasharray="3 4" />
      <rect x="24" y="162" width="60" height="4" rx="2" fill={sand} />
      <rect x="24" y="172" width="38" height="4" rx="2" fill={gold} fillOpacity="0.65" />
    </g>

    {/* Foreground luxury membership pass */}
    <g transform="translate(26 78) rotate(-5)">
      <rect x="0" y="0" width="236" height="142" rx="14" fill={ink} />
      <rect x="8" y="8" width="220" height="126" rx="9" stroke={gold} strokeWidth="1" strokeOpacity="0.58" />
      <path d="M0 36h236" stroke={gold} strokeWidth="0.9" strokeOpacity="0.38" />
      {/* Subtle monogram header */}
      <text x="24" y="26" fill={gold} fontSize="8.5" letterSpacing="2.8" fontFamily="Inter, sans-serif" fontWeight="600">
        WALKIN WARDROBE
      </text>
      <text x="24" y="64" fill={ivory} fontSize="19" letterSpacing="0.8" fontFamily="Cormorant Garamond, Georgia, serif" fontWeight="500">
        Member Atelier Pass
      </text>
      <path d="M24 80h74" stroke={ivory} strokeWidth="1.1" strokeOpacity="0.35" strokeLinecap="round" />
      {/* 4 monthly credit dots */}
      <text x="24" y="102" fill={gold} fontSize="7.5" letterSpacing="1.8" fontFamily="Inter, sans-serif">
        MONTHLY CREDITS
      </text>
      <circle cx="30" cy="116" r="5" fill={gold} />
      <circle cx="46" cy="116" r="5" fill={gold} />
      <circle cx="62" cy="116" r="5" fill={gold} />
      <circle cx="78" cy="116" r="5" fill="none" stroke={gold} strokeWidth="1.2" />
      {/* Embossed gold seal */}
      <circle cx="192" cy="96" r="21" fill="none" stroke={gold} strokeWidth="1.1" strokeOpacity="0.85" />
      <circle cx="192" cy="96" r="15" fill={gold} fillOpacity="0.14" stroke={gold} strokeWidth="0.7" />
      <path d="M192 85l2.8 8.2L203 96l-8.2 2.8L192 107l-2.8-8.2L181 96l8.2-2.8L192 85Z" fill={gold} />
    </g>

    {/* Floating credit coin accent */}
    <g transform="translate(274 186)">
      <circle cx="32" cy="32" r="28" fill={ivory} stroke={gold} strokeWidth="1.4" />
      <circle cx="32" cy="32" r="22" stroke={sand} strokeWidth="0.9" strokeDasharray="2 3" />
      <text x="32" y="37" textAnchor="middle" fill={ink} fontSize="16" fontFamily="Cormorant Garamond, Georgia, serif" fontWeight="600">
        6th
      </text>
      <text x="32" y="48" textAnchor="middle" fill={gold} fontSize="5.8" letterSpacing="1.1" fontFamily="Inter, sans-serif" fontWeight="600">
        FREE
      </text>
    </g>

    {/* Tiny champagne stars */}
    <path d="M180 28l2 5.2 5.2 2-5.2 2-2 5.2-2-5.2-5.2-2 5.2-2L180 28Z" fill={gold} />
    <path d="M382 146l1.4 3.6 3.6 1.4-3.6 1.4-1.4 3.6-1.4-3.6-3.6-1.4 3.6-1.4 1.4-3.6Z" fill={gold} fillOpacity="0.75" />
    <path d="M62 246l1.4 3.6 3.6 1.4-3.6 1.4-1.4 3.6-1.4-3.6-3.6-1.4 3.6-1.4 1.4-3.6Z" fill={gold} fillOpacity="0.65" />
  </svg>
);

/** Membership step 01: stacked monthly atelier credits. */
export const MembershipJourneyCredits = ({ size = 104, className }) => (
  <svg {...svgProps(size, className)}>
    <circle cx="80" cy="62" r="46" fill={cream} stroke={sand} strokeWidth="0.9" />
    <ellipse cx="80" cy="82" rx="34" ry="12" fill={ink} />
    <ellipse cx="80" cy="70" rx="34" ry="12" fill={ivory} stroke={ink} strokeWidth="1.2" />
    <ellipse cx="80" cy="58" rx="34" ry="12" fill={cream} stroke={gold} strokeWidth="1.3" />
    <ellipse cx="80" cy="46" rx="34" ry="12" fill={gold} fillOpacity="0.22" stroke={gold} strokeWidth="1.4" />
    <path d="M80 39l1.8 4.8 4.8 1.8-4.8 1.8L80 52.2l-1.8-4.8-4.8-1.8 4.8-1.8L80 39Z" fill={gold} />
  </svg>
);

/** Membership step 02: curated rail selection with hanger. */
export const MembershipJourneyChoose = ({ size = 104, className }) => (
  <svg {...svgProps(size, className)}>
    <circle cx="80" cy="62" r="46" fill={cream} stroke={sand} strokeWidth="0.9" />
    <path d="M34 34h92" stroke={ink} strokeWidth="1.4" strokeLinecap="round" />
    <path d="M62 34v10M50 54l12-10 12 10" stroke={ink} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M52 54l-6 40h32l-6-40" fill={ivory} stroke={ink} strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M100 34v10M88 54l12-10 12 10" stroke={gold} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M90 54l-7 42h34l-7-42" fill={ink} stroke={ink} strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M100 64v24" stroke={gold} strokeWidth="0.9" strokeDasharray="2 3" />
  </svg>
);

/** Membership step 03: complimentary 6th-month gift reward. */
export const MembershipJourneyMilestone = ({ size = 104, className }) => (
  <svg {...svgProps(size, className)}>
    <circle cx="80" cy="62" r="46" fill={cream} stroke={sand} strokeWidth="0.9" />
    <rect x="46" y="54" width="68" height="38" rx="4" fill={ivory} stroke={ink} strokeWidth="1.25" />
    <rect x="42" y="42" width="76" height="13" rx="3" fill={ink} />
    <path d="M80 42v50" stroke={gold} strokeWidth="3" />
    <path d="M80 42c-6 0-15-4.4-15-11 0-3.6 3-6.6 6.8-6.6 4.4 0 7 4.4 8.2 8 1.2-3.6 3.8-8 8.2-8 3.8 0 6.8 3 6.8 6.6 0 6.6-9 11-15 11Z" stroke={gold} strokeWidth="1.5" strokeLinejoin="round" />
    <circle cx="114" cy="36" r="10" fill={gold} />
    <text x="114" y="39.5" textAnchor="middle" fill={ivory} fontSize="9.5" fontFamily="Inter, sans-serif" fontWeight="700">
      6
    </text>
  </svg>
);

/** Rich editorial visual for the Colour Profile / Skin Tone Analysis hero. */
export const SkinToneHeroVisual = ({ className }) => (
  <svg
    viewBox="0 0 420 270"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    focusable="false"
    className={`vs-illustration vs-editorial-hero-art ${className || ''}`.trim()}
  >
    <circle cx="210" cy="135" r="112" fill={cream} stroke={sand} strokeWidth="1" strokeDasharray="4 6" />
    <circle cx="210" cy="135" r="82" stroke={gold} strokeWidth="0.8" strokeOpacity="0.45" />

    {/* Fanned seasonal swatch cards */}
    <g transform="translate(210 218)">
      <rect x="-24" y="-164" width="48" height="156" rx="12" transform="rotate(-40)" fill="#d8a898" stroke={ink} strokeWidth="1" />
      <rect x="-24" y="-172" width="48" height="164" rx="12" transform="rotate(-20)" fill="#c9b49c" stroke={ink} strokeWidth="1" />
      <rect x="-24" y="-176" width="48" height="168" rx="12" fill={gold} stroke={ink} strokeWidth="1" />
      <rect x="-24" y="-172" width="48" height="164" rx="12" transform="rotate(20)" fill="#6f8072" stroke={ink} strokeWidth="1" />
      <rect x="-24" y="-164" width="48" height="156" rx="12" transform="rotate(40)" fill={ink} stroke={ink} strokeWidth="1" />
      <circle cx="0" cy="-14" r="12" fill={ivory} stroke={ink} strokeWidth="1.2" />
      <circle cx="0" cy="-14" r="4.5" fill={gold} />
    </g>

    {/* Minimalist portrait frame badge on left */}
    <g transform="translate(28 64) rotate(-5)">
      <rect x="0" y="0" width="128" height="148" rx="12" fill={ivory} stroke={sand} strokeWidth="1.2" />
      <rect x="8" y="8" width="112" height="106" rx="8" fill={cream} stroke={gold} strokeWidth="0.7" strokeOpacity="0.5" />
      {/* Minimal face contour */}
      <ellipse cx="64" cy="54" rx="22" ry="27" stroke={ink} strokeWidth="1.25" />
      <path d="M52 50c3-2 7-2 9 0M67 50c3-2 7-2 9 0" stroke={ink} strokeWidth="1" strokeLinecap="round" />
      <path d="M64 52v11M59 68c3 2.5 7 2.5 10 0" stroke={gold} strokeWidth="1" strokeLinecap="round" />
      {/* Subtle privacy dot */}
      <circle cx="24" cy="130" r="4" fill="#6f8072" />
      <text x="34" y="133" fill={ink} fontSize="8" letterSpacing="1.2" fontFamily="Inter, sans-serif" fontWeight="600">
        ON-DEVICE ONLY
      </text>
    </g>

    {/* Floating palette tag on right */}
    <g transform="translate(288 166) rotate(4)">
      <rect x="0" y="0" width="106" height="58" rx="10" fill={ink} />
      <rect x="5" y="5" width="96" height="48" rx="7" stroke={gold} strokeWidth="0.75" strokeOpacity="0.5" />
      <text x="14" y="22" fill={gold} fontSize="7" letterSpacing="1.6" fontFamily="Inter, sans-serif" fontWeight="600">
        YOUR PALETTE
      </text>
      <circle cx="22" cy="38" r="6" fill="#d8a898" />
      <circle cx="38" cy="38" r="6" fill={gold} />
      <circle cx="54" cy="38" r="6" fill="#6f8072" />
      <circle cx="70" cy="38" r="6" fill="#c9b49c" />
      <circle cx="86" cy="38" r="6" fill={ivory} />
    </g>

    <path d="M180 24l1.8 4.8 4.8 1.8-4.8 1.8-1.8 4.8-1.8-4.8-4.8-1.8 4.8-1.8L180 24Z" fill={gold} />
    <path d="M366 64l1.5 3.8 3.8 1.5-3.8 1.5-1.5 3.8-1.5-3.8-3.8-1.5 3.8-1.5 1.5-3.8Z" fill={gold} fillOpacity="0.75" />
  </svg>
);

/** Colour analysis step 01: soft daylight photo. */
export const SkinToneStepPhoto = ({ size = 104, className }) => (
  <svg {...svgProps(size, className)}>
    <circle cx="80" cy="62" r="46" fill={cream} stroke={sand} strokeWidth="0.9" />
    <rect x="44" y="38" width="72" height="50" rx="8" fill={ivory} stroke={ink} strokeWidth="1.25" />
    <circle cx="80" cy="63" r="14" fill={cream} stroke={gold} strokeWidth="1.4" />
    <circle cx="80" cy="63" r="6" fill={ink} />
    <path d="M62 38l5-8h26l5 8" stroke={ink} strokeWidth="1.25" strokeLinejoin="round" />
    <circle cx="104" cy="49" r="3" fill={gold} />
  </svg>
);

/** Colour analysis step 02: undertone & depth reading. */
export const SkinToneStepUndertone = ({ size = 104, className }) => (
  <svg {...svgProps(size, className)}>
    <circle cx="80" cy="62" r="46" fill={cream} stroke={sand} strokeWidth="0.9" />
    <circle cx="80" cy="62" r="28" stroke={sand} strokeWidth="1.2" strokeDasharray="3 4" />
    <circle cx="62" cy="58" r="14" fill="#d8a898" stroke={ink} strokeWidth="1.1" />
    <circle cx="98" cy="58" r="14" fill="#6f8072" stroke={ink} strokeWidth="1.1" />
    <circle cx="80" cy="78" r="14" fill={gold} stroke={ink} strokeWidth="1.1" />
    <circle cx="80" cy="62" r="4" fill={ivory} stroke={ink} strokeWidth="1" />
  </svg>
);

/** Colour analysis step 03: curated shades to shop by. */
export const SkinToneStepPalette = ({ size = 104, className }) => (
  <svg {...svgProps(size, className)}>
    <circle cx="80" cy="62" r="46" fill={cream} stroke={sand} strokeWidth="0.9" />
    <rect x="42" y="34" width="76" height="56" rx="8" fill={ivory} stroke={ink} strokeWidth="1.25" />
    <rect x="50" y="44" width="18" height="28" rx="3" fill="#d8a898" />
    <rect x="71" y="44" width="18" height="28" rx="3" fill={gold} />
    <rect x="92" y="44" width="18" height="28" rx="3" fill={ink} />
    <path d="M50 80h60" stroke={sand} strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

/** Rich editorial visual for the Gifting hero banner. */
export const GiftingHeroVisual = ({ className }) => (
  <svg
    viewBox="0 0 420 270"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    focusable="false"
    className={`vs-illustration vs-editorial-hero-art ${className || ''}`.trim()}
  >
    <circle cx="210" cy="136" r="112" fill={cream} stroke={sand} strokeWidth="1" strokeDasharray="4 6" />
    <circle cx="210" cy="136" r="82" stroke={gold} strokeWidth="0.8" strokeOpacity="0.45" />

    {/* Peeking membership gift card behind box */}
    <g transform="translate(212 36) rotate(9)">
      <rect x="0" y="0" width="150" height="92" rx="10" fill={ink} />
      <rect x="6" y="6" width="138" height="80" rx="7" stroke={gold} strokeWidth="0.85" strokeOpacity="0.6" />
      <text x="18" y="28" fill={gold} fontSize="7.5" letterSpacing="2" fontFamily="Inter, sans-serif" fontWeight="600">
        GIFT PASS
      </text>
      <text x="18" y="54" fill={ivory} fontSize="15" fontFamily="Cormorant Garamond, Georgia, serif" fontWeight="500">
        Walkin Wardrobe
      </text>
      <path d="M18 68h54" stroke={gold} strokeWidth="1" strokeOpacity="0.55" strokeLinecap="round" />
    </g>

    {/* Center luxury ribboned gift box */}
    <g transform="translate(88 86)">
      <rect x="14" y="42" width="188" height="106" rx="8" fill={ivory} stroke={ink} strokeWidth="1.4" />
      <rect x="4" y="22" width="208" height="24" rx="5" fill={ink} />
      {/* Gold vertical & horizontal ribbon */}
      <rect x="98" y="22" width="20" height="126" fill={gold} />
      <rect x="14" y="88" width="188" height="10" fill={gold} fillOpacity="0.88" />
      {/* Sculpted bow */}
      <path d="M108 22C94 22 68 8 68 -8C68 -18 76 -26 86 -26C98 -26 104 -10 108 0C112 -10 118 -26 130 -26C140 -26 148 -18 148 -8C148 8 122 22 108 22Z" stroke={gold} strokeWidth="2.8" strokeLinejoin="round" />
      <circle cx="108" cy="22" r="5" fill={gold} />
    </g>

    {/* Handwritten note tag */}
    <g transform="translate(270 156) rotate(-7)">
      <rect x="0" y="0" width="112" height="72" rx="6" fill={ivory} stroke={gold} strokeWidth="1.2" />
      <circle cx="16" cy="14" r="3" fill={gold} />
      <text x="16" y="34" fill={ink} fontSize="14" fontFamily="Cormorant Garamond, Georgia, serif" fontStyle="italic">
        For you, with love.
      </text>
      <path d="M16 46h68M16 56h44" stroke={sand} strokeWidth="1.1" strokeLinecap="round" />
    </g>

    <path d="M64 76l2 5.2 5.2 2-5.2 2-2 5.2-2-5.2-5.2-2 5.2-2L64 76Z" fill={gold} />
    <path d="M362 108l1.5 3.8 3.8 1.5-3.8 1.5-1.5 3.8-1.5-3.8-3.8-1.5 3.8-1.5 1.5-3.8Z" fill={gold} fillOpacity="0.75" />
  </svg>
);

/** Gifting step 01: select prepaid duration. */
export const GiftStepSend = ({ size = 104, className }) => (
  <svg {...svgProps(size, className)}>
    <circle cx="80" cy="62" r="46" fill={cream} stroke={sand} strokeWidth="0.9" />
    <rect x="42" y="42" width="76" height="44" rx="7" fill={ink} />
    <rect x="47" y="47" width="66" height="34" rx="4" stroke={gold} strokeWidth="0.85" strokeOpacity="0.65" />
    <path d="M56 62h30M56 70h18" stroke={ivory} strokeWidth="1.3" strokeLinecap="round" />
    <circle cx="100" cy="64" r="7" stroke={gold} strokeWidth="1.2" />
    <path d="M100 60l1 2.8 2.8 1-2.8 1-1 2.8-1-2.8-2.8-1 2.8-1 1-2.8Z" fill={gold} />
  </svg>
);

/** Gifting step 02: add personal note & wrap. */
export const GiftStepWrap = ({ size = 104, className }) => (
  <svg {...svgProps(size, className)}>
    <circle cx="80" cy="62" r="46" fill={cream} stroke={sand} strokeWidth="0.9" />
    <rect x="44" y="40" width="72" height="48" rx="6" fill={ivory} stroke={ink} strokeWidth="1.25" />
    <path d="M44 46l36 22 36-22" stroke={gold} strokeWidth="1.4" strokeLinejoin="round" />
    <circle cx="80" cy="68" r="6" fill={ink} stroke={gold} strokeWidth="1.1" />
    <path d="M80 65l.9 2.2 2.2.9-2.2.9-.9 2.2-.9-2.2-2.2-.9 2.2-.9.9-2.2Z" fill={gold} />
  </svg>
);

/** Gifting step 03: private one-time link activation. */
export const GiftStepRedeem = ({ size = 104, className }) => (
  <svg {...svgProps(size, className)}>
    <circle cx="80" cy="62" r="46" fill={cream} stroke={sand} strokeWidth="0.9" />
    <path d="M62 66a12 12 0 0 1 0-17l8-8a12 12 0 1 1 17 17l-4 4" stroke={ink} strokeWidth="1.5" strokeLinecap="round" />
    <path d="M98 58a12 12 0 0 1 0 17l-8 8a12 12 0 1 1-17-17l4-4" stroke={gold} strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);
