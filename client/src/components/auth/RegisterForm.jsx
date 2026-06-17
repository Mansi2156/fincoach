/**
 * RegisterForm.jsx
 * Connected to Redux — dispatches registerUser thunk.
 * On success redirects to /login. No localStorage usage.
 */
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Input from '../common/Input';
import Button from '../common/Button';
import { validateRegisterForm, hasErrors } from '../../utils/validators';
import {
  registerUser,
  clearError,
  selectAuthStatus,
  selectAuthError,
} from '../../store/auth/authSlice';

const INITIAL_STATE = {
  firstName:       '',
  lastName:        '',
  email:           '',
  password:        '',
  confirmPassword: '',
};

const RegisterForm = () => {
  const navigate  = useNavigate();
  const dispatch  = useDispatch();
  const status    = useSelector(selectAuthStatus);
  const authError = useSelector(selectAuthError);

  const [fields, setFields] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const loading = status === 'loading';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    if (authError) dispatch(clearError());
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateRegisterForm(fields);
    if (hasErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    const result = await dispatch(registerUser(fields));

    if (registerUser.fulfilled.match(result)) {
      navigate('/login', { replace: true });
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit} noValidate>
      <div className="auth-form__header">
        <h1 className="auth-form__title">Create your account</h1>
        <p className="auth-form__subtitle">Start managing your finances in minutes</p>
      </div>

      {authError && (
        <div className="auth-form__server-error">{authError}</div>
      )}

      <div className="auth-form__fields">
        <div className="auth-form__row">
          <Input
            id="firstName"
            name="firstName"
            type="text"
            label="First name"
            placeholder="Aarav"
            value={fields.firstName}
            onChange={handleChange}
            error={errors.firstName}
            autoComplete="given-name"
          />
          <Input
            id="lastName"
            name="lastName"
            type="text"
            label="Last name"
            placeholder="Shah"
            value={fields.lastName}
            onChange={handleChange}
            error={errors.lastName}
            autoComplete="family-name"
          />
        </div>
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
          placeholder="Min. 8 characters"
          value={fields.password}
          onChange={handleChange}
          error={errors.password}
          autoComplete="new-password"
        />
        <Input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          label="Confirm password"
          placeholder="••••••••"
          value={fields.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
          autoComplete="new-password"
        />
      </div>

      <Button
        type="submit"
        variant="primary"
        loading={loading}
        className="auth-form__submit"
      >
        Create account
      </Button>

      <div className="auth-form__divider" />

      <p className="auth-form__switch">
        Already have an account?{' '}
        <Link to="/login" className="auth-form__link">
          Sign in
        </Link>
      </p>

      <p className="auth-form__legal">
        By creating an account, you agree to our{' '}
        <a href="#" className="auth-form__legal-link">Terms</a> and{' '}
        <a href="#" className="auth-form__legal-link">Privacy Policy</a>.
      </p>
    </form>
  );
};

export default RegisterForm;
