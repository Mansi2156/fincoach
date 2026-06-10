import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Input from '../common/Input';
import Button from '../common/Button';
import { validateRegisterForm, hasErrors } from '../../utils/validators';

const INITIAL_STATE = {
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  confirmPassword: '',
};

const RegisterForm = () => {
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
    const validationErrors = validateRegisterForm(fields);
    if (hasErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }
    setLoading(true);
    try {
      // TODO: replace with real auth API call
      // await axiosInstance.post('/auth/register', fields);
      await new Promise((r) => setTimeout(r, 800));
      navigate('/login');
    } catch (err) {
      setServerError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit} noValidate>
      <div className="auth-form__header">
        <h1 className="auth-form__title">Create your account</h1>
        <p className="auth-form__subtitle">Start managing your finances in minutes</p>
      </div>

      {serverError && <div className="auth-form__server-error">{serverError}</div>}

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

      <Button type="submit" variant="primary" loading={loading} className="auth-form__submit">
        Create account
      </Button>

      <div className="auth-form__divider" />

      <p className="auth-form__switch">
        Already have an account?{' '}
        <Link to="/login" className="auth-form__link">
          Sign in
        </Link>
      </p>

      {/* <p className="auth-form__legal">
        By creating an account, you agree to our{' '}
        <a href="#" className="auth-form__legal-link">Terms</a> and{' '}
        <a href="#" className="auth-form__legal-link">Privacy Policy</a>.
      </p> */}
    </form>
  );
};

export default RegisterForm;
