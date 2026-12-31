import React, { useState, useEffect } from 'react';
import { useSearchParams, useParams, Link, Navigate } from 'react-router-dom';
import { Header, Footer } from '../components/Layout';
import { LoadingState } from '../components/Status';
import { usePageSeo } from '../lib/usePageSeo';
import { LEGAL_PAGES } from '../lib/pages';
import { api, isAbort } from '../lib/api';
import { NotFound } from './NotFound';

export const Legal = () => {
  const params = useParams();
  const [searchParams] = useSearchParams();
  const slug = params.slug || searchParams.get('slug') || 'privacy';
  const [state, setState] = useState({ page: null, loading: true, error: false });
  const known = LEGAL_PAGES[slug];

  usePageSeo({
    title: `${state.page?.title || known?.title || 'Policies'} | Vishrea Studio`,
    description: known?.description,
    canonical: `/legal/${slug}`,
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: state.page?.title || known?.title || 'Policies', url: `/legal/${slug}` }],
    // An unknown policy renders <NotFound />, which sets its own title.
    ready: !state.loading && Boolean(state.page || known),
  });

  useEffect(() => {
    const c = new AbortController();
    setState({ page: null, loading: true, error: false });
    api('/api/legal?slug=' + encodeURIComponent(slug), { signal: c.signal })
      .then((d) => setState({ page: d?.page || null, loading: false, error: false }))
      .catch((err) => !isAbort(err) && setState({ page: null, loading: false, error: true }));
    return () => c.abort();
  }, [slug]);

  if (!params.slug) return <Navigate to={`/legal/${slug}`} replace />;
  if (!state.loading && !state.error && !state.page && !known) return <NotFound />;

  const title = state.page?.title || known?.title || 'Policies';
  const allPolicies = Object.entries(LEGAL_PAGES);

  return (
    <div>
      <Header />
      <main id="main-content" className="vs-page-shell">
        <nav aria-label="Breadcrumb" className="breadcrumb-nav">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{title}</span>
        </nav>

        <div className="vs-legal-grid vs-enter">
          <aside className="vs-legal-sidebar" aria-label="Policy navigation">
            <p className="vs-legal-sidebar-title">Policies &amp; Legal</p>
            <nav className="vs-legal-nav">
              {allPolicies.map(([s, p]) => (
                <Link key={s} to={`/legal/${s}`} className={s === slug ? 'is-active' : undefined}>
                  {p.title}
                </Link>
              ))}
              <Link to="/contact">Help &amp; contact</Link>
            </nav>
          </aside>

          <article className="vs-legal-content">
            <p className="eyebrow" style={{ color: 'var(--vs-gold)', marginBottom: 10 }}>Vishrea Studio Policies</p>
            <h1>{title}</h1>
            {state.page?.updated_at && (
              <p className="prose-meta" style={{ marginBottom: 20 }}>
                Last updated {new Date(state.page.updated_at).toLocaleDateString('en-IN', { dateStyle: 'long' })}
              </p>
            )}
            {state.loading ? (
              <LoadingState minHeight={180} />
            ) : state.error ? (
              <div className="inline-message error" role="alert">
                This policy could not be loaded. Please check your connection and try again.
              </div>
            ) : (
              <div className="prose-body" style={{ marginTop: 18 }}>
                {state.page?.body || known?.body || 'This policy is being finalised. For any question in the meantime, message us on WhatsApp.'}
              </div>
            )}
            <p className="prose-related" style={{ borderTop: '1px solid var(--vs-line)', paddingTop: 20, marginTop: 40 }}>
              Have a question about this policy? <Link to="/contact">Contact our studio team →</Link>
            </p>
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
};
