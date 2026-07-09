/**
 * IncomeForm.jsx
 * Renders the Monthly Income card with a rupee-prefixed number input.
 * Fully controlled — parent owns the value and onChange handler.
 */
import React from 'react';

const IncomeForm = ({ value, onChange, error }) => {
  return (
    <div className="setup-card">
      <h2 className="setup-card__title">Monthly Income</h2>

      <div className="setup-field">
        <label className="setup-label" htmlFor="monthlyIncome">
          Income Amount
        </label>
        <div className={`setup-rupee-input${error ? ' setup-rupee-input--error' : ''}`}>
          <span className="setup-rupee-input__symbol">₹</span>
          <input
            id="monthlyIncome"
            type="number"
            min="1"
            step="1"
            className="setup-rupee-input__field"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="0"
          />
        </div>
        {error && <p className="setup-error">{error}</p>}
      </div>
    </div>
  );
};

export default IncomeForm;
