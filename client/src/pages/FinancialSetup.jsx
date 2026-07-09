/**
 * FinancialSetup.jsx
 *
 * First-login onboarding page. Collects:
 *   - Monthly income
 *   - Fixed recurring expenses (dynamic list)
 *   - Monthly savings goal
 *
 * Displays a live summary panel and saves everything via Redux → API.
 * Uses existing MainLayout sidebar/topbar so users feel at home.
 *
 * After a successful POST /api/setup the user is redirected to /dashboard.
 * If setup already exists (PUT flow — user revisiting), it calls updateSetup.
 */
import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate }         from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import MainLayout from '../layouts/MainLayout';
import IncomeForm        from '../components/setup/IncomeForm';
import FixedExpenseList  from '../components/setup/FixedExpenseList';
import SavingsGoalForm   from '../components/setup/SavingsGoalForm';
import SetupSummary      from '../components/setup/SetupSummary';

import {
  createSetup,
  updateSetup,
  clearSetupError,
  selectSetupExists,
  selectSetupStatus,
  selectSetupError,
  selectSetup,
} from '../store/setup/setupSlice';

// ─── Validation ───────────────────────────────────────────────────────────────

const validateForm = (income, expenses, savingsGoal) => {
  const errs = {};
  const incomeNum = Number(income);

  if (!income || incomeNum <= 0) {
    errs.income = 'Monthly income must be greater than 0.';
  }
  if (isNaN(Number(savingsGoal)) || Number(savingsGoal) < 0) {
    errs.savingsGoal = 'Savings goal cannot be negative.';
  }

  const expenseErrors = {};
  expenses.forEach((e, i) => {
    if (!e.title || !e.title.trim()) {
      expenseErrors[`${i}.title`] = 'Expense title is required.';
    }
    if (!e.amount || Number(e.amount) <= 0) {
      expenseErrors[`${i}.amount`] = 'Amount must be greater than 0.';
    }
  });

  return { ...errs, ...expenseErrors };
};

// ─── Component ────────────────────────────────────────────────────────────────

const EMPTY_EXPENSE = () => ({ title: '', amount: '' });

const FinancialSetup = () => {
  const navigate  = useNavigate();
  const dispatch  = useDispatch();

  const setupExists = useSelector(selectSetupExists);
  const setupData   = useSelector(selectSetup);
  const status      = useSelector(selectSetupStatus);
  const serverError = useSelector(selectSetupError);

  // Form state
  const [income,       setIncome]       = useState('');
  const [expenses,     setExpenses]     = useState([EMPTY_EXPENSE()]);
  const [savingsGoal,  setSavingsGoal]  = useState('');
  const [fieldErrors,  setFieldErrors]  = useState({});

  // Pre-fill form if editing existing setup
  useEffect(() => {
    if (setupData && setupExists) {
      setIncome(String(setupData.monthlyIncome));
      setExpenses(
        setupData.fixedExpenses.length > 0
          ? setupData.fixedExpenses.map((e) => ({ title: e.title, amount: String(e.amount) }))
          : [EMPTY_EXPENSE()]
      );
      setSavingsGoal(String(setupData.savingsGoal));
    }
  }, [setupData, setupExists]);

  // Clear Redux error when user changes any field
  useEffect(() => {
    if (serverError) dispatch(clearSetupError());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [income, expenses, savingsGoal]);

  // ─── Derived values ──────────────────────────────────────────────────────
  const incomeNum      = Number(income)      || 0;
  const savingsNum     = Number(savingsGoal) || 0;
  const totalFixed     = expenses.reduce((s, e) => s + (Number(e.amount) || 0), 0);
  const availableToSpend = incomeNum - totalFixed - savingsNum;

  // ─── Expense list handlers ────────────────────────────────────────────────
  const handleAddExpense = () =>
    setExpenses((prev) => [...prev, EMPTY_EXPENSE()]);

  const handleExpenseChange = useCallback((idx, field, value) => {
    setExpenses((prev) => prev.map((e, i) => i === idx ? { ...e, [field]: value } : e));
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next[`${idx}.${field}`];
      return next;
    });
  }, []);

  const handleRemoveExpense = useCallback((idx) => {
    setExpenses((prev) => prev.filter((_, i) => i !== idx));
  }, []);

  // ─── Submit ───────────────────────────────────────────────────────────────
  const handleSubmit = async () => {
    const errors = validateForm(income, expenses, savingsGoal);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }
    setFieldErrors({});

    const payload = {
      monthlyIncome: Number(income),
      fixedExpenses: expenses
        .filter((e) => e.title.trim() && Number(e.amount) > 0)
        .map((e) => ({ title: e.title.trim(), amount: Number(e.amount) })),
      savingsGoal: Number(savingsGoal),
    };

    const thunk  = setupExists ? updateSetup : createSetup;
    const result = await dispatch(thunk(payload));

    if (thunk.fulfilled.match(result)) {
      navigate('/dashboard', { replace: true });
    }
  };

  const loading = status === 'loading';

  return (
    <MainLayout>
      <div className="setup-page">
        {/* Header */}
        <div className="setup-header">
          <h1 className="setup-header__title">Let's Set Up Your Finances</h1>
          <p className="setup-header__subtitle">
            Help us understand your income and expenses to personalize your experience
          </p>
        </div>

        {/* Body: left forms + right summary */}
        <div className="setup-body">
          {/* Left column */}
          <div className="setup-forms">
            <IncomeForm
              value={income}
              onChange={(v) => { setIncome(v); setFieldErrors((p) => ({ ...p, income: '' })); }}
              error={fieldErrors.income}
            />

            <FixedExpenseList
              expenses={expenses}
              onChange={handleExpenseChange}
              onAdd={handleAddExpense}
              onRemove={handleRemoveExpense}
              errors={fieldErrors}
            />

            <SavingsGoalForm
              value={savingsGoal}
              onChange={(v) => { setSavingsGoal(v); setFieldErrors((p) => ({ ...p, savingsGoal: '' })); }}
              error={fieldErrors.savingsGoal}
            />
          </div>

          {/* Right summary */}
          <aside className="setup-side">
            <SetupSummary
              income={incomeNum}
              totalFixed={totalFixed}
              savingsGoal={savingsNum}
              availableToSpend={availableToSpend}
              onSubmit={handleSubmit}
              loading={loading}
              serverError={serverError}
            />
          </aside>
        </div>
      </div>
    </MainLayout>
  );
};

export default FinancialSetup;
