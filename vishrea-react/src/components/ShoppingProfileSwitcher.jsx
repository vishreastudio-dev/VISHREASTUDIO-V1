import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { CheckIcon, ArrowIcon } from './NavIcons';

const initialsFor = (name) => {
  const clean = String(name || 'V').trim();
  if (!clean) return 'V';
  const parts = clean.split(/\s+/);
  return parts.length > 1
    ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
    : clean.slice(0, 1).toUpperCase();
};

export function ShoppingProfileSwitcher({ isMobile = false }) {
  const {
    user,
    sizeProfiles,
    activeSizeProfile,
    switchActiveProfile,
    sizeFilterEnabled,
    setSizeFilterEnabled,
  } = useStore();
  const [open, setOpen] = useState(false);
  const [switching, setSwitching] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const handleClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('touchstart', handleClick);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('touchstart', handleClick);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const fullProfileName = activeSizeProfile?.name || (user ? 'My Wardrobe' : 'Standard');
  const shortProfileName =
    fullProfileName.length > 12 ? fullProfileName.split(' ')[0] || fullProfileName.slice(0, 10) : fullProfileName;
  const clothingSize = activeSizeProfile?.clothing_size || 'M';
  const dressSize = activeSizeProfile?.category_sizes?.dresses || clothingSize;
  const pantSize = activeSizeProfile?.category_sizes?.pants || '30';
  const fitPref = activeSizeProfile?.fit_preference || 'Regular';

  const handleSelect = async (profileId) => {
    if (profileId === activeSizeProfile?.id) {
      setOpen(false);
      return;
    }
    setSwitching(true);
    try {
      await switchActiveProfile(profileId);
      setOpen(false);
    } finally {
      setSwitching(false);
    }
  };

  if (!user && isMobile) return null;

  return (
    <div
      ref={containerRef}
      className={`shopping-profile-container ${isMobile ? 'is-mobile' : ''}`}
      style={{ position: 'relative' }}
    >
      <button
        type="button"
        className="profile-switcher-btn"
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={`For: ${shortProfileName} ${clothingSize}. Click to change size profile.`}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="profile-switcher-kicker">For:</span>
        <strong className="profile-switcher-name" title={fullProfileName}>{shortProfileName}</strong>
        <span className="profile-switcher-size-chip" title="Active clothing size">
          {clothingSize}
        </span>
        <svg
          width="10"
          height="6"
          viewBox="0 0 10 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.2s ease',
            marginLeft: 2,
          }}
          aria-hidden="true"
        >
          <path d="M1 1L5 5L9 1" />
        </svg>
      </button>

      {open && (
        <div
          className="profile-switcher-dropdown vs-profile-popover"
          role="menu"
          aria-label="Size Profiles"
        >
          {/* Active Profile Luxury Card */}
          <div className="vs-pp-hero">
            <div className="vs-pp-hero-top">
              <span className="vs-pp-avatar is-hero" aria-hidden="true">
                {initialsFor(fullProfileName)}
              </span>
              <div className="vs-pp-hero-copy">
                <span className="vs-pp-eyebrow">Active Shopping Profile</span>
                <div className="vs-pp-hero-name-row">
                  <strong>{fullProfileName}</strong>
                  {activeSizeProfile?.is_primary && (
                    <span className="vs-pp-badge">Primary</span>
                  )}
                  {!activeSizeProfile?.is_primary && activeSizeProfile?.relationship && activeSizeProfile.relationship !== 'self' && (
                    <span className="vs-pp-badge is-subtle">{activeSizeProfile.relationship}</span>
                  )}
                </div>
              </div>
            </div>

            <div className="vs-pp-metrics">
              <div><small>Top</small><strong>{clothingSize}</strong></div>
              <div><small>Dress</small><strong>{dressSize}</strong></div>
              <div><small>Bottom</small><strong>{pantSize}</strong></div>
              <div><small>Fit</small><strong>{fitPref}</strong></div>
            </div>
          </div>

          {/* Sleek Filter Switch */}
          <label className="vs-pp-switch-row">
            <span className="vs-pp-switch-copy">
              <strong>Filter catalogue by size</strong>
              <small>Only show pieces that fit {shortProfileName}</small>
            </span>
            <span className={`vs-pp-switch${sizeFilterEnabled ? ' is-on' : ''}`}>
              <input
                type="checkbox"
                checked={sizeFilterEnabled}
                onChange={(e) => setSizeFilterEnabled(e.target.checked)}
                aria-label={`Filter catalogue to fit ${fullProfileName}`}
              />
              <span className="vs-pp-switch-thumb" aria-hidden="true" />
            </span>
          </label>

          {/* Profile List */}
          <div className="vs-pp-section">
            <span className="vs-pp-section-label">
              {user ? 'Switch Profile' : 'Sign in for Profiles'}
            </span>

            {user ? (
              <div className="vs-pp-list" role="radiogroup">
                {(sizeProfiles || []).map((p) => {
                  const isActive = p.id === activeSizeProfile?.id;
                  const pTop = p.clothing_size || 'M';
                  const pDress = p.category_sizes?.dresses || pTop;
                  const pBottom = p.category_sizes?.pants || '30';

                  return (
                    <button
                      key={p.id}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      disabled={switching}
                      className={`vs-pp-item${isActive ? ' is-active' : ''}`}
                      onClick={() => handleSelect(p.id)}
                    >
                      <span className="vs-pp-avatar" aria-hidden="true">
                        {initialsFor(p.name)}
                      </span>
                      <div className="vs-pp-item-copy">
                        <div className="vs-pp-item-title">
                          <span>{p.name}</span>
                          {p.is_primary && <span className="vs-pp-pill is-wardrobe">My Wardrobe</span>}
                          {!p.is_primary && p.relationship && p.relationship !== 'self' && (
                            <span className="vs-pp-pill">{p.relationship}</span>
                          )}
                        </div>
                        <small>Top {pTop} · Dress {pDress} · Bottom {pBottom}</small>
                      </div>
                      <span className={`vs-pp-check${isActive ? ' is-active' : ''}`} aria-hidden="true">
                        {isActive && <CheckIcon size={12} />}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="vs-pp-guest">
                <p>Save custom sizes for yourself, friends, and family to shop effortlessly.</p>
                <Link
                  to="/login"
                  className="button button-dark"
                  style={{ width: '100%' }}
                  onClick={() => setOpen(false)}
                >
                  Sign In / Create Account
                </Link>
              </div>
            )}
          </div>

          {user && (
            <div className="vs-pp-footer">
              <Link
                to="/account#size-profiles"
                className="vs-pp-add-btn"
                onClick={() => setOpen(false)}
              >
                <span>+ Add friend or family</span>
              </Link>
              <Link
                to="/account#size-profiles"
                className="vs-pp-manage-link"
                onClick={() => setOpen(false)}
              >
                <span>Manage profiles</span>
                <ArrowIcon />
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
