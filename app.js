/* ============================================================
   CYBERBOHEMIO — app.js
   ============================================================ */

(function () {
  'use strict';

  /* ----------------------------------------------------------
     1. TEMA — persistencia con localStorage
     ---------------------------------------------------------- */
  var THEME_KEY = 'cyberbohemio-theme';

  function getStoredTheme() {
    try { return localStorage.getItem(THEME_KEY); } catch (_) { return null; }
  }

  function setStoredTheme(theme) {
    try { localStorage.setItem(THEME_KEY, theme); } catch (_) {}
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    var btn = document.getElementById('theme-toggle');
    if (!btn) return;
    btn.setAttribute('aria-label', theme === 'light' ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro');
    btn.setAttribute('aria-pressed', String(theme === 'light'));
  }

  function initTheme() {
    var stored = getStoredTheme();
    var theme  = stored === 'light' ? 'light' : 'dark';
    applyTheme(theme);

    var btn = document.getElementById('theme-toggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme');
      var next    = current === 'light' ? 'dark' : 'light';
      applyTheme(next);
      setStoredTheme(next);
    });
  }

  /* ----------------------------------------------------------
     2. HEADER — estado de scroll
     ---------------------------------------------------------- */
  function initScrollHeader() {
    var header = document.getElementById('site-header');
    if (!header) return;

    function onScroll() {
      header.classList.toggle('is-scrolled', window.scrollY > 40);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ----------------------------------------------------------
     3. MENÚ MOBILE
     ---------------------------------------------------------- */
  function initMobileMenu() {
    var toggle = document.getElementById('menu-toggle');
    var menu   = document.getElementById('mobile-menu');
    if (!toggle || !menu) return;

    function openMenu() {
      menu.classList.add('is-open');
      menu.setAttribute('aria-hidden', 'false');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Cerrar menú');
      document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
      menu.classList.remove('is-open');
      menu.setAttribute('aria-hidden', 'true');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Abrir menú');
      document.body.style.overflow = '';
    }

    toggle.addEventListener('click', function () {
      toggle.getAttribute('aria-expanded') === 'true' ? closeMenu() : openMenu();
    });

    menu.querySelectorAll('.mobile-menu__link, a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        toggle.focus();
      }
    });
  }

  /* ----------------------------------------------------------
     4. TIMECODE DEL HERO — HH:MM:SS desde que carga la página
     ---------------------------------------------------------- */
  function initTimecode() {
    var el = document.getElementById('hero-timecode');
    if (!el) return;

    var start = Date.now();

    function update() {
      var elapsed = Math.floor((Date.now() - start) / 1000);
      var h = Math.floor(elapsed / 3600);
      var m = Math.floor((elapsed % 3600) / 60);
      var s = elapsed % 60;
      el.textContent =
        String(h).padStart(2, '0') + ':' +
        String(m).padStart(2, '0') + ':' +
        String(s).padStart(2, '0');
    }
    update();
    setInterval(update, 1000);
  }

  /* ----------------------------------------------------------
     5. REEL DE REGISTRO — filtro gris / hover-play
        Targeting: .js-reel-card (card) / .js-reel-video (video)
     ---------------------------------------------------------- */
  function initReel() {
    var cards = document.querySelectorAll('.js-reel-card');
    if (!cards.length) return;

    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    cards.forEach(function (card) {
      var video = card.querySelector('.js-reel-video');

      function activate() {
        card.classList.add('is-active');
        if (video && !prefersReducedMotion) {
          video.play().catch(function () {});
        }
      }

      function deactivate() {
        card.classList.remove('is-active');
        if (video && !prefersReducedMotion) {
          video.pause();
          video.currentTime = 0;
        }
      }

      card.addEventListener('mouseenter', activate);
      card.addEventListener('mouseleave', deactivate);
      card.addEventListener('focus',      activate);
      card.addEventListener('blur',       deactivate);

      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          card.classList.contains('is-active') ? deactivate() : activate();
        }
      });
    });
  }

  /* ----------------------------------------------------------
     6. FORMULARIO DE CONTACTO — placeholder sin backend
     ---------------------------------------------------------- */
  function initContactForm() {
    var form   = document.getElementById('contact-form');
    var status = document.getElementById('form-status');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var nombre  = form.querySelector('#field-nombre');
      var email   = form.querySelector('#field-email');
      var mensaje = form.querySelector('#field-mensaje');

      if (!nombre.value.trim() || !email.value.trim() || !mensaje.value.trim()) {
        showStatus('Completá los campos requeridos.', false);
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        showStatus('Ingresá un email válido.', false);
        return;
      }

      var btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      btn.textContent = 'Enviando…';

      setTimeout(function () {
        showStatus('¡Mensaje recibido! Te respondo a la brevedad.', true);
        form.reset();
        btn.disabled = false;
        btn.textContent = 'Enviar consulta';
      }, 1200);
    });

    function showStatus(msg, ok) {
      if (!status) return;
      status.textContent = msg;
      status.style.color = ok ? 'var(--accent-2)' : 'var(--accent-text)';
    }
  }

  /* ----------------------------------------------------------
     7. AÑO DINÁMICO en el footer
     ---------------------------------------------------------- */
  function initYear() {
    var el = document.getElementById('year');
    if (el) el.textContent = new Date().getFullYear();
  }

  /* ----------------------------------------------------------
     8. INIT
     ---------------------------------------------------------- */
  function init() {
    initTheme();
    initScrollHeader();
    initMobileMenu();
    initTimecode();
    initReel();
    initContactForm();
    initYear();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
