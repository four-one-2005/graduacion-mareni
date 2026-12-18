'use strict';

(function () {
  const cfg = window.GRADUACION_CONFIG;
  if (!cfg) return;

  const $ = (id) => document.getElementById(id);
  const hasGSAP = typeof window.gsap !== 'undefined';
  const hasScrollTrigger = hasGSAP && typeof window.ScrollTrigger !== 'undefined';

  if (hasScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
  } else if (!hasGSAP) {
    document.body.classList.add('no-gsap');
  }

  /* =========================================================
   * 1. APLICAR CONFIGURACIÓN AL DOCUMENTO
   * ========================================================= */
  document.title = `Acto de Graduación · ${cfg.nombreCompleto}`;

  $('coverPromo').textContent = cfg.promocion;
  $('coverSub').textContent = cfg.portada.subtitulo;
  $('coverName').textContent = cfg.nombreCompleto;
  $('coverDate').textContent = `${cfg.diaNumero} · ${cfg.mesTexto.toUpperCase()} · ${cfg.anioTexto} · ${cfg.horaTexto} ${cfg.horaSufijo}`;
  $('sealInitial').textContent = cfg.inicialSello;
  $('openBtnText').textContent = cfg.portada.textoBoton;
  $('coverSound').textContent = 'Toca para descorrer la tela y escuchar música';

  $('topPromo').textContent = cfg.promocion;

  const heroPhoto = $('heroPhoto');
  heroPhoto.src = cfg.foto.src;
  heroPhoto.alt = cfg.foto.alt;

  // Protección del retrato contra descarga, clic derecho y arrastre
  const portraitStage = $('portraitStage');
  if (portraitStage) {
    portraitStage.addEventListener('contextmenu', (e) => e.preventDefault());
    portraitStage.addEventListener('dragstart', (e) => e.preventDefault());
  }

  $('heroName').textContent = cfg.nombreCompleto;
  $('heroMotto').textContent = `“${cfg.lemaPromocion}”`;
  $('heroSchool').textContent = cfg.colegio;

  // Invitación
  $('invEyebrow').textContent = cfg.invitacion.etiqueta;
  $('invTitle').textContent = cfg.invitacion.titulo;
  $('invTitleEm').textContent = cfg.invitacion.tituloCursiva;
  $('invOficial').textContent = cfg.invitacion.textoOficial;
  $('invPersonal').textContent = cfg.invitacion.textoPersonal;

  // Boleto y Ubicación
  $('evEyebrow').textContent = 'FECHA Y LUGAR';
  $('evTitle').textContent = cfg.evento.titulo;
  $('evTitleEm').textContent = cfg.evento.tituloCursiva;
  $('tDiaSemana').textContent = cfg.diaSemana.toUpperCase();
  $('tDiaNum').textContent = cfg.diaNumero;
  $('tMesAnio').textContent = `${cfg.mesTexto.toUpperCase()} ${cfg.anioTexto}`;
  $('tHora').textContent = cfg.horaTexto;
  $('tHoraSufijo').textContent = cfg.horaSufijo;
  $('tLugar').textContent = cfg.evento.lugar;
  $('tSubLugar').textContent = cfg.evento.subLugar;
  $('mapsBtn').href = cfg.evento.linkMaps;

  // Cena de celebración después del acto
  const cenaWrap = $('cenaWrap');
  if (cfg.cena && cfg.cena.lugar) {
    $('cenaEyebrow').textContent = cfg.cena.etiqueta || 'DESPUÉS DEL ACTO';
    $('cenaTitle').textContent = cfg.cena.titulo || 'Cena de Celebración';
    $('cenaDesc').textContent = cfg.cena.descripcion || '';
    const cenaTimeWrap = $('cenaTimeWrap');
    if (cfg.cena.hora) {
      $('cenaHora').textContent = cfg.cena.hora;
      $('cenaHoraSufijo').textContent = cfg.cena.horaSufijo || '';
      if (cenaTimeWrap) cenaTimeWrap.hidden = false;
    } else if (cenaTimeWrap) {
      cenaTimeWrap.hidden = true;
    }
    $('cenaPlaceText').textContent = cfg.cena.lugar;
    const cenaRef = $('cenaRef');
    if (cfg.cena.referencia) {
      cenaRef.textContent = cfg.cena.referencia;
      cenaRef.hidden = false;
    } else {
      cenaRef.hidden = true;
    }
    const cenaMapsBtn = $('cenaMapsBtn');
    if (cfg.cena.linkMaps) {
      cenaMapsBtn.href = cfg.cena.linkMaps;
      cenaMapsBtn.hidden = false;
    } else {
      cenaMapsBtn.hidden = true;
    }
  } else if (cenaWrap) {
    cenaWrap.hidden = true;
  }

  // Agradecimiento
  $('agrEyebrow').textContent = cfg.agradecimiento.etiqueta;
  $('agrTitle').textContent = cfg.agradecimiento.titulo;
  $('agrTitleEm').textContent = cfg.agradecimiento.tituloCursiva;
  const agrBody = $('agrBody');
  agrBody.innerHTML = '';
  cfg.agradecimiento.parrafos.forEach((texto) => {
    const p = document.createElement('p');
    p.textContent = texto;
    agrBody.appendChild(p);
  });
  $('agrClose').textContent = cfg.agradecimiento.cierre;

  // Galería de recuerdos (sin lightbox y protegida contra descarga)
  const gallerySection = $('recuerdos');
  const gallery = $('gallery');
  if (cfg.galeria && Array.isArray(cfg.galeria.fotos) && cfg.galeria.fotos.length) {
    $('galEyebrow').textContent = cfg.galeria.etiqueta;
    $('galTitle').textContent = cfg.galeria.titulo;
    $('galTitleEm').textContent = cfg.galeria.tituloCursiva;
    $('galIntro').textContent = cfg.galeria.intro;
    gallery.innerHTML = '';
    cfg.galeria.fotos.forEach((foto) => {
      const fig = document.createElement('figure');
      fig.className = `g-item ${foto.forma === 'alta' ? 'g-tall' : 'g-wide'}`;
      fig.setAttribute('data-tilt', '');

      const frame = document.createElement('div');
      frame.className = 'g-frame';

      const img = document.createElement('img');
      img.src = foto.src;
      img.alt = foto.alt || '';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.draggable = false;
      frame.appendChild(img);

      if (foto.texto) {
        const cap = document.createElement('figcaption');
        cap.textContent = foto.texto;
        frame.appendChild(cap);
      }
      fig.appendChild(frame);
      gallery.appendChild(fig);
    });
    gallery.addEventListener('contextmenu', (e) => e.preventDefault());
    gallery.addEventListener('dragstart', (e) => e.preventDefault());
  } else if (gallerySection) {
    gallerySection.hidden = true;
  }

  // RSVP y Cierre
  $('rsvpEyebrow').textContent = cfg.rsvp.etiqueta;
  $('rsvpTitle').textContent = cfg.rsvp.titulo;
  $('rsvpTitleEm').textContent = cfg.rsvp.tituloCursiva;
  $('rsName').placeholder = cfg.rsvp.placeholderNombre;

  $('closingPhrase').textContent = cfg.despedida.frase;
  $('closingSign').textContent = cfg.despedida.firma;

  const footerCredit = $('footerCredit');
  const footerLink = $('footerLink');
  if (cfg.footer) {
    if (footerCredit && cfg.footer.dedicatoria) {
      footerCredit.textContent = cfg.footer.dedicatoria;
    }
    footerLink.textContent = cfg.footer.texto;
    const isPublicWeb =
      /^https?:$/i.test(window.location.protocol) &&
      !/^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname);
    const liveUrl =
      cfg.footer.urlPublica ||
      (isPublicWeb ? `${window.location.origin}${window.location.pathname}` : '');
    const quoteMsg = liveUrl ? `${cfg.footer.mensaje} ${liveUrl}` : cfg.footer.mensaje;
    footerLink.href = `https://api.whatsapp.com/send?phone=${cfg.footer.whatsappNumero}&text=${encodeURIComponent(quoteMsg)}`;
  }

  /* =========================================================
   * 2. MOTAS DORADAS AMBIENTALES SUTILES
   * ========================================================= */
  const ambient = $('ambient');
  for (let i = 0; i < 14; i++) {
    const mote = document.createElement('span');
    mote.className = 'mote';
    mote.style.cssText =
      `--x:${(i * 21 + 5) % 94}%;` +
      `--sz:${3 + (i % 3) * 1.6}px;` +
      `--drift:${(i % 2 ? 1 : -1) * (14 + (i % 4) * 9)}px;` +
      `--dur:${12 + (i % 5) * 2.4}s;` +
      `--del:${-i * 1.6}s;`;
    ambient.appendChild(mote);
  }

  /* =========================================================
   * 3. MOTOR CANVAS DE ROSAS BLANCAS Y PÉTALOS AL CLIC/TOQUE
   * ========================================================= */
  const sparkCanvas = $('sparkCanvas');
  const sCtx = sparkCanvas ? sparkCanvas.getContext('2d') : null;
  let sparks = [];
  let rings = [];
  let sparkRaf = null;

  function resizeSparkCanvas() {
    if (!sparkCanvas || !sCtx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    sparkCanvas.width = window.innerWidth * dpr;
    sparkCanvas.height = window.innerHeight * dpr;
    sCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeSparkCanvas();
  window.addEventListener('resize', resizeSparkCanvas, { passive: true });

  // Sprite pre-renderizado de rosa blanca realista con hojas esmeralda
  function createWhiteRoseSprite() {
    const c = document.createElement('canvas');
    const size = 96;
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    const cx = size / 2;
    const cy = size / 2;

    // 3 hojitas verde esmeralda detrás
    [0.45, 2.55, 4.65].forEach((ang) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.moveTo(10, 0);
      ctx.quadraticCurveTo(26, -11, 38, 0);
      ctx.quadraticCurveTo(26, 11, 10, 0);
      const lg = ctx.createLinearGradient(10, 0, 38, 0);
      lg.addColorStop(0, '#0a4a35');
      lg.addColorStop(1, '#1f8a65');
      ctx.fillStyle = lg;
      ctx.fill();
      ctx.restore();
    });

    // Pétalos exteriores perlados
    for (let i = 0; i < 6; i++) {
      const ang = (Math.PI * 2 * i) / 6;
      ctx.save();
      ctx.translate(cx + Math.cos(ang) * 11, cy + Math.sin(ang) * 11);
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.ellipse(0, 0, 15, 13, 0, 0, Math.PI * 2);
      const pg = ctx.createRadialGradient(-3, -3, 2, 0, 0, 15);
      pg.addColorStop(0, '#ffffff');
      pg.addColorStop(0.68, '#faf2e4');
      pg.addColorStop(1, '#dfd0b6');
      ctx.fillStyle = pg;
      ctx.fill();
      ctx.strokeStyle = 'rgba(196, 174, 138, 0.45)';
      ctx.lineWidth = 0.9;
      ctx.stroke();
      ctx.restore();
    }

    // Pétalos intermedios
    for (let i = 0; i < 5; i++) {
      const ang = (Math.PI * 2 * i) / 5 + 0.35;
      ctx.save();
      ctx.translate(cx + Math.cos(ang) * 6.5, cy + Math.sin(ang) * 6.5);
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.ellipse(0, 0, 11, 9.5, 0, 0, Math.PI * 2);
      const mg = ctx.createRadialGradient(-2, -2, 1, 0, 0, 11);
      mg.addColorStop(0, '#ffffff');
      mg.addColorStop(0.7, '#f7ebd5');
      mg.addColorStop(1, '#d8c29d');
      ctx.fillStyle = mg;
      ctx.fill();
      ctx.strokeStyle = 'rgba(192, 165, 120, 0.5)';
      ctx.lineWidth = 0.8;
      ctx.stroke();
      ctx.restore();
    }

    // Centro espiral marfil-champagne
    const cg = ctx.createRadialGradient(cx - 2, cy - 2, 1, cx, cy, 9);
    cg.addColorStop(0, '#fffdf7');
    cg.addColorStop(0.55, '#f4e3c1');
    cg.addColorStop(1, '#d9bd8a');
    ctx.beginPath();
    ctx.arc(cx, cy, 8.5, 0, Math.PI * 2);
    ctx.fillStyle = cg;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx, cy, 4.5, 0.3, Math.PI * 1.7);
    ctx.strokeStyle = 'rgba(176, 140, 82, 0.55)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    return c;
  }

  // Sprite de pétalo suelto de rosa blanca
  function createWhitePetalSprite() {
    const c = document.createElement('canvas');
    c.width = 48;
    c.height = 48;
    const ctx = c.getContext('2d');
    ctx.translate(24, 24);
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.bezierCurveTo(14, -12, 14, 10, 0, 14);
    ctx.bezierCurveTo(-14, 10, -14, -12, 0, -14);
    const g = ctx.createRadialGradient(-3, -4, 2, 0, 0, 16);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(0.72, '#faf1e1');
    g.addColorStop(1, '#dfd0b4');
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = 'rgba(205, 185, 150, 0.4)';
    ctx.lineWidth = 0.8;
    ctx.stroke();
    return c;
  }

  const roseSprite = createWhiteRoseSprite();
  const petalSprite = createWhitePetalSprite();

  function renderSparks() {
    if (!sCtx) return;
    sCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (let i = rings.length - 1; i >= 0; i--) {
      const r = rings[i];
      r.radius += (r.maxRadius - r.radius) * 0.14;
      r.alpha -= 0.032;
      if (r.alpha <= 0.01) {
        rings.splice(i, 1);
        continue;
      }
      sCtx.save();
      sCtx.beginPath();
      sCtx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
      sCtx.strokeStyle = r.color;
      sCtx.globalAlpha = r.alpha;
      sCtx.lineWidth = r.width;
      sCtx.stroke();
      sCtx.restore();
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const p = sparks[i];
      p.age += 1;
      p.x += p.vx + Math.sin(p.age * 0.09 + p.sway) * p.flutter;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= 0.968;
      p.vy *= 0.975;
      p.rot += p.vrot;
      p.scale += (p.targetScale - p.scale) * 0.16;
      p.alpha -= p.decay;

      if (p.alpha <= 0.01) {
        sparks.splice(i, 1);
        continue;
      }

      sCtx.save();
      sCtx.globalAlpha = Math.max(0, p.alpha);
      sCtx.translate(p.x, p.y);
      sCtx.rotate(p.rot);

      if (p.kind === 'rose') {
        const s = p.size * p.scale;
        sCtx.shadowColor = 'rgba(7, 45, 32, 0.22)';
        sCtx.shadowBlur = 8;
        sCtx.drawImage(roseSprite, -s / 2, -s / 2, s, s);
      } else if (p.kind === 'petal') {
        const s = p.size * p.scale;
        sCtx.scale(1, Math.max(0.35, Math.abs(Math.cos(p.age * 0.1 + p.sway))));
        sCtx.drawImage(petalSprite, -s / 2, -s / 2, s, s);
      } else {
        sCtx.fillStyle = '#f7df99';
        sCtx.shadowColor = 'rgba(255, 243, 196, 0.9)';
        sCtx.shadowBlur = 8;
        sCtx.beginPath();
        sCtx.arc(0, 0, p.size, 0, Math.PI * 2);
        sCtx.fill();
      }
      sCtx.restore();
    }

    if (sparks.length > 0 || rings.length > 0) {
      sparkRaf = requestAnimationFrame(renderSparks);
    } else {
      sparkRaf = null;
    }
  }

  function emitClickBurst(x, y, intensity) {
    if (!sCtx || document.body.classList.contains('paused')) return;
    const isBig = intensity && intensity > 20;
    const isMobile = window.innerWidth <= 640;
    const roseCount = isBig ? (isMobile ? 8 : 12) : (isMobile ? 3 : 5);
    const petalCount = isBig ? (isMobile ? 12 : 18) : (isMobile ? 5 : 8);
    const dustCount = isBig ? (isMobile ? 10 : 14) : (isMobile ? 4 : 6);
    const sizeScale = !isBig && isMobile ? 0.68 : 1;
    const extraDecay = !isBig && isMobile ? 0.006 : 0;

    rings.push(
      { x, y, radius: 5, maxRadius: isBig ? 110 : (isMobile ? 38 : 58), alpha: isMobile && !isBig ? 0.52 : 0.72, width: 1.6, color: '#fff8e2' },
      { x, y, radius: 3, maxRadius: isBig ? 74 : (isMobile ? 25 : 38), alpha: isMobile && !isBig ? 0.4 : 0.55, width: 1.1, color: '#e2b450' }
    );

    // Rosas blancas brotando suavemente
    for (let i = 0; i < roseCount; i++) {
      const ang = (Math.PI * 2 * i) / roseCount + (Math.random() - 0.5) * 0.55;
      const spd = (isBig ? 2.4 : 1.4) + Math.random() * (isBig ? 4.2 : 2.6);
      sparks.push({
        kind: 'rose',
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - (isBig ? 1.5 : 0.9),
        size: ((isBig ? 34 : 26) + Math.random() * 14) * sizeScale,
        scale: 0.2,
        targetScale: 1,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.06,
        flutter: 0.25,
        gravity: 0.042,
        sway: Math.random() * 6.28,
        age: 0,
        alpha: 0.95,
        decay: 0.011 + extraDecay + Math.random() * 0.007,
      });
    }

    // Pétalos blancos cayendo y girando
    for (let i = 0; i < petalCount; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = (isBig ? 2.6 : 1.5) + Math.random() * (isBig ? 4.6 : 3.2);
      sparks.push({
        kind: 'petal',
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 0.8,
        size: (16 + Math.random() * 12) * sizeScale,
        scale: 0.4,
        targetScale: 1,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.1,
        flutter: 0.65,
        gravity: 0.055,
        sway: Math.random() * 6.28,
        age: 0,
        alpha: 0.9,
        decay: 0.012 + extraDecay + Math.random() * 0.008,
      });
    }

    // Toque sutil de polvillo dorado
    for (let i = 0; i < dustCount; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 1.6 + Math.random() * 3.6;
      sparks.push({
        kind: 'dust',
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 0.5,
        size: 1.8 + Math.random() * 2.2,
        scale: 1,
        targetScale: 1,
        rot: 0,
        vrot: 0,
        flutter: 0,
        gravity: 0.03,
        sway: 0,
        age: 0,
        alpha: 0.95,
        decay: 0.02 + Math.random() * 0.015,
      });
    }

    if (!sparkRaf) {
      sparkRaf = requestAnimationFrame(renderSparks);
    }
  }

  // Solo lanzar rosas en toques/clics reales, NUNCA al deslizar (scroll) en celular
  let tapStart = null;
  document.addEventListener('pointerdown', (e) => {
    if (e.target.closest('input,select')) {
      tapStart = null;
      return;
    }
    tapStart = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      scrollY: window.scrollY,
      time: Date.now(),
      moved: false,
    };
  }, { passive: true });

  document.addEventListener('pointermove', (e) => {
    if (!tapStart || e.pointerId !== tapStart.id) return;
    if (Math.hypot(e.clientX - tapStart.x, e.clientY - tapStart.y) > 8) {
      tapStart.moved = true;
    }
  }, { passive: true });

  document.addEventListener('pointercancel', () => {
    tapStart = null;
  }, { passive: true });

  window.addEventListener('scroll', () => {
    if (tapStart) tapStart.moved = true;
  }, { passive: true });

  document.addEventListener('pointerup', (e) => {
    if (!tapStart || e.pointerId !== tapStart.id) return;
    const d = tapStart;
    tapStart = null;
    if (d.moved) return;
    if (Math.abs(window.scrollY - d.scrollY) > 4) return;
    if (Date.now() - d.time > 320) return;
    emitClickBurst(e.clientX, e.clientY, 16);
  }, { passive: true });

  function launchGalaConfetti() {
    if (document.body.classList.contains('paused')) return;
    if (typeof window.confetti !== 'function') return;
    const colors = ['#f7df99', '#dfae4b', '#fff5d1', '#188965', '#25ab7f', '#ffffff'];
    window.confetti({
      particleCount: 48,
      angle: 62,
      spread: 56,
      origin: { x: 0.02, y: 0.74 },
      colors,
      scalar: 0.9,
    });
    window.confetti({
      particleCount: 48,
      angle: 118,
      spread: 56,
      origin: { x: 0.98, y: 0.74 },
      colors,
      scalar: 0.9,
    });
  }

  /* =========================================================
   * 4. CALENDARIO, GOOGLE CALENDAR Y CUENTA REGRESIVA
   * ========================================================= */
  const eventDate = new Date(cfg.fechaISO);
  const meses = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
  ];

  function buildCalendar(dateObj) {
    const year = dateObj.getFullYear();
    const month = dateObj.getMonth();
    const targetDay = dateObj.getDate();

    $('calHeader').textContent = `${meses[month]} · ${year}`;
    const grid = $('calGrid');
    grid.innerHTML = '';

    ['LU', 'MA', 'MI', 'JU', 'VI', 'SÁ', 'DO'].forEach((label) => {
      const h = document.createElement('div');
      h.className = 'cal-h';
      h.textContent = label;
      grid.appendChild(h);
    });

    const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7;
    for (let i = 0; i < firstWeekday; i++) {
      grid.appendChild(document.createElement('div'));
    }

    const totalDays = new Date(year, month + 1, 0).getDate();
    for (let day = 1; day <= totalDays; day++) {
      const wd = new Date(year, month, day).getDay();
      const cell = document.createElement('div');
      cell.className = 'cal-d';
      if (day === targetDay) {
        cell.classList.add('mark');
        cell.innerHTML = `<svg aria-hidden="true"><use href="#icon-cap"/></svg><span>${day}</span>`;
      } else {
        if (wd === 0 || wd === 6) cell.classList.add('we');
        cell.textContent = String(day);
      }
      grid.appendChild(cell);
    }
  }

  buildCalendar(eventDate);

  const toGcalUtc = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  const endDate = new Date(eventDate.getTime() + (cfg.duracionHoras || 4) * 3600000);
  $('gcalBtn').href =
    'https://calendar.google.com/calendar/render?action=TEMPLATE' +
    `&text=${encodeURIComponent(`Acto de Graduación · ${cfg.nombreCompleto} (${cfg.promocion})`)}` +
    `&dates=${toGcalUtc(eventDate)}/${toGcalUtc(endDate)}` +
    `&details=${encodeURIComponent(`${cfg.invitacion.textoOficial}\n\n${cfg.lemaPromocion}`)}` +
    `&location=${encodeURIComponent(`${cfg.evento.lugar}, Buen Retiro`)}`;

  const targetMs = eventDate.getTime();
  const cEl = { d: $('cdDays'), h: $('cdHours'), m: $('cdMins'), s: $('cdSecs') };

  function setCd(key, val) {
    const txt = String(val).padStart(2, '0');
    if (cEl[key].textContent !== txt) {
      cEl[key].textContent = txt;
      cEl[key].classList.remove('tick');
      void cEl[key].offsetWidth;
      cEl[key].classList.add('tick');
    }
  }

  (function updateCountdown() {
    let diff = targetMs - Date.now();
    if (diff <= 0) {
      $('countdown').innerHTML = `<p style="grid-column:1/-1;font-size:22px;color:var(--gold-100);font-style:italic">${cfg.textoCuentaCero}</p>`;
      return;
    }
    setCd('d', Math.floor(diff / 86400000));
    diff %= 86400000;
    setCd('h', Math.floor(diff / 3600000));
    diff %= 3600000;
    setCd('m', Math.floor(diff / 60000));
    setCd('s', Math.floor((diff % 60000) / 1000));
    setTimeout(updateCountdown, 1000);
  })();

  /* =========================================================
   * 5. MÚSICA, APERTURA DE TELA REAL EN GSAP Y SCROLLTRIGGER
   * ========================================================= */
  const audio = $('music');
  const musicBtn = $('musicBtn');
  const animBtn = $('animBtn');
  const toast = $('toast');
  let toastTimer = null;

  const targetVol = typeof cfg.musica?.volumen === 'number' ? cfg.musica.volumen : 0.65;
  if (cfg.musica && cfg.musica.src) {
    audio.src = cfg.musica.src;
    audio.volume = targetVol;
  }

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
  }

  function syncMusicUi() {
    const playing = !audio.paused;
    musicBtn.setAttribute('aria-pressed', String(playing));
    musicBtn.setAttribute('aria-label', playing ? 'Pausar música' : 'Reproducir música');
    $('musicLabel').textContent = playing ? 'Música' : 'Silencio';
  }

  audio.addEventListener('play', syncMusicUi);
  audio.addEventListener('pause', syncMusicUi);

  function playMusic(withFade) {
    if (withFade && hasGSAP) audio.volume = 0.05;
    const p = audio.play();
    if (p) {
      p.then(() => {
        syncMusicUi();
        if (withFade && hasGSAP) {
          window.gsap.to(audio, { volume: targetVol, duration: 1.8, ease: 'power2.out' });
        }
      }).catch(() => {
        syncMusicUi();
        showToast('Toca "Música" para activar el audio');
      });
    }
  }

  musicBtn.addEventListener('click', () => (audio.paused ? playMusic(false) : audio.pause()));

  animBtn.addEventListener('click', () => {
    const paused = document.body.classList.toggle('paused');
    animBtn.setAttribute('aria-pressed', String(paused));
    $('animIcon').textContent = paused ? '▶' : '⏸';
    if (paused && sCtx) {
      sparks = [];
      rings = [];
      sCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
    showToast(paused ? 'Animaciones pausadas' : 'Animaciones activas');
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && !audio.paused) {
      audio.pause();
      audio.dataset.resume = '1';
    } else if (!document.hidden && audio.dataset.resume === '1') {
      audio.dataset.resume = '';
      playMusic(false);
    }
  });

  function initTilt() {
    if (!hasGSAP || !window.matchMedia('(pointer: fine)').matches) return;
    document.querySelectorAll('[data-tilt]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        if (document.body.classList.contains('paused')) return;
        const r = el.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        window.gsap.to(el, {
          rotationY: nx * 7,
          rotationX: -ny * 5,
          transformPerspective: 900,
          duration: 0.45,
          ease: 'power2.out',
        });
      });
      el.addEventListener('pointerleave', () => {
        window.gsap.to(el, { rotationY: 0, rotationX: 0, duration: 0.7, ease: 'elastic.out(1, 0.5)' });
      });
    });
  }

  function initChoreography() {
    if (!hasGSAP) return;
    const gsap = window.gsap;

    gsap.from('#portraitStage', {
      y: 30,
      scale: 0.94,
      opacity: 0,
      duration: 1.05,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    });
    gsap.from('.hero-stagger', {
      y: 18,
      opacity: 0,
      duration: 0.72,
      stagger: 0.08,
      ease: 'power3.out',
      delay: 0.15,
      clearProps: 'transform,opacity',
    });

    if (hasScrollTrigger) {
      document.querySelectorAll('.anim-card').forEach((card) => {
        gsap.from(card, {
          y: 36,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: card, start: 'top 86%', once: true },
        });
      });
      if (gallery && gallery.children.length) {
        gsap.from('.g-item', {
          y: 44,
          scale: 0.95,
          opacity: 0,
          duration: 0.9,
          stagger: 0.16,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: gallery, start: 'top 85%', once: true },
        });
      }
      window.ScrollTrigger.refresh();
    }
    initTilt();
  }

  let opened = false;
  function openSilk(e) {
    if (opened) return;
    opened = true;
    $('openBtn').disabled = true;

    const r = $('openBtn').getBoundingClientRect();
    emitClickBurst(e?.clientX || r.left + r.width / 2, e?.clientY || r.top + r.height / 2, 34);

    playMusic(true);
    $('invitation').hidden = false;
    window.scrollTo(0, 0);

    if (hasGSAP) {
      const gsap = window.gsap;
      const tl = gsap.timeline({
        onComplete: () => {
          $('cover').classList.add('gone');
          $('cover').hidden = true;
        },
      });

      tl.to('.cover-stage', { y: -22, scale: 1.04, opacity: 0, duration: 0.5, ease: 'power2.inOut' })
        .to('.silk-seam', { opacity: 0, scaleY: 0.4, duration: 0.4, ease: 'power2.out' }, '-=0.35')
        .to(
          '.silk-half.l',
          {
            xPercent: -98,
            scaleX: 0.48,
            skewX: 9,
            borderBottomRightRadius: '44% 22%',
            duration: 1.45,
            ease: 'power3.inOut',
          },
          '-=0.3'
        )
        .to(
          '.silk-half.r',
          {
            xPercent: 98,
            scaleX: 0.48,
            skewX: -9,
            borderBottomLeftRadius: '44% 22%',
            duration: 1.45,
            ease: 'power3.inOut',
          },
          '<'
        )
        .call(
          () => {
            document.body.classList.remove('sealed');
            $('controls').hidden = false;
            launchGalaConfetti();
            initChoreography();
          },
          null,
          '-=0.85'
        )
        .to('#cover', { opacity: 0, duration: 0.5, ease: 'power2.out' }, '-=0.45');
    } else {
      document.querySelector('.silk-half.l').style.transition = 'transform 1.2s ease-in-out';
      document.querySelector('.silk-half.r').style.transition = 'transform 1.2s ease-in-out';
      document.querySelector('.cover-stage').style.opacity = '0';
      document.querySelector('.silk-half.l').style.transform = 'translateX(-100%) scaleX(0.48) skewX(8deg)';
      document.querySelector('.silk-half.r').style.transform = 'translateX(100%) scaleX(0.48) skewX(-8deg)';
      setTimeout(() => {
        document.body.classList.remove('sealed');
        $('controls').hidden = false;
        launchGalaConfetti();
      }, 850);
      setTimeout(() => {
        $('cover').classList.add('gone');
        $('cover').hidden = true;
      }, 1450);
    }
  }

  $('openBtn').addEventListener('click', openSilk);

  /* =========================================================
   * 6. CONFIRMACIÓN POR WHATSAPP
   * ========================================================= */
  function sendRsvp(attending) {
    const name = $('rsName').value.trim();
    if (!name) {
      $('rsErr').textContent = 'Por favor escribe tu nombre para confirmar.';
      $('rsName').focus();
      return;
    }
    $('rsErr').textContent = '';

    const text = attending
      ? `¡Hola ${cfg.nombreCorto}! 🎓 Soy ${name}. Confirmo con mucha alegría mi asistencia a tu Acto de Graduación el ${cfg.diaSemana.toLowerCase()} ${cfg.diaNumero} de ${cfg.mesTexto.toLowerCase()} a las ${cfg.horaTexto} hrs. en la ${cfg.evento.lugar}. ¡Muchas felicidades!`
      : `Hola ${cfg.nombreCorto}, soy ${name}. Muchas gracias por invitarme a tu Acto de Graduación 🎓, lamentablemente no podré asistir. ¡Te deseo el mayor de los éxitos en esta nueva etapa!`;

    window.open(
      `https://api.whatsapp.com/send?phone=${cfg.rsvp.whatsappNumero}&text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  }

  $('rsYes').addEventListener('click', () => sendRsvp(true));
  $('rsNo').addEventListener('click', () => sendRsvp(false));
})();
