(function () {
  const form = document.getElementById('contactForm');
  const alertBox = document.getElementById('formAlert');
  const submitBtn = document.getElementById('submitBtn');

  const fields = {
    fullName: {
      el: document.getElementById('fullName'),
      err: document.getElementById('err-fullName'),
      validate: (v) => v.trim().length >= 2 || 'Please enter your full name.'
    },
    email: {
      el: document.getElementById('email'),
      err: document.getElementById('err-email'),
      validate: (v) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
        return re.test(v.trim()) || 'Please enter a valid email address.';
      }
    },
    subject: {
      el: document.getElementById('subject'),
      err: document.getElementById('err-subject'),
      validate: (v) => v.trim().length >= 3 || 'Subject must be at least 3 characters.'
    },
    message: {
      el: document.getElementById('message'),
      err: document.getElementById('err-message'),
      validate: (v) => v.trim().length >= 10 || 'Message must be at least 10 characters.'
    }
  };

  function setError(field, message) {
    field.el.classList.add('is-invalid');
    field.el.setAttribute('aria-invalid', 'true');
    field.err.textContent = message;
  }

  function clearError(field) {
    field.el.classList.remove('is-invalid');
    field.el.removeAttribute('aria-invalid');
    field.err.textContent = '';
  }

  // Validate a single field
  function validateField(field) {
    const value = field.el.value;
    const okOrMsg = field.validate(value);
    if (okOrMsg !== true) {
      setError(field, okOrMsg);
      return false;
    } else {
      clearError(field);
      return true;
    }
  }

  // Live validation
  Object.values(fields).forEach(f => {
    f.el.addEventListener('input', () => validateField(f));
    f.el.addEventListener('blur', () => validateField(f));
  });

  function setLoading(isLoading) {
    submitBtn.classList.toggle('is-loading', isLoading);
    submitBtn.disabled = isLoading;
  }

  function showAlert(type, msg) {
    alertBox.textContent = msg;
    alertBox.style.color = type === 'success' ? 'var(--success)' : 'var(--error)';
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    showAlert('', '');

    // Validate all fields
    let allValid = true;
    for (const key in fields) {
      const ok = validateField(fields[key]);
      if (!ok) allValid = false;
    }
    if (!allValid) {
      showAlert('error', 'Please correct the highlighted fields and try again.');
      return;
    }

    // Simulate async submit
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      showAlert('success', 'Thanks! Your message has been sent.');
      form.reset();
      // Move focus for accessibility
      alertBox.focus?.();
    }, 1000);
  });
})();
