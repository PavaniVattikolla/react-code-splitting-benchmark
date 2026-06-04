export default function Settings() {
  return (
    <main data-testid="settings-page" className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Settings</p>
          <h1>Application preferences</h1>
        </div>
      </div>
      <section className="card-grid">
        <article className="card">
          <h3>Account</h3>
          <p>Manage your profile and access control.</p>
        </article>
        <article className="card">
          <h3>Notifications</h3>
          <p>Configure alerts and email preferences.</p>
        </article>
      </section>
    </main>
  );
}
