import { useState, useTransition, lazy, Suspense } from 'react';

const QuickReportModal = lazy(() => import('../components/QuickReportModal.jsx'));

export default function DashboardWithModal() {
  const [showModal, setShowModal] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleOpen() {
    startTransition(() => {
      setShowModal(true);
    });
  }

  return (
    <main data-testid="dashboard-page" className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h1>Welcome to your SaaS analytics overview</h1>
        </div>
      </div>

      <section className="card-grid">
        <article className="card">
          <h3>Initial load</h3>
          <p>Optimized for fast first paint.</p>
        </article>
        <article className="card">
          <h3>Route-level split</h3>
          <p>Each page is delivered on demand.</p>
        </article>
        <article className="card">
          <h3>Vendor caching</h3>
          <p>Large libraries live in separate chunks.</p>
        </article>
      </section>

      <button
        data-testid="view-report-button"
        className="primary-button"
        onClick={handleOpen}
        disabled={isPending}
      >
        {isPending && <span data-testid="button-loading-indicator" className="loading-indicator" />}
        View Quick Report
      </button>

      {showModal && (
        <Suspense fallback={<div className="modal-loading">Loading report…</div>}>
          <QuickReportModal onClose={() => setShowModal(false)} />
        </Suspense>
      )}
    </main>
  );
}
