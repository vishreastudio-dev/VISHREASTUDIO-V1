import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import type { FeelTheDrapeProps } from './types';
import './home-sections.css';

const FALLBACK_VIDEO_URL = '/assets/vishrea-drone.mp4';

const VolumeXIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <line x1="23" y1="9" x2="17" y2="15" />
    <line x1="17" y1="9" x2="23" y2="15" />
  </svg>
);

const Volume2Icon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
  </svg>
);

const HangerIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 6a2 2 0 1 1 2 2c0 1-1.3 1.4-2 2.2V11" />
    <path d="M3.5 18.2 12 11l8.5 7.2a1.1 1.1 0 0 1-.7 2H4.2a1.1 1.1 0 0 1-.7-2Z" />
  </svg>
);

const DiamondIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3.5 4.5 9.8 12 20.5l7.5-10.7L12 3.5Z" />
    <path d="M4.5 9.8h15" />
    <path d="m9 9.8 3-6.3 3 6.3" />
    <path d="m9 9.8 3 10.7 3-10.7" />
  </svg>
);

const StarburstIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" />
  </svg>
);

const PinIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 21s6.5-5.6 6.5-10.8a6.5 6.5 0 1 0-13 0C5.5 15.4 12 21 12 21Z" />
    <circle cx="12" cy="10" r="2.2" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const SilkDrapeWave = () => (
  <svg className="vs-story-silk" viewBox="0 0 360 520" fill="none" aria-hidden="true" focusable="false">
    <path d="M-20 40C80 90 120 200 70 320C30 410 110 470 210 530" stroke="currentColor" strokeWidth="1.2" />
    <path d="M-30 95C65 140 102 240 58 348C22 432 94 490 185 540" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.65" />
    <path d="M-40 155C48 195 84 282 42 380C12 452 72 505 150 545" stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.4" />
    <circle cx="92" cy="196" r="2.6" fill="currentColor" fillOpacity="0.55" />
    <circle cx="62" cy="364" r="2" fill="currentColor" fillOpacity="0.45" />
  </svg>
);

const StoryBotanicalBranch = () => (
  <svg className="vs-story-botanical" viewBox="0 0 280 280" fill="none" aria-hidden="true" focusable="false">
    <path d="M276 8C236 38 196 76 168 128C152 158 134 182 106 202" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
    <path d="M222 52C206 32 184 22 162 24C170 46 192 58 222 52Z" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" fill="currentColor" fillOpacity="0.06" />
    <path d="M196 86C222 86 244 76 258 58C236 56 212 66 196 86Z" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" fill="currentColor" fillOpacity="0.05" />
    <path d="M168 128C148 112 122 108 98 118C114 136 140 142 168 128Z" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" fill="currentColor" fillOpacity="0.06" />
    <path d="M142 164C168 168 192 162 210 148C186 142 160 148 142 164Z" stroke="currentColor" strokeWidth="0.95" strokeLinejoin="round" fill="currentColor" fillOpacity="0.05" />
    {/* Delicate blossom outline */}
    <g transform="translate(128 84)">
      <path d="M0 -14C6 -8 6 2 0 0C-6 2 -6 -8 0 -14Z" stroke="currentColor" strokeWidth="0.9" fill="currentColor" fillOpacity="0.08" />
      <path d="M13 -4C8 4 -2 6 0 0C2 -6 10 -8 13 -4Z" stroke="currentColor" strokeWidth="0.9" fill="currentColor" fillOpacity="0.08" />
      <path d="M8 12C0 10 -4 2 0 0C6 0 12 6 8 12Z" stroke="currentColor" strokeWidth="0.9" fill="currentColor" fillOpacity="0.08" />
      <path d="M-8 12C-12 6 -6 0 0 0C4 2 0 10 -8 12Z" stroke="currentColor" strokeWidth="0.9" fill="currentColor" fillOpacity="0.08" />
      <path d="M-13 -4C-10 -8 -2 -6 0 0C2 6 -8 4 -13 -4Z" stroke="currentColor" strokeWidth="0.9" fill="currentColor" fillOpacity="0.08" />
      <circle cx="0" cy="0" r="2.2" fill="currentColor" />
    </g>
    <path d="M210 184l2.4 6.2 6.2 2.4-6.2 2.4-2.4 6.2-2.4-6.2-6.2-2.4 6.2-2.4 2.4-6.2Z" fill="currentColor" fillOpacity="0.55" />
  </svg>
);

export const FeelTheDrape: React.FC<FeelTheDrapeProps> = ({
  imageUrl = '/assets/studio-storefront.jpg',
  videoUrl = FALLBACK_VIDEO_URL,
}) => {
  const [isMuted, setIsMuted] = useState(true);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoadVideo(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldLoadVideo(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (shouldLoadVideo && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, [shouldLoadVideo]);

  const toggleSound = () => {
    if (!videoRef.current) return;
    const nextMuted = !isMuted;
    videoRef.current.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted) {
      videoRef.current.play().catch(() => {});
    }
  };

  return (
    <section className="vs-story-dark" id="story" aria-labelledby="story-heading">
      <div className="vs-story-ambient" aria-hidden="true" />
      <SilkDrapeWave />
      <StoryBotanicalBranch />

      <div className="vs-story-grid">
        {/* LEFT: Vertical signature + Arched video frame */}
        <div className="vs-story-visual">
          <div className="vs-story-vertical-mark" aria-hidden="true">
            <span className="vs-story-vstar">✦</span>
            <span>VISHREA STUDIO</span>
          </div>

          <div className="vs-story-arch-wrap">
            {/* Decorative outer gold arch + sparkle star */}
            <svg className="vs-story-arch-arc" viewBox="0 0 260 260" fill="none" aria-hidden="true" focusable="false">
              <path d="M12 248C12 117.6 117.6 12 248 12" stroke="currentColor" strokeWidth="1" />
              <path d="M68 62l3 8 8 3-8 3-3 8-3-8-8-3 8-3 3-8Z" fill="currentColor" />
            </svg>

            <div className="vs-story-arch">
              <video
                ref={videoRef}
                src={shouldLoadVideo ? (videoUrl || FALLBACK_VIDEO_URL) : undefined}
                autoPlay={shouldLoadVideo}
                loop
                muted={isMuted}
                playsInline
                preload="none"
                poster={imageUrl || '/assets/studio-storefront.jpg'}
                aria-label="Vishrea Studio boutique interior tour"
                className="vs-story-video"
              >
                <track
                  kind="captions"
                  src="/assets/vishrea-drone.vtt"
                  srcLang="en"
                  label="English"
                />
              </video>

              <div className="vs-story-arch-scrim" aria-hidden="true" />

              <button
                type="button"
                className="vs-story-sound-btn"
                onClick={toggleSound}
                aria-label={isMuted ? 'Watch with sound — studio video' : 'Sound on — mute studio video'}
              >
                <span className="vs-story-play-ring" aria-hidden="true">
                  {isMuted ? <VolumeXIcon /> : <Volume2Icon />}
                </span>
                <span>{isMuted ? 'WATCH WITH SOUND' : 'SOUND ON'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT: Editorial narrative, 3-column metrics box, CTAs */}
        <div className="vs-story-copy">
          <div className="vs-story-eyebrow-row">
            <span>BESPOKE CURATION</span>
            <span className="vs-story-eyebrow-rule" aria-hidden="true" />
          </div>

          <h2 id="story-heading" className="vs-story-heading">
            Fewer Pieces.
            <br />
            <em>Chosen Properly.</em>
          </h2>

          <p className="vs-story-desc">
            Vishrea is a curated western-wear studio in Bengaluru. Most pieces are one-of-one, so our edit evolves week to week — from tailored tops and dresses to co-ord sets and outerwear.
          </p>

          <div className="vs-story-metrics" role="list">
            <div className="vs-story-metric" role="listitem">
              <span className="vs-story-metric-icon"><HangerIcon /></span>
              <small>Private Consults</small>
              <strong>Complimentary 1-on-1</strong>
            </div>
            <span className="vs-story-metric-sep" aria-hidden="true" />
            <div className="vs-story-metric" role="listitem">
              <span className="vs-story-metric-icon"><DiamondIcon /></span>
              <small>Nationwide Care</small>
              <strong>₹99 Insured Courier</strong>
            </div>
            <span className="vs-story-metric-sep" aria-hidden="true" />
            <div className="vs-story-metric" role="listitem">
              <span className="vs-story-metric-icon"><StarburstIcon /></span>
              <small>Studio Experience</small>
              <strong>Visit Our Atelier</strong>
            </div>
          </div>

          <div className="vs-story-actions">
            <Link to="/contact" className="button vs-story-cta-gold">
              <span>Visiting, delivery and exchanges</span>
              <ArrowRightIcon />
            </Link>
            <a
              href="https://www.google.com/search?kgmid=%2Fg%2F11mlpxsxf5"
              target="_blank"
              rel="noopener noreferrer"
              className="vs-story-map-link"
            >
              <PinIcon />
              <span>Studio location on maps</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom centered editorial rule */}
      <div className="vs-story-bottom-rule" aria-hidden="true">
        <span />
        <p>Step into a world of curated style</p>
        <span />
      </div>
    </section>
  );
};
