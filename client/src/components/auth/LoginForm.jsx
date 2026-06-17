/**
 * LoginForm.jsx
 * Connected to Redux — dispatches loginUser thunk.
 * No localStorage usage. Auth state lives entirely in Redux.
 */
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Input from '../common/Input';
import Button from '../common/Button';
import { validateLoginForm, hasErrors } from '../../utils/validators';
import { loginUser, clearError, selectAuthStatus, selectAuthError } from '../../store/auth/authSlice';

const INITIAL_STATE = { email: '', password: '' };

const LoginForm = () => {
  const navigate  = useNavigate();
  const dispatch  = useDispatch();
  const status    = useSelector(selectAuthStatus);
  const authError = useSelector(selectAuthError);

  const [fields, setFields] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});

  // Clear any stale Redux error when the component mounts
  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const loading = status === 'loading';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    // Clear inline field error on change
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    // Clear Redux server error on change
    if (authError) dispatch(clearError());
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1. Client-side validation (UX only)
    const validationErrors = validateLoginForm(fields);
    if (hasErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    // 2. Dispatch Redux thunk
    const result = await dispatch(loginUser(fields));

    if (loginUser.fulfilled.match(result)) {
      navigate('/dashboard', { replace: true });
    }
    // If rejected, authError in Redux is set — rendered below
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit} noValidate>
      <div className="auth-form__header">
        <h1 className="auth-form__title">Welcome back</h1>
        <p className="auth-form__subtitle">Sign in to your FinCoach account</p>
      </div>

      {authError && (
        <div className="auth-form__server-error">{authError}</div>
      )}

      <div className="auth-form__fields">
        <Input
          id="email"
          name="email"
          type="email"
          label="Email address"
          placeholder="you@example.com"
          value={fields.email}
          onChange={handleChange}
          error={errors.email}
          autoComplete="email"
        />
        <Input
          id="password"
          name="password"
          type="password"
          label="Password"
          placeholder="••••••••"
          value={fields.password}
          onChange={handleChange}
          error={errors.password}
          autoComplete="current-password"
          rightLabel="Forgot password?"
          rightLabelAction={() => {}}
        />
      </div>

      <Button
        type="submit"
        variant="primary"
        loading={loading}
        className="auth-form__submit"
      >
        Sign in
      </Button>

      <div className="auth-form__divider" />

      <p className="auth-form__switch">
        Don't have an account?{' '}
        <Link to="/register" className="auth-form__link">
          Create one free
        </Link>
      </p>

      <p className="auth-form__legal">
        By signing in, you agree to our{' '}
        <a href="#" className="auth-form__legal-link">Terms</a> and{' '}
        <a href="#" className="auth-form__legal-link">Privacy Policy</a>.
      </p>
    </form>
  );
};

export default LoginForm;
