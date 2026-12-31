import React from 'react';
import { Link } from 'react-router-dom';
import { Header, Footer } from '../components/Layout';
import { usePageSeo } from '../lib/usePageSeo';

export const NotFound = () => {
  usePageSeo({ title: 'Page not found | Vishrea Studio', noIndex: true });
  return (
    <div>
      <Header />
      <main id="main-content" className="vs-notfound">
        <section className="vs-notfound-card vs-enter" aria-labelledby="notfound-heading">
          <p className="eyebrow" style={{ color: 'var(--vs-gold)', marginBottom: 8 }}>Page not found</p>
          <p className="vs-notfound-code" aria-hidden="true">404</p>
          <h1 id="notfound-heading">This piece has moved on.</h1>
          <p>
            The link may be outdated, or this one-of-one silhouette has already found its owner. Explore what is currently in the studio.
          </p>
          <div className="vs-notfound-actions">
            <Link className="button button-dark" to="/catalogue">Shop the collection</Link>
            <Link className="button button-outline" to="/">Return home</Link>
          </div>
          <nav className="vs-notfound-links" aria-label="Helpful links">
            <Link to="/catalogue?collection=premium">Premium</Link>
            <Link to="/membership">Membership</Link>
            <Link to="/skin-tone">Colour Analysis</Link>
            <Link to="/contact">Studio Contact</Link>
          </nav>
        </section>
      </main>
      <Footer />
    </div>
  );
};
