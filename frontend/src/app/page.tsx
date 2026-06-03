import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <div className="ambient-glow top-left"></div>
      <div className="ambient-glow bottom-right"></div>
      <div className="bg-grid"></div>

      <main className={styles.container}>
        <nav className={`${styles.nav} animate-fade-in-up delay-100`}>
          <div className={styles.logo}>
            <svg
              className={styles.logoIcon}
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
            OpsFund
          </div>
          <div>
            <button className="btn btn-secondary" style={{ marginRight: '1rem' }}>
              Documentation
            </button>
            <button className="btn btn-primary">Login</button>
          </div>
        </nav>

        <section className={`${styles.hero} animate-fade-in-up delay-200`}>
          <div className={styles.badge}>v2.0 Beta is Live</div>
          <h1 className={styles.title}>
            Modernize Your <br />
            <span className={styles.titleHighlight}>Operational Fund</span> Requests
          </h1>
          <p className={styles.description}>
            A structured, transparent, and fast approval workflow for employees and admins.
            Track requests, submit reports, and manage budgets in one place.
          </p>
          <div className={styles.ctaGroup}>
            <button className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
              Access Dashboard
            </button>
            <button className="btn btn-secondary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
              View Features
            </button>
          </div>
        </section>

        <section className={`${styles.featuresSection} animate-fade-in-up delay-300`}>
          <h2 className={styles.sectionTitle}>Built for Efficiency</h2>
          <div className={styles.featuresGrid}>
            <div className={`${styles.featureCard} glass-panel`}>
              <div className={styles.featureIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="16" y1="13" x2="8" y2="13"></line>
                  <line x1="16" y1="17" x2="8" y2="17"></line>
                  <polyline points="10 9 9 9 8 9"></polyline>
                </svg>
              </div>
              <h3 className={styles.featureTitle}>Structured Requests</h3>
              <p className={styles.featureDesc}>
                Employees can easily create detailed fund requests with estimated itemizations, ensuring admins have all the context they need.
              </p>
            </div>
            
            <div className={`${styles.featureCard} glass-panel`}>
              <div className={styles.featureIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="17 8 12 3 7 8"></polyline>
                  <line x1="12" y1="3" x2="12" y2="15"></line>
                </svg>
              </div>
              <h3 className={styles.featureTitle}>Detailed Reporting</h3>
              <p className={styles.featureDesc}>
                Submit realization reports instantly after fund usage. Attach PDF or image receipts for every single line item effortlessly.
              </p>
            </div>

            <div className={`${styles.featureCard} glass-panel`}>
              <div className={styles.featureIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
              </div>
              <h3 className={styles.featureTitle}>Admin Approvals</h3>
              <p className={styles.featureDesc}>
                A dedicated dashboard for admins to review, approve, reject, or request revisions on fund requests and final reports.
              </p>
            </div>
          </div>
        </section>

        <section className={`${styles.previewSection} animate-fade-in-up delay-300`}>
          <div className={styles.mockWindow}>
            <div className={styles.mockHeader}>
              <div className={`${styles.mockDot} ${styles.red}`}></div>
              <div className={`${styles.mockDot} ${styles.yellow}`}></div>
              <div className={`${styles.mockDot} ${styles.green}`}></div>
            </div>
            <div className={styles.mockBody}>
              <div className={styles.mockSidebar}>
                <div className={`${styles.mockMenuItem} ${styles.active}`}></div>
                <div className={styles.mockMenuItem}></div>
                <div className={styles.mockMenuItem}></div>
                <div className={styles.mockMenuItem} style={{ marginTop: 'auto' }}></div>
              </div>
              <div className={styles.mockContent}>
                <div className={styles.mockWidgetGroup}>
                  <div className={styles.mockWidget}></div>
                  <div className={styles.mockWidget}></div>
                  <div className={styles.mockWidget}></div>
                </div>
                <div className={styles.mockTable}></div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
