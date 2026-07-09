/**
 * FixedExpenseList.jsx
 *
 * Dynamic list of fixed expense line-items.
 * Each row has a title input, a rupee-prefixed amount input, and a remove button.
 * Parent controls the `expenses` array and `onAdd` / `onChange` / `onRemove` callbacks.
 */
import React from 'react';

const FixedExpenseList = ({ expenses, onChange, onAdd, onRemove, errors = {} }) => {
  return (
    <div className="setup-card">
      <h2 className="setup-card__title">Fixed Expenses</h2>

      <div className="expense-rows">
        {expenses.map((expense, idx) => (
          <div key={idx} className="expense-row">
            {/* Title */}
            <div className={`expense-row__title-wrap${errors[`${idx}.title`] ? ' has-error' : ''}`}>
              <input
                type="text"
                className="expense-row__title"
                placeholder="e.g. Rent"
                value={expense.title}
                onChange={(e) => onChange(idx, 'title', e.target.value)}
              />
              {errors[`${idx}.title`] && (
                <p className="setup-error">{errors[`${idx}.title`]}</p>
              )}
            </div>

            {/* Amount */}
            <div className={`setup-rupee-input expense-row__amount${errors[`${idx}.amount`] ? ' setup-rupee-input--error' : ''}`}>
              <span className="setup-rupee-input__symbol">₹</span>
              <input
                type="number"
                min="1"
                step="1"
                className="setup-rupee-input__field"
                placeholder="0"
                value={expense.amount}
                onChange={(e) => onChange(idx, 'amount', e.target.value)}
              />
            </div>

            {/* Remove */}
            <button
              type="button"
              className="expense-row__remove"
              onClick={() => onRemove(idx)}
              aria-label={`Remove ${expense.title || 'expense'}`}
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <button type="button" className="setup-add-btn" onClick={onAdd}>
        <span className="setup-add-btn__icon">+</span>
        Add Fixed Expense
      </button>
    </div>
  );
};

export default FixedExpenseList;
