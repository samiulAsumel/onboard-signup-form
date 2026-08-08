import { getFieldError, getPasswordMatchError, scorePassword } from './validators.js';

const form = document.querySelector('.signup');
const passwordInput = document.getElementById('password');
const confirmInput = document.getElementById('confirm-password');
const strengthBar = document.getElementById('password-strength');
const strengthLabel = document.getElementById('password-strength-label');
const successPanel = document.querySelector('.success-panel');

const touched = new Set();

function fieldFor(input) {
  return input.closest('.field');
}

function errorNodeFor(input) {
  return document.getElementById(`${input.id}-error`);
}

function showError(input, message) {
  const field = fieldFor(input);
  const errorNode = errorNodeFor(input);
  field.classList.toggle('is-invalid', Boolean(message));
  input.setAttribute('aria-invalid', message ? 'true' : 'false');
  if (errorNode) errorNode.textContent = message ?? '';
}

function validateField(input) {
  const message = getFieldError(input);
  showError(input, message);
  return !message;
}

function validatePasswordMatch() {
  const message = getPasswordMatchError(passwordInput.value, confirmInput.value);
  if (touched.has(confirmInput)) showError(confirmInput, message ?? getFieldError(confirmInput));
  return !message;
}

function updateStrength() {
  const { score, label } = scorePassword(passwordInput.value);
  strengthBar.value = score;
  strengthBar.dataset.score = String(score);
  strengthLabel.textContent = passwordInput.value ? label : '';
}

function attachFieldValidation(input) {
  input.addEventListener('blur', () => {
    touched.add(input);
    validateField(input);
  });

  input.addEventListener('input', () => {
    if (touched.has(input)) validateField(input);
  });
}

form.querySelectorAll('input[required], input[pattern]').forEach(attachFieldValidation);

passwordInput.addEventListener('input', () => {
  updateStrength();
  validatePasswordMatch();
});
confirmInput.addEventListener('input', validatePasswordMatch);
confirmInput.addEventListener('blur', () => {
  touched.add(confirmInput);
  validatePasswordMatch();
});

form.querySelectorAll('.toggle-password').forEach((button) => {
  button.addEventListener('click', () => {
    const target = document.getElementById(button.dataset.target);
    const isHidden = target.type === 'password';
    target.type = isHidden ? 'text' : 'password';
    button.textContent = isHidden ? 'Hide' : 'Show';
    button.setAttribute('aria-pressed', String(isHidden));
    button.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  successPanel.hidden = true;

  const requiredFields = [...form.querySelectorAll('input[required], input[pattern]')];
  requiredFields.forEach((input) => touched.add(input));

  const fieldResults = requiredFields.map((input) => validateField(input));
  const passwordsMatch = validatePasswordMatch();
  const allValid = fieldResults.every(Boolean) && passwordsMatch;

  if (!allValid) {
    const firstInvalid = requiredFields.find((input) => !input.validity.valid) ?? confirmInput;
    firstInvalid.focus();
    return;
  }

  successPanel.hidden = false;
  form.reset();
  touched.clear();
  updateStrength();
  form.querySelectorAll('.error-text').forEach((node) => (node.textContent = ''));
  form.querySelectorAll('.field').forEach((field) => field.classList.remove('is-invalid'));
});
