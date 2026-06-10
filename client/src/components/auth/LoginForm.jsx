import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Input from '../common/Input';
import Button from '../common/Button';
import { validateLoginForm, hasErrors } from '../../utils/validators';

const INITIAL_STATE = { email: '', password: '' };

const LoginForm = () => {
  const navigate = useNavigate();
  const [fields, setFields] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    setServerError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateLoginForm(fields);
    if (hasErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }
    setLoading(true);
    try {
      // TODO: replace with real auth API call
      // const res = await axiosInstance.post('/auth/login', fields);
      // localStorage.setItem('token', res.data.token);
      await new Promise((r) => setTimeout(r, 800)); // mock delay
      localStorage.setItem('token', 'mock-jwt-token');
      navigate('/dashboard');
    } catch (err) {
      setServerError(err.response?.data?.message || 'Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit} noValidate>
      <div className="auth-form__header">
        <h1 className="auth-form__title">Welcome back</h1>
        <p className="auth-form__subtitle">Sign in to your FinCoach account</p>
      </div>

      {serverError && <div className="auth-form__server-error">{serverError}</div>}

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
        //   rightLabel="Forgot password?"
          rightLabelAction={() => {}}
        />
      </div>

      <Button type="submit" variant="primary" loading={loading} className="auth-form__submit">
        Sign in
      </Button>

      <div className="auth-form__divider" />

      <p className="auth-form__switch">
        Don't have an account?{' '}
        <Link to="/register" className="auth-form__link">
          Create one free
        </Link>
      </p>

      {/* <p className="auth-form__legal">
        By signing in, you agree to our{' '}
        <a href="#" className="auth-form__legal-link">Terms</a> and{' '}
        <a href="#" className="auth-form__legal-link">Privacy Policy</a>.
      </p> */}
    </form>
  );
};

export default LoginForm;
