import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Header, Footer } from '../components/Layout';
import { InlineMessage } from '../components/Status';
import { usePageSeo } from '../lib/usePageSeo';

// Only same-site paths; blocks open redirects such as //evil.com or https://…
const safeNext = (v) => (typeof v === 'string' && /^\/(?!\/)[\w\-/?=&.%]*$/.test(v) ? v : null);

const DEV_ADMIN_EMAIL = 'vishreastudio.admin@gmail.com';
const DEV_CUST_EMAIL = 'vaishalmaluk@gmail.com';

const isDesignatedDevAccount = (em) => {
  const norm = String(em || '').trim().toLowerCase();
  return norm === DEV_ADMIN_EMAIL || norm === DEV_CUST_EMAIL;
};

export const Login = () => {
  usePageSeo({ noIndex: true });
  const { user, startLogin, verifyCode } = useStore();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const next = safeNext(params.get('next'));

  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [step, setStep] = useState('email');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState({ tone: 'info', text: '' });
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (user) navigate(next || (user.is_admin ? '/admin' : '/account'), { replace: true });
  }, [user, next, navigate]);

  useEffect(() => {
    if (cooldown <= 0) return undefined;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const requestCode = async (e) => {
    e?.preventDefault();
    if (busy || !email.trim()) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setMsg({ tone: 'error', text: 'Please enter a valid email address, for example name@example.com.' });
      const el = document.getElementById('login-email');
      el?.setAttribute('aria-invalid', 'true');
      el?.focus();
      return;
    }
    document.getElementById('login-email')?.removeAttribute('aria-invalid');
    setBusy(true);
    setMsg({ tone: 'info', text: '' });
    try {
      const d = await startLogin(email.trim());
      setStep('code');
      setCooldown(30);
      if (d.debug_code && isDesignatedDevAccount(email)) {
        setCode(d.debug_code);
        setMsg({ tone: 'success', text: `Development code auto-filled: ${d.debug_code}` });
      } else {
        setMsg({ tone: 'success', text: 'We have emailed you a verification code. It expires in 10 minutes.' });
      }
    } catch (err) {
      setMsg({ tone: 'error', text: err.message });
    } finally {
      setBusy(false);
    }
  };

  const submitCode = async (e) => {
    e.preventDefault();
    if (busy || code.length < 6 || code.length > 8) return;
    setBusy(true);
    setMsg({ tone: 'info', text: '' });
    try {
      const res = await verifyCode(email.trim(), code);
      setMsg({ tone: 'success', text: 'Verification successful. Redirecting…' });
      const dest = next || res?.redirect_to || (res?.user?.is_admin ? '/admin' : '/account');
      navigate(dest, { replace: true });
    } catch (err) {
      setMsg({ tone: 'error', text: err.message || 'Invalid or expired code. Please try again.' });
      setCode('');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="vs-auth-page">
      <Header />
      <main id="main-content" className="vs-auth-main">
        <div className="vs-auth-shell vs-enter">
          <aside className="vs-auth-aside" aria-label="Vishrea Studio member benefits">
            <div>
              <p className="eyebrow">Private Wardrobe Access</p>
              <h2>Curated Luxury, Uniquely Yours.</h2>
              <p>
                Sign in seamlessly with a one-time email code to manage your orders, Walkin Wardrobe credits, saved pieces, and personal styling profiles.
              </p>
            </div>
            <ul className="vs-auth-perks">
              <li>Track orders, invoices, and size exchanges</li>
              <li>Manage Walkin Wardrobe credits and rewards</li>
              <li>Sync saved pieces and wearer profiles</li>
              <li>Passwordless sign-in via email OTP</li>
            </ul>
          </aside>

          <section className="vs-auth-form-panel" aria-labelledby="login-heading">
            <div style={{ marginBottom: 24 }}>
              <p className="eyebrow" style={{ color: 'var(--vs-gold)', marginBottom: 8 }}>Vishrea Studio</p>
              <h1 id="login-heading">{step === 'email' ? 'Welcome back.' : 'Enter your code.'}</h1>
              <p style={{ color: 'var(--vs-muted)', fontSize: 13, lineHeight: 1.6, margin: 0 }}>
                {step === 'email'
                  ? 'Sign in or create your account with a one-time verification code sent to your email.'
                  : 'Check your inbox and enter the code below to access your wardrobe.'}
              </p>
            </div>

            {step === 'email' ? (
              <form onSubmit={requestCode} style={{ display: 'grid', gap: 14 }} noValidate>
                <label htmlFor="login-email" style={{ fontSize: 12, fontWeight: 500, color: 'var(--vs-charcoal)' }}>
                  Email address
                </label>
                <input
                  id="login-email"
                  name="email"
                  type="email"
                  maxLength={254}
                  aria-describedby="login-msg"
                  autoComplete="email"
                  required
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="vs-auth-input"
                />
                <button type="submit" disabled={busy || !email.trim()} className="button button-dark" style={{ width: '100%' }}>
                  {busy ? 'Sending code…' : 'Continue'}
                </button>
              </form>
            ) : (
              <form onSubmit={submitCode} style={{ display: 'grid', gap: 14 }}>
                <label htmlFor="login-code" style={{ fontSize: 12, color: 'var(--vs-muted)' }}>
                  Code sent to <strong style={{ color: 'var(--vs-charcoal)' }}>{email}</strong>
                </label>
                <input
                  id="login-code"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  pattern="\d{6,8}"
                  maxLength={8}
                  required
                  placeholder="••••••"
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 8))}
                  className="vs-auth-input vs-auth-input-code"
                />
                <button type="submit" disabled={busy || code.length < 6} className="button button-dark" style={{ width: '100%' }}>
                  {busy ? 'Verifying…' : 'Sign in'}
                </button>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, paddingTop: 4 }}>
                  <button
                    type="button"
                    onClick={() => { setStep('email'); setCode(''); setMsg({ tone: 'info', text: '' }); }}
                    style={{ color: 'var(--vs-muted)', textDecoration: 'underline', textUnderlineOffset: 3 }}
                  >
                    Use another email
                  </button>
                  <button
                    type="button"
                    onClick={requestCode}
                    disabled={busy || cooldown > 0}
                    style={{ color: 'var(--vs-charcoal)', fontWeight: 500 }}
                  >
                    {cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend code'}
                  </button>
                </div>

                {typeof window !== 'undefined' &&
                  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') &&
                  isDesignatedDevAccount(email) && (
                  <div style={{ padding: '10px 12px', background: 'var(--vs-cream)', border: '1px dashed var(--vs-line-strong)', borderRadius: 4, fontSize: 12, color: 'var(--vs-muted)', textAlign: 'center', lineHeight: 1.5 }}>
                    Local testing code ({email.toLowerCase() === DEV_ADMIN_EMAIL ? 'Admin' : 'Customer'}): <strong style={{ color: 'var(--vs-ink)' }}>123456</strong>
                    <button
                      type="button"
                      onClick={() => setCode('123456')}
                      style={{ display: 'inline-block', marginLeft: 8, padding: '3px 8px', fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.06em', background: 'var(--vs-charcoal)', color: '#fff', borderRadius: 2 }}
                    >
                      Use 123456
                    </button>
                  </div>
                )}
              </form>
            )}

            <InlineMessage id="login-msg" tone={msg.tone}>{msg.text}</InlineMessage>

            <p style={{ marginTop: 22, fontSize: 11, color: 'var(--vs-muted)', lineHeight: 1.6 }}>
              By continuing, you agree to our <Link to="/legal/terms" style={{ textDecoration: 'underline', textUnderlineOffset: 3 }}>Terms</Link> and <Link to="/legal/privacy" style={{ textDecoration: 'underline', textUnderlineOffset: 3 }}>Privacy Policy</Link>.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};
