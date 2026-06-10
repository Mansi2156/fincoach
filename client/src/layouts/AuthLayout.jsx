import React from 'react';

// Feature list for Login panel
const LOGIN_FEATURES = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="2" y="4" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M2 8h16" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
    title: 'Know where every rupee goes',
    desc: 'Track expenses across categories with smart budgets.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 2a8 8 0 100 16A8 8 0 0010 2z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 6v4l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: 'Emergency fund & goals',
    desc: 'Stay prepared with dedicated fund tracking and milestones.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M3 15l4-5 4 3 4-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: 'Insights that make sense',
    desc: 'Monthly reports and a financial health score at a glance.',
  },
];

// Feature list for Register panel
const REGISTER_FEATURES = [
  'Track income, expenses & budgets',
  'Emergency fund & savings goals',
  'Smart reports & financial health score',
  'Private by default — your data stays yours',
];

const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <circle cx="10" cy="10" r="9" stroke="#2563EB" strokeWidth="1.5" />
    <path d="M6.5 10.5l2.5 2.5 4.5-5" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const FinCoachLogo = () => (
  <div className="auth-logo">
    <div className="auth-logo__icon">
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M4 16l5-6 4 3 5-8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
    <span className="auth-logo__text">FinCoach</span>
  </div>
);

const AuthLayout = ({ children, variant = 'login' }) => {
  const isLogin = variant === 'login';

  return (
    <div className="auth-layout">
      {/* Left Panel */}
      <aside className="auth-panel">
        <FinCoachLogo />

        <div className="auth-panel__content">
          {isLogin ? (
            <>
              <h2 className="auth-panel__heading">
                Your money,<br />finally under control.
              </h2>
              <p className="auth-panel__desc">
                Built for salaried employees and freelancers who want clarity over their spending,
                savings, and financial health — all in one place.
              </p>
              <ul className="auth-panel__features">
                {LOGIN_FEATURES.map((f) => (
                  <li key={f.title} className="auth-feature">
                    <div className="auth-feature__icon">{f.icon}</div>
                    <div>
                      <p className="auth-feature__title">{f.title}</p>
                      <p className="auth-feature__desc">{f.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <>
              <h2 className="auth-panel__heading">
                Take control of<br />your finances
              </h2>
              <p className="auth-panel__desc">
                FinCoach is built for salaried employees, software engineers, and freelancers who
                want to understand where their money goes.
              </p>
              <ul className="auth-panel__checklist">
                {REGISTER_FEATURES.map((f) => (
                  <li key={f} className="auth-checklist-item">
                    <CheckIcon />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        <p className="auth-panel__footer">
          © 2026 FinCoach · {isLogin ? 'Free to get started' : 'No credit card required'}
        </p>
      </aside>

      {/* Right Panel */}
      <main className="auth-main">
        <div className="auth-main__inner">{children}</div>
      </main>
    </div>
  );
};

export default AuthLayout;
