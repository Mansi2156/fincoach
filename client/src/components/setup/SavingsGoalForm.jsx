/**
 * SavingsGoalForm.jsx
 * Renders the Monthly Savings Goal card.
 * Controlled by parent — receives value, onChange, and optional error.
 */
import React from 'react';

const SavingsGoalForm = ({ value, onChange, error }) => {
  return (
    <div className="setup-card">
      <h2 className="setup-card__title">Savings Goal</h2>

      <div className="setup-field">
        <label className="setup-label" htmlFor="savingsGoal">
          Monthly Savings Target
        </label>
        <div className={`setup-rupee-input${error ? ' setup-rupee-input--error' : ''}`}>
          <span className="setup-rupee-input__symbol">₹</span>
          <input
            id="savingsGoal"
            type="number"
            min="0"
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

export default SavingsGoalForm;
