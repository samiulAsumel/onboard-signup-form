const FIELD_MESSAGES = {
  'first-name': { valueMissing: 'Enter your first name.' },
  'last-name': { valueMissing: 'Enter your last name.' },
  email: {
    valueMissing: 'Enter your email address.',
    typeMismatch: 'Enter a valid email address, like name@example.com.',
  },
  phone: { patternMismatch: 'Enter a valid phone number, digits only.' },
  password: {
    valueMissing: 'Create a password.',
    tooShort: 'Password must be at least 8 characters.',
    patternMismatch: 'Password needs at least one letter and one number.',
  },
  'confirm-password': {
    valueMissing: 'Re-enter your password.',
    tooShort: 'Password must be at least 8 characters.',
    patternMismatch: 'Password needs at least one letter and one number.',
  },
  terms: { valueMissing: 'You must accept the terms to continue.' },
};

const VALIDITY_FLAGS = ['valueMissing', 'typeMismatch', 'tooShort', 'patternMismatch'];

export function getFieldError(input) {
  if (input.validity.valid) return null;

  const messages = FIELD_MESSAGES[input.id] ?? {};
  const flag = VALIDITY_FLAGS.find((key) => input.validity[key]);
  return messages[flag] ?? input.validationMessage;
}

export function getPasswordMatchError(password, confirmation) {
  if (!confirmation) return null;
  if (password !== confirmation) return 'Passwords do not match.';
  return null;
}

export function scorePassword(value) {
  if (!value) return { score: 0, label: '' };

  const labels = ['Too short', 'Weak', 'Fair', 'Good', 'Strong'];
  if (value.length < 8) return { score: 0, label: labels[0] };

  const hasLower = /[a-z]/.test(value);
  const hasUpper = /[A-Z]/.test(value);
  const hasDigit = /\d/.test(value);
  const hasSymbol = /[^A-Za-z0-9]/.test(value);
  const variety = [hasLower, hasUpper, hasDigit, hasSymbol].filter(Boolean).length;

  let score = 1;
  if (value.length >= 12) score += 1;
  if (variety >= 2) score += 1;
  if (variety >= 3) score += 1;
  score = Math.min(score, 4);

  return { score, label: labels[score] };
}
