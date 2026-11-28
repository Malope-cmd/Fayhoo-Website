/* Fayho Managements: small helpers. No frameworks, no animation. */
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', function () {

  /* Mobile menu */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    var setOpen = function (open) {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    toggle.addEventListener('click', function () {
      setOpen(!nav.classList.contains('is-open'));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setOpen(false);
    });
  }

  /* Image slots: keep the green placeholder until a real image loads */
  var slots = document.querySelectorAll('.media');
  Array.prototype.forEach.call(slots, function (box) {
    var img = box.querySelector('img');
    if (!img) return;
    var loaded = function () { box.classList.add('has-image'); };
    var failed = function () { if (img.parentNode) img.parentNode.removeChild(img); };
    if (img.complete) {
      (img.naturalWidth > 0 ? loaded : failed)();
    } else {
      img.addEventListener('load', loaded);
      img.addEventListener('error', failed);
    }
  });

  /* Footer year */
  var years = document.querySelectorAll('[data-year]');
  Array.prototype.forEach.call(years, function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* Contact form */
  var form = document.getElementById('contact-form');
  if (form) {
    var select = document.getElementById('division');
    var wanted = (window.location.hash || '').replace('#', '');
    if (select && wanted) {
      for (var i = 0; i < select.options.length; i++) {
        if (select.options[i].value === wanted) { select.selectedIndex = i; break; }
      }
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var status = document.getElementById('form-status');
      var first = (document.getElementById('name').value || '').trim().split(/\s+/)[0];
      status.textContent = 'Thank you' + (first ? ', ' + first : '') +
        '. This draft form is not connected to email yet, so nothing has been sent.';
      status.hidden = false;
    });
  }
});
