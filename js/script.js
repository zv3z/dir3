/* ═══════════════════════════════════════════════════════════════
   CyberSentry — JavaScript
   Matrix BG · Typewriter · Counter · Scroll Animations
═══════════════════════════════════════════════════════════════ */

'use strict';

/* ── Matrix Rain ── */
(function initMatrix() {
  const canvas = document.getElementById('matrix-bg');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const chars = '0123456789ABCDEF<>{}[]()=/\\|@#$%^&*アイウエオカキクケコサシスセソ';
  let cols, drops;

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
    cols  = Math.floor(canvas.width / 16);
    drops = Array(cols).fill(1);
  }

  function draw() {
    ctx.fillStyle = 'rgba(8,13,18,0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#00ff88';
    ctx.font = '13px Fira Code, monospace';
    drops.forEach((y, i) => {
      const ch = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(ch, i * 16, y * 16);
      if (y * 16 > canvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    });
  }

  resize();
  window.addEventListener('resize', resize);
  setInterval(draw, 45);
})();

/* ── Navbar scroll ── */
(function initNavbar() {
  const nav = document.getElementById('navbar');
  const btn = document.getElementById('navToggle');
  const links = document.querySelector('.nav-links');
  if (!nav) return;

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
    const scrollBtn = document.getElementById('scrollTop');
    if (scrollBtn) scrollBtn.classList.toggle('visible', window.scrollY > 400);
  });

  if (btn) btn.addEventListener('click', () => links.classList.toggle('open'));

  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => links.classList.remove('open'));
  });
})();

/* ── Scroll Top ── */
const scrollTopBtn = document.getElementById('scrollTop');
if (scrollTopBtn) {
  scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ── Typewriter Terminal ── */
(function initTypewriter() {
  const lines = [
    '$ sudo ./cybersentry --target 192.168.1.0/24 --mode full',
    '> [+] Initializing 25 security tools...',
    '> [✓] Scan complete: 247 vulnerabilities found in 94 seconds'
  ];
  const ids = ['termLine1', 'termLine2', 'termLine3'];
  let lineIdx = 0, charIdx = 0;

  function typeNext() {
    if (lineIdx >= lines.length) return;
    const el = document.getElementById(ids[lineIdx]);
    if (!el) return;
    const line = lines[lineIdx];

    if (charIdx < line.length) {
      el.textContent += line[charIdx++];
      setTimeout(typeNext, charIdx < 3 ? 80 : 28);
    } else {
      lineIdx++; charIdx = 0;
      setTimeout(typeNext, 500);
    }
  }
  setTimeout(typeNext, 800);
})();

/* ── Counter Animation ── */
function animateCounter(el, target) {
  const duration = 2000;
  const start = performance.now();
  const update = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

/* ── Intersection Observer for animations ── */
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;

    // Fade-in
    if (el.classList.contains('fade-in')) {
      el.classList.add('visible');
    }

    // Counter
    if (el.classList.contains('stat-num')) {
      const target = parseInt(el.dataset.target, 10);
      animateCounter(el, target);
      io.unobserve(el);
    }

    // Threat bars & vertical bars — triggered by visibility
  });
}, { threshold: 0.15 });

// Observe stat numbers
document.querySelectorAll('.stat-num[data-target]').forEach(el => io.observe(el));

// Observe fade-in elements
document.querySelectorAll('.section, .intro-card, .objective-item, .pipe-step, .result-chart-card, .gap-card, .appendix-card, .ref-item').forEach(el => {
  el.classList.add('fade-in');
  io.observe(el);
});

/* ── Active nav link on scroll ── */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  function onScroll() {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    navLinks.forEach(a => {
      a.style.color = '';
      if (a.getAttribute('href') === `#${current}`) {
        a.style.color = 'var(--green)';
      }
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
})();

/* ── Smooth reveal for pipeline steps ── */
(function initPipeline() {
  const steps = document.querySelectorAll('.pipe-step');
  const pipeIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        steps.forEach((s, i) => {
          setTimeout(() => s.classList.add('active'), i * 200);
        });
        pipeIO.disconnect();
      }
    });
  }, { threshold: 0.2 });

  const pipeline = document.querySelector('.pipeline');
  if (pipeline) pipeIO.observe(pipeline);
})();

/* ── Tool tag hover glow ── */
document.querySelectorAll('.tool-tag').forEach(tag => {
  tag.addEventListener('mouseenter', () => {
    tag.style.boxShadow = '0 0 12px rgba(0,153,255,0.4)';
  });
  tag.addEventListener('mouseleave', () => {
    tag.style.boxShadow = '';
  });
});

/* ── Orbit items tooltip on mobile ── */
document.querySelectorAll('.orbit-item').forEach(item => {
  item.addEventListener('click', function() {
    const span = this.querySelector('span');
    if (span) {
      span.style.display = span.style.display === 'block' ? '' : 'block';
    }
  });
});

/* ── Donut chart animation ── */
(function initDonut() {
  const segs = document.querySelectorAll('.donut-seg');
  const donutIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        segs.forEach((seg, i) => {
          seg.style.transition = `stroke-dashoffset 1s ease ${i * 0.2}s`;
        });
        donutIO.disconnect();
      }
    });
  }, { threshold: 0.3 });

  const donut = document.querySelector('.donut-chart');
  if (donut) donutIO.observe(donut);
})();

/* ── Glitch effect on hero title ── */
(function initGlitch() {
  const hero = document.querySelector('.cyber-glow');
  if (!hero) return;
  setInterval(() => {
    const r = Math.random();
    if (r < 0.03) {
      hero.style.textShadow = `2px 0 #ff2d2d, -2px 0 #0099ff, 0 0 30px rgba(0,255,136,0.8)`;
      setTimeout(() => {
        hero.style.textShadow = '';
      }, 80);
    }
  }, 200);
})();

/* ── Parallax subtle effect ── */
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const heroContent = document.querySelector('.hero-content');
  const heroVisual = document.querySelector('.hero-visual');
  if (heroContent && scrollY < window.innerHeight) {
    heroContent.style.transform = `translateY(${scrollY * 0.08}px)`;
  }
  if (heroVisual && scrollY < window.innerHeight) {
    heroVisual.style.transform = `translateY(${scrollY * 0.05}px)`;
  }
}, { passive: true });

console.log('%c🛡️ CyberSentry — Loaded Successfully', 'color:#00ff88;font-size:14px;font-weight:bold;background:#080d12;padding:8px 16px;border-radius:6px;border:1px solid #00ff88;');
console.log('%c⚠️  Educational Purpose Only', 'color:#ffd700;font-size:11px;');
