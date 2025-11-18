document.querySelectorAll('a.nav-link').forEach(function (link) {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    const navbarCollapse = document.querySelector('.navbar-collapse');
    if (navbarCollapse && navbarCollapse.classList.contains('show')) {
      new bootstrap.Collapse(navbarCollapse).toggle();
    }
  });
});

document.querySelectorAll('.view-details').forEach(function (btn) {
  btn.addEventListener('click', function () {
    const title = this.getAttribute('data-title') || '';
    const desc = this.getAttribute('data-desc') || '';
    document.getElementById('detailModalLabel').textContent = title;
    document.getElementById('detailModalBody').textContent = desc;
  });
});

function updateDateTime() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  const formatted = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate()) + ' '
    + pad(now.getHours()) + ':' + pad(now.getMinutes()) + ':' + pad(now.getSeconds());
  const el = document.getElementById('currentDateTime');
  if (el) el.textContent = formatted;
}
updateDateTime();
setInterval(updateDateTime, 1000);

(function () {
  'use strict';
  const form = document.getElementById('reviewForm');

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    event.stopPropagation();

    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      return;
    }

    const rating = document.getElementById('starRating').value;
    if (!rating || !(rating >= 1 && rating <= 5)) {
      document.getElementById('starRating').classList.add('is-invalid');
      return;
    } else {
      document.getElementById('starRating').classList.remove('is-invalid');
    }

    const successModal = new bootstrap.Modal(document.getElementById('successModal'));
    successModal.show();
    form.reset();
    form.classList.remove('was-validated');
  }, false);
})();

const hero = document.getElementById('heroCarousel');
if (hero) {
  const carousel = new bootstrap.Carousel(hero, {
    interval: 4000,
    ride: 'carousel',
    pause: 'hover'
  });
}
