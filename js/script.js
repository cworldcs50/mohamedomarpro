/* ============================================================
   PORTFOLIO JS — Mohamed Omar Ibrahim Fahmy
   Features: Theme toggle | Mobile nav | Scroll reveal |
             Typing effect | Navbar scroll | Active nav
   ============================================================ */

(function () {
  'use strict';

  // ─── DOM REFS ───────────────────────────────────────────────
  const html        = document.documentElement;
  const navbar      = document.getElementById('navbar');
  const themeToggle = document.getElementById('themeToggle');
  const hamburger   = document.getElementById('hamburger');
  const mobileNav   = document.getElementById('mobileNav');
  const mobileLinks = document.querySelectorAll('.mobile-nav a');
  const navLinks    = document.querySelectorAll('.nav-links a');
  const revealEls   = document.querySelectorAll('.reveal');

  // ─── THEME ──────────────────────────────────────────────────
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
  const savedTheme  = localStorage.getItem('portfolio-theme');

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }

  // Default: dark mode
  applyTheme(savedTheme || 'dark');

  themeToggle?.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  // ─── NAVBAR SCROLL EFFECT ────────────────────────────────────
  function handleNavScroll() {
    if (window.scrollY > 60) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  // ─── MOBILE NAV ──────────────────────────────────────────────
  function openMobileNav() {
    mobileNav?.classList.add('open');
    hamburger?.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileNav() {
    mobileNav?.classList.remove('open');
    hamburger?.classList.remove('active');
    document.body.style.overflow = '';
  }

  hamburger?.addEventListener('click', () => {
    if (mobileNav?.classList.contains('open')) {
      closeMobileNav();
    } else {
      openMobileNav();
    }
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMobileNav);
  });

  // Close on ESC
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMobileNav();
  });

  // ─── ACTIVE NAV LINK ─────────────────────────────────────────
  const sections = document.querySelectorAll('section[id]');

  function updateActiveNav() {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });

  // ─── SCROLL REVEAL ────────────────────────────────────────────
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
  );

  revealEls.forEach(el => revealObserver.observe(el));

  // ─── TYPING EFFECT (Hero Title) ──────────────────────────────
  const typingEl = document.getElementById('typingText');
  const phrases  = [
    'Flutter Developer',
    'Mobile App Engineer',
    'UI/UX Craftsman',
    'AI Integration Specialist',
  ];

  let phraseIndex   = 0;
  let charIndex     = 0;
  let isDeleting    = false;
  let typingTimeout = null;

  function typeLoop() {
    if (!typingEl) return;
    const phrase = phrases[phraseIndex];

    if (!isDeleting) {
      typingEl.textContent = phrase.substring(0, charIndex + 1);
      charIndex++;
      if (charIndex === phrase.length) {
        isDeleting = true;
        typingTimeout = setTimeout(typeLoop, 2000);
        return;
      }
    } else {
      typingEl.textContent = phrase.substring(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
    }
    typingTimeout = setTimeout(typeLoop, isDeleting ? 50 : 90);
  }

  typeLoop();

  // ─── SMOOTH ANCHOR SCROLL ────────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ─── COUNTER ANIMATION (Stats) ──────────────────────────────
  const counters = document.querySelectorAll('.counter');

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(counter => counterObserver.observe(counter));

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const duration = 1200;
    const stepTime = 16;
    const steps = Math.floor(duration / stepTime);
    let current = 0;
    const increment = target / steps;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        el.textContent = target;
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(current);
      }
    }, stepTime);
  }

  // ─── CONTACT FORM MOCK SUBMIT ───────────────────────────────
  const contactForm = document.getElementById('contactForm');
  contactForm?.addEventListener('submit', function (e) {
    e.preventDefault();
    const btn = this.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = '✓ MESSAGE SENT';
    btn.style.background = 'var(--accent-green)';
    btn.style.color = 'var(--bg-primary)';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = '';
      btn.style.color = '';
      btn.disabled = false;
      contactForm.reset();
    }, 3000);
  });

  // ─── SKILL PILL HOVER GLOW ───────────────────────────────────
  document.querySelectorAll('.skill-pill').forEach(pill => {
    pill.addEventListener('mouseenter', function () {
      this.style.setProperty('--pill-glow', '1');
    });
    pill.addEventListener('mouseleave', function () {
      this.style.removeProperty('--pill-glow');
    });
  });

})();
