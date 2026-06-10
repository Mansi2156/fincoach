import React from 'react';
import MainLayout from '../../layouts/MainLayout';
import StatCard from '../../components/dashboard/StatCard';
import BudgetOverview from '../../components/dashboard/BudgetOverview';
import RecentExpenses from '../../components/dashboard/RecentExpenses';
import Insights from '../../components/dashboard/Insights';
import Button from '../../components/common/Button';

const STATS = [
  { label: 'Income', value: '₹1,20,000' },
  { label: 'Fixed Expenses', value: '₹42,000' },
  { label: 'Spent This Month', value: '₹28,450', badge: '+12%', badgeType: 'negative', highlight: true },
  { label: 'Available To Spend', value: '₹19,550', highlight: false },
  { label: 'Emergency Fund', value: '₹85,000', badge: '+5%', badgeType: 'positive' },
  { label: 'Savings Goal Progress', value: '68%' },
];

const Dashboard = () => {
  return (
    <MainLayout>
      <div className="dashboard">
        {/* Header */}
        <div className="dashboard__header">
          <div>
            <h1 className="dashboard__title">Dashboard</h1>
            <p className="dashboard__subtitle">Overview of your finances for June 2026</p>
          </div>
          <Button variant="primary" className="dashboard__add-btn">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            Add Expense
          </Button>
        </div>

        {/* Stats grid */}
        <div className="dashboard__stats">
          {STATS.map((s) => (
            <StatCard key={s.label} {...s} />
          ))}
        </div>

        {/* Main content: budgets + insights, then expenses */}
        <div className="dashboard__body">
          <div className="dashboard__col-main">
            <BudgetOverview />
            <RecentExpenses />
          </div>
          <div className="dashboard__col-side">
            <Insights />
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Dashboard;
