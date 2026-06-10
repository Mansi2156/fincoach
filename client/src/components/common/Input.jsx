import React from 'react';

const Input = React.forwardRef(
  ({ label, id, error, rightLabel, rightLabelAction, className = '', ...props }, ref) => {
    return (
      <div className="input-wrapper">
        {(label || rightLabel) && (
          <div className="input-label-row">
            {label && <label htmlFor={id} className="input-label">{label}</label>}
            {rightLabel && (
              <button type="button" className="input-right-label" onClick={rightLabelAction}>
                {rightLabel}
              </button>
            )}
          </div>
        )}
        <input
          ref={ref}
          id={id}
          className={`input-field${error ? ' input-field--error' : ''} ${className}`}
          {...props}
        />
        {error && <p className="input-error">{error}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';
export default Input;
