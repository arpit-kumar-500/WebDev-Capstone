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

// ---------- Course filters (search, category, level, price, certificate, sort) ----------
const courseGrid = document.getElementById('course-grid');
const courseCards = [...courseGrid.querySelectorAll('.course-card')];
const searchInput = document.getElementById('search');
const sortSelect = document.getElementById('sort');
const certOnly = document.getElementById('cert-only');
const resultCount = document.getElementById('result-count');
const emptyMsg = document.getElementById('empty-msg');
const resetBtn = document.getElementById('reset-filters');
const emptyResetBtn = document.getElementById('empty-reset');
const filterInputs = document.querySelectorAll('.filters input, .filters select');

// Original HTML order, so "Featured" can restore it
const originalOrder = new Map(courseCards.map((card, index) => [card, index]));

// Values of all checked boxes in a group, e.g. ['tech', 'business']
function checkedValues(name) {
  return [...document.querySelectorAll(`input[name="${name}"]:checked`)].map(input => input.value);
}

function sortCards(cards, sortBy) {
  const sorted = [...cards];
  switch (sortBy) {
    case 'rating':
      sorted.sort((a, b) => b.dataset.rating - a.dataset.rating);
      break;
    case 'price-low':
      sorted.sort((a, b) => a.dataset.cost - b.dataset.cost);
      break;
    case 'price-high':
      sorted.sort((a, b) => b.dataset.cost - a.dataset.cost);
      break;
    default:
      sorted.sort((a, b) => originalOrder.get(a) - originalOrder.get(b));
  }
  return sorted;
}

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  const categories = checkedValues('category');
  const levels = checkedValues('level');
  const price = document.querySelector('input[name="price"]:checked').value;
  const certificateOnly = certOnly.checked;

  // A card must match every active group.
  // Boxes inside one group use OR (Tech OR Business).
  // Different groups use AND (Tech AND Beginner).
  const matches = courseCards.filter(card => {
    const d = card.dataset;
    const matchesText = !query || card.textContent.toLowerCase().includes(query);
    const matchesCategory = !categories.length || categories.includes(d.category);
    const matchesLevel = !levels.length || levels.includes(d.level);
    const matchesPrice = price === 'all' || d.price === price;
    const matchesCert = !certificateOnly || d.cert === 'yes';
    return matchesText && matchesCategory && matchesLevel && matchesPrice && matchesCert;
  });

  // Show or hide every card
  courseCards.forEach(card => card.classList.toggle('is-hidden', !matches.includes(card)));

  // Re-order the matching cards in the grid
  sortCards(matches, sortSelect.value).forEach(card => courseGrid.appendChild(card));

  resultCount.textContent = `Showing ${matches.length} of ${courseCards.length} courses`;
  emptyMsg.hidden = matches.length > 0;
}

function resetFilters() {
  searchInput.value = '';
  document.querySelectorAll('.filters input[type="checkbox"]').forEach(box => (box.checked = false));
  document.querySelector('input[name="price"][value="all"]').checked = true;
  sortSelect.value = 'featured';
  applyFilters();
}

filterInputs.forEach(input => {
  input.addEventListener('input', applyFilters);
  input.addEventListener('change', applyFilters);
});

resetBtn.addEventListener('click', resetFilters);
emptyResetBtn.addEventListener('click', resetFilters);

applyFilters(); // set the initial count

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
