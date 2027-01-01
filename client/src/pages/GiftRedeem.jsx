import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Header, Footer } from '../components/Layout';
import { InlineMessage } from '../components/Status';
import { useStore } from '../context/StoreContext';
import { api } from '../lib/api';
import { usePageSeo } from '../lib/usePageSeo';

const TOKEN_KEY = 'vishrea_gift_token';

// The code arrives in the URL fragment (never sent to servers or logs) and is kept in this tab
// only until it is redeemed.
export const GiftRedeem = () => {
  usePageSeo({ noIndex: true });
  const { user, authReady } = useStore();
  const [token, setToken] = useState('');
  const [msg, setMsg] = useState({ tone: 'info', text: '' });
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(null);

  useEffect(() => {
    const fromHash = window.location.hash.replace(/^#/, '').trim();
    if (fromHash) {
      sessionStorage.setItem(TOKEN_KEY, fromHash);
      window.history.replaceState(null, '', window.location.pathname);
    }
    setToken(fromHash || sessionStorage.getItem(TOKEN_KEY) || '');
  }, []);

  const redeem = async (e) => {
    e.preventDefault();
    if (busy || !token.trim()) return;
    setBusy(true);
    setMsg({ tone: 'info', text: '' });
    try {
      const d = await api('/api/gifting', { method: 'POST', body: { action: 'redeem', token: token.trim() } });
      sessionStorage.removeItem(TOKEN_KEY);
      setDone(d.membership);
    } catch (err) {
      setMsg({ tone: 'error', text: err.message });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <Header />
      <main id="main-content" className="vs-page-shell">
        <nav aria-label="Breadcrumb" className="breadcrumb-nav">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/gifting">Gifting</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Redeem gift</span>
        </nav>

        <div className="vs-page-hero vs-enter">
          <p className="eyebrow">Gift Activation</p>
          <h1>Redeem your gift.</h1>
          <p className="lead">
            Activate your gifted Walkin Wardrobe membership using the private code from your gift email or link.
          </p>
        </div>

        <div className="vs-gift-redeem-grid vs-enter">
          <section className="vs-card" aria-label="Gift redemption form">
            {done ? (
              <div role="status" style={{ display: 'grid', gap: 14 }}>
                <p className="eyebrow" style={{ color: 'var(--vs-gold)', margin: 0 }}>Activated</p>
                <h2 style={{ fontFamily: 'var(--vs-font-serif)', fontSize: 32, fontWeight: 400, margin: 0 }}>
                  Welcome to Walkin Wardrobe.
                </h2>
                <p style={{ fontSize: 14, lineHeight: 1.7, color: 'var(--vs-muted)', margin: 0 }}>
                  Your membership is active until{' '}
                  <strong style={{ color: 'var(--vs-charcoal)' }}>
                    {new Date(done.paid_through).toLocaleDateString('en-IN', { dateStyle: 'long' })}
                  </strong>
                  . You have <strong style={{ color: 'var(--vs-charcoal)' }}>{done.credits_balance} credits</strong> ready to use.
                </p>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', paddingTop: 8 }}>
                  <Link className="button button-dark" to="/membership">See your membership</Link>
                  <Link className="button button-outline" to="/catalogue">Browse the collection</Link>
                </div>
              </div>
            ) : !authReady ? (
              <p style={{ fontSize: 14, color: 'var(--vs-muted)', margin: 0 }}>Checking your session…</p>
            ) : !user ? (
              <div style={{ display: 'grid', gap: 16 }}>
                <h2 style={{ fontFamily: 'var(--vs-font-serif)', fontSize: 28, fontWeight: 400, margin: 0 }}>
                  Sign in to activate your gift.
                </h2>
                <p style={{ fontSize: 14, lineHeight: 1.7, color: 'var(--vs-muted)', margin: 0 }}>
                  Sign in or create your Vishrea Studio account to attach this gift membership to your wardrobe. Your gift link stays safely stored in this browser tab.
                </p>
                <Link className="button button-dark" to="/login?next=/gift/redeem" style={{ justifySelf: 'start' }}>
                  Sign in to redeem
                </Link>
              </div>
            ) : (
              <form onSubmit={redeem} className="checkout-form" style={{ gap: 16 }}>
                <label style={{ display: 'grid', gap: 8, fontSize: 12, fontWeight: 500, color: 'var(--vs-charcoal)' }}>
                  Gift code
                  <input
                    value={token}
                    onChange={(e) => setToken(e.target.value)}
                    placeholder="Paste your private gift code"
                    autoComplete="off"
                    spellCheck={false}
                    maxLength={64}
                    required
                    className="vs-auth-input"
                  />
                </label>
                <button className="button button-dark" disabled={busy || !token.trim()} style={{ justifySelf: 'start' }}>
                  {busy ? 'Activating…' : 'Activate membership'}
                </button>
                <InlineMessage tone={msg.tone}>{msg.text}</InlineMessage>
              </form>
            )}
          </section>

          <aside className="vs-card" style={{ background: 'var(--vs-cream)' }} aria-label="How gift redemption works">
            <p className="eyebrow" style={{ color: 'var(--vs-gold)', marginBottom: 14 }}>How it works</p>
            <div className="vs-gift-steps">
              <div className="vs-gift-step">
                <span className="vs-gift-step-num">1</span>
                <div>
                  <strong>Open your private link</strong>
                  <span>Your code fills in automatically from the gift email link, or you can paste it directly.</span>
                </div>
              </div>
              <div className="vs-gift-step">
                <span className="vs-gift-step-num">2</span>
                <div>
                  <strong>Sign in to your account</strong>
                  <span>Use your email to receive a one-time code so the gift attaches securely to your wardrobe.</span>
                </div>
              </div>
              <div className="vs-gift-step">
                <span className="vs-gift-step-num">3</span>
                <div>
                  <strong>Activate &amp; start choosing</strong>
                  <span>Your prepaid credits appear immediately with no autopay required.</span>
                </div>
              </div>
            </div>
            <p style={{ fontSize: 12, color: 'var(--vs-muted)', marginTop: 22, paddingTop: 16, borderTop: '1px solid var(--vs-line)' }}>
              Need help activating your gift? <Link to="/contact" style={{ color: 'var(--vs-charcoal)', textDecoration: 'underline', textUnderlineOffset: 3 }}>Contact our studio</Link>.
            </p>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
};
