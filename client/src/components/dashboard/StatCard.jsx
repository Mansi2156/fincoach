import React from 'react';

const StatCard = ({ label, value, badge, badgeType = 'positive', highlight = false }) => {
  return (
    <div className="stat-card">
      <p className="stat-card__label">{label}</p>
      <div className="stat-card__row">
        <p className={`stat-card__value${highlight ? ' stat-card__value--highlight' : ''}`}>
          {value}
        </p>
        {badge && (
          <span className={`stat-card__badge stat-card__badge--${badgeType}`}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2 8l4-4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {badge}
          </span>
        )}
      </div>
    </div>
  );
};

export default StatCard;
