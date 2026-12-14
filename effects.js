// Efectos: intro con fundido del nombre, brasas en canvas, apariciones al hacer scroll y menú.
(function () {
  'use strict';
  const root = document.documentElement;
  const reduced = root.classList.contains('reduced-motion');

  // ---------- Intro: el nombre aparece sobre una franja oscura ----------
  function startIntro() {
    const intro = document.getElementById('intro');
    if (!intro) return;
    if (reduced || root.classList.contains('intro-vista')) {
      intro.hidden = true;
      return;
    }
    let closed = false;
    function close() {
      if (closed) return;
      closed = true;
      try { sessionStorage.setItem('introVista', '1'); } catch (err) {}
      intro.classList.add('leaving');
      setTimeout(() => { intro.hidden = true; }, 1000);
      document.removeEventListener('keydown', close);
    }
    intro.addEventListener('click', close);
    document.addEventListener('keydown', close);
    setTimeout(close, 4200);
  }

  // ---------- Brasas ----------
  function startEmbers(canvas) {
    if (!canvas || reduced) { if (canvas) canvas.hidden = true; return; }
    const ctx = canvas.getContext('2d');
    let w, h, dpr;
    const COUNT = window.innerWidth < 700 ? 34 : 60;
    const embers = [];

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.width = Math.floor(window.innerWidth * dpr);
      h = canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
    }
    function spawn(e, initial) {
      e.x = Math.random() * w;
      e.y = initial ? Math.random() * h : h + 10 * dpr;
      e.r = (Math.random() * 1.8 + 0.6) * dpr;
      e.vy = (Math.random() * 0.5 + 0.25) * dpr;
      e.drift = Math.random() * Math.PI * 2;
      e.life = Math.random() * 0.6 + 0.4;
      e.flicker = Math.random() * 0.05 + 0.02;
      return e;
    }
    resize();
    for (let i = 0; i < COUNT; i++) embers.push(spawn({}, true));
    window.addEventListener('resize', resize);

    let running = true;
    document.addEventListener('visibilitychange', () => {
      running = !document.hidden;
      if (running) requestAnimationFrame(frame);
    });

    function frame(t) {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      for (const e of embers) {
        e.y -= e.vy;
        e.drift += 0.01;
        e.x += Math.sin(e.drift) * 0.35 * dpr;
        const alpha = Math.max(0, (e.y / h) * e.life * (0.75 + Math.sin(t * e.flicker) * 0.25));
        if (e.y < -10 * dpr) spawn(e, false);
        const g = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.r * 4);
        g.addColorStop(0, `rgba(255, 214, 140, ${alpha})`);
        g.addColorStop(0.35, `rgba(245, 158, 11, ${alpha * 0.6})`);
        g.addColorStop(1, 'rgba(245, 158, 11, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r * 4, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  // ---------- Apariciones ----------
  function revealOnScroll() {
    const targets = document.querySelectorAll('.section');
    if (reduced || !('IntersectionObserver' in window)) {
      targets.forEach((s) => s.classList.add('visible'));
      return;
    }
    root.classList.add('fx');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('visible');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    targets.forEach((s) => io.observe(s));
  }

  // ---------- Menú: sección activa y versión móvil ----------
  function setupMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const menu = document.getElementById('menu');
    if (toggle && menu) {
      const setOpen = (open) => {
        menu.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.querySelector('.sr-only').textContent = open ? 'Cerrar menú' : 'Abrir menú';
      };
      toggle.addEventListener('click', () => setOpen(!menu.classList.contains('open')));
      menu.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
    }
    if (!('IntersectionObserver' in window)) return;
    const links = new Map([...document.querySelectorAll('.menu a[href^="#"]')].map((a) => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.classList.remove('active'));
        const a = links.get(en.target.id);
        if (a) a.classList.add('active');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main .section').forEach((s) => io.observe(s));
  }

  startIntro();
  startEmbers(document.getElementById('brasas'));
  revealOnScroll();
  setupMenu();
})();
