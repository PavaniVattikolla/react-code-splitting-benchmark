import { useState } from 'react';

export default function Dashboard() {
  const [showSummary, setShowSummary] = useState(false);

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
        onClick={() => setShowSummary((current) => !current)}
      >
        {showSummary ? 'Hide Summary' : 'View Quick Report'}
      </button>

      {showSummary && (
        <section className="summary-panel">
          <h2>Quick Summary</h2>
          <p>In this version, the dashboard remains lightweight and avoids rendering heavy components until required.</p>
        </section>
      )}
    </main>
  );
}
