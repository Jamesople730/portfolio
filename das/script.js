/* ============================================================
   ALEX RIVERA — PORTFOLIO  |  script.js
   ============================================================ */

/* ── 1. CANVAS BACKGROUND — animated grid + particles ────── */
(function initCanvas() {
  const canvas = document.getElementById('bg-canvas');
  const ctx    = canvas.getContext('2d');
  let W, H, particles = [], animId;

  const PARTICLE_COUNT  = 60;
  const GRID_SIZE       = 60;
  const ACCENT_COLOR    = '56, 189, 248';

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function createParticle() {
    return {
      x:    Math.random() * W,
      y:    Math.random() * H,
      vx:   (Math.random() - 0.5) * 0.3,
      vy:   (Math.random() - 0.5) * 0.3,
      r:    Math.random() * 1.5 + 0.5,
      life: Math.random(),
      speed: Math.random() * 0.003 + 0.001,
    };
  }

  function initParticles() {
    particles = Array.from({ length: PARTICLE_COUNT }, createParticle);
  }

  function drawGrid() {
    ctx.strokeStyle = `rgba(${ACCENT_COLOR}, 0.04)`;
    ctx.lineWidth   = 1;
    for (let x = 0; x < W; x += GRID_SIZE) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y < H; y += GRID_SIZE) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
  }

  function drawParticles() {
    particles.forEach(p => {
      p.life += p.speed;
      if (p.life > 1) p.life = 0;

      const alpha = Math.sin(p.life * Math.PI) * 0.6;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${ACCENT_COLOR}, ${alpha})`;
      ctx.fill();

      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
    });
  }

  function drawConnections() {
    const maxDist = 120;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx   = particles[i].x - particles[j].x;
        const dy   = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.12;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(${ACCENT_COLOR}, ${alpha})`;
          ctx.lineWidth   = 1;
          ctx.stroke();
        }
      }
    }
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    drawGrid();
    drawConnections();
    drawParticles();
    animId = requestAnimationFrame(loop);
  }

  resize();
  initParticles();
  loop();

  window.addEventListener('resize', () => {
    resize();
    initParticles();
  });
})();


/* ── 2. NAVBAR — scroll & active link ────────────────────── */
(function initNav() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');
  const links     = navLinks.querySelectorAll('.nav-link');

  // Sticky styling on scroll
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive: true });

  // Hamburger toggle
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close menu on link click (mobile)
  navLinks.addEventListener('click', e => {
    if (e.target.matches('a')) {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    }
  });

  // Active link on scroll
  const sections = document.querySelectorAll('section[id]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const match = navLinks.querySelector(`[href="#${entry.target.id}"]`);
        if (match) match.classList.add('active');
      }
    });
  }, { threshold: 0.35 });

  sections.forEach(s => observer.observe(s));
})();


/* ── 3. TYPING EFFECT ────────────────────────────────────── */
(function initTyping() {
  const el    = document.getElementById('typed-text');
  const words = [
    'web experiences.',
    'responsive UIs.',
    'clinic systems.',
    'clean frontends.',
    'user-friendly apps.',
  ];
  let wi = 0, ci = 0, deleting = false;
  const TYPING_SPEED   = 75;
  const DELETING_SPEED = 40;
  const PAUSE_END      = 1800;
  const PAUSE_START    = 400;

  function type() {
    const word    = words[wi];
    const display = deleting ? word.slice(0, ci--) : word.slice(0, ci++);
    el.textContent = display;

    if (!deleting && ci > word.length) {
      deleting = true;
      return setTimeout(type, PAUSE_END);
    }
    if (deleting && ci < 0) {
      deleting = false;
      wi = (wi + 1) % words.length;
      ci = 0;
      return setTimeout(type, PAUSE_START);
    }
    setTimeout(type, deleting ? DELETING_SPEED : TYPING_SPEED);
  }

  setTimeout(type, 800);
})();


/* ── 4. SCROLL REVEAL ────────────────────────────────────── */
(function initReveal() {
  const items = document.querySelectorAll('.reveal');
  const obs   = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  items.forEach(el => obs.observe(el));
})();


/* ── 5. SKILL BARS ANIMATION ─────────────────────────────── */
(function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar');
  const obs  = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        bar.style.width = bar.dataset.pct + '%';
        obs.unobserve(bar);
      }
    });
  }, { threshold: 0.5 });

  bars.forEach(bar => obs.observe(bar));
})();


/* ── 6. CONTACT FORM ─────────────────────────────────────── */
(function initForm() {
  const form    = document.getElementById('contact-form');
  const btn     = document.getElementById('submit-btn');
  const success = document.getElementById('form-success');

  if (!form) return;

  form.addEventListener('submit', async e => {
    e.preventDefault();

    // Simple validation
    const inputs = form.querySelectorAll('[required]');
    let valid = true;
    inputs.forEach(input => {
      if (!input.value.trim()) {
        valid = false;
        input.style.borderColor = '#f87171';
        input.addEventListener('input', () => {
          input.style.borderColor = '';
        }, { once: true });
      }
    });
    if (!valid) return;

    // Simulate send
    btn.classList.add('loading');
    btn.disabled = true;

    await new Promise(r => setTimeout(r, 1800));

    btn.classList.remove('loading');
    btn.disabled = false;
    success.classList.add('show');
    form.reset();

    setTimeout(() => success.classList.remove('show'), 5000);
  });
})();


/* ── 7. SMOOTH SCROLL for anchor links ───────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const navH = parseInt(getComputedStyle(document.documentElement)
      .getPropertyValue('--nav-h'));
    const top = target.getBoundingClientRect().top + window.scrollY - navH;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});


/* ── 8. CURSOR GLOW (subtle mouse-follow highlight) ──────── */
(function initCursorGlow() {
  if (window.matchMedia('(hover: none)').matches) return; // skip on touch

  const glow = document.createElement('div');
  Object.assign(glow.style, {
    position:      'fixed',
    width:         '400px',
    height:        '400px',
    borderRadius:  '50%',
    background:    'radial-gradient(circle, rgba(56,189,248,0.05) 0%, transparent 65%)',
    pointerEvents: 'none',
    zIndex:        '0',
    transform:     'translate(-50%, -50%)',
    transition:    'opacity 0.5s',
    top:           '-200px',
    left:          '-200px',
  });
  document.body.appendChild(glow);

  let tx = -200, ty = -200, cx = -200, cy = -200;
  window.addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; });

  (function animate() {
    cx += (tx - cx) * 0.08;
    cy += (ty - cy) * 0.08;
    glow.style.left = cx + 'px';
    glow.style.top  = cy + 'px';
    requestAnimationFrame(animate);
  })();
})();


/* ── 9. STAT COUNTER ANIMATION ───────────────────────────── */
(function initCounters() {
  const stats = document.querySelectorAll('.stat-num');
  const obs   = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el      = entry.target;
      const target  = parseInt(el.textContent);
      const suffix  = el.textContent.replace(/[0-9]/g, '');
      const dur     = 1200;
      const start   = performance.now();

      function tick(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / dur, 1);
        const ease     = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(ease * target) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      obs.unobserve(el);
    });
  }, { threshold: 0.8 });

  stats.forEach(el => obs.observe(el));
})();
