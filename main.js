/* Portfolio interactions: theme, mobile navigation, section tracking and reveals. */
(function () {
  'use strict';
  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var themeBtn = document.getElementById('theme-toggle');
  var themeColorMeta = document.querySelector('meta[name="theme-color"]');
  function syncThemeColor() {
    if (!themeColorMeta) return;
    themeColorMeta.setAttribute('content', root.getAttribute('data-theme') === 'light' ? '#fafbf7' : '#111310');
  }
  function syncThemeButton() {
    if (!themeBtn) return;
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    themeBtn.setAttribute('aria-label', 'Switch to ' + next + ' theme');
    themeBtn.setAttribute('title', 'Switch to ' + next + ' theme');
  }
  if (themeBtn) {
    syncThemeButton();
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      syncThemeButton();
      syncThemeColor();
    });
  }
  var menuBtn = document.getElementById('menu-btn');
  var nav = document.getElementById('nav');
  function closeMenu() {
    if (!nav || !menuBtn) return;
    nav.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('nav-open');
  }
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      document.body.classList.toggle('nav-open', open);
      if (open) {
        var firstLink = nav.querySelector('a');
        if (firstLink) firstLink.focus();
      } else {
        menuBtn.focus();
      }
    });
    nav.addEventListener('click', function (event) { if (event.target.closest('a')) closeMenu(); });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) { closeMenu(); menuBtn.focus(); }
    });
    window.addEventListener('resize', function () { if (window.innerWidth > 700) closeMenu(); });
  }
  var header = document.querySelector('.site-header');
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      if (header) header.classList.toggle('is-stuck', window.scrollY > 8);
      ticking = false;
    });
  }, { passive: true });
  var revealables = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  revealables.forEach(function (element) {
    var delay = element.getAttribute('data-reveal-delay');
    if (delay) element.style.setProperty('--reveal-delay', delay);
  });
  var revealObserver = null;
  function showAll() {
    revealables.forEach(function (element) { element.classList.add('is-in'); });
    if (revealObserver) { revealObserver.disconnect(); revealObserver = null; }
  }
  if (revealables.length) {
    if (!('IntersectionObserver' in window) || reduceMotion.matches) showAll();
    else {
      root.classList.add('reveal-ready');
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            if (revealObserver) revealObserver.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
      revealables.forEach(function (element) { revealObserver.observe(element); });
      window.setTimeout(showAll, 3000);
    }
  }
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
  var sections = navLinks.map(function (link) { return document.querySelector(link.getAttribute('href')); }).filter(Boolean);
  if (sections.length && 'IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) { link.classList.toggle('is-current', link.getAttribute('href') === '#' + entry.target.id); });
      });
    }, { rootMargin: '-44% 0px -50% 0px' });
    sections.forEach(function (section) { spy.observe(section); });
  }

  var inquiry = document.getElementById('inquiry');
  var inquiryForm = document.getElementById('inquiry-form');
  var inquiryOpener = document.querySelectorAll('[data-inquiry-open]');
  inquiryOpener.forEach(function (link) {
    link.addEventListener('click', function (event) {
      if (!inquiry) return;
      event.preventDefault();
      inquiry.showModal();
      var firstField = inquiry.querySelector('#inquiry-name');
      if (firstField) firstField.focus();
    });
  });
  if (inquiry) {
    inquiry.addEventListener('click', function (event) {
      if (event.target === inquiry) inquiry.close();
    });
    var closeInquiry = inquiry.querySelector('.inquiry-close');
    if (closeInquiry) closeInquiry.addEventListener('click', function () { inquiry.close(); });
  }
  var WHATSAPP_NUMBER = '94777060499';
  var CONTACT_EMAIL = 'ashan.deshaka@gmail.com';

  function normaliseLink(value) {
    if (!value) return '';
    if (value.charAt(0) === '@') return value;
    if (/^https?:\/\//i.test(value)) return value;
    return 'https://' + value.replace(/^\/+/, '');
  }

  function showInquiryFallback(message) {
    if (!inquiryForm) return;
    var existing = inquiryForm.querySelector('.inquiry-fallback');
    if (existing) existing.remove();
    var panel = document.createElement('div');
    panel.className = 'inquiry-fallback';
    panel.setAttribute('role', 'status');

    var note = document.createElement('p');
    note.textContent = 'WhatsApp did not open \u2014 your browser may have blocked it. '
      + 'Send the same details by email instead, or copy them and paste them anywhere.';
    panel.appendChild(note);

    var actions = document.createElement('div');
    actions.className = 'inquiry-fallback__actions';

    var mail = document.createElement('a');
    mail.className = 'btn btn--primary';
    mail.href = 'mailto:' + CONTACT_EMAIL
      + '?subject=' + encodeURIComponent('Project enquiry')
      + '&body=' + encodeURIComponent(message);
    mail.textContent = 'Email it instead';
    actions.appendChild(mail);

    var copy = document.createElement('button');
    copy.className = 'btn btn--ghost';
    copy.type = 'button';
    copy.textContent = 'Copy message';
    copy.addEventListener('click', function () {
      function done() { copy.textContent = 'Copied'; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(message).then(done, function () { copy.textContent = 'Copy failed'; });
      } else {
        var area = document.createElement('textarea');
        area.value = message;
        document.body.appendChild(area);
        area.select();
        try { document.execCommand('copy'); done(); } catch (e) { copy.textContent = 'Copy failed'; }
        area.remove();
      }
    });
    actions.appendChild(copy);

    panel.appendChild(actions);
    inquiryForm.appendChild(panel);
    mail.focus();
  }

  if (inquiryForm) {
    inquiryForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var name = inquiryForm.elements.name.value.trim();
      var email = inquiryForm.elements.email ? inquiryForm.elements.email.value.trim() : '';
      var link = normaliseLink(inquiryForm.elements.link.value.trim());
      var need = inquiryForm.elements.need.value;
      var context = inquiryForm.elements.context.value.trim();
      var message = 'Hi Ashan, I found your portfolio. My name is ' + name + '. I need help with: ' + need + '.';
      if (link) message += ' My business link: ' + link;
      if (email) message += ' My email: ' + email;
      if (context) message += ' The main issue is: ' + context;
      var handoff = window.open(
        'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message),
        '_blank',
        'noopener'
      );
      if (handoff) { inquiry.close(); return; }
      showInquiryFallback(message);
    });
  }
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
