import React from 'react';

const INSIGHTS = [
  { text: 'Food spending increased by 20% this month', type: 'warning' },
  { text: 'Shopping budget exceeded by ₹1,200', type: 'danger' },
];

const InsightItem = ({ text, type }) => (
  <div className={`insight-item insight-item--${type}`}>
    <p>{text}</p>
  </div>
);

const Insights = () => (
  <div className="dashboard-card">
    <h3 className="dashboard-card__title">Insights</h3>
    <div className="insights-list">
      {INSIGHTS.map((ins, i) => (
        <InsightItem key={i} {...ins} />
      ))}
    </div>
  </div>
);

export default Insights;
