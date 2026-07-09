/**
 * SetupSummary.jsx
 *
 * Sticky right-panel that shows a live calculation of:
 *   Income  −  Fixed Expenses  −  Savings Goal  =  Available to Spend
 *
 * All values are derived from props — no internal state.
 * The "Continue to Dashboard" button is disabled when available < 0.
 */
import React from 'react';

const fmt = (n) =>
  Number(n).toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 0 });

const SummaryRow = ({ label, value, color }) => (
  <div className="summary-row">
    <span className="summary-row__label">{label}</span>
    <span className={`summary-row__value summary-row__value--${color}`}>
      {value < 0 ? '-' : ''}₹{fmt(Math.abs(value))}
    </span>
  </div>
);

const SetupSummary = ({
  income,
  totalFixed,
  savingsGoal,
  availableToSpend,
  onSubmit,
  loading,
  serverError,
}) => {
  const canSubmit = availableToSpend >= 0 && Number(income) > 0 && !loading;

  return (
    <div className="setup-summary">
      <h3 className="setup-summary__title">Summary</h3>

      <div className="summary-rows">
        <SummaryRow label="Income"         value={income}           color="neutral" />
        <SummaryRow label="Fixed Expenses" value={-totalFixed}      color="red" />
        <SummaryRow label="Savings Goal"   value={-savingsGoal}     color="red" />
      </div>

      <div className="summary-divider" />

      <div className="summary-available">
        <span className="summary-available__label">Available to Spend</span>
        <span className={`summary-available__value${availableToSpend < 0 ? ' summary-available__value--negative' : ''}`}>
          ₹{fmt(Math.max(0, availableToSpend))}
        </span>
      </div>

      {availableToSpend < 0 && (
        <p className="summary-overflow-warning">
          Your expenses and savings goal exceed your income by ₹{fmt(Math.abs(availableToSpend))}.
        </p>
      )}

      {serverError && (
        <p className="summary-server-error">{serverError}</p>
      )}

      <button
        type="button"
        className="setup-continue-btn"
        onClick={onSubmit}
        disabled={!canSubmit}
      >
        {loading ? <span className="btn-spinner" /> : 'Continue to Dashboard'}
      </button>
    </div>
  );
};

export default SetupSummary;
