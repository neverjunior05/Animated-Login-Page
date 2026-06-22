/* =========================================================
   Animated Login Form — script.js
   Handles: password toggle, ripple effect, validation,
            toast notifications, and submit loading state.
   ========================================================= */

/* ---------------------------------------------------------
   Show / hide password
   --------------------------------------------------------- */
document.querySelectorAll('.field__toggle').forEach((btn) => {
  btn.addEventListener('click', () => {
    const input   = document.getElementById(btn.dataset.toggle);
    const showing = input.type === 'password';

    input.type = showing ? 'text' : 'password';
    btn.classList.toggle('is-on', showing);
    btn.setAttribute('aria-label', showing ? 'Hide password' : 'Show password');
  });
});

/* ---------------------------------------------------------
   Ripple effect on primary button click
   --------------------------------------------------------- */
document.querySelectorAll('.btn').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    const rect   = btn.getBoundingClientRect();
    const ripple = document.createElement('span');
    const size   = Math.max(rect.width, rect.height);

    ripple.className     = 'ripple';
    ripple.style.width   = ripple.style.height = `${size}px`;
    ripple.style.left    = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top     = `${e.clientY - rect.top  - size / 2}px`;

    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 650);
  });
});

/* ---------------------------------------------------------
   Validation helpers
   --------------------------------------------------------- */
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setFieldState(input, valid, msg) {
  const field = input.closest('.field');
  const msgEl = field.querySelector('.field__msg');

  field.classList.toggle('is-valid',   valid === true);
  field.classList.toggle('is-invalid', valid === false);
  if (msgEl) msgEl.textContent = msg || '';
}

function validateEmail(input) {
  const v = input.value.trim();

  if (!v) {
    setFieldState(input, false, 'Email is required');
    return false;
  }
  if (!emailRe.test(v)) {
    setFieldState(input, false, 'Please enter a valid email address');
    return false;
  }
  setFieldState(input, true, '');
  return true;
}

function validatePassword(input, min = 6) {
  const v = input.value;

  if (!v) {
    setFieldState(input, false, 'Password is required');
    return false;
  }
  if (v.length < min) {
    setFieldState(input, false, `Must be at least ${min} characters`);
    return false;
  }
  setFieldState(input, true, '');
  return true;
}

/* ---------------------------------------------------------
   Live blur validation
   --------------------------------------------------------- */
const emailEl = document.getElementById('email');
const passEl  = document.getElementById('password');

emailEl.addEventListener('blur', (e) => e.target.value && validateEmail(e.target));
passEl.addEventListener('blur',  (e) => e.target.value && validatePassword(e.target, 6));

/* ---------------------------------------------------------
   Toast notification
   --------------------------------------------------------- */
const toast    = document.getElementById('toast');
const toastMsg = document.getElementById('toast-msg');

function showToast(msg, type = 'success') {
  toastMsg.textContent = msg;
  toast.classList.toggle('is-error', type === 'error');
  toast.classList.add('is-show');

  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove('is-show'), 3200);
}

/* ---------------------------------------------------------
   Form submit with loading state (simulated request)
   --------------------------------------------------------- */
const loginForm = document.getElementById('login-form');

loginForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const okEmail = validateEmail(emailEl);
  const okPass  = validatePassword(passEl, 6);

  if (!(okEmail && okPass)) {
    showToast('Please fix the highlighted fields', 'error');
    return;
  }

  const btn = loginForm.querySelector('.btn');
  btn.classList.add('is-loading');
  btn.disabled = true;

  // Simulate an API call
  setTimeout(() => {
    btn.classList.remove('is-loading');
    btn.disabled = false;
    showToast('Welcome back — signed in successfully');
  }, 1100);
});
