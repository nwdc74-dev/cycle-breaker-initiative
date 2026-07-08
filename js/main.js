/* Cycle Breaker Initiative — shared site behavior (no dependencies) */
(function () {
  'use strict';

  /* ======================================================================
     CLIENT CONFIGURATION — the only values you need to touch.
     See ASSETS_TODO.md for step-by-step instructions.
     ====================================================================== */

  // 1. Capability Statement PDF.
  //    Upload the PDF into the /assets folder and set the path here, e.g.:
  //    var CAPABILITY_STATEMENT_URL = 'assets/cbi-capability-statement.pdf';
  var CAPABILITY_STATEMENT_URL = '';

  // 2. Form endpoints are set per-form in the HTML via the form's `action`
  //    attribute (look for "YOUR_FORM_ID"). Until an endpoint is configured,
  //    each form shows an honest "not connected yet" notice with a mailto
  //    fallback instead of pretending to send.
  var CONTACT_EMAIL = 'cyclebreakerinitiative@gmail.com';

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Mobile navigation ---------- */
  function initNav() {
    var toggle = document.querySelector('[data-nav-toggle]');
    var nav = document.getElementById('site-nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close the panel when a link is chosen or Escape is pressed.
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  /* ---------- Intake tabs (Partner With Us) ---------- */
  function initTabs() {
    var tablists = document.querySelectorAll('[role="tablist"]');
    tablists.forEach(function (tablist) {
      var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));

      function select(tab) {
        tabs.forEach(function (t) {
          var panel = document.getElementById(t.getAttribute('aria-controls'));
          var active = t === tab;
          t.setAttribute('aria-selected', String(active));
          t.tabIndex = active ? 0 : -1;
          if (panel) panel.hidden = !active;
        });
        tab.focus();
      }

      tabs.forEach(function (tab, i) {
        tab.addEventListener('click', function () { select(tab); });
        tab.addEventListener('keydown', function (e) {
          var next = null;
          if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
          if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
          if (next) { e.preventDefault(); select(next); }
        });
      });
    });
  }

  /* ---------- Forms (Formspree-ready) ----------
     Each form posts its FormData to the URL in its `action` attribute.
     While the action still contains the "YOUR_FORM_ID" placeholder, the
     form refuses to fake a submission and instead shows a clear notice
     with an email fallback — a form that silently goes nowhere is worse
     than no form. */
  function initForms() {
    var forms = document.querySelectorAll('form[data-form]');
    forms.forEach(function (form) {
      var status = form.parentElement.querySelector('[data-form-status]');
      var success = form.parentElement.querySelector('[data-form-success]');

      function showStatus(html, isError) {
        if (!status) return;
        status.hidden = false;
        status.innerHTML = '<p class="notice' + (isError ? ' notice--error' : '') + '">' + html + '</p>';
      }

      form.addEventListener('submit', function (e) {
        e.preventDefault();

        // Native-style validation with visible messages.
        var valid = true;
        var fields = form.querySelectorAll('[required]');
        fields.forEach(function (field) {
          var wrapper = field.closest('.field');
          var ok = field.checkValidity();
          if (wrapper) wrapper.classList.toggle('has-error', !ok);
          if (!ok) valid = false;
        });
        if (!valid) {
          var firstBad = form.querySelector('.has-error input, .has-error select, .has-error textarea');
          if (firstBad) firstBad.focus();
          return;
        }

        var action = form.getAttribute('action') || '';
        if (action.indexOf('YOUR_FORM_ID') !== -1) {
          showStatus(
            'This form is not connected to an inbox yet (the Formspree endpoint still needs to be added — see ASSETS_TODO.md). ' +
            'In the meantime, please email us directly at <a href="mailto:' + CONTACT_EMAIL + '">' + CONTACT_EMAIL + '</a> ' +
            'or call <a href="tel:+12406870713">(240) 687-0713</a>.',
            true
          );
          return;
        }

        var submitBtn = form.querySelector('[type="submit"]');
        if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Sending…'; }

        fetch(action, {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' }
        })
          .then(function (res) {
            if (!res.ok) throw new Error('Request failed');
            form.hidden = true;
            if (status) status.hidden = true;
            if (success) {
              success.classList.add('is-visible');
              success.setAttribute('tabindex', '-1');
              success.focus();
            }
          })
          .catch(function () {
            showStatus(
              'Something went wrong sending your message. Please try again, or email us at ' +
              '<a href="mailto:' + CONTACT_EMAIL + '">' + CONTACT_EMAIL + '</a>.',
              true
            );
          })
          .then(function () {
            if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = submitBtn.getAttribute('data-label') || 'Send'; }
          });
      });
    });
  }

  /* ---------- Capability Statement download ---------- */
  function initCapabilityLinks() {
    var links = document.querySelectorAll('[data-capability-statement]');
    links.forEach(function (link) {
      if (CAPABILITY_STATEMENT_URL) {
        link.setAttribute('href', CAPABILITY_STATEMENT_URL);
        link.setAttribute('download', '');
        return;
      }
      link.addEventListener('click', function (e) {
        e.preventDefault();
        window.location.href =
          'mailto:' + CONTACT_EMAIL +
          '?subject=' + encodeURIComponent('Capability Statement request') +
          '&body=' + encodeURIComponent('Hello — please send me the Cycle Breaker Initiative capability statement.');
      });
    });
  }

  /* ---------- Scroll reveal (opt-in, disabled for reduced motion) ---------- */
  function initReveal() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length || prefersReducedMotion || !('IntersectionObserver' in window)) return;

    document.documentElement.classList.add('reveal-ready');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- Footer year ---------- */
  function initYear() {
    var el = document.querySelector('[data-year]');
    if (el) el.textContent = String(new Date().getFullYear());
  }

  document.addEventListener('DOMContentLoaded', function () {
    initNav();
    initTabs();
    initForms();
    initCapabilityLinks();
    initReveal();
    initYear();
  });
})();
