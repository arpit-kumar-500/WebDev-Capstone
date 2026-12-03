/* =========================================================
   Brightpath - interactions (menu, filters, pricing, form)
   ========================================================= */

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// ---------- Mobile menu ----------
const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.getElementById('site-nav');

menuToggle.addEventListener('click', () => {
  const open = siteNav.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(open));
});

siteNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    siteNav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// ---------- Course category filter ----------
const chips = document.querySelectorAll('.chip');
const cards = document.querySelectorAll('.course-card');
const emptyMsg = document.getElementById('empty-msg');

chips.forEach(chip => {
  chip.addEventListener('click', () => {
    const filter = chip.dataset.filter;

    chips.forEach(c => {
      const active = c === chip;
      c.classList.toggle('is-active', active);
      c.setAttribute('aria-pressed', String(active));
    });

    let visible = 0;
    cards.forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !match);
      if (match) visible++;
    });

    emptyMsg.hidden = visible > 0;
  });
});

// ---------- Monthly / yearly pricing toggle ----------
const billingToggle = document.getElementById('billing');
const amounts = document.querySelectorAll('.amount');
const periods = document.querySelectorAll('.per');

billingToggle.addEventListener('change', () => {
  const yearly = billingToggle.checked;

  amounts.forEach(el => {
    el.textContent = yearly ? el.dataset.yearly : el.dataset.monthly;
  });
  periods.forEach(el => {
    el.textContent = yearly ? '/month, billed yearly' : '/month';
  });
});

// ---------- Contact form validation ----------
const form = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
const requiredFields = form.querySelectorAll('[required]');

function validateField(field) {
  const errorEl = document.getElementById(`${field.id}-error`);
  let message = '';

  if (!field.value.trim()) {
    message = 'This field is required.';
  } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
    message = 'Please enter a valid email address.';
  }

  field.classList.toggle('invalid', Boolean(message));
  field.setAttribute('aria-invalid', String(Boolean(message)));
  errorEl.textContent = message;
  return !message;
}

requiredFields.forEach(field => {
  field.addEventListener('input', () => validateField(field));
  field.addEventListener('change', () => validateField(field));
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const allValid = [...requiredFields].map(validateField).every(Boolean);

  if (allValid) {
    formStatus.textContent = 'Thanks! We have received your message and will reply within one working day.';
    form.reset();
  } else {
    formStatus.textContent = '';
    form.querySelector('.invalid').focus();
  }
});