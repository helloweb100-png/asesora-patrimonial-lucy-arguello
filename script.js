/* =========================================================
   Lucy Argüello · Asesora patrimonial — «El plano vivo»
   JS propio + anime.js 3.2.2 opcional (la página funciona sin él)
   ========================================================= */
(function () {
  'use strict';

  /* ---------- Única definición del número de WhatsApp ---------- */
  const WHATSAPP_NUMERO = "524771211951";

  const MODELOS = [
    { nombre: 'Maritsa', largo: 'Maritsa', id: 'pf4vmKMyb7r', img: 'assets/img/modelo-maritsa.jpg', alt: 'Interior amueblado del modelo Maritsa: cocina, comedor redondo y salida al patio' },
    { nombre: 'Stella', largo: 'Stella', id: 'DrsZTChMEdf', img: 'assets/img/modelo-stella.jpg', alt: 'Sala y barra de madera del modelo Stella' },
    { nombre: 'Libia', largo: 'Libia · Opción A', id: 'CKP1nTUtfaZ', img: 'assets/img/modelo-libia.jpg', alt: 'Cocina, comedor y sala del modelo Libia Opción A' },
    { nombre: 'Bari', largo: 'Bari · Opción A', id: 'NnaayK2vfeP', img: 'assets/img/modelo-bari.jpg', alt: 'Sala y comedor del modelo Bari Opción A' }
  ];

  /* Modelos nuevos: se ven en galería de fotos (sin recorrido 360°) */
  const IMG_M = 'assets/img/modelos/';
  const NUEVOS = [
    { id: 'edirme', nombre: 'Edirme', img: IMG_M + 'edirme-07-sala-comedor.jpg', fotos: [
      ['edirme-01-recamara.jpg', 'Recámara con clóset de madera y cama con cabecera gris'],
      ['edirme-02-cocina-comedor.jpg', 'Cocina con barra y comedor con salida al patio'],
      ['edirme-03-cocina-comedor-2.jpg', 'Cocina y comedor desde otro ángulo, con vista al patio'],
      ['edirme-04-patio.jpg', 'Patio con jardín, lavadero y mesa con sillas'],
      ['edirme-05-bano.jpg', 'Baño con mueble de madera, lavabo de sobreponer y espejo'],
      ['edirme-06-regadera.jpg', 'Baño con regadera de cristal y muro de acabado tipo mármol'],
      ['edirme-07-sala-comedor.jpg', 'Sala y comedor con escalera y cocina al fondo'],
      ['edirme-08-fachada.jpg', 'Fachada de dos plantas con cochera de loseta negra'],
      ['edirme-09-cocina-sala.jpg', 'Cocina, sala y comedor con ventanal al patio']
    ] },
    { id: 'corlu', nombre: 'Corlu', img: IMG_M + 'corlu-06-patio.jpg', fotos: [
      ['corlu-01-cocina.jpg', 'Cocina con barra de granito y área de lavado al fondo'],
      ['corlu-02-lavado.jpg', 'Área de lavado interior con lavadora, secadora y gabinetes'],
      ['corlu-03-fachada.jpg', 'Fachada blanca de dos plantas con jardín y cochera'],
      ['corlu-04-sala-tv.jpg', 'Sala de TV con área de estudio y tragaluces'],
      ['corlu-05-closet.jpg', 'Recámara con clóset de madera'],
      ['corlu-06-patio.jpg', 'Patio con jardín, lavadero y mesa con sillas'],
      ['corlu-07-bano.jpg', 'Baño con mueble de madera, espejo y lavabo de sobreponer'],
      ['corlu-08-bano-regadera.jpg', 'Baño con regadera de cristal, espejo redondo y mueble flotante'],
      ['corlu-09-distribucion.jpg', 'Distribución del modelo Corlu: fachada, planta baja y planta alta']
    ] },
    { id: 'burgas', nombre: 'Burgas', img: IMG_M + 'burgas-07-patio-pergola.jpg', fotos: [
      ['burgas-01-fachada.jpg', 'Fachada de dos plantas con jardín y cochera'],
      ['burgas-02-cocina.jpg', 'Cocina y comedor con salida al patio'],
      ['burgas-03-patio.jpg', 'Patio con jardín, lavadero y mesa con sillas'],
      ['burgas-04-bano.jpg', 'Baño con mueble de madera, espejo y lavabo de sobreponer'],
      ['burgas-05-closet.jpg', 'Recámara con clóset de madera'],
      ['burgas-06-regadera.jpg', 'Baño con regadera de cristal'],
      ['burgas-07-patio-pergola.jpg', 'Patio con área de lavado, pérgola de madera, mesa con sillas y jardín'],
      ['burgas-08-fachada-2.jpg', 'Fachada de dos plantas con recubrimiento de piedra oscura y cochera de loseta negra']
    ] }
  ];
  // Orden de la tarjeta viva del hero: primero los nuevos, luego los de recorrido 360°
  const LIVE_LISTA = NUEVOS.map((m) => ({ nombre: m.nombre, img: m.img, gal: m.id }))
    .concat(MODELOS.map((m, i) => ({ nombre: m.nombre, img: m.img, tour: i })));

  const root = document.documentElement;
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = window.matchMedia('(hover: hover)').matches;
  const vh = () => window.innerHeight || document.documentElement.clientHeight;
  const vw = () => window.innerWidth || document.documentElement.clientWidth;
  const safe = (fn) => { try { fn(); } catch (e) { /* una función no debe romper al resto */ } };

  function waUrl(texto) {
    return 'https://wa.me/' + WHATSAPP_NUMERO + '?text=' + encodeURIComponent(texto || '');
  }

  /* ---------- WhatsApp: enlaces [data-wa] ---------- */
  const waOn = !!WHATSAPP_NUMERO;
  function setWa(el, msg) {
    if (!waOn) return;
    el.setAttribute('href', waUrl(msg));
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener');
  }
  if (!waOn) {
    root.classList.add('no-wa');
  } else {
    $$('[data-wa]').forEach((a) => setWa(a, a.getAttribute('data-wa-msg') || ''));
  }

  /* ---------- Anime.js disponible o no ---------- */
  const hasAnime = typeof window.anime === 'function';
  if (hasAnime) root.classList.add('anime-on'); else root.classList.add('no-anime');

  /* ---------- Cargador (≤ 2.4 s) ---------- */
  const loader = $('#loader');
  let loaderFinished = false;
  function finishLoader() {
    if (loaderFinished) return;
    loaderFinished = true;
    if (loader) { loader.classList.add('open'); setTimeout(() => loader.classList.add('done'), reduced ? 300 : 650); }
    setTimeout(() => document.dispatchEvent(new Event('loader:done')), reduced ? 200 : 450);
  }
  if (loader) {
    loader.classList.add('ctrl');
    const count = $('#loaderCount');
    const dur = reduced ? 600 : 1600;
    const t0 = performance.now();
    (function tick(now) {
      const p = clamp((now - t0) / dur, 0, 1);
      if (count) count.textContent = String(Math.round(p * 100)).padStart(3, '0');
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
    setTimeout(finishLoader, reduced ? 800 : 1700);
    setTimeout(() => { if (loader) loader.classList.add('done'); }, 2400); // seguro
  }

  /* ---------- Año ---------- */
  const yr = $('#year'); if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- Titulares por palabra (máscara) ---------- */
  function splitWords(el) {
    let idx = 0;
    const alreadyWrapped = el.querySelector('.w');
    if (alreadyWrapped) { $$('.w>span', el).forEach((s, i) => s.style.setProperty('--d', i)); return; }
    (function walk(node) {
      Array.from(node.childNodes).forEach((n) => {
        if (n.nodeType === 3) {
          const parts = n.textContent.split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach((p) => {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
            const w = document.createElement('span'); w.className = 'w';
            const s = document.createElement('span'); s.textContent = p; s.style.setProperty('--d', idx++);
            w.appendChild(s); frag.appendChild(w);
          });
          n.parentNode.replaceChild(frag, n);
        } else if (n.nodeType === 1) { walk(n); }
      });
    })(el);
  }
  $$('[data-split]').forEach((el) => safe(() => splitWords(el)));

  /* ---------- Reveal con respaldo por geometría ---------- */
  const revealEls = $$('.rv,.rv-left,.rv-scale,.hd[data-split],.mask').filter((e) => e.id !== 'h1');
  let pending = new Set(revealEls);
  function reveal(el) { el.classList.add('in'); pending.delete(el); if (io) io.unobserve(el); }
  let io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) reveal(e.target); });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach((el) => io.observe(el));
  }
  function geoReveal() {
    const h = vh();
    pending.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < h * 0.94 && r.bottom > 0) reveal(el);
    });
  }
  if (reduced) { revealEls.forEach(reveal); }
  setTimeout(geoReveal, 2000);
  setTimeout(geoReveal, 4000);
  setTimeout(() => root.classList.add('reveal-all'), 6000);

  /* ---------- Hero: entrada tras el cargador ---------- */
  const hero = $('#inicio');
  let heroStarted = false;
  function startHero() {
    if (heroStarted) return; heroStarted = true;
    if (hero) hero.classList.add('go');
    const h1 = $('#h1'); if (h1) h1.classList.add('in');
    $$('.hero [data-count]').forEach(runCount);
    startLive();
  }
  document.addEventListener('loader:done', startHero);
  setTimeout(startHero, 3200);

  /* ---------- Contadores ---------- */
  function runCount(el) {
    if (el._counted) return; el._counted = true;
    const to = parseFloat(el.getAttribute('data-count')) || 0;
    const pad = parseInt(el.getAttribute('data-pad') || '0', 10);
    const suf = el.getAttribute('data-suf') || '';
    const fmt = (v) => String(Math.round(v)).padStart(pad, '0') + suf;
    if (reduced) { el.textContent = fmt(to); return; }
    const t0 = performance.now(), dur = 1600;
    (function step(now) {
      const p = clamp((now - t0) / dur, 0, 1);
      const e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(to * e);
      if (p < 1) requestAnimationFrame(step); else el.textContent = fmt(to);
    })(t0);
  }
  if ('IntersectionObserver' in window) {
    const cio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { runCount(e.target); cio.unobserve(e.target); } }), { threshold: 0.4 });
    $$('.stats [data-count]').forEach((el) => cio.observe(el));
  }

  /* ---------- Wireframe isométrico con anime.js ---------- */
  if (hasAnime && !reduced) {
    safe(() => {
      anime({ targets: '.iso__lots path', strokeDashoffset: [100, 0], easing: 'easeInOutSine', duration: 2600, delay: anime.stagger(120), direction: 'alternate', loop: true, endDelay: 2000 });
      anime({ targets: '.iso__house path', strokeDashoffset: [100, 0], easing: 'easeInOutSine', duration: 2200, delay: anime.stagger(160, { start: 900 }), direction: 'alternate', loop: true, endDelay: 2400 });
    });
  }

  /* ---------- Partículas del hero (canvas) ---------- */
  safe(function particles() {
    const cv = $('#fx'); if (!cv || !hero) return;
    const ctx = cv.getContext('2d'); if (!ctx) return;
    let W = 0, H = 0, dpr = 1, parts = [], run = false, vis = true, mouse = { x: -999, y: -999 };
    function size() {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      const r = hero.getBoundingClientRect();
      W = r.width; H = r.height;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.floor(Math.min(80, W / 18));
      parts = [];
      for (let i = 0; i < n; i++) parts.push(make(true));
    }
    function make(any) {
      return { x: Math.random() * W, y: any ? Math.random() * H : H + 10, r: .6 + Math.random() * 1.6, vy: -(.08 + Math.random() * .27), ph: Math.random() * 6.28, sp: .4 + Math.random() * .8, a: .35 + Math.random() * .55 };
    }
    function frame(t) {
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      const s = t / 1000;
      for (const p of parts) {
        p.y += p.vy; p.x += Math.sin(s * p.sp + p.ph) * .25;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < 14400 && d2 > 1) { const d = Math.sqrt(d2), f = (120 - d) / 120 * 1.4; p.x += dx / d * f; p.y += dy / d * f; }
        if (p.y < -10) Object.assign(p, make(false), { x: Math.random() * W });
        const tw = .5 + .5 * Math.sin(s * 2 * p.sp + p.ph);
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283);
        ctx.fillStyle = 'rgba(242,165,21,' + (p.a * (.4 + tw * .6)).toFixed(3) + ')'; ctx.fill();
      }
      ctx.lineWidth = 1;
      for (let i = 0; i < parts.length; i++) {
        for (let j = i + 1; j < parts.length; j++) {
          const a = parts[i], b = parts[j], dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy;
          if (d2 < 12100) { const al = (1 - Math.sqrt(d2) / 110) * .18; ctx.strokeStyle = 'rgba(255,210,122,' + al.toFixed(3) + ')'; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
      }
      ctx.globalCompositeOperation = 'source-over';
    }
    function loop(t) { if (!run) return; frame(t); requestAnimationFrame(loop); }
    function start() { if (run || reduced) return; run = true; requestAnimationFrame(loop); }
    function stop() { run = false; }
    size();
    if (reduced) { frame(1500); } else { start(); }
    window.addEventListener('resize', () => { size(); if (reduced) frame(1500); });
    hero.addEventListener('pointermove', (e) => { const r = hero.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    hero.addEventListener('pointerleave', () => { mouse.x = mouse.y = -999; });
    if ('IntersectionObserver' in window) new IntersectionObserver((es) => { vis = es[0].isIntersecting; if (vis && !document.hidden) start(); else stop(); }).observe(hero);
    document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else if (vis) start(); });
  });

  /* ---------- Tarjeta viva de modelos (hero) ---------- */
  let liveStarted = false;
  function startLive() {
    if (liveStarted) return; liveStarted = true;
    const img = $('#liveImg'), img2 = $('#liveImg2'), box = $('.live__img'), nameEl = $('#liveName'), idx = $('#liveIdx'), btn = $('#liveBtn'), arc = $('#liveArc'), card = $('#live');
    if (!img || !img2 || !arc) return;
    let cur = 0, t0 = performance.now(), paused = false, acc = 0, last = t0;
    const DUR = 4500;
    function show(n) {
      cur = n; const m = LIVE_LISTA[n];
      img2.src = m.img; box.classList.add('swap');
      nameEl.textContent = m.nombre; idx.textContent = String(n + 1).padStart(2, '0');
      if (m.gal) {
        btn.removeAttribute('data-open-tour'); btn.setAttribute('data-open-gal', m.gal); btn.textContent = 'Ver fotos';
      } else {
        btn.removeAttribute('data-open-gal'); btn.setAttribute('data-open-tour', m.tour); btn.textContent = 'Ver recorrido';
      }
      setTimeout(() => { img.src = m.img; img.alt = (m.gal ? 'Modelo ' : 'Interior del modelo ') + m.nombre; box.classList.remove('swap'); }, 850);
    }
    if (card) { card.addEventListener('pointerenter', () => { paused = true; }); card.addEventListener('pointerleave', () => { paused = false; }); }
    if (reduced) return;
    (function loop(now) {
      const dt = now - last; last = now;
      if (!paused && !document.hidden) acc += dt;
      if (acc >= DUR) { acc = 0; show((cur + 1) % LIVE_LISTA.length); }
      arc.style.strokeDashoffset = String(100 - (acc / DUR) * 100);
      requestAnimationFrame(loop);
    })(t0);
  }

  /* ---------- Encabezado, progreso, menú, puntos ---------- */
  const hdr = $('#hdr'), bar = $('#progressBar'), burger = $('#burger'), menu = $('#menu');
  const dotLinks = $$('#dots a');
  const dotSections = dotLinks.map((a) => $(a.getAttribute('href')));
  let lastY = window.scrollY, lastT = performance.now(), vel = 0;
  function setMenu(open) {
    if (!burger || !menu) return;
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    menu.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (burger) {
    setMenu(false);
    burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
    $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); burger.focus(); } });
  }

  function updateHeader() {
    const y = window.scrollY, h = vh();
    const doc = document.documentElement;
    const total = doc.scrollHeight - h;
    if (bar) bar.style.transform = 'scaleX(' + (total > 0 ? clamp(y / total, 0, 1) : 0) + ')';
    if (hdr) {
      hdr.classList.toggle('light', y > (hero ? hero.offsetHeight - 80 : h));
      const goingDown = y > lastY + 4, goingUp = y < lastY - 4;
      if (goingDown && y > 300 && !(menu && menu.classList.contains('open'))) hdr.classList.add('hide');
      else if (goingUp || y < 300) hdr.classList.remove('hide');
    }
    const now = performance.now(), dt = Math.max(16, now - lastT);
    vel = vel * .8 + ((y - lastY) / dt) * .2;
    const st = $('#stripTrack'); if (st) st.style.setProperty('--sk', (reduced ? 0 : clamp(-vel * 3.2, -6, 6)).toFixed(2) + 'deg');
    lastY = y; lastT = now;
    // puntos de sección
    let active = 0;
    dotSections.forEach((s, i) => { if (s && s.getBoundingClientRect().top <= h * 0.45) active = i; });
    dotLinks.forEach((a, i) => a.classList.toggle('on', i === active));
    // WhatsApp flotante
    const wf = $('#waFloat');
    if (wf && waOn) { if (y > h * 0.7 && !wf.classList.contains('show')) showFloat(); }
  }
  let bubbleDone = false, loadTime = performance.now();
  function showFloat() {
    const wf = $('#waFloat'); if (!wf) return;
    wf.classList.add('show');
    if (bubbleDone) return; bubbleDone = true;
    const wait = Math.max(500, 6000 - (performance.now() - loadTime));
    setTimeout(() => {
      const b = $('#waBubble'); if (!b) return;
      b.classList.add('talk'); setTimeout(() => b.classList.remove('talk'), 7000);
    }, wait);
  }
  setTimeout(() => { if (waOn) showFloat(); }, 9000);

  /* ---------- Manifiesto: texto que se pinta con el scroll ---------- */
  const manSec = $('#manifiesto'), manTxt = $('[data-manifest]'), manCta = $('.manifest__cta');
  let manWords = [];
  safe(() => {
    if (!manTxt) return;
    (function walk(node) {
      Array.from(node.childNodes).forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((p) => {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
            const s = document.createElement('span'); s.className = 'mw'; s.textContent = p; frag.appendChild(s); manWords.push(s);
          });
          n.parentNode.replaceChild(frag, n);
        } else if (n.nodeType === 1) walk(n);
      });
    })(manTxt);
    if (reduced) manWords.forEach((w) => w.classList.add('on'));
  });
  function updateManifest() {
    if (!manSec || !manWords.length || reduced) return;
    const r = manSec.getBoundingClientRect();
    const p = clamp(-r.top / (r.height - vh()), 0, 1);
    const q = clamp((p - 0.04) / 0.78, 0, 1) * manWords.length;
    manWords.forEach((w, i) => w.classList.toggle('on', i < q));
    if (manCta) manCta.classList.toggle('on', p > 0.9 || r.bottom < vh() * 0.8);
  }

  /* ---------- Tracia desde arriba: la imagen se abre ---------- */
  const sky = $('#tracia'), skyMedia = $('#skyMedia'), skyTitle = $('.sky__title');
  const skyTags = $$('.sky .tag');
  function updateSky() {
    if (!sky || !skyMedia) return;
    const r = sky.getBoundingClientRect();
    const total = r.height - vh();
    if (total <= 0) return;
    const p = clamp(-r.top / total, 0, 1);
    const o0 = clamp(p / 0.55, 0, 1), o = 1 - Math.pow(1 - o0, 3);
    skyMedia.style.setProperty('--ix', (20 * (1 - o)).toFixed(2) + '%');
    skyMedia.style.setProperty('--iy', (16 * (1 - o)).toFixed(2) + '%');
    skyMedia.style.setProperty('--r', (40 * (1 - o)).toFixed(1) + 'px');
    skyMedia.style.setProperty('--is', (1.25 - .25 * o).toFixed(3));
    if (skyTitle) { skyTitle.style.setProperty('--to', clamp(1 - o0 / 0.45, 0, 1).toFixed(3)); skyTitle.style.setProperty('--tu', (o0 * 70).toFixed(1) + 'px'); }
    const th = [0.62, 0.75, 0.88];
    skyTags.forEach((t, i) => t.classList.toggle('on', p > th[i]));
  }

  /* ---------- Plano maestro: scrollytelling ---------- */
  const planoFrame = $('#planoFrame'), planoImg = $('#planoImg'), planoPing = $('#planoPing');
  const pSteps = $$('#planoSteps .pstep');
  let pActive = -1;
  function updatePlano() {
    if (!planoFrame || !pSteps.length) return;
    const mid = vh() * 0.5; let best = -1, bd = 1e9;
    pSteps.forEach((s, i) => { const r = s.getBoundingClientRect(); const c = (r.top + r.bottom) / 2; const d = Math.abs(c - mid); if (r.top < vh() && r.bottom > 0 && d < bd) { bd = d; best = i; } });
    if (best === pActive) return;
    pActive = best;
    pSteps.forEach((s, i) => s.classList.toggle('active', i === best));
    if (best < 0) return;
    const s = pSteps[best], x = s.dataset.x, y = s.dataset.y, z = s.dataset.s;
    planoFrame.style.setProperty('--ox', x + '%'); planoFrame.style.setProperty('--oy', y + '%'); planoFrame.style.setProperty('--zs', z);
    if (planoImg) { planoImg.style.setProperty('--ox', x + '%'); planoImg.style.setProperty('--oy', y + '%'); planoImg.style.setProperty('--zs', z); }
    if (planoPing) { planoPing.style.setProperty('--px', x + '%'); planoPing.style.setProperty('--py', y + '%'); planoPing.classList.toggle('on', best > 0); }
  }

  /* ---------- Riel horizontal de modelos ---------- */
  const railWrap = $('#railWrap'), railStage = $('#railStage'), rail = $('#rail');
  const cards = $$('.mcard'), railBar = $('#railBar'), railCount = $('#railCount'), ghost = $('#modGhost');
  let pinned = false, shift = 0;
  function wantPin() { return vw() >= 900 && !reduced && !!rail; }
  function setupRail() {
    if (!rail || !railWrap) return;
    const want = wantPin();
    if (want) {
      root.classList.add('rail-pin');
      const cw = cards[0] ? cards[0].getBoundingClientRect().width : 800;
      const pad = Math.max(24, (vw() - cw) / 2);
      rail.style.paddingLeft = pad + 'px'; rail.style.paddingRight = pad + 'px';
      shift = Math.max(0, rail.scrollWidth - vw());
      railWrap.style.height = (shift + vh() * 1.0) + 'px';
      pinned = true;
    } else {
      root.classList.remove('rail-pin');
      rail.style.paddingLeft = ''; rail.style.paddingRight = ''; rail.style.transform = '';
      railWrap.style.height = ''; pinned = false;
      cards.forEach((c) => c.classList.remove('is-active'));
    }
  }
  function updateRail() {
    if (!rail || !railWrap) return;
    if (pinned) {
      const r = railWrap.getBoundingClientRect();
      const p = clamp(-r.top / Math.max(1, r.height - vh()), 0, 1);
      rail.style.transform = 'translate3d(' + (-p * shift).toFixed(1) + 'px,0,0)';
      let best = 0, bd = 1e9;
      cards.forEach((c, i) => {
        const cr = c.getBoundingClientRect(); const cx = cr.left + cr.width / 2; const d = Math.abs(cx - vw() / 2);
        if (d < bd) { bd = d; best = i; }
        c.style.setProperty('--px', ((cx - vw() / 2) * -0.06).toFixed(1) + 'px');
      });
      cards.forEach((c, i) => c.classList.toggle('is-active', i === best));
      if (railBar) railBar.style.transform = 'scaleX(' + Math.max(.04, p) + ')';
      if (railCount) railCount.textContent = String(best + 1).padStart(2, '0') + ' / ' + String(cards.length).padStart(2, '0');
      if (ghost) ghost.style.setProperty('--gx', (-p * 220).toFixed(1) + 'px');
    }
  }
  if (rail) {
    rail.addEventListener('scroll', () => {
      if (pinned) return;
      const max = rail.scrollWidth - rail.clientWidth; const p = max > 0 ? rail.scrollLeft / max : 0;
      if (railBar) railBar.style.transform = 'scaleX(' + Math.max(.04, p) + ')';
      const idx = clamp(Math.round(p * (cards.length - 1)), 0, cards.length - 1);
      if (railCount) railCount.textContent = String(idx + 1).padStart(2, '0') + ' / ' + String(cards.length).padStart(2, '0');
    }, { passive: true });
  }
  // Tilt 3D + brillo en tarjetas de modelos y de Lucy
  function bindTilt(el, inner, max) {
    if (!el || !canHover || reduced) return;
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect(); const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      inner.style.setProperty('--ry', ((px - .5) * max * 2).toFixed(2) + 'deg');
      inner.style.setProperty('--rx', ((.5 - py) * max * 2).toFixed(2) + 'deg');
      inner.style.setProperty('--sx', (px * 100).toFixed(1) + '%'); inner.style.setProperty('--sy', (py * 100).toFixed(1) + '%');
    });
    el.addEventListener('pointerleave', () => { inner.style.setProperty('--ry', '0deg'); inner.style.setProperty('--rx', '0deg'); });
  }
  cards.forEach((c) => bindTilt(c, $('.mcard__in', c), 6));
  const lucyCard = $('#lucyCard'); bindTilt(lucyCard, lucyCard, 6);

  /* ---------- Proceso: línea de tiempo y parallax ---------- */
  const tl = $('#tl'), tlFill = $('#tlFill'), tlNodes = $$('.tl__node');
  function updateProc() {
    if (tl && tlFill) {
      const r = tl.getBoundingClientRect(); const h = vh();
      const p = clamp((h * 0.62 - r.top) / r.height, 0, 1);
      tlFill.style.transform = 'scaleY(' + p.toFixed(3) + ')';
      tlNodes.forEach((n) => { const nr = n.getBoundingClientRect(); n.classList.toggle('on', nr.top < h * 0.62); });
    }
  }
  const parEls = $$('[data-speed]');
  function updateParallax() {
    const h = vh();
    parEls.forEach((el) => {
      const r = el.getBoundingClientRect(); if (r.bottom < -200 || r.top > h + 200) return;
      const off = (r.top + r.height / 2 - h / 2);
      el.style.setProperty('--ty', (off * parseFloat(el.dataset.speed || '0')).toFixed(1) + 'px');
    });
    const fr = $('.proc__frame');
    if (fr) { const r = fr.getBoundingClientRect(); const off = (r.top + r.height / 2 - h / 2); fr.style.transform = 'translate(14px,' + (14 + clamp(off * 0.04, -24, 24)).toFixed(1) + 'px)'; }
    if (hero && !reduced) {
      const m = $('.hero__media'); const hh = hero.offsetHeight;
      const y = window.scrollY; if (m && y < hh * 1.1) m.style.transform = 'translate3d(0,' + (-(y / hh) * 8).toFixed(2) + '%,0)';
    }
  }

  /* ---------- Anillo 3D de la maqueta ---------- */
  const ring = $('#ring'), ringDrag = $('#ringDrag'), maqSec = $('#maqueta');
  const flat = reduced || !(window.CSS && CSS.supports && CSS.supports('transform-style', 'preserve-3d'));
  let ringRot = 0, ringVel = 0, ringTiltScroll = -4;
  if (ring && ringDrag) {
    if (flat) ring.classList.add('flat');
    else {
      let dragging = false, lastX = 0, moved = 0, startX = 0;
      const apply = () => { ringDrag.style.setProperty('--ry', ringRot.toFixed(2) + 'deg'); ringDrag.style.setProperty('--rx', ringTiltScroll.toFixed(2) + 'deg'); };
      (function inertia() { if (!dragging && Math.abs(ringVel) > 0.01) { ringRot += ringVel; ringVel *= 0.94; apply(); } requestAnimationFrame(inertia); })();
      ring.addEventListener('pointerdown', (e) => { dragging = true; lastX = startX = e.clientX; moved = 0; ring.classList.add('drag'); try { ring.setPointerCapture(e.pointerId); } catch (x) { } });
      ring.addEventListener('pointermove', (e) => { if (!dragging) return; const dx = e.clientX - lastX; lastX = e.clientX; moved += Math.abs(dx); ringRot += dx * 0.35; ringVel = dx * 0.35; apply(); });
      const end = (e) => {
        if (!dragging) return; dragging = false; ring.classList.remove('drag');
        if (moved < 6) { const t = document.elementFromPoint(e.clientX, e.clientY); const p = t && t.closest ? t.closest('.panel') : null; if (p) openLightbox(p); }
      };
      ring.addEventListener('pointerup', end); ring.addEventListener('pointercancel', end);
    }
    $$('.panel', ring).forEach((p) => p.addEventListener('click', (e) => { if (e.detail === 0 || flat) openLightbox(p); }));
  }
  function updateRingTilt() {
    if (!maqSec || flat || !ringDrag) return;
    const r = maqSec.getBoundingClientRect(); const c = (r.top + r.height / 2 - vh() / 2) / vh();
    ringTiltScroll = clamp(-4 - c * 8, -10, 6);
    ringDrag.style.setProperty('--rx', ringTiltScroll.toFixed(2) + 'deg');
  }

  /* ---------- Quiz del ambiente ---------- */
  const qGrid = $('#quizGrid'), qRes = $('#qres');
  if (qGrid && qRes) {
    const qCards = $$('.qcard', qGrid);
    const qImg = $('#qresImg'), qTitle = $('#qresTitle'), qWa = $('#qresWa'), qTour = $('#qresTour'), qMask = $('#qresMask');
    function pick(n) {
      const m = MODELOS[n];
      qCards.forEach((c, i) => c.setAttribute('aria-pressed', String(i === n)));
      qGrid.classList.add('has-sel');
      qImg.src = m.img; qImg.alt = m.alt;
      qTitle.innerHTML = 'Tu ambiente pide <em></em>';
      $('em', qTitle).textContent = m.nombre + '.';
      qWa.setAttribute('data-wa-msg', 'Hola Lucy, hice el quiz de ambientes y me recomendó ' + m.largo + '. Quiero la casa que va conmigo, ¿me platicas?');
      setWa(qWa, qWa.getAttribute('data-wa-msg'));
      qTour.setAttribute('data-open-tour', n); qTour.textContent = 'Recorrer ' + m.nombre + ' en 360°';
      qRes.hidden = false;
      if (qMask) { qMask.classList.remove('in'); void qMask.offsetWidth; qMask.classList.add('in'); }
      if (hasAnime && !reduced) safe(() => anime({ targets: qTitle, translateY: [28, 0], opacity: [0, 1], duration: 1000, easing: 'easeOutElastic(1, .7)' }));
      setTimeout(() => qRes.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' }), 80);
    }
    qCards.forEach((c) => { c.addEventListener('click', () => pick(parseInt(c.dataset.m, 10))); });
    const reset = $('#qresReset');
    if (reset) reset.addEventListener('click', () => {
      qRes.hidden = true; qGrid.classList.remove('has-sel'); qCards.forEach((c) => c.setAttribute('aria-pressed', 'false'));
      qGrid.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' }); if (qCards[0]) qCards[0].focus({ preventScroll: true });
    });
  }

  /* ---------- Ubicación: la tarjeta se acomoda al hacer scroll ---------- */
  const locCard = $('#locCard');
  function updateLoc() {
    if (!locCard || reduced) return;
    const r = locCard.getBoundingClientRect(); const h = vh();
    const p = clamp((h - r.top) / (h * 0.65), 0, 1);
    locCard.style.setProperty('--ls', (0.93 + 0.07 * p).toFixed(3));
    locCard.style.setProperty('--lt', ((1 - p) * 30).toFixed(1) + 'px');
  }

  /* ---------- Foco de luz que sigue al puntero ---------- */
  ['.lucy', '.maq', '.contact'].forEach((sel) => {
    const s = $(sel); if (!s || !canHover) return;
    s.addEventListener('pointermove', (e) => { const r = s.getBoundingClientRect(); s.style.setProperty('--mx', (e.clientX - r.left) + 'px'); s.style.setProperty('--my', (e.clientY - r.top) + 'px'); });
  });

  /* ---------- Botones magnéticos ---------- */
  if (canHover && !reduced) {
    $$('.btn--mag').forEach((b) => {
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect(); const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2), dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        b.style.setProperty('--tx', (clamp(dx, -1, 1) * 8).toFixed(1) + 'px'); b.style.setProperty('--ty', (clamp(dy, -1, 1) * 8).toFixed(1) + 'px');
      });
      b.addEventListener('pointerleave', () => { b.style.setProperty('--tx', '0px'); b.style.setProperty('--ty', '0px'); });
    });
  }

  /* ---------- Diálogos: recorrido 360° y lightbox ---------- */
  const tour = $('#tour'), tFrame = $('#tourFrame'), tLoad = $('#tourLoading'), tThumb = $('#tourThumb'), tTitle = $('#tourTitle'), tOpen = $('#tourOpen'), tAsk = $('#tourAsk');
  const lb = $('#lightbox'), lbImg = $('#lbImg');
  const gal = $('#gal'), galImg = $('#galImg'), galThumbs = $('#galThumbs'), galCount = $('#galCount'), galTitle = $('#galTitle'), galAsk = $('#galAsk'), galStage = $('#galStage');
  let lastFocus = null;
  function openTour(n) {
    const m = MODELOS[n]; if (!m || !tour) return;
    lastFocus = document.activeElement;
    const url = 'https://my.matterport.com/show/?m=' + m.id + '&play=1';
    tTitle.textContent = 'Recorrido 360° · ' + m.largo;
    tFrame.title = 'Recorrido virtual 360° del modelo ' + m.largo;
    tThumb.src = m.img; tLoad.classList.remove('gone');
    tOpen.href = 'https://my.matterport.com/show/?m=' + m.id;
    tAsk.textContent = 'Preguntar por ' + m.nombre;
    tAsk.setAttribute('data-wa-msg', 'Hola Lucy, vi el recorrido 360° del modelo ' + m.largo + ' y quiero más información.');
    setWa(tAsk, tAsk.getAttribute('data-wa-msg'));
    if (typeof tour.showModal === 'function') tour.showModal(); else tour.setAttribute('open', '');
    tFrame.onload = () => tLoad.classList.add('gone');
    tFrame.src = url;
    setTimeout(() => tLoad.classList.add('gone'), 9000);
  }
  function closeTour() { if (tour && tour.open) tour.close(); }
  if (tour) tour.addEventListener('close', () => { tFrame.removeAttribute('src'); tFrame.onload = null; if (lastFocus && lastFocus.focus) lastFocus.focus(); });
  function openLightbox(p) {
    if (!lb) return;
    lbImg.src = p.dataset.full; lbImg.alt = p.dataset.alt || '';
    lastFocus = document.activeElement;
    if (typeof lb.showModal === 'function') lb.showModal(); else lb.setAttribute('open', '');
  }
  [tour, lb, gal].forEach((d) => {
    if (!d) return;
    d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
    $$('[data-close]', d).forEach((b) => b.addEventListener('click', () => d.close()));
  });
  if (lb) lb.addEventListener('close', () => { if (lastFocus && lastFocus.focus) lastFocus.focus(); });

  /* ---------- Galería de fotos de los modelos nuevos ---------- */
  let galModelo = null, galIdx = 0;
  function galShow(i) {
    if (!galModelo || !galImg) return;
    const n = galModelo.fotos.length;
    galIdx = (i + n) % n;
    const f = galModelo.fotos[galIdx];
    galImg.src = IMG_M + f[0]; galImg.alt = f[1];
    galCount.textContent = (galIdx + 1) + ' / ' + n;
    $$('button', galThumbs).forEach((b, k) => {
      const on = k === galIdx;
      b.setAttribute('aria-current', String(on));
      if (on) galThumbs.scrollLeft = b.offsetLeft - (galThumbs.clientWidth - b.offsetWidth) / 2;
    });
  }
  function openGal(id) {
    const m = NUEVOS.find((x) => x.id === id); if (!m || !gal) return;
    galModelo = m;
    lastFocus = document.activeElement;
    galTitle.textContent = 'Fotos · ' + m.nombre;
    galThumbs.textContent = '';
    m.fotos.forEach((f, k) => {
      const b = document.createElement('button'); b.type = 'button';
      b.setAttribute('aria-label', 'Ver la foto ' + (k + 1) + ' de ' + m.fotos.length);
      const im = document.createElement('img'); im.src = IMG_M + f[0]; im.alt = ''; im.loading = 'lazy'; im.decoding = 'async';
      b.appendChild(im); b.addEventListener('click', () => galShow(k)); galThumbs.appendChild(b);
    });
    galAsk.textContent = 'Preguntar por ' + m.nombre;
    galAsk.setAttribute('data-wa-msg', 'Hola Lucy, vi las fotos del modelo ' + m.nombre + ' y quiero más información.');
    setWa(galAsk, galAsk.getAttribute('data-wa-msg'));
    galShow(0);
    if (typeof gal.showModal === 'function') gal.showModal(); else gal.setAttribute('open', '');
  }
  if (gal) {
    gal.addEventListener('close', () => { if (lastFocus && lastFocus.focus) lastFocus.focus(); });
    $('#galPrev').addEventListener('click', () => galShow(galIdx - 1));
    $('#galNext').addEventListener('click', () => galShow(galIdx + 1));
    document.addEventListener('keydown', (e) => {
      if (!gal.open) return;
      if (e.key === 'ArrowLeft') galShow(galIdx - 1); else if (e.key === 'ArrowRight') galShow(galIdx + 1);
    });
    let sx = null;
    galStage.addEventListener('touchstart', (e) => { sx = e.changedTouches[0].clientX; }, { passive: true });
    galStage.addEventListener('touchend', (e) => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 40) galShow(galIdx + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }
  document.addEventListener('click', (e) => {
    const g = e.target.closest ? e.target.closest('[data-open-gal]') : null;
    if (g) { e.preventDefault(); openGal(g.getAttribute('data-open-gal')); }
  });
  document.addEventListener('click', (e) => {
    const t = e.target.closest ? e.target.closest('[data-open-tour]') : null;
    if (t) { e.preventDefault(); openTour(parseInt(t.getAttribute('data-open-tour'), 10) || 0); }
  });

  /* ---------- Formulario → WhatsApp ---------- */
  const form = $('#form');
  if (form) {
    const fN = $('#f-nombre'), fT = $('#f-tel'), fM = $('#f-modelo'), fC = $('#f-cuando'), fG = $('#f-msg'), eN = $('#e-nombre');
    fN.addEventListener('input', () => { fN.parentNode.classList.remove('bad'); eN.textContent = ''; });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!waOn) return;
      const nombre = fN.value.trim();
      if (!nombre) { fN.parentNode.classList.add('bad'); eN.textContent = 'Cuéntame cómo te llamas para saludarte.'; fN.focus(); return; }
      const modelo = fM.value ? 'el modelo ' + fM.value : 'conocer los modelos de Tracia Residencial';
      let msg = 'Hola Lucy, soy ' + nombre + '. Me interesa ' + modelo + '. Me gustaría visitar: ' + fC.value.toLowerCase() + '.';
      if (fG.value.trim()) msg += ' ' + fG.value.trim();
      if (fT.value.trim()) msg += ' Mi teléfono: ' + fT.value.trim() + '.';
      msg += ' Te escribo desde tu página.';
      const w = window.open(waUrl(msg), '_blank', 'noopener');
      if (!w) window.location.href = waUrl(msg);
    });
  }

  /* ---------- Un solo bucle de scroll (rAF) ---------- */
  let ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      [updateHeader, updateManifest, updateSky, updatePlano, updateRail, updateProc, updateParallax, updateRingTilt, updateLoc, geoReveal].forEach(safe);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  let rz;
  window.addEventListener('resize', () => {
    clearTimeout(rz);
    rz = setTimeout(() => { safe(setupRail); onScroll(); }, 120);
    onScroll();
  });
  window.addEventListener('load', () => { safe(setupRail); onScroll(); setTimeout(() => { safe(setupRail); onScroll(); }, 600); });
  safe(setupRail);
  onScroll();
  [updateHeader, updateManifest, updateSky, updatePlano, updateRail, updateProc, updateParallax, updateRingTilt, updateLoc].forEach(safe);
})();
