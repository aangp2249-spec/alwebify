/* =========================================================
   Alwebify — animasi
   Pustaka open source:
   - Motion (motion.dev)  : muncul saat di-scroll, parallax
   - anime.js (animejs.com): judul hero, kata berganti, garis proses, angka
   Jika pustaka gagal dimuat, semua konten tetap tampil.
   ========================================================= */
(function () {
  const root = document.documentElement;
  const M = window.Motion, A = window.anime;
  window.__animReady = true;
  if (!root.classList.contains('anim') || !M || !A) { root.classList.remove('anim'); startRotator(); return; }
  const { animate, inView, scroll } = M;
  const ease = [0.22, 1, 0.36, 1];

  /* ---- hero ---- */
  function heroIn() {
    A.remove('.hero h1 .w');
    A({ targets: '.hero h1 .w', translateY: ['110%', '0%'], duration: 1200, delay: A.stagger(70, { start: 150 }), easing: 'easeOutExpo' });
  }
  heroIn();
  A({ targets: '[data-hero]', opacity: [0, 1], translateY: [24, 0], duration: 1100, delay: A.stagger(120, { start: 650 }), easing: 'easeOutExpo' });
  document.addEventListener('hero:render', () => { heroIn(); startRotator(); });
  startRotator();

  /* tumpukan browser: tegak saat di-scroll */
  const stage = document.querySelector('.show-stage');
  if (stage) {
    animate(stage, { opacity: [0, 1], y: [80, 0] }, { duration: 1.4, delay: 0.8, easing: ease });
    scroll(animate(stage, { rotateX: [18, 0], scale: [0.94, 1] }, { easing: 'linear' }), { target: document.querySelector('.showcase'), offset: ['start end', 'center center'] });
    document.querySelectorAll('.float-card').forEach((c, i) => {
      animate(c, { opacity: [0, 1], scale: [0.8, 1] }, { duration: 0.9, delay: 1.4 + i * 0.2, easing: ease });
      scroll(animate(c, { y: [0, -60 - i * 30] }, { easing: 'linear' }), { target: document.querySelector('.showcase'), offset: ['start end', 'end start'] });
    });
  }
  /* dinding tema muncul dari bawah */
  const wall = document.querySelector('.wall');
  if (wall) animate(wall, { opacity: [0, 1], y: [80, 0] }, { duration: 1.4, delay: 0.9, easing: ease });

  /* kartu kaca: batang 3D tumbuh satu per satu, lalu "bernapas" pelan */
  const iso = document.querySelector('.iso-card');
  if (iso) {
    animate(iso, { opacity: [0, 1], scale: [0.9, 1] }, { duration: 1.2, delay: 1.2, easing: ease });
    A({ targets: '.iso .bar3', scaleY: [0, 1], duration: 1300, delay: A.stagger(110, { start: 1500 }), easing: 'easeOutElastic(1, .75)' });
    A({ targets: '.iso .bar3.hi', scaleY: [1, 1.08], duration: 1800, delay: 3200, direction: 'alternate', loop: true, easing: 'easeInOutSine' });
    scroll(animate(iso, { y: [0, -90] }, { easing: 'linear' }), { target: document.querySelector('.showcase'), offset: ['start end', 'end start'] });
  }
  /* aurora ikut bergeser saat scroll */
  document.querySelectorAll('.aurora').forEach(a => scroll(animate(a, { y: [0, 200] }, { easing: 'linear' })));

  /* ---- muncul saat terlihat ---- */
  function bindReveal(scope) {
    (scope || document).querySelectorAll('.rv:not([data-done])').forEach(el => {
      el.dataset.done = 1;
      inView(el, () => { animate(el, { opacity: 1, y: [32, 0] }, { duration: 0.9, easing: ease }); }, { margin: '0px 0px -10% 0px' });
    });
    (scope || document).querySelectorAll('.rv-s:not([data-done])').forEach(el => {
      el.dataset.done = 1;
      inView(el, () => {
        [...el.children].forEach((c, i) => animate(c, { opacity: 1, y: [28, 0] }, { duration: 0.8, delay: i * 0.08, easing: ease }));
      }, { margin: '0px 0px -10% 0px' });
    });
  }
  bindReveal();
  document.addEventListener('gallery:render', () => {
    document.querySelectorAll('#gallery .gitem').forEach((c, i) => animate(c, { opacity: [0, 1], y: [24, 0] }, { duration: 0.6, delay: Math.min(i, 9) * 0.05, easing: ease }));
  });

  /* ---- garis proses digambar ---- */
  const path = document.querySelector('#stepsPath');
  if (path) {
    const len = path.getTotalLength ? path.getTotalLength() : 1000;
    path.style.strokeDasharray = len; path.style.strokeDashoffset = len;
    inView('.steps', () => {
      A({ targets: path, strokeDashoffset: [len, 0], duration: 1800, easing: 'easeInOutQuart' });
      A({ targets: '.step .num', scale: [0.6, 1], opacity: [0, 1], duration: 900, delay: A.stagger(380), easing: 'easeOutBack' });
    });
  }

  /* ---- batang mini ---- */
  document.querySelectorAll('.mini-bars').forEach(b => inView(b, () => {
    A({ targets: b.children, scaleY: [0, 1], duration: 1000, delay: A.stagger(60), easing: 'easeOutElastic(1, .7)' });
  }));

  /* ---- grafik: digambar saat terlihat ---- */
  const chart = document.querySelector('#chart');
  if (chart && window.__drawChart) inView(chart, () => { window.__drawChart(true); });

  /* ---- tombol magnet ---- */
  if (matchMedia('(hover:hover)').matches) {
    document.querySelectorAll('.btn.brand, .btn.wa-btn').forEach(b => {
      b.addEventListener('pointermove', e => {
        const r = b.getBoundingClientRect();
        animate(b, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.35 }, { duration: 0.3 });
      });
      b.addEventListener('pointerleave', () => animate(b, { x: 0, y: 0 }, { duration: 0.6, easing: ease }));
    });
  }

  /* ---- judul besar footer ---- */
  const bw = document.querySelector('.big-word');
  if (bw) scroll(animate(bw, { letterSpacing: ['0em', '-0.07em'], opacity: [0.3, 1] }, { easing: 'linear' }), { target: bw, offset: ['start end', 'end end'] });

  /* ---- kata berganti di hero ---- */
  var rotTimer;
  function startRotator() {
    clearInterval(rotTimer);
    const rot = document.querySelector('.rotator'); if (!rot) return;
    const words = [...rot.children]; let i = 0;
    words.forEach((w, j) => { w.style.opacity = j ? 0 : 1; w.style.transform = 'none'; });
    if (!window.anime || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    rotTimer = setInterval(() => {
      const cur = words[i], next = words[(i = (i + 1) % words.length)];
      anime({ targets: cur, translateY: ['0%', '-100%'], opacity: [1, 0], duration: 700, easing: 'easeInExpo' });
      anime({ targets: next, translateY: ['100%', '0%'], opacity: [0, 1], duration: 900, delay: 350, easing: 'easeOutExpo' });
    }, 2600);
  }
  window.__startRotator = startRotator;
})();
