import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowIcon, ContactIcon, SparkleIcon } from './NavIcons';

const WhatsAppOutlineIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.7-5.4A8.4 8.4 0 1 1 21 11.5Z" />
    <path d="M9.4 9.2c.2-.4.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.7c.1.2 0 .5-.2.7l-.5.5c-.1.1-.1.3 0 .5.4.8 1.2 1.6 2.1 2 .2.1.4.1.5 0l.6-.6c.2-.2.5-.2.7-.1l1.5.7c.3.1.4.3.4.6 0 .4-.2 1-.7 1.3-.5.3-1.2.4-2 .2a8.2 8.2 0 0 1-4.8-4.5c-.4-.9-.5-1.9-.1-2.9Z" />
  </svg>
);

const CornerArcs = () => (
  <svg className="vs-cta-arcs" viewBox="0 0 240 200" fill="none" aria-hidden="true" focusable="false">
    <circle cx="210" cy="-10" r="95" stroke="currentColor" strokeWidth="0.9" />
    <circle cx="210" cy="-10" r="120" stroke="currentColor" strokeWidth="0.8" />
    <circle cx="210" cy="-10" r="148" stroke="currentColor" strokeWidth="0.7" />
    <circle cx="210" cy="-10" r="176" stroke="currentColor" strokeWidth="0.6" />
  </svg>
);

/** Editorial luxury CTA band with cutout atelier portrait, gold hairlines, and dual CTAs. */
export const StudioCtaBand = ({
  eyebrow = 'Visit the Atelier',
  title = 'Prefer to feel the fabrics first?',
  description = 'Book a complimentary visit to our Bengaluru studio to explore the Walkin Wardrobe rail in person and pick your first pieces with our stylists.',
  primaryTo = '/catalogue',
  primaryLabel = 'Browse the rail',
  secondaryHref = `https://wa.me/916364116567?text=${encodeURIComponent('Hello Vishrea Studio! I would like to book a personal styling visit at your Bengaluru atelier.')}`,
  secondaryLabel = 'Book on WhatsApp',
}) => (
  <section className="vs-cta-band" aria-labelledby="vs-cta-title">
    <div className="vs-cta-band-inner">
      <div className="vs-cta-band-sheen" aria-hidden="true" />
      <CornerArcs />

      <div className="vs-cta-portrait-wrap" aria-hidden="true">
        <img
          src="/assets/atelier-portrait.png?v=2"
          alt=""
          loading="lazy"
          decoding="async"
          className="vs-cta-portrait"
        />
      </div>

      <div className="vs-cta-band-copy">
        <p className="vs-cta-band-eyebrow">
          <SparkleIcon size={12} />
          <span>{eyebrow}</span>
        </p>
        <h2 id="vs-cta-title">{title}</h2>
        <p className="vs-cta-band-desc">{description}</p>
      </div>

      <span className="vs-cta-divider" aria-hidden="true" />

      <div className="vs-cta-band-actions">
        <Link to={primaryTo} className="button vs-cta-btn-primary">
          <span>{primaryLabel}</span>
          <ArrowIcon />
        </Link>
        <a
          href={secondaryHref}
          target="_blank"
          rel="noopener noreferrer"
          className="button vs-cta-btn-secondary"
        >
          <WhatsAppOutlineIcon />
          <span>{secondaryLabel}</span>
        </a>
        <p className="vs-cta-band-meta">
          <ContactIcon />
          <span>Hebbagodi, Electronic City Phase 2 · Open daily 10:30 AM – 8:30 PM</span>
        </p>
      </div>
    </div>
  </section>
);
