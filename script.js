'use strict';

/* ─────────────────────────────────────────────
   1. NAVBAR — Scroll shadow & active link
─────────────────────────────────────────────── */
(function initNavbar() {
  const nav    = document.getElementById('siteNav');
  const secs   = document.querySelectorAll('section[id]');
  const nlinks = document.querySelectorAll('.nav-link');

  /* Scroll shadow */
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  /* Highlight active section link */
  window.addEventListener('scroll', () => {
    const y = window.scrollY + 100;
    secs.forEach(s => {
      if (y >= s.offsetTop && y < s.offsetTop + s.offsetHeight) {
        nlinks.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${s.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { passive: true });
})();


/* ─────────────────────────────────────────────
   2. HAMBURGER — Mobile menu toggle
─────────────────────────────────────────────── */
(function initHamburger() {
  const ham = document.getElementById('ham');
  const mob = document.getElementById('mobMenu');
  if (!ham || !mob) return;

  ham.addEventListener('click', () => {
    const open = ham.classList.toggle('open');
    mob.classList.toggle('open', open);
    ham.setAttribute('aria-expanded', open);
    mob.setAttribute('aria-hidden', !open);
  });

  /* Close on any link click */
  mob.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      ham.classList.remove('open');
      mob.classList.remove('open');
      ham.setAttribute('aria-expanded', 'false');
      mob.setAttribute('aria-hidden', 'true');
    });
  });
})();


/* ─────────────────────────────────────────────
   3. SMOOTH SCROLL — Offset for fixed navbar
─────────────────────────────────────────────── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 70; /* navbar height */
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();


/* ─────────────────────────────────────────────
   4. SCROLL REVEAL — IntersectionObserver
─────────────────────────────────────────────── */
(function initScrollReveal() {
  const obs = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
})();


/* ─────────────────────────────────────────────
   5. ANIMATED COUNTERS — Impact band
─────────────────────────────────────────────── */
(function initCounters() {
  const nums = document.querySelectorAll('.istat-n[data-t]');
  const band = document.querySelector('.impact-band');
  if (!band || !nums.length) return;

  let counted = false;

  const cObs = new IntersectionObserver(
    entries => {
      if (!entries[0].isIntersecting || counted) return;
      counted = true;

      nums.forEach((el, i) => {
        const target   = +el.dataset.t;
        const duration = 1800;
        const start    = performance.now();

        function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

        function step(now) {
          const progress = Math.min((now - start) / duration, 1);
          el.textContent = Math.round(easeOutCubic(progress) * target)
            .toLocaleString('en-IN');
          if (progress < 1) requestAnimationFrame(step);
        }

        setTimeout(() => requestAnimationFrame(step), i * 120);
      });
    },
    { threshold: 0.4 }
  );

  cObs.observe(band);
})();


/* ─────────────────────────────────────────────
   6. DONATE TIER BUTTONS
─────────────────────────────────────────────── */
(function initDonationTiers() {
  const tiers = document.querySelectorAll('.tier');
  tiers.forEach(btn => {
    btn.addEventListener('click', () => {
      tiers.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
})();


/* ─────────────────────────────────────────────
   7. CONTACT FORM — Validation & pseudo-submit
─────────────────────────────────────────────── */
(function initContactForm() {
  const submitBtn = document.getElementById('cSubmit');
  const msgEl     = document.getElementById('formMsg');
  if (!submitBtn) return;

  submitBtn.addEventListener('click', () => {
    const name  = document.getElementById('c-name')?.value.trim();
    const email = document.getElementById('c-email')?.value.trim();
    const msg   = document.getElementById('c-msg')?.value.trim();

    /* Reset message */
    msgEl.className = 'form-msg';
    msgEl.textContent = '';

    /* Validation */
    if (!name || !email || !msg) {
      msgEl.textContent = 'Please fill in your name, email, and message.';
      msgEl.className = 'form-msg err';
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      msgEl.textContent = 'Please enter a valid email address.';
      msgEl.className = 'form-msg err';
      return;
    }

    /* Simulate send */
    submitBtn.textContent = 'Sending…';
    submitBtn.disabled = true;

    setTimeout(() => {
      msgEl.textContent = `Thank you, ${name}. We will be in touch soon.`;
      msgEl.className = 'form-msg ok';
      submitBtn.textContent = 'Send Message';
      submitBtn.disabled = false;

      /* Clear fields */
      ['c-name', 'c-email', 'c-interest', 'c-msg'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });

      /* Auto-clear success message */
      setTimeout(() => { msgEl.textContent = ''; }, 6000);
    }, 1500);
  });
})();