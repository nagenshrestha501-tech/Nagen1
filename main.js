/* =========================================================
   NAGEN SHRESTHA — PORTFOLIO
   Vanilla JS: loader, cursor, particles, scroll reveal,
   project/gallery rendering, filters, counters, form.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------- LOADER ---------------- */
  (function initLoader() {
    const loader = document.getElementById('loader');
    const fill = document.getElementById('loaderFill');
    let progress = 0;
    const timer = setInterval(() => {
      progress += Math.random() * 22;
      if (progress >= 100) {
        progress = 100;
        clearInterval(timer);
        setTimeout(() => loader.classList.add('is-done'), 250);
      }
      fill.style.width = progress + '%';
    }, 120);
  })();

  /* ---------------- SCROLL PROGRESS / PLAYHEAD ---------------- */
  const scrollProgress = document.getElementById('scrollProgress');
  const playhead = document.getElementById('playhead');
  function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = pct + '%';
    playhead.style.left = pct + '%';
  }
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  /* ---------------- NAVBAR SCROLL STATE ---------------- */
  const navbar = document.getElementById('navbar');
  function updateNavbar() {
    navbar.classList.toggle('is-scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar();

  /* ---------------- MOBILE MENU ---------------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navToggle.addEventListener('click', () => {
    const isOpen = navbar.classList.toggle('menu-open');
    navToggle.classList.toggle('is-open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navbar.classList.remove('menu-open');
    navToggle.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  }));

  /* ---------------- CUSTOM CURSOR ---------------- */
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  const supportsHover = window.matchMedia('(hover: hover)').matches;

  if (supportsHover) {
    let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;
    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX; mouseY = e.clientY;
      cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
    });
    function animateRing() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      cursorRing.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      requestAnimationFrame(animateRing);
    }
    animateRing();

    const hoverTargets = 'a, button, .project-card, .service-card, .software-card, .masonry-item, input, textarea';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(hoverTargets)) cursorRing.classList.add('is-hover');
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(hoverTargets)) cursorRing.classList.remove('is-hover');
    });
  }

  /* ---------------- HERO PARTICLE CANVAS ---------------- */
  (function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');
    const hero = document.querySelector('.hero');
    let particles = [];
    let w, h;

    function resize() {
      w = canvas.width = hero.offsetWidth;
      h = canvas.height = hero.offsetHeight;
      const count = Math.min(70, Math.floor((w * h) / 18000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.6 + 0.4,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        alpha: Math.random() * 0.5 + 0.15,
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${p.alpha})`;
        ctx.fill();
      });
      requestAnimationFrame(draw);
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
      resize();
      draw();
      window.addEventListener('resize', resize);
    }
  })();

  /* ---------------- SCROLL REVEAL (IntersectionObserver) ---------------- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.getAttribute('data-delay') || 0;
        setTimeout(() => entry.target.classList.add('is-visible'), Number(delay));
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------------- PROJECT DATA + RENDER ---------------- */
  const projects = [
    { title: 'Midnight City Reel', category: 'video', label: 'Video Editing', img: 'https://picsum.photos/seed/project-video1/700/900' },
    { title: 'Brand Launch Film', category: 'video', label: 'Video Editing', img: 'https://picsum.photos/seed/project-video2/700/900' },
    { title: 'Portrait Series 01', category: 'photo', label: 'Photo Editing', img: 'https://picsum.photos/seed/project-photo1/700/900' },
    { title: 'Golden Hour Edit', category: 'photo', label: 'Photo Editing', img: 'https://picsum.photos/seed/project-photo2/700/900' },
    { title: 'Festival Poster Set', category: 'graphic', label: 'Graphic Design', img: 'https://picsum.photos/seed/project-graphic1/700/900' },
    { title: 'Streetwear Identity', category: 'graphic', label: 'Graphic Design', img: 'image/street.jpeg' },
    { title: 'Neon Dreams — AI Art', category: 'ai', label: 'AI Projects', img: 'https://picsum.photos/seed/project-ai1/700/900' },
    { title: 'Synthetic Landscapes', category: 'ai', label: 'AI Projects', img: 'https://picsum.photos/seed/project-ai2/700/900' },
    { title: 'Product Motion Cut', category: 'video', label: 'Video Editing', img: 'https://picsum.photos/seed/project-video3/700/900' },
  ];

  const projectGrid = document.getElementById('projectGrid');
  projectGrid.innerHTML = projects.map((p, i) => `
    <article class="project-card reveal" data-reveal="scale" data-delay="${(i % 3) * 100}" data-category="${p.category}">
      <img class="project-thumb" src="${p.img}" alt="${p.title} — ${p.label} project thumbnail" loading="lazy" width="700" height="900" />
      <div class="project-overlay">
        <span class="project-cat">${p.label}</span>
        <h3 class="project-title">${p.title}</h3>
        <a href="#" class="project-view">
          View Project
          <svg viewBox="0 0 24 24" fill="none"><path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </a>
      </div>
    </article>
  `).join('');

  // Re-observe freshly injected reveal elements
  document.querySelectorAll('#projectGrid .reveal').forEach(el => revealObserver.observe(el));

  /* ---------------- PROJECT FILTERING ---------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => { b.classList.remove('is-active'); b.setAttribute('aria-selected', 'false'); });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');

      const filter = btn.getAttribute('data-filter');
      document.querySelectorAll('.project-card').forEach(card => {
        const match = filter === 'all' || card.getAttribute('data-category') === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  /* ---------------- GALLERY (masonry) DATA + RENDER ---------------- */
  const galleryItems = [
    { tag: 'PHOTO', seed: 'gallery-photo1', h: 380 },
    { tag: 'PHOTO', seed: 'gallery-photo2', h: 460 },
    { tag: 'PHOTO', seed: 'gallery-photo3', h: 520 },
    { tag: 'PHOTO', seed: 'gallery-photo4', h: 300 },
    { tag: 'PHOTO', seed: 'gallery-photo5', h: 400 },
    { tag: 'PHOTO', seed: 'gallery-photo6', h: 340 },
    { tag: 'PHOTO', seed: 'gallery-photo7', h: 480 },
    { tag: 'PHOTO', seed: 'gallery-photo8', h: 360 },
    { tag: 'PHOTO', seed: 'gallery-photo9', h: 440 },
    { tag: 'PHOTO', seed: 'gallery-photo10', h: 320 },
    { tag: 'PHOTO', seed: 'gallery-photo11', h: 500 },
    { tag: 'PHOTO', seed: 'gallery-photo12', h: 360 },
  ];

  const masonryGrid = document.getElementById('masonryGrid');
  masonryGrid.innerHTML = galleryItems.map((g, i) => `
    <div class="masonry-item reveal" data-reveal="fade-up" data-delay="${(i % 4) * 80}">
      <img src="https://picsum.photos/seed/${g.seed}/440/${g.h}" alt="${g.tag} sample from Nagen's portfolio" loading="lazy" width="440" height="${g.h}" />
      <div class="masonry-overlay"><span class="masonry-tag">${g.tag}</span></div>
    </div>
  `).join('');
  document.querySelectorAll('#masonryGrid .reveal').forEach(el => revealObserver.observe(el));

  /* ---------------- ANIMATED COUNTERS (About stats) ---------------- */
  const counters = document.querySelectorAll('.stat-num');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.getAttribute('data-count'));
      let current = 0;
      const duration = 1400;
      const start = performance.now();
      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        current = Math.floor(progress * target);
        el.textContent = current;
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target;
      }
      requestAnimationFrame(step);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObserver.observe(c));

  /* ---------------- ANIMATED SKILL BARS ---------------- */
  const skillRows = document.querySelectorAll('.skill-row');
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const row = entry.target;
      const pct = row.getAttribute('data-percent');
      row.querySelector('.skill-bar-fill').style.width = pct + '%';
      skillObserver.unobserve(row);
    });
  }, { threshold: 0.4 });
  skillRows.forEach(row => skillObserver.observe(row));

  /* ---------------- BACK TO TOP ---------------- */
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('is-visible', window.scrollY > 700);
  }, { passive: true });
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------------- CONTACT FORM (front-end only) ---------------- */
  const form = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const formBtnText = document.getElementById('formBtnText');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      formStatus.textContent = 'Please fill in the required fields.';
      return;
    }
    formBtnText.textContent = 'Sending...';
    setTimeout(() => {
      formBtnText.textContent = 'Send Message';
      formStatus.textContent = "Thanks! Your message has been noted — I'll reply soon.";
      form.reset();
    }, 900);
  });

});
