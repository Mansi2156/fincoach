import React from 'react';

const EXPENSES = [
  { date: 'Jun 4, 2026', category: 'Food', description: 'Dinner at The Bombay Canteen', amount: 2850 },
  { date: 'Jun 3, 2026', category: 'Shopping', description: 'Nike Running Shoes', amount: 6499 },
  { date: 'Jun 2, 2026', category: 'Travel', description: 'Uber to Airport', amount: 850 },
  { date: 'Jun 1, 2026', category: 'Food', description: 'Monthly Groceries - BigBasket', amount: 4200 },
  { date: 'May 31, 2026', category: 'Entertainment', description: 'Netflix Subscription', amount: 649 },
];

const CATEGORY_COLORS = {
  Food: '#16a34a',
  Shopping: '#9333ea',
  Travel: '#2563eb',
  Entertainment: '#ea580c',
};

const CategoryBadge = ({ category }) => (
  <span
    className="category-badge"
    style={{
      backgroundColor: `${CATEGORY_COLORS[category] || '#6b7280'}18`,
      color: CATEGORY_COLORS[category] || '#6b7280',
    }}
  >
    {category}
  </span>
);

const RecentExpenses = () => (
  <div className="dashboard-card">
    <div className="dashboard-card__header">
      <h3 className="dashboard-card__title">Recent Expenses</h3>
    </div>
    <div className="expense-table-wrap">
      <table className="expense-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Category</th>
            <th>Description</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {EXPENSES.map((e, i) => (
            <tr key={i}>
              <td className="expense-table__date">{e.date}</td>
              <td><CategoryBadge category={e.category} /></td>
              <td className="expense-table__desc">{e.description}</td>
              <td className="expense-table__amount">₹{e.amount.toLocaleString('en-IN')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default RecentExpenses;
