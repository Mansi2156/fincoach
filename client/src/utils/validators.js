export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) return 'Email address is required.';
  if (!re.test(email)) return 'Enter a valid email address.';
  if (email.length > 255) return 'Email address cannot exceed 255 characters.';
  return '';
};


export const validatePassword = (password) => {
  if (!password) return 'Password is required.';
  if (password.length > 128) return 'Password must not exceed 128 characters.';

  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
  if (!passwordRegex.test(password)) {
    return "Password must contain at least 8 characters, including uppercase, lowercase, number and special character.";
  }

  return "";
};

export const validateConfirmPassword = (password, confirmPassword) => {
  if (!confirmPassword) return 'Please confirm your password.';
  if (password !== confirmPassword) return 'Passwords do not match.';
  return '';
};

export const validateName = (name, label = 'This field') => {
  const trimmedName = name.trim();
  if (!trimmedName) return `${label} is required.`;
  if (trimmedName.length < 2) return `${label} must be at least 2 characters.`;
  if (trimmedName.length > 30) return `${label} cannot exceed 30 characters.`;

  const nameRegex = /^[A-Za-z]+$/;
  if (!nameRegex.test(trimmedName)) {
    return `${label} can only contain letters.`;
  }

  return '';
};

export const validateLoginPassword = (password) => {
  if (!password) {
    return 'Password is required.';
  }

  return '';
};

export const validateLoginForm = ({ email, password }) => {
  const errors = {};
  errors.email = validateEmail(email);
  errors.password = validateLoginPassword(password);
  return errors;
};

export const validateRegisterForm = ({ firstName, lastName, email, password, confirmPassword }) => {
  const errors = {};
  errors.firstName = validateName(firstName, 'First name');
  errors.lastName = validateName(lastName, 'Last name');
  errors.email = validateEmail(email);
  errors.password = validatePassword(password);
  errors.confirmPassword = validateConfirmPassword(password, confirmPassword);
  return errors;
};

export const hasErrors = (errors) => Object.values(errors).some((e) => e !== '');
