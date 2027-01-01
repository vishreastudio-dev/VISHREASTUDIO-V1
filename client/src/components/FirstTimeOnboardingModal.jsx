import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { InlineMessage } from './Status';

const FEATURES = [
  {
    key: 'skin-tone',
    eyebrow: 'Signature AI Technology',
    title: 'AI Skin Tone & Palette Engine',
    desc: 'Vishrea uses computer-vision AI to analyze your skin tone and undertone in natural light, curating garment colors that illuminate your complexion.',
    tag: 'Exclusive to Vishrea',
    actionText: 'Explore Colour Engine',
    actionLink: '/skin-tone',
    icon: (
      <svg width="68" height="68" viewBox="0 0 80 80" fill="none" aria-hidden="true">
        <circle cx="40" cy="40" r="34" fill="#FAF6EF" stroke="#E4D9C7" strokeWidth="1" />
        {/* Swatch fan */}
        <rect x="20" y="28" width="12" height="30" rx="6" transform="rotate(-24 26 43)" fill="#633D2E" fillOpacity="0.88" />
        <rect x="28" y="25" width="12" height="30" rx="6" transform="rotate(-8 34 40)" fill="#946343" fillOpacity="0.92" />
        <rect x="38" y="25" width="12" height="30" rx="6" transform="rotate(8 44 40)" fill="#C69573" fillOpacity="0.92" />
        <rect x="46" y="28" width="12" height="30" rx="6" transform="rotate(24 52 43)" fill="#E4BCA1" stroke="#B89560" strokeWidth="0.8" />
        {/* Delicate sparkle & brass rivet */}
        <circle cx="40" cy="54" r="3" fill="#B89560" />
        <path d="M40 12l1.4 4.2L45.6 17.6l-4.2 1.4L40 23.2l-1.4-4.2-4.2-1.4 4.2-1.4L40 12Z" fill="#B89560" />
      </svg>
    ),
    previewColors: ['#3b2219', '#633d2e', '#946343', '#c69573', '#e4bca1'],
  },
  {
    key: 'wardrobe',
    eyebrow: 'Private Curated Wardrobe',
    title: 'Your Private Wardrobe Vault',
    desc: 'Each 1-of-1 silhouette or reserved edit piece lives in your personal digital wardrobe vault. Access private styling records and track your curated garments.',
    tag: 'One-of-One Edits',
    actionText: 'Enter Private Wardrobe',
    actionLink: '/wardrobe',
    icon: (
      <svg width="68" height="68" viewBox="0 0 80 80" fill="none" aria-hidden="true">
        <circle cx="40" cy="40" r="34" fill="#FAF6EF" stroke="#E4D9C7" strokeWidth="1" />
        {/* Atelier hanger */}
        <path d="M40 22a3.2 3.2 0 1 1 3 3.2c-1.7.6-3 1.6-3 3.3" stroke="#B89560" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M40 28.5 19 41.5a2 2 0 0 0 1 3.7h40a2 2 0 0 0 1-3.7L40 28.5Z" stroke="#2C2623" strokeWidth="1.4" fill="#F2E8D8" fillOpacity="0.55" />
        {/* Draped garment */}
        <path d="M28 45.2v13c0 1.4 1 2.4 2.4 2.4h19.2c1.4 0 2.4-1 2.4-2.4v-13" stroke="#2C2623" strokeWidth="1.3" fill="#FFFDF9" />
        <path d="M35 45.2c1.5 5 2 9.8 1.4 15.4M45 45.2c-1.5 5-2 9.8-1.4 15.4" stroke="#B89560" strokeWidth="1" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    key: 'wearers',
    eyebrow: 'Atelier Fit & Sizing',
    title: 'Precision Wearer Profiles',
    desc: 'Store exact anatomical measurements in centimetres for yourself and those you shop for. Every piece you select can be precision-tailored to your exact drape.',
    tag: 'Custom Silhouette',
    actionText: 'Setup Wearer Measurements',
    actionLink: '/account#wearers',
    icon: (
      <svg width="68" height="68" viewBox="0 0 80 80" fill="none" aria-hidden="true">
        <circle cx="40" cy="40" r="34" fill="#FAF6EF" stroke="#E4D9C7" strokeWidth="1" />
        {/* Dress form silhouette */}
        <path d="M37 18h6v4h-6z" fill="#B89560" />
        <path d="M34 24c0 3 2 5 6 5s6-2 6-5l5 8-3 8c-.6 2-.6 4 0 6l4 10H28l4-10c.6-2 .6-4 0-6l-3-8 5-8Z" fill="#F2E8D8" fillOpacity="0.7" stroke="#2C2623" strokeWidth="1.35" strokeLinejoin="round" />
        <path d="M40 56v6M34 62h12" stroke="#2C2623" strokeWidth="1.4" strokeLinecap="round" />
        {/* Subtle tailor measuring tape */}
        <path d="M24 41c6 2.5 26 2.5 32 0" stroke="#752238" strokeWidth="1.5" strokeDasharray="3 2.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    key: 'membership',
    eyebrow: 'The Luxury Circle',
    title: 'Walkin Wardrobe Membership',
    desc: 'Experience our monthly luxury subscription: 4 wardrobe credits every month, 48-hour early access to couture drops, complimentary studio pickups, and concierge styling.',
    tag: 'VIP Privileges',
    actionText: 'Discover Membership',
    actionLink: '/membership',
    icon: (
      <svg width="68" height="68" viewBox="0 0 80 80" fill="none" aria-hidden="true">
        <circle cx="40" cy="40" r="34" fill="#FAF6EF" stroke="#E4D9C7" strokeWidth="1" />
        {/* Embossed atelier card */}
        <rect x="17" y="27" width="46" height="28" rx="4" fill="#1E1A1C" stroke="#B89560" strokeWidth="1.3" />
        <rect x="21" y="31" width="38" height="20" rx="2" stroke="#B89560" strokeOpacity="0.45" strokeWidth="0.9" />
        {/* Monogram V & gold chip */}
        <path d="M35 37l5 10 5-10" stroke="#D4B886" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M25 45h6M49 45h6" stroke="#B89560" strokeOpacity="0.65" strokeWidth="1" strokeLinecap="round" />
        <path d="M55 20l1.2 3.2 3.2 1.2-3.2 1.2L55 28.8l-1.2-3.2-3.2-1.2 3.2-1.2L55 20Z" fill="#B89560" />
      </svg>
    ),
  },
  {
    key: 'style-assistant',
    eyebrow: '24/7 AI Concierge',
    title: 'Atelier Style Concierge',
    desc: 'Need styling advice, occasion pairings, or silhouette advice? Our intelligent styling concierge is always accessible in the bottom right corner.',
    tag: 'Personal Stylist',
    actionText: 'Start Browsing Catalogue',
    actionLink: '/catalogue',
    icon: (
      <img
        src="/assets/concierge-brand.png"
        alt="Vishrea Atelier Concierge"
        width="68"
        height="68"
        style={{
          width: 68,
          height: 68,
          borderRadius: '50%',
          objectFit: 'cover',
          aspectRatio: '1 / 1',
          border: '1.5px solid #B89560',
          background: '#FAF8F5',
          display: 'block',
        }}
      />
    ),
  },
];

export function FirstTimeOnboardingModal() {
  const { user, completeProfile, completeOnboarding, fitPreferences } = useStore();
  const navigate = useNavigate();

  // If user is not logged in or is an admin, do not show
  if (!user || user.is_admin) return null;

  const needsProfile = !user.profile_completed;
  const needsTour = user.profile_completed && !user.onboarding_completed;

  if (!needsProfile && !needsTour) return null;

  return <OnboardingWizard user={user} needsProfile={needsProfile} completeProfile={completeProfile} completeOnboarding={completeOnboarding} navigate={navigate} fitPreferences={fitPreferences} />;
}

function OnboardingWizard({ user, needsProfile, completeProfile, completeOnboarding, navigate, fitPreferences = [] }) {
  const [stage, setStage] = useState(needsProfile ? 'profile' : 'tour');
  const [tourIndex, setTourIndex] = useState(0);

  // Profile Form state
  const [fullName, setFullName] = useState(user.name || '');
  const [phone, setPhone] = useState(user.phone || '');
  const [ageConfirmed, setAgeConfirmed] = useState(true);
  const [preferredSilhouette, setPreferredSilhouette] = useState('Fluid & Relaxed');
  const [whatsappOptIn, setWhatsappOptIn] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState({ tone: 'info', text: '' });

  // Size & Fit Profile state
  const [sizeStandard, setSizeStandard] = useState('India');
  const [clothingSize, setClothingSize] = useState('M');
  const [customSize, setCustomSize] = useState('');
  const [categorySizes, setCategorySizes] = useState({
    tops: 'M',
    dresses: 'M',
    skirts: 'M',
    pants: '30',
    jeans: '30',
    coord_sets: 'M',
  });
  const [showMeasurements, setShowMeasurements] = useState(false);
  const [measurementUnit, setMeasurementUnit] = useState('cm');
  const [bust, setBust] = useState('');
  const [waist, setWaist] = useState('');
  const [hips, setHips] = useState('');
  const [shoulder, setShoulder] = useState('');
  const [inseam, setInseam] = useState('');
  const [height, setHeight] = useState('');
  const [fitPreference, setFitPreference] = useState('regular');

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setMsg({ tone: 'error', text: 'Please enter your full name.' });
      return;
    }
    let cleanPhone = phone.trim().replace(/[\s\-()]/g, '');
    if (cleanPhone.startsWith('+91')) cleanPhone = cleanPhone.slice(3);
    else if (cleanPhone.startsWith('91') && cleanPhone.length === 12) cleanPhone = cleanPhone.slice(2);
    else if (cleanPhone.startsWith('0') && cleanPhone.length === 11) cleanPhone = cleanPhone.slice(1);

    if (!/^[6-9]\d{9}$/.test(cleanPhone) && !/^\+[1-9]\d{6,14}$/.test(cleanPhone)) {
      setMsg({ tone: 'error', text: 'Please enter a valid 10-digit mobile number starting with 6, 7, 8, or 9.' });
      return;
    }
    if (!ageConfirmed) {
      setMsg({ tone: 'error', text: 'You must confirm that you are at least 18 years of age.' });
      return;
    }

    setSaving(true);
    setMsg({ tone: 'info', text: '' });
    try {
      await completeProfile({
        full_name: fullName.trim(),
        phone: cleanPhone,
        age_confirmed: true,
        whatsapp_opt_in: whatsappOptIn,
        preferred_silhouette: preferredSilhouette,
        size_standard: sizeStandard,
        clothing_size: clothingSize,
        custom_size: clothingSize === 'Custom' ? customSize : null,
        category_sizes: categorySizes,
        measurement_unit: measurementUnit,
        bust: bust || null,
        waist: waist || null,
        hips: hips || null,
        shoulder: shoulder || null,
        inseam: inseam || null,
        height: height || null,
        fit_preference: fitPreference,
      });
      setStage('tour');
    } catch (err) {
      setMsg({ tone: 'error', text: err.message || 'Could not save profile. Please check your inputs.' });
    } finally {
      setSaving(false);
    }
  };

  const currentFeature = FEATURES[tourIndex];

  const handleNextTour = () => {
    if (tourIndex < FEATURES.length - 1) {
      setTourIndex((i) => i + 1);
    } else {
      finishTour();
    }
  };

  const handlePrevTour = () => {
    if (tourIndex > 0) setTourIndex((i) => i - 1);
  };

  const finishTour = async (redirectPath) => {
    try {
      await completeOnboarding();
    } catch {}
    if (redirectPath) {
      navigate(redirectPath);
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: 'rgba(26, 23, 25, 0.78)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'clamp(8px, 2.5vw, 20px)',
        animation: 'fadeIn 0.3s ease-out',
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-title"
    >
      <div
        style={{
          width: 'min(620px, 100%)',
          maxHeight: 'min(92vh, 92dvh)',
          overflowY: 'auto',
          background: '#ffffff',
          borderRadius: 2,
          boxShadow: '0 24px 60px rgba(0,0,0,0.25)',
          border: '1px solid var(--line, #e2dad5)',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {stage === 'profile' ? (
          /* STAGE 1: MANDATORY PROFILE CREATION */
          <div style={{ padding: 'clamp(20px, 4.5vw, 44px)' }}>
            <div style={{ textAlign: 'center', marginBottom: 26 }}>
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: '50%',
                  background: '#FAF6EF',
                  border: '1px solid #E4D9C7',
                  display: 'grid',
                  placeItems: 'center',
                  margin: '0 auto 14px',
                }}
              >
                <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                  <path d="M16 7a2.5 2.5 0 1 1 2.2 2.5c-1.2.4-2.2 1.2-2.2 2.5" stroke="#B89560" strokeWidth="1.4" strokeLinecap="round" />
                  <path d="M16 12 5 20.5a1.5 1.5 0 0 0 .9 2.7h20.2a1.5 1.5 0 0 0 .9-2.7L16 12Z" stroke="#2C2623" strokeWidth="1.35" fill="#F2E8D8" fillOpacity="0.6" />
                </svg>
              </div>
              <span
                style={{
                  fontSize: 10.5,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: 'var(--wine, #752238)',
                  fontWeight: 600,
                  display: 'inline-block',
                  marginBottom: 8,
                }}
              >
                Welcome to Vishrea Studio
              </span>
              <h2
                id="onboarding-title"
                style={{
                  fontFamily: 'Georgia, serif',
                  fontSize: 'clamp(26px, 4vw, 34px)',
                  fontWeight: 400,
                  margin: '4px 0 10px',
                  color: '#1a1719',
                }}
              >
                Complete Your Profile
              </h2>
              <p style={{ color: 'var(--muted, #666)', fontSize: 13, lineHeight: 1.6, maxWidth: 440, margin: '0 auto' }}>
                To unlock private curated pieces, tailored sizing, and secure order delivery, please finalize your details below.
              </p>
            </div>

            <form onSubmit={handleProfileSubmit} style={{ display: 'grid', gap: 18 }} noValidate>
              <div>
                <label style={{ display: 'block', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 6, color: '#333' }}>
                  Full Name <span style={{ color: 'var(--wine, #752238)' }}>*</span>
                </label>
                <input
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="e.g. Aanya Sharma"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '13px 14px',
                    border: '1px solid var(--line, #dcd4ce)',
                    fontSize: 15,
                    fontFamily: 'inherit',
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 6, color: '#333' }}>
                  Mobile Number <span style={{ color: 'var(--wine, #752238)' }}>*</span>
                </label>
                <input
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '13px 14px',
                    border: '1px solid var(--line, #dcd4ce)',
                    fontSize: 15,
                    fontFamily: 'inherit',
                  }}
                />
                <span style={{ fontSize: 11, color: 'var(--muted, #777)', marginTop: 4, display: 'block' }}>
                  Required for courier dispatch updates and WhatsApp concierge notifications.
                </span>
              </div>

              {/* YOUR SIZE & FIT PROFILE */}
              <div style={{ borderTop: '1px solid var(--line, #e2dcd7)', paddingTop: 18, marginTop: 4 }}>
                <span style={{ fontSize: 10.5, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--wine, #752238)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
                    <path d="M2 5.5h12v5H2z" />
                    <path d="M5 5.5v2.2M8 5.5v3M11 5.5v2.2" />
                  </svg>
                  Your Size &amp; Fit Profile
                </span>
                <p style={{ fontSize: 12, color: 'var(--muted, #666)', margin: '0 0 14px', lineHeight: 1.5 }}>
                  Vishrea curates collections matching your exact sizing so you only see pieces that fit.
                </p>

                {/* Region Standard & General Size */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 12, marginBottom: 14 }}>
                  <div>
                    <label style={{ display: 'block', fontSize: 10.5, letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 4, color: '#333' }}>
                      Size Standard
                    </label>
                    <select
                      value={sizeStandard}
                      onChange={(e) => setSizeStandard(e.target.value)}
                      style={{ width: '100%', padding: '10px 12px', border: '1px solid var(--line, #dcd4ce)', background: '#fff', fontSize: 13, fontFamily: 'inherit' }}
                    >
                      <option value="India">India (Standard)</option>
                      <option value="UK">UK Sizing</option>
                      <option value="US">US Sizing</option>
                      <option value="EU">EU Sizing</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 10.5, letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 4, color: '#333' }}>
                      Primary Clothing Size
                    </label>
                    <select
                      value={clothingSize}
                      onChange={(e) => {
                        const s = e.target.value;
                        setClothingSize(s);
                        if (s !== 'Custom') {
                          setCategorySizes((prev) => ({
                            ...prev,
                            tops: s,
                            dresses: s,
                            skirts: s,
                            coord_sets: s,
                          }));
                        }
                      }}
                      style={{ width: '100%', padding: '10px 12px', border: '1px solid var(--line, #dcd4ce)', background: '#fff', fontSize: 13, fontFamily: 'inherit' }}
                    >
                      <option value="XS">XS (Extra Small)</option>
                      <option value="S">S (Small)</option>
                      <option value="M">M (Medium)</option>
                      <option value="L">L (Large)</option>
                      <option value="XL">XL (Extra Large)</option>
                      <option value="XXL">XXL (2X Large)</option>
                      <option value="Custom">Custom / Other</option>
                    </select>
                  </div>
                </div>

                {clothingSize === 'Custom' && (
                  <div style={{ marginBottom: 14 }}>
                    <label style={{ display: 'block', fontSize: 10.5, letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 4, color: '#333' }}>
                      Specify Custom Size
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Petite M or 38B"
                      value={customSize}
                      onChange={(e) => setCustomSize(e.target.value)}
                      style={{ width: '100%', padding: '10px 12px', border: '1px solid var(--line, #dcd4ce)', fontSize: 13, fontFamily: 'inherit' }}
                    />
                  </div>
                )}

                {/* Category-Specific Sizing */}
                <div style={{ background: '#faf8f6', border: '1px solid var(--line, #e8e2dd)', padding: '12px 14px', borderRadius: 2, marginBottom: 14 }}>
                  <span style={{ display: 'block', fontSize: 10.5, letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 8, color: '#1a1719' }}>
                    Category-Specific Sizes
                  </span>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: 10 }}>
                    <div>
                      <label style={{ fontSize: 9.5, textTransform: 'uppercase', color: 'var(--muted, #666)', display: 'block', marginBottom: 2 }}>Tops</label>
                      <select
                        value={categorySizes.tops}
                        onChange={(e) => setCategorySizes({ ...categorySizes, tops: e.target.value })}
                        style={{ width: '100%', padding: '6px 8px', border: '1px solid var(--line, #dcd4ce)', background: '#fff', fontSize: 12, fontFamily: 'inherit' }}
                      >
                        {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label style={{ fontSize: 9.5, textTransform: 'uppercase', color: 'var(--muted, #666)', display: 'block', marginBottom: 2 }}>Dresses</label>
                      <select
                        value={categorySizes.dresses}
                        onChange={(e) => setCategorySizes({ ...categorySizes, dresses: e.target.value })}
                        style={{ width: '100%', padding: '6px 8px', border: '1px solid var(--line, #dcd4ce)', background: '#fff', fontSize: 12, fontFamily: 'inherit' }}
                      >
                        {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label style={{ fontSize: 9.5, textTransform: 'uppercase', color: 'var(--muted, #666)', display: 'block', marginBottom: 2 }}>Pants / Trousers</label>
                      <select
                        value={categorySizes.pants}
                        onChange={(e) => setCategorySizes({ ...categorySizes, pants: e.target.value, jeans: e.target.value })}
                        style={{ width: '100%', padding: '6px 8px', border: '1px solid var(--line, #dcd4ce)', background: '#fff', fontSize: 12, fontFamily: 'inherit' }}
                      >
                        {['26', '28', '30', '32', '34', '36', 'XS', 'S', 'M', 'L', 'XL', 'XXL'].map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label style={{ fontSize: 9.5, textTransform: 'uppercase', color: 'var(--muted, #666)', display: 'block', marginBottom: 2 }}>Skirts</label>
                      <select
                        value={categorySizes.skirts}
                        onChange={(e) => setCategorySizes({ ...categorySizes, skirts: e.target.value })}
                        style={{ width: '100%', padding: '6px 8px', border: '1px solid var(--line, #dcd4ce)', background: '#fff', fontSize: 12, fontFamily: 'inherit' }}
                      >
                        {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label style={{ fontSize: 9.5, textTransform: 'uppercase', color: 'var(--muted, #666)', display: 'block', marginBottom: 2 }}>Co-ord Sets</label>
                      <select
                        value={categorySizes.coord_sets}
                        onChange={(e) => setCategorySizes({ ...categorySizes, coord_sets: e.target.value })}
                        style={{ width: '100%', padding: '6px 8px', border: '1px solid var(--line, #dcd4ce)', background: '#fff', fontSize: 12, fontFamily: 'inherit' }}
                      >
                        {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Fit Preference */}
                <div style={{ marginBottom: 14 }}>
                  <label style={{ display: 'block', fontSize: 10.5, letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 6, color: '#333' }}>
                    Fit Preference
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(Math.max((fitPreferences || []).filter(o => o.active !== false).length || 4, 2), 4)}, 1fr)`, gap: 8 }}>
                    {((fitPreferences && fitPreferences.length ? fitPreferences.filter(o => o.active !== false) : [
                      { id: 'relaxed', label: 'Relaxed' },
                      { id: 'regular', label: 'Regular' },
                      { id: 'slim', label: 'Slim' },
                      { id: 'oversized', label: 'Oversized' },
                    ])).map((fp) => (
                      <button
                        key={fp.id}
                        type="button"
                        onClick={() => setFitPreference(fp.id)}
                        title={fp.description || fp.label}
                        style={{
                          padding: '8px 4px',
                          border: `1px solid ${fitPreference === fp.id ? 'var(--wine, #752238)' : 'var(--line, #dcd4ce)'}`,
                          background: fitPreference === fp.id ? '#fbf5f6' : '#fff',
                          color: fitPreference === fp.id ? 'var(--wine, #752238)' : '#333',
                          fontWeight: fitPreference === fp.id ? 600 : 400,
                          fontSize: 11.5,
                          textTransform: 'capitalize',
                          cursor: 'pointer',
                          fontFamily: 'inherit',
                          borderRadius: 2,
                        }}
                      >
                        {fp.label || fp.id}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Optional Body Measurements Toggle */}
                <div style={{ marginBottom: 14 }}>
                  <button
                    type="button"
                    onClick={() => setShowMeasurements((v) => !v)}
                    style={{
                      background: 'transparent',
                      border: 0,
                      padding: 0,
                      color: 'var(--wine, #752238)',
                      fontSize: 11.5,
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                    }}
                  >
                    <span>{showMeasurements ? '− Hide optional measurements' : '+ Add precise body measurements (Optional)'}</span>
                  </button>

                  {showMeasurements && (
                    <div style={{ background: '#fdfbf9', border: '1px solid var(--line, #e2dcd7)', padding: 14, marginTop: 8, borderRadius: 2 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                        <span style={{ fontSize: 11, color: 'var(--muted, #666)' }}>Used to verify tailored fits & recommendations</span>
                        <div style={{ display: 'flex', gap: 4 }}>
                          {['cm', 'inches'].map((u) => (
                            <button
                              key={u}
                              type="button"
                              onClick={() => setMeasurementUnit(u)}
                              style={{
                                padding: '2px 8px',
                                border: `1px solid ${measurementUnit === u ? 'var(--wine, #752238)' : 'var(--line, #dcd4ce)'}`,
                                background: measurementUnit === u ? '#752238' : '#fff',
                                color: measurementUnit === u ? '#fff' : '#444',
                                fontSize: 10,
                                cursor: 'pointer',
                              }}
                            >
                              {u}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
                        <div>
                          <label style={{ fontSize: 9.5, textTransform: 'uppercase', color: '#666', display: 'block', marginBottom: 2 }}>Bust</label>
                          <input type="number" step="0.5" placeholder={measurementUnit === 'cm' ? '88' : '34.5'} value={bust} onChange={(e) => setBust(e.target.value)} style={{ width: '100%', padding: '6px', fontSize: 12, border: '1px solid #dcd4ce' }} />
                        </div>
                        <div>
                          <label style={{ fontSize: 9.5, textTransform: 'uppercase', color: '#666', display: 'block', marginBottom: 2 }}>Waist</label>
                          <input type="number" step="0.5" placeholder={measurementUnit === 'cm' ? '72' : '28'} value={waist} onChange={(e) => setWaist(e.target.value)} style={{ width: '100%', padding: '6px', fontSize: 12, border: '1px solid #dcd4ce' }} />
                        </div>
                        <div>
                          <label style={{ fontSize: 9.5, textTransform: 'uppercase', color: '#666', display: 'block', marginBottom: 2 }}>Hips</label>
                          <input type="number" step="0.5" placeholder={measurementUnit === 'cm' ? '96' : '38'} value={hips} onChange={(e) => setHips(e.target.value)} style={{ width: '100%', padding: '6px', fontSize: 12, border: '1px solid #dcd4ce' }} />
                        </div>
                        <div>
                          <label style={{ fontSize: 9.5, textTransform: 'uppercase', color: '#666', display: 'block', marginBottom: 2 }}>Shoulder</label>
                          <input type="number" step="0.5" placeholder={measurementUnit === 'cm' ? '38' : '15'} value={shoulder} onChange={(e) => setShoulder(e.target.value)} style={{ width: '100%', padding: '6px', fontSize: 12, border: '1px solid #dcd4ce' }} />
                        </div>
                        <div>
                          <label style={{ fontSize: 9.5, textTransform: 'uppercase', color: '#666', display: 'block', marginBottom: 2 }}>Inseam</label>
                          <input type="number" step="0.5" placeholder={measurementUnit === 'cm' ? '76' : '30'} value={inseam} onChange={(e) => setInseam(e.target.value)} style={{ width: '100%', padding: '6px', fontSize: 12, border: '1px solid #dcd4ce' }} />
                        </div>
                        <div>
                          <label style={{ fontSize: 9.5, textTransform: 'uppercase', color: '#666', display: 'block', marginBottom: 2 }}>Height</label>
                          <input type="number" step="0.5" placeholder={measurementUnit === 'cm' ? '165' : '65'} value={height} onChange={(e) => setHeight(e.target.value)} style={{ width: '100%', padding: '6px', fontSize: 12, border: '1px solid #dcd4ce' }} />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 6, color: '#333' }}>
                  Preferred Silhouette & Fit Style
                </label>
                <select
                  value={preferredSilhouette}
                  onChange={(e) => setPreferredSilhouette(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    border: '1px solid var(--line, #dcd4ce)',
                    fontSize: 14,
                    background: '#fff',
                    fontFamily: 'inherit',
                  }}
                >
                  <option value="Fluid & Relaxed">Fluid & Relaxed (Draped Silhouettes)</option>
                  <option value="Tailored & Architectural">Tailored & Architectural (Structured Lines)</option>
                  <option value="Contoured & Sculpted">Contoured & Sculpted (Fitted Eveningwear)</option>
                  <option value="Minimalist Contemporary">Minimalist Contemporary (Clean Essentials)</option>
                </select>
              </div>

              <div style={{ display: 'grid', gap: 10, marginTop: 4 }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 12.5, color: '#333', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={whatsappOptIn}
                    onChange={(e) => setWhatsappOptIn(e.target.checked)}
                    style={{ width: 16, height: 16, accentColor: 'var(--wine, #752238)' }}
                  />
                  Receive delivery alerts & styling updates on WhatsApp
                </label>

                <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 12.5, color: '#333', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={ageConfirmed}
                    onChange={(e) => setAgeConfirmed(e.target.checked)}
                    required
                    style={{ width: 16, height: 16, accentColor: 'var(--wine, #752238)' }}
                  />
                  I confirm that I am at least 18 years of age <span style={{ color: 'var(--wine, #752238)' }}>*</span>
                </label>
              </div>

              <InlineMessage id="onboarding-msg" tone={msg.tone}>{msg.text}</InlineMessage>

              <button
                type="submit"
                disabled={saving || !fullName.trim() || !phone.trim() || !ageConfirmed}
                className="button button-dark"
                style={{
                  padding: '16px',
                  fontSize: 12,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  fontWeight: 600,
                  marginTop: 6,
                }}
              >
                {saving ? 'Creating Profile…' : 'Complete Profile & Explore Features →'}
              </button>
            </form>
          </div>
        ) : (
          /* STAGE 2: FIRST-TIME FEATURE EXPLORATION / NAVIGATION FLOW */
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {/* Header with step pill */}
            <div
              style={{
                padding: 'clamp(16px, 4vw, 24px) clamp(16px, 4vw, 32px) clamp(12px, 3vw, 18px)',
                borderBottom: '1px solid var(--line, #eee)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 10,
              }}
            >
              <div>
                <span
                  style={{
                    fontSize: 10.5,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'var(--wine, #752238)',
                    fontWeight: 600,
                  }}
                >
                  Vishrea Exploration Guide &bull; Step {tourIndex + 1} of {FEATURES.length}
                </span>
                <h3
                  id="onboarding-title"
                  style={{
                    fontFamily: 'Georgia, serif',
                    fontSize: 22,
                    fontWeight: 400,
                    margin: '4px 0 0',
                    color: '#1a1719',
                  }}
                >
                  {currentFeature.title}
                </h3>
              </div>
              <span
                style={{
                  background: 'var(--cream, #f7f3ee)',
                  color: '#634b3e',
                  fontSize: 11,
                  padding: '5px 12px',
                  borderRadius: 20,
                  fontWeight: 500,
                  letterSpacing: '0.04em',
                }}
              >
                {currentFeature.tag}
              </span>
            </div>

            {/* Feature Content Card */}
            <div style={{ padding: 'clamp(16px, 4vw, 32px) clamp(16px, 4vw, 32px) 24px' }}>
              <div
                style={{
                  background: 'linear-gradient(135deg, #fcfaf8 0%, #f6f1eb 100%)',
                  border: '1px solid #e7ded5',
                  padding: 'clamp(16px, 4vw, 28px)',
                  borderRadius: 4,
                  marginBottom: 24,
                  display: 'flex',
                  gap: 'clamp(12px, 3vw, 20px)',
                  alignItems: 'flex-start',
                  flexWrap: 'wrap',
                }}
              >
                <div
                  style={{
                    width: 76,
                    height: 76,
                    borderRadius: '50%',
                    background: '#ffffff',
                    border: '1px solid #e7ded5',
                    display: 'grid',
                    placeItems: 'center',
                    flexShrink: 0,
                    boxShadow: '0 6px 18px rgba(44, 38, 35, 0.06)',
                  }}
                >
                  {currentFeature.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <p
                    style={{
                      fontSize: 11,
                      textTransform: 'uppercase',
                      letterSpacing: '0.14em',
                      color: 'var(--wine, #752238)',
                      margin: '0 0 6px',
                      fontWeight: 600,
                    }}
                  >
                    {currentFeature.eyebrow}
                  </p>
                  <p style={{ fontSize: 14.5, lineHeight: 1.65, color: '#332f31', margin: 0 }}>
                    {currentFeature.desc}
                  </p>

                  {currentFeature.previewColors && (
                    <div style={{ display: 'flex', gap: 6, marginTop: 14, alignItems: 'center' }}>
                      <span style={{ fontSize: 11, color: '#777', marginRight: 4 }}>Example Palette:</span>
                      {currentFeature.previewColors.map((hex, i) => (
                        <span
                          key={i}
                          style={{
                            width: 22,
                            height: 22,
                            borderRadius: '50%',
                            backgroundColor: hex,
                            border: '1px solid rgba(0,0,0,0.1)',
                            display: 'inline-block',
                          }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Progress Dots */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 24 }}>
                {FEATURES.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setTourIndex(i)}
                    aria-label={`Jump to step ${i + 1}`}
                    style={{
                      width: i === tourIndex ? 28 : 8,
                      height: 8,
                      borderRadius: 4,
                      background: i === tourIndex ? 'var(--wine, #752238)' : '#dfd7d0',
                      border: 'none',
                      padding: 0,
                      cursor: 'pointer',
                      transition: 'all 0.25s ease',
                    }}
                  />
                ))}
              </div>

              {/* Navigation Controls */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: 8 }}>
                  {tourIndex > 0 && (
                    <button
                      type="button"
                      className="button button-outline"
                      onClick={handlePrevTour}
                      style={{ padding: '12px 18px', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em' }}
                    >
                      &larr; Previous
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => finishTour('/catalogue')}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--muted, #777)',
                      fontSize: 12,
                      textDecoration: 'underline',
                      padding: '12px 8px',
                      cursor: 'pointer',
                    }}
                  >
                    Skip Tour
                  </button>
                </div>

                <div style={{ display: 'flex', gap: 10 }}>
                  <button
                    type="button"
                    className="button button-outline"
                    onClick={() => finishTour(currentFeature.actionLink)}
                    style={{
                      padding: '12px 20px',
                      fontSize: 11,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      borderColor: 'var(--wine, #752238)',
                      color: 'var(--wine, #752238)',
                    }}
                  >
                    {currentFeature.actionText} &rarr;
                  </button>
                  <button
                    type="button"
                    className="button button-dark"
                    onClick={handleNextTour}
                    style={{ padding: '12px 22px', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase' }}
                  >
                    {tourIndex < FEATURES.length - 1 ? 'Next Feature' : 'Finish & Shop'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
