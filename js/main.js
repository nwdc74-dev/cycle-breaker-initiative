/* Cycle Breaker Initiative — shared site behavior (no dependencies) */
(function () {
  'use strict';

  /* ======================================================================
     CLIENT CONFIGURATION — the only values you need to touch.
     See ASSETS_TODO.md for step-by-step instructions.
     ====================================================================== */

  // 1. Capability Statement PDF (delivered through the gated capture modal).
  //    Upload the PDF into the /assets folder and set the path here, e.g.:
  //    var CAPABILITY_STATEMENT_URL = 'assets/cbi-capability-statement.pdf';
  //    While empty, the modal's success state promises email delivery instead
  //    of showing a download link.
  //
  //    TODO (client — honesty note): on a static site the gate is LEAD
  //    CAPTURE, not true IP protection. Anyone with the PDF's URL can still
  //    open it directly. If genuinely restricting access matters, deliver the
  //    file only via the form backend / email autoresponder (tokenized or
  //    emailed), and do NOT store it at a guessable public path like /assets.
  var CAPABILITY_STATEMENT_URL = '';

  // 2. Where form submissions and email fallbacks go. Single source of truth —
  //    change it here and every mailto link / notice on the site updates.
  //    NOTE: the Formspree forms themselves deliver to whatever inbox the
  //    Formspree account is configured with — set THAT to this same address.
  //    The domain inbox must be live before launch (see ASSETS_TODO.md).
  var CONTACT_EMAIL = 'partnerships@cyclebreakerinitiative.com';
  var CONTACT_PHONE_DISPLAY = '(202) 340-1052';
  var CONTACT_PHONE_TEL = '+12023401052';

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
            'or call <a href="tel:' + CONTACT_PHONE_TEL + '">' + CONTACT_PHONE_DISPLAY + '</a>.',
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

  /* ---------- Capability Statement gated capture modal ----------
     Every [data-capability-statement] button opens the modal instead of
     linking to the PDF. This is honest LEAD CAPTURE, not IP protection —
     see the TODO on CAPABILITY_STATEMENT_URL above. */
  function initCapabilityModal() {
    var overlay = document.querySelector('[data-capability-modal]');
    var openers = document.querySelectorAll('[data-capability-statement]');
    if (!overlay) return;

    var dialog = overlay.querySelector('.modal');
    var closeBtn = overlay.querySelector('[data-modal-close]');
    var lastOpener = null;

    // Success state: show the download link only when a PDF is configured;
    // otherwise promise email delivery (which the backend must fulfil).
    var downloadLink = overlay.querySelector('[data-capability-download]');
    var emailPromise = overlay.querySelector('[data-capability-email-note]');
    if (downloadLink && emailPromise) {
      if (CAPABILITY_STATEMENT_URL) {
        downloadLink.setAttribute('href', CAPABILITY_STATEMENT_URL);
        downloadLink.hidden = false;
        emailPromise.hidden = true;
      } else {
        downloadLink.hidden = true;
        emailPromise.hidden = false;
      }
    }

    function focusables() {
      var nodes = dialog.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled])'
      );
      // Only keep elements that are actually rendered (e.g. the form's inputs
      // drop out of the tab cycle once the success panel replaces the form).
      return Array.prototype.filter.call(nodes, function (el) {
        return el.offsetParent !== null;
      });
    }

    function open(opener) {
      lastOpener = opener || null;
      overlay.hidden = false;
      document.body.style.overflow = 'hidden';
      var first = focusables().filter(function (el) { return el.tagName === 'INPUT'; })[0] || closeBtn;
      if (first) first.focus();
      document.addEventListener('keydown', onKeydown);
    }

    function close() {
      overlay.hidden = true;
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeydown);
      if (lastOpener) lastOpener.focus();
    }

    function onKeydown(e) {
      if (e.key === 'Escape') { close(); return; }
      if (e.key !== 'Tab') return;
      // Focus trap: keep Tab cycling inside the dialog.
      var items = focusables();
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    openers.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        open(btn);
      });
    });
    if (closeBtn) closeBtn.addEventListener('click', close);
    overlay.addEventListener('mousedown', function (e) {
      if (e.target === overlay) close();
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
    initCapabilityModal();
    initReveal();
    initYear();
  });
})();
