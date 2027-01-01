import React from 'react';
import { Link } from 'react-router-dom';
import { Header, Footer } from '../components/Layout';
import { Faq } from '../components/Faq';
import { usePageSeo } from '../lib/usePageSeo';
import { faqSchema } from '../lib/schema';
import { HELP_FAQS } from '../content/faqs';
import { useApi } from '../lib/useApi';
import { SITE, absoluteUrl } from '../site.config.js';

const waLink = (n) => {
  const digits = String(n || '916364116567').replace(/[^\d]/g, '');
  return `https://wa.me/${digits || '916364116567'}`;
};

export const Contact = () => {
  // Seller and grievance details come from admin Settings and appear only once the owner verifies them.
  const legal = useApi('/api/content', { maxAge: 60_000 }).data?.legal;
  usePageSeo({
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Help & contact', url: '/contact' }],
    schema: faqSchema(absoluteUrl('/contact'), HELP_FAQS),
  });

  const phone = SITE.contact.phone || SITE.contact.whatsapp;

  return (
    <div>
      <Header />
      <main id="main-content" className="vs-page-shell">
        <nav aria-label="Breadcrumb" className="breadcrumb-nav">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Help &amp; contact</span>
        </nav>

        <div className="vs-page-hero vs-enter">
          <p className="eyebrow">Atelier &amp; Client Care</p>
          <h1>Help &amp; contact.</h1>
          <p className="lead">
            The quickest way to reach us is WhatsApp, where someone from our Bengaluru studio will help with sizing, styling appointments, exchanges, and pickup.
          </p>
        </div>

        <section className="vs-contact-grid vs-enter" aria-label="Contact channels">
          <a
            href={waLink(SITE.contact.whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            className="vs-contact-card"
          >
            <span className="vs-contact-card-label">WhatsApp · Fastest</span>
            <span className="vs-contact-card-value">{SITE.contact.whatsapp}</span>
            <p className="vs-contact-card-note">Orders, sizing advice, exchanges, and studio appointments.</p>
            <span className="text-link" style={{ marginTop: 'auto', alignSelf: 'start' }}>Message on WhatsApp →</span>
          </a>

          <a
            href={`tel:${String(phone).replace(/[^\d+]/g, '')}`}
            className="vs-contact-card"
          >
            <span className="vs-contact-card-label">Telephone</span>
            <span className="vs-contact-card-value">{phone}</span>
            <p className="vs-contact-card-note">Available daily 10:30 AM – 8:30 PM IST for direct assistance.</p>
            <span className="text-link" style={{ marginTop: 'auto', alignSelf: 'start' }}>Call the studio →</span>
          </a>

          {SITE.contact.email ? (
            <a href={`mailto:${SITE.contact.email}`} className="vs-contact-card">
              <span className="vs-contact-card-label">Email</span>
              <span className="vs-contact-card-value" style={{ fontSize: 20, wordBreak: 'break-word' }}>{SITE.contact.email}</span>
              <p className="vs-contact-card-note">Operational support, invoices, and partnership enquiries.</p>
              <span className="text-link" style={{ marginTop: 'auto', alignSelf: 'start' }}>Send an email →</span>
            </a>
          ) : (
            <Link to="/gifting" className="vs-contact-card">
              <span className="vs-contact-card-label">Gifting &amp; Enquiries</span>
              <span className="vs-contact-card-value">Studio Gifting</span>
              <p className="vs-contact-card-note">Gift a Walkin Wardrobe membership or enquire about team gifts.</p>
              <span className="text-link" style={{ marginTop: 'auto', alignSelf: 'start' }}>Explore gifting →</span>
            </Link>
          )}
        </section>

        <section className="vs-contact-studio-banner vs-enter" aria-label="Studio address and details">
          <div>
            <p className="eyebrow" style={{ color: 'var(--vs-gold)', marginBottom: 8 }}>Visit Our Studio</p>
            <h2>Vishrea Studio, Bengaluru</h2>
            <p style={{ fontSize: 14, lineHeight: 1.75, color: 'var(--vs-muted)', margin: '0 0 18px' }}>
              16, 4th Cross, Kammasandra Rd, Hebbagodi,<br />
              Electronic City Phase 2, Bengaluru, Karnataka 560100
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <a
                href="https://www.google.com/search?kgmid=%2Fg%2F11mlpxsxf5"
                target="_blank"
                rel="noopener noreferrer"
                className="button button-dark"
              >
                Open in Google Maps
              </a>
              <Link className="button button-outline" to="/catalogue">Browse collection</Link>
            </div>
          </div>

          <div className="vs-contact-meta-list">
            <div>
              <strong>Studio Hours</strong>
              <span>10:30 AM – 8:30 PM (Monday–Sunday) · Free pickup for online orders</span>
            </div>
            <div>
              <strong>Shipping Across India</strong>
              <span>Flat ₹99 tracked courier delivery across Indian pincodes</span>
            </div>
            {legal?.legal_name && (
              <div>
                <strong>Registered Business</strong>
                <span>
                  {legal.legal_name}
                  {legal.address ? ` · ${legal.address}` : ''}
                  {legal.gstin ? ` · GSTIN ${legal.gstin}` : ''}
                </span>
              </div>
            )}
            {legal?.grievance_officer && (
              <div>
                <strong>Grievance Officer</strong>
                <span>
                  {legal.grievance_officer.name}
                  {legal.grievance_officer.email && (
                    <> · <a href={`mailto:${legal.grievance_officer.email}`} style={{ textDecoration: 'underline' }}>{legal.grievance_officer.email}</a></>
                  )}
                  {legal.grievance_officer.phone ? ` · ${legal.grievance_officer.phone}` : ''}
                </span>
              </div>
            )}
          </div>
        </section>

        <section aria-labelledby="faq-title" className="prose-section" style={{ maxWidth: 820 }}>
          <p className="eyebrow" style={{ color: 'var(--vs-gold)', marginBottom: 8 }}>Client Care</p>
          <h2 id="faq-title" style={{ fontFamily: 'var(--vs-font-serif)', fontSize: 'clamp(28px, 3.8vw, 38px)', fontWeight: 400, marginBottom: 16 }}>
            Delivery, exchanges and payment
          </h2>
          <Faq items={HELP_FAQS} />
        </section>

        <p className="prose-related">
          Policies: <Link to="/legal/terms">Terms</Link> · <Link to="/legal/privacy">Privacy</Link> · <Link to="/legal/returns">Refunds &amp; exchanges</Link> · <Link to="/legal/shipping">Shipping</Link> · <Link to="/legal/exchange-damage">Damage window</Link>
        </p>
      </main>
      <Footer />
    </div>
  );
};
