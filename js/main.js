/* Cycle Breaker Initiative — shared site behavior */
(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Mobile nav toggle ---------- */
  function initNav() {
    var toggle = document.querySelector('[data-nav-toggle]');
    var nav = document.getElementById('primary-nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---------- Impact counters (count-up on scroll into view) ---------- */
  function initCounters() {
    var counters = document.querySelectorAll('[data-counter-target]');
    if (!counters.length) return;

    function animateCounter(el) {
      var target = parseFloat(el.getAttribute('data-counter-target'));
      var suffix = el.getAttribute('data-counter-suffix') || '';
      var prefix = el.getAttribute('data-counter-prefix') || '';
      var decimals = parseInt(el.getAttribute('data-counter-decimals') || '0', 10);

      if (prefersReducedMotion) {
        el.textContent = prefix + target.toFixed(decimals) + suffix;
        return;
      }

      var duration = 1600;
      var start = null;

      function step(ts) {
        if (start === null) start = ts;
        var progress = Math.min((ts - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        var value = target * eased;
        el.textContent = prefix + value.toFixed(decimals) + suffix;
        if (progress < 1) window.requestAnimationFrame(step);
      }
      window.requestAnimationFrame(step);
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    counters.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- Form tabs (Work With Us dual-track engine) ---------- */
  function initFormTabs() {
    var tabs = document.querySelectorAll('[data-form-tab]');
    if (!tabs.length) return;

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var targetId = tab.getAttribute('data-form-tab');

        tabs.forEach(function (t) { t.setAttribute('aria-selected', 'false'); });
        tab.setAttribute('aria-selected', 'true');

        document.querySelectorAll('[data-form-panel]').forEach(function (panel) {
          panel.classList.toggle('is-active', panel.getAttribute('data-form-panel') === targetId);
        });
      });
    });
  }

  /* ---------- File drop / upload UI ---------- */
  function initFileDrops() {
    var drops = document.querySelectorAll('[data-file-drop]');
    drops.forEach(function (drop) {
      var input = drop.querySelector('input[type="file"]');
      var nameDisplay = drop.querySelector('[data-file-name]');
      if (!input) return;

      function showFile(files) {
        if (files && files.length > 0 && nameDisplay) {
          var names = Array.prototype.map.call(files, function (f) { return f.name; }).join(', ');
          nameDisplay.textContent = 'Selected: ' + names;
          nameDisplay.style.display = 'block';
        }
      }

      input.addEventListener('change', function () { showFile(input.files); });

      ['dragover', 'dragenter'].forEach(function (evt) {
        drop.addEventListener(evt, function (e) {
          e.preventDefault();
          drop.classList.add('is-dragover');
        });
      });
      ['dragleave', 'drop'].forEach(function (evt) {
        drop.addEventListener(evt, function (e) {
          e.preventDefault();
          drop.classList.remove('is-dragover');
        });
      });
      drop.addEventListener('drop', function (e) {
        if (e.dataTransfer && e.dataTransfer.files.length) {
          input.files = e.dataTransfer.files;
          showFile(input.files);
        }
      });
    });
  }

  /* ---------- Form submission (static UI, ready to wire to backend) ---------- */
  function initForms() {
    var forms = document.querySelectorAll('[data-static-form]');
    forms.forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();

        var requiredFields = form.querySelectorAll('[required]');
        var valid = true;
        requiredFields.forEach(function (field) {
          var wrapper = field.closest('.field') || field.closest('fieldset');
          var isEmpty = field.type === 'checkbox' || field.type === 'radio'
            ? !form.querySelector('[name="' + field.name + '"]:checked')
            : !field.value.trim();
          if (isEmpty) {
            valid = false;
            if (wrapper) wrapper.classList.add('has-error');
          } else if (wrapper) {
            wrapper.classList.remove('has-error');
          }
        });

        if (!valid) {
          var firstError = form.querySelector('.has-error input, .has-error select, .has-error textarea');
          if (firstError) firstError.focus();
          return;
        }

        // NOTE: no backend is connected yet. This reveals a confirmation
        // state; point `form.action` (or an added fetch call here) at
        // Formspree / Netlify Forms / a custom endpoint to go live.
        var successId = form.getAttribute('data-static-form');
        var successPanel = document.querySelector('[data-form-success="' + successId + '"]');
        if (successPanel) {
          form.style.display = 'none';
          successPanel.classList.add('is-visible');
          successPanel.setAttribute('tabindex', '-1');
          successPanel.focus();
        }
      });
    });
  }

  /* ---------- Toast (capability statement placeholder, etc.) ---------- */
  function showToast(message) {
    var toast = document.getElementById('site-toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toast._hideTimer);
    toast._hideTimer = window.setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 4200);
  }

  function initCapabilityStatementLinks() {
    var links = document.querySelectorAll('[data-capability-statement]');
    links.forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        showToast('The full Capability Statement PDF is available upon request — please use the RFP & Contract Submissions form and our team will send it within one business day.');
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initNav();
    initCounters();
    initFormTabs();
    initFileDrops();
    initForms();
    initCapabilityStatementLinks();
  });
})();
