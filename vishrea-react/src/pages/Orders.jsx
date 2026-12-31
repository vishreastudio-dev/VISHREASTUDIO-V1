import React from 'react';
import { Link } from 'react-router-dom';
import { Header, Footer } from '../components/Layout';
import { AccountNav, STATUS_LABEL, statusTone } from '../components/AccountNav';
import { EmptyState, ErrorState, LoadingState } from '../components/Status';
import { formatINR } from '../lib/api';
import { useApi } from '../lib/useApi';
import { usePageSeo } from '../lib/usePageSeo';

export const Orders = () => {
  usePageSeo({ noIndex: true });
  const { data, error, loading, reload } = useApi('/api/orders?limit=50');
  const orders = data?.orders || [];

  return (
    <div>
      <Header />
      <main id="main-content" className="account-page account-layout">
        <AccountNav />
        <section className="account-content">
          <header className="vs-quiet-header">
            <h1 className="account-h1">Orders</h1>
            <p className="account-lead">Delivery status, invoices, and exchanges.</p>
          </header>

          {loading ? (
            <LoadingState label="Loading your orders…" />
          ) : error ? (
            <ErrorState error={error} onRetry={reload} />
          ) : !orders.length ? (
            <EmptyState
              title="No orders yet."
              action={<Link className="button button-dark" to="/catalogue">Browse collection</Link>}
            >
              Placed orders will appear here with tracking and invoice details.
            </EmptyState>
          ) : (
            <div className="vs-order-ledger">
              {orders.map((o) => {
                const items = o.items || [];
                const cover = items.find((i) => i.image_url);
                const more = items.length - 1;
                return (
                  <article key={o.id} className="vs-ledger-order">
                    <Link to={`/orders/${o.id}`} className="vs-ledger-thumb" aria-label={`View order #${o.id.slice(0, 8).toUpperCase()}`}>
                      {cover ? <img src={cover.image_url} alt="" loading="lazy" width="76" height="95" /> : <span aria-hidden="true">V</span>}
                      {more > 0 && <small>+{more}</small>}
                    </Link>
                    <div className="vs-ledger-order-info">
                      <span className="vs-ledger-date">
                        {new Date(o.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                        {o.invoice_number ? ` · ${o.invoice_number}` : ''}
                      </span>
                      <h2>
                        <Link to={`/orders/${o.id}`}>Order #{o.id.slice(0, 8).toUpperCase()}</Link>
                      </h2>
                      <p>
                        {items.map((i) => `${i.name}${i.size ? ` (${i.size})` : ''}`).join(', ') || 'Vishrea Studio pieces'}
                      </p>
                    </div>
                    <div className="vs-ledger-order-right">
                      <strong className="vs-order-price">{formatINR(o.total)}</strong>
                      <span className={`status ${statusTone(o.payment_status === 'paid' ? o.status : o.payment_status)}`}>
                        {o.payment_status === 'paid' ? STATUS_LABEL[o.status] || o.status : STATUS_LABEL[o.payment_status] || o.payment_status}
                      </span>
                      <Link className="vs-quiet-link" to={`/orders/${o.id}`}>View order</Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
};
