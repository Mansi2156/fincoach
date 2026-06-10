import React from 'react';

const BUDGET_COLORS = {
  green: '#16a34a',
  red: '#dc2626',
  blue: '#2563eb',
};

const BudgetBar = ({ label, spent, total, color }) => {
  const pct = Math.min((spent / total) * 100, 100);
  const over = spent > total;
  const barColor = over ? BUDGET_COLORS.red : color === 'blue' ? BUDGET_COLORS.blue : over ? BUDGET_COLORS.red : BUDGET_COLORS.green;

  return (
    <div className="budget-bar">
      <div className="budget-bar__header">
        <span className="budget-bar__label">{label}</span>
        <span className={`budget-bar__amounts${over ? ' budget-bar__amounts--over' : ''}`}>
          ₹{spent.toLocaleString('en-IN')} / ₹{total.toLocaleString('en-IN')}
        </span>
      </div>
      <div className="budget-bar__track">
        <div
          className="budget-bar__fill"
          style={{ width: `${pct}%`, backgroundColor: barColor }}
        />
      </div>
    </div>
  );
};

const BUDGETS = [
  { label: 'Food', spent: 8500, total: 12000, color: 'green' },
  { label: 'Shopping', spent: 9200, total: 8000, color: 'red' },
  { label: 'Travel', spent: 3500, total: 6000, color: 'blue' },
];

const BudgetOverview = () => (
  <div className="dashboard-card">
    <div className="dashboard-card__header">
      <h3 className="dashboard-card__title">Budget Overview</h3>
      <a href="#" className="dashboard-card__link">
        View All
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </div>
    <div className="budget-list">
      {BUDGETS.map((b) => (
        <BudgetBar key={b.label} {...b} />
      ))}
    </div>
  </div>
);

export default BudgetOverview;
