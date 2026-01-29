/**
 * Monkey D. Luffy - Freelance Web Developer Portfolio
 * Interactive behaviors: nav, mobile menu, smooth scroll, form
 * GitHub Pages compatible — vanilla JS only
 */

(function () {
  'use strict';

  // ---------- DOM References ----------
  const sidebar = document.getElementById('sidebar');
  const menuToggle = document.getElementById('menuToggle');
  const sidebarToggle = document.getElementById('sidebarToggle');
  const navLinks = document.querySelectorAll('.nav-link');
  const contactForm = document.getElementById('contactForm');
  const yearEl = document.getElementById('year');

  // ---------- Sidebar Toggle (Desktop – red arrow) ----------
  function initSidebarToggle() {
    if (!sidebarToggle || !sidebar) return;
    sidebarToggle.addEventListener('click', function () {
      if (window.innerWidth <= 768) return;
      sidebar.classList.toggle('collapsed');
    });
  }

  // ---------- Mobile Menu Toggle ----------
  function initMobileMenu() {
    if (!menuToggle || !sidebar) return;

    function toggleMenu() {
      sidebar.classList.toggle('open');
      menuToggle.classList.toggle('active');
      document.body.style.overflow = sidebar.classList.contains('open') ? 'hidden' : '';
    }

    function closeMenu() {
      sidebar.classList.remove('open');
      menuToggle.classList.remove('active');
      document.body.style.overflow = '';
    }

    menuToggle.addEventListener('click', toggleMenu);

    // Close sidebar when clicking a nav link (mobile)
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.innerWidth <= 768) closeMenu();
      });
    });

    // Close on escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && sidebar.classList.contains('open')) closeMenu();
    });

    // Close on resize to desktop
    window.addEventListener('resize', function () {
      if (window.innerWidth > 768) closeMenu();
    });
  }

  // ---------- Active Nav Link on Scroll ----------
  function initActiveNav() {
    const sections = document.querySelectorAll('section[id]');

    function setActiveLink() {
      const scrollY = window.pageYOffset;
      let activeSet = false;

      sections.forEach(function (section) {
        const id = section.getAttribute('id');
        if (!id) return;

        const top = section.offsetTop - 100;
        const height = section.offsetHeight;
        const link = document.querySelector('.nav-link[href="#' + id + '"]');

        if (link && scrollY >= top && scrollY < top + height) {
          navLinks.forEach(function (l) { l.classList.remove('active'); });
          link.classList.add('active');
          activeSet = true;
        }
      });

      // Past last section: keep Contact active
      if (!activeSet && sections.length) {
        const last = sections[sections.length - 1];
        const lastLink = document.querySelector('.nav-link[href="#' + last.getAttribute('id') + '"]');
        if (lastLink && scrollY >= last.offsetTop) {
          navLinks.forEach(function (l) { l.classList.remove('active'); });
          lastLink.classList.add('active');
        }
      }
    }

    window.addEventListener('scroll', setActiveLink);
    window.addEventListener('load', setActiveLink);
  }

  // ---------- Smooth Scroll for Anchor Links ----------
  function initSmoothScroll() {
    navLinks.forEach(function (link) {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) return;

      link.addEventListener('click', function (e) {
        const targetId = href.slice(1);
        const target = document.getElementById(targetId);
        if (!target) return;

        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    // Hero "Hire Me" and other .btn[href^="#"]
    document.querySelectorAll('a.btn[href^="#"]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        const href = btn.getAttribute('href');
        if (href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  // ---------- Contact Form Submit (GitHub Pages compatible) ----------
  function initContactForm() {
    if (!contactForm) return;

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const formData = new FormData(contactForm);
      const data = Object.fromEntries(formData);
      const mailto = 'mailto:reaperlags@gmail.com?subject=' +
        encodeURIComponent(data.subject || 'Portfolio Contact') +
        '&body=' + encodeURIComponent(
          'Name: ' + (data.name || '') + '\n' +
          'Email: ' + (data.email || '') + '\n\n' +
          (data.message || '')
        );

      window.location.href = mailto;
      contactForm.reset();
    });
  }

  // ---------- Footer Year ----------
  function initFooterYear() {
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  // ---------- Init on DOM Ready ----------
  function init() {
    initSidebarToggle();
    initMobileMenu();
    initActiveNav();
    initSmoothScroll();
    initContactForm();
    initFooterYear();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
