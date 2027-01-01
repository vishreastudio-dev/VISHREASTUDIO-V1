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

const AUTH_ICON_PROPS = {
  width: 15,
  height: 15,
  viewBox: '0 0 20 20',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.3,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
  style: { flexShrink: 0, color: 'var(--vs-gold)' },
};

const AuthBenefitIcon = ({ kind }) => {
  if (kind === 'bag') {
    return (
      <svg {...AUTH_ICON_PROPS}>
        <path d="M4.5 7h11l-.8 9.5H5.3L4.5 7Z" />
        <path d="M7.5 7V5.5a2.5 2.5 0 0 1 5 0V7" />
      </svg>
    );
  }
  if (kind === 'hanger') {
    return (
      <svg {...AUTH_ICON_PROPS}>
        <path d="M10 5.5a1.5 1.5 0 1 1 1.5 1.5c-.8.4-1.5.9-1.5 1.8" />
        <path d="M10 8.8 3 13.8a1 1 0 0 0 .6 1.7h12.8a1 1 0 0 0 .6-1.7L10 8.8Z" />
      </svg>
    );
  }
  if (kind === 'palette') {
    return (
      <svg {...AUTH_ICON_PROPS}>
        <circle cx="10" cy="10" r="6.8" />
        <circle cx="7.6" cy="8.4" r="0.9" fill="currentColor" stroke="none" />
        <circle cx="10.8" cy="7.2" r="0.9" fill="currentColor" stroke="none" />
        <circle cx="12.9" cy="9.9" r="0.9" fill="currentColor" stroke="none" />
        <circle cx="9.6" cy="12.8" r="1.2" />
      </svg>
    );
  }
  return (
    <svg {...AUTH_ICON_PROPS}>
      <path d="M10 2.8 15.8 5v4.6c0 3.7-2.5 6.4-5.8 7.6-3.3-1.2-5.8-3.9-5.8-7.6V5L10 2.8Z" />
      <path d="m7.6 10.1 1.7 1.7 3.3-3.4" />
    </svg>
  );
};

const OTP_LENGTH = 8;

const AUTH_BENEFITS = [
  { kind: 'bag', label: 'Orders & exchanges' },
  { kind: 'hanger', label: 'Walkin Wardrobe & credits' },
  { kind: 'palette', label: 'Saved looks & colour profile' },
  { kind: 'shield', label: 'Passwordless email OTP' },
];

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
          <aside className="vs-auth-aside" aria-label="Vishrea Studio atelier">
            <img
              src="/assets/placeholders/placeholder-editorial.jpg"
              alt="Vishrea Studio draped silk garment illustration"
              className="vs-auth-aside-img"
              loading="eager"
              decoding="async"
            />
            <div className="vs-auth-aside-caption">
              <p className="eyebrow">Private Atelier Access</p>
              <h2>Curated Luxury, Uniquely Yours.</h2>
              <ul className="vs-auth-icon-list" aria-label="Included with your account">
                {AUTH_BENEFITS.map((item) => (
                  <li key={item.kind}>
                    <AuthBenefitIcon kind={item.kind} />
                    <span>{item.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <section className="vs-auth-form-panel" aria-labelledby="login-heading">
            <div style={{ marginBottom: 28 }}>
              <p className="eyebrow" style={{ color: 'var(--vs-gold)', marginBottom: 8 }}>Vishrea Studio</p>
              <h1 id="login-heading">{step === 'email' ? 'Welcome back.' : 'Enter your code.'}</h1>
              <p style={{ color: 'var(--vs-muted)', fontSize: 13.5, lineHeight: 1.65, margin: 0 }}>
                {step === 'email'
                  ? 'Sign in or create your account with a one-time code sent to your email.'
                  : 'Check your inbox and enter the code below to access your wardrobe.'}
              </p>
            </div>

            {step === 'email' ? (
              <form onSubmit={requestCode} className="vs-auth-form" noValidate>
                <div className="vs-auth-field">
                  <label htmlFor="login-email" className="vs-auth-label">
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
                </div>
                <button type="submit" disabled={busy || !email.trim()} className="button button-dark vs-auth-submit">
                  {busy ? 'Sending code…' : 'Continue'}
                </button>
              </form>
            ) : (
              <form onSubmit={submitCode} className="vs-auth-form">
                <div className="vs-auth-field">
                  <label htmlFor="login-code-0" className="vs-auth-label">
                    8-digit code sent to <strong style={{ color: 'var(--vs-charcoal)', textTransform: 'none', letterSpacing: 0 }}>{email}</strong>
                  </label>
                  <div className="vs-otp-grid" role="group" aria-label="8-digit verification code">
                    {Array.from({ length: OTP_LENGTH }).map((_, idx) => (
                      <input
                        key={idx}
                        id={idx === 0 ? 'login-code-0' : `login-code-${idx}`}
                        type="text"
                        inputMode="numeric"
                        autoComplete={idx === 0 ? 'one-time-code' : 'off'}
                        maxLength={OTP_LENGTH}
                        aria-label={`Digit ${idx + 1} of ${OTP_LENGTH}`}
                        value={code[idx] || ''}
                        className="vs-otp-box"
                        onFocus={(e) => e.target.select()}
                        onChange={(e) => {
                          const digits = e.target.value.replace(/\D/g, '');
                          if (!digits) {
                            const chars = code.padEnd(OTP_LENGTH, ' ').split('');
                            chars[idx] = ' ';
                            setCode(chars.join('').trimEnd().replace(/ /g, ''));
                            return;
                          }
                          if (digits.length > 1) {
                            const nextVal = digits.slice(0, OTP_LENGTH);
                            setCode(nextVal);
                            const focusIdx = Math.min(nextVal.length, OTP_LENGTH - 1);
                            document.getElementById(`login-code-${focusIdx}`)?.focus();
                            return;
                          }
                          const chars = Array.from({ length: OTP_LENGTH }, (_, i) => code[i] || '');
                          chars[idx] = digits;
                          const nextVal = chars.join('').slice(0, OTP_LENGTH);
                          setCode(nextVal);
                          if (idx < OTP_LENGTH - 1) {
                            document.getElementById(`login-code-${idx + 1}`)?.focus();
                          }
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Backspace' && !code[idx] && idx > 0) {
                            e.preventDefault();
                            const chars = Array.from({ length: OTP_LENGTH }, (_, i) => code[i] || '');
                            chars[idx - 1] = '';
                            setCode(chars.join(''));
                            document.getElementById(`login-code-${idx - 1}`)?.focus();
                          } else if (e.key === 'ArrowLeft' && idx > 0) {
                            e.preventDefault();
                            document.getElementById(`login-code-${idx - 1}`)?.focus();
                          } else if (e.key === 'ArrowRight' && idx < OTP_LENGTH - 1) {
                            e.preventDefault();
                            document.getElementById(`login-code-${idx + 1}`)?.focus();
                          }
                        }}
                        onPaste={(e) => {
                          const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, OTP_LENGTH);
                          if (!pasted) return;
                          e.preventDefault();
                          setCode(pasted);
                          const focusIdx = Math.min(pasted.length, OTP_LENGTH - 1);
                          document.getElementById(`login-code-${focusIdx}`)?.focus();
                        }}
                      />
                    ))}
                  </div>
                </div>
                <button type="submit" disabled={busy || code.length < 6} className="button button-dark vs-auth-submit">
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
