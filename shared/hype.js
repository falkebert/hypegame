/* Hypegames – gemeinsame Basis für alle Spiele.
 *
 * Einbinden (aus games/<slug>/index.html):
 *   <link rel="stylesheet" href="../../shared/hype.css">
 *   <script src="../../shared/hype.js"></script>
 *
 * API:
 *   Hype.init({ slug, title, date, news, howto:[..], startLabel, gyro:false, onStart })
 *     Zeigt Start-Overlay + Zurück-Pille. onStart() wird beim Tippen auf Start
 *     (User-Geste → Audio/Gyro freigeschaltet) und bei jedem "Nochmal" aufgerufen.
 *   Hype.end({ score, unit, verdict, lowerIsBetter:false, shareText })
 *     Zeigt End-Overlay mit Score, Bestwert, Fazit, Nochmal/Teilen/Übersicht.
 *   Hype.sfx(name)   'blip' | 'good' | 'bad' | 'win' | 'lose' | 'jump' | 'coin' | 'boom'
 *   Hype.tone(freq, dur, type, vol)  eigener Ton
 *   Hype.vibrate(ms|pattern)
 *   Hype.tilt        {x, y} in -1..1 (Gyro auf Mobile, Pfeiltasten/Maus als Fallback),
 *                    nur aktiv wenn init({gyro:true}). Hype.hasGyro → true sobald echte Sensordaten kommen.
 *   Hype.fitCanvas(canvas, w, h)  Canvas mit fester logischer Größe w×h, skaliert
 *                    (letterbox) auf den Viewport, DPR-scharf. Gibt ctx zurück.
 *                    Hype.toCanvas(canvas, clientX, clientY) → {x, y} in logischen Koordinaten.
 *   Hype.toast(text)
 *   Hype.rand(a,b), Hype.pick(arr), Hype.shuffle(arr), Hype.clamp(v,a,b)
 */
(function () {
  const H = {};
  let cfg = {};
  let audio = null;

  // ---------- kleine Helfer ----------
  H.rand = (a, b) => a + Math.random() * (b - a);
  H.pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  H.shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  H.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const el = (tag, attrs = {}, html = '') => { const e = document.createElement(tag); Object.assign(e, attrs); if (html) e.innerHTML = html; return e; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---------- Audio ----------
  function ensureAudio() {
    if (!audio) { try { audio = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { audio = null; } }
    if (audio && audio.state === 'suspended') audio.resume();
    return audio;
  }
  H.tone = function (freq = 440, dur = 0.1, type = 'square', vol = 0.08, slideTo = null) {
    const a = ensureAudio(); if (!a) return;
    const o = a.createOscillator(), g = a.createGain(), t = a.currentTime;
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + 0.02);
  };
  const SFX = {
    blip: () => H.tone(660, 0.05, 'square', 0.05),
    good: () => { H.tone(660, 0.08, 'triangle', 0.09); setTimeout(() => H.tone(990, 0.1, 'triangle', 0.09), 70); },
    bad: () => H.tone(180, 0.25, 'sawtooth', 0.07, 90),
    jump: () => H.tone(300, 0.12, 'square', 0.05, 700),
    coin: () => { H.tone(988, 0.05, 'square', 0.05); setTimeout(() => H.tone(1319, 0.12, 'square', 0.05), 50); },
    boom: () => H.tone(120, 0.4, 'sawtooth', 0.1, 40),
    win: () => [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => H.tone(f, 0.14, 'triangle', 0.09), i * 110)),
    lose: () => [392, 330, 262, 196].forEach((f, i) => setTimeout(() => H.tone(f, 0.18, 'triangle', 0.08), i * 140)),
  };
  H.sfx = (name) => { try { (SFX[name] || SFX.blip)(); } catch (e) {} };
  H.vibrate = (p) => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };

  // ---------- Tilt / Gyro ----------
  H.tilt = { x: 0, y: 0 };
  H.hasGyro = false;
  const keys = {};
  function initTiltFallback() {
    addEventListener('keydown', (e) => { keys[e.key] = true; });
    addEventListener('keyup', (e) => { keys[e.key] = false; });
    let mouseX = null;
    addEventListener('mousemove', (e) => { mouseX = (e.clientX / innerWidth) * 2 - 1; });
    (function loop() {
      if (!H.hasGyro) {
        const kx = (keys.ArrowRight || keys.d ? 1 : 0) - (keys.ArrowLeft || keys.a ? 1 : 0);
        const ky = (keys.ArrowDown || keys.s ? 1 : 0) - (keys.ArrowUp || keys.w ? 1 : 0);
        if (kx || ky) { H.tilt.x = kx; H.tilt.y = ky; H._usingKeys = true; }
        else if (mouseX !== null && !H._usingKeys) { H.tilt.x = H.clamp(mouseX * 1.4, -1, 1); }
        else if (H._usingKeys) { H.tilt.x = 0; H.tilt.y = 0; }
      }
      requestAnimationFrame(loop);
    })();
  }
  async function requestGyro() {
    try {
      if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
        const r = await DeviceOrientationEvent.requestPermission();
        if (r !== 'granted') return;
      }
      addEventListener('deviceorientation', (e) => {
        if (e.gamma == null) return;
        H.hasGyro = true;
        const landscape = Math.abs(window.orientation || 0) === 90 || (screen.orientation && /landscape/.test(screen.orientation.type));
        const gx = landscape ? e.beta : e.gamma, gy = landscape ? e.gamma : e.beta - 30;
        H.tilt.x = H.clamp(gx / 30, -1, 1);
        H.tilt.y = H.clamp(gy / 30, -1, 1);
      });
    } catch (e) {}
  }

  // ---------- Canvas ----------
  H.fitCanvas = function (canvas, w, h) {
    const ctx = canvas.getContext('2d');
    canvas._lw = w; canvas._lh = h;
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const s = Math.min(innerWidth / w, innerHeight / h);
      canvas.style.width = Math.floor(w * s) + 'px';
      canvas.style.height = Math.floor(h * s) + 'px';
      canvas.width = Math.floor(w * s * dpr);
      canvas.height = Math.floor(h * s * dpr);
      ctx.setTransform(s * dpr, 0, 0, s * dpr, 0, 0);
      canvas._scale = s;
    }
    Object.assign(canvas.style, { position: 'fixed', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', display: 'block' });
    addEventListener('resize', resize); resize();
    return ctx;
  };
  H.toCanvas = function (canvas, cx, cy) {
    const r = canvas.getBoundingClientRect();
    return { x: (cx - r.left) / r.width * canvas._lw, y: (cy - r.top) / r.height * canvas._lh };
  };

  // ---------- Toast ----------
  H.toast = function (text, ms = 1600) {
    const t = el('div', { className: 'hype-toast', textContent: text });
    document.body.appendChild(t); setTimeout(() => t.remove(), ms);
  };

  // ---------- Overlays ----------
  let startOv, endOv;
  H.init = function (c) {
    cfg = c;
    document.title = c.title + ' · Hypegames';
    document.body.classList.add('hype-game');
    const back = el('a', { className: 'hype-back', href: '../../index.html' }, '← <b>HYPE</b>GAMES');
    document.body.appendChild(back);

    startOv = el('div', { className: 'hype-overlay' });
    startOv.innerHTML = `
      <div class="hype-card">
        <span class="hype-tag">Breaking</span><span class="hype-date">${esc(c.date || '')}</span>
        <h1 class="hype-title">${esc(c.title)}</h1>
        <p class="hype-news">${c.news || ''}</p>
        <ul class="hype-howto">${(c.howto || []).map((h) => `<li>${h}</li>`).join('')}</ul>
        <div class="hype-btns"><button class="hype-btn" data-act="start">${esc(c.startLabel || 'Los geht’s')}</button></div>
        <p class="hype-disclaimer">Satire. Ein Spiel zum Tagesgeschehen, keine Tatsachenbehauptung.</p>
      </div>`;
    endOv = el('div', { className: 'hype-overlay', hidden: true });
    document.body.append(startOv, endOv);

    if (c.gyro) initTiltFallback();
    startOv.querySelector('[data-act=start]').addEventListener('click', async () => {
      ensureAudio();
      if (c.gyro) await requestGyro();
      startOv.hidden = true;
      H.sfx('blip');
      c.onStart && c.onStart();
    });
  };

  H.end = function ({ score, unit = 'Punkte', verdict = '', lowerIsBetter = false, shareText } = {}) {
    const key = 'hype-best-' + cfg.slug;
    let best = null;
    try { best = JSON.parse(localStorage.getItem(key)); } catch (e) {}
    const isNew = typeof score === 'number' && (best === null || (lowerIsBetter ? score < best : score > best));
    if (isNew) { best = score; try { localStorage.setItem(key, JSON.stringify(score)); } catch (e) {} }
    const share = shareText || `Ich hab ${score} ${unit} bei „${cfg.title}“ geholt. Schaffst du mehr?`;
    endOv.innerHTML = `
      <div class="hype-card">
        <span class="hype-tag">${isNew ? 'Neuer Rekord' : 'Ergebnis'}</span>
        <div class="hype-score">${esc(score)}<small>${esc(unit)}</small></div>
        <div class="hype-best">${best !== null ? 'Bestwert: ' + esc(best) + ' ' + esc(unit) : ''}</div>
        <p class="hype-verdict">${verdict}</p>
        <div class="hype-btns">
          <button class="hype-btn" data-act="again">Nochmal</button>
          <button class="hype-btn ghost" data-act="share">Teilen</button>
          <a class="hype-btn ghost" style="text-align:center;text-decoration:none;display:flex;align-items:center;justify-content:center" href="../../index.html">Alle Spiele</a>
        </div>
      </div>`;
    endOv.hidden = false;
    endOv.querySelector('[data-act=again]').onclick = () => { endOv.hidden = true; H.sfx('blip'); cfg.onStart && cfg.onStart(); };
    endOv.querySelector('[data-act=share]').onclick = async () => {
      const data = { title: cfg.title, text: share, url: location.href };
      try {
        if (navigator.share) await navigator.share(data);
        else { await navigator.clipboard.writeText(share + ' ' + location.href); H.toast('Link kopiert'); }
      } catch (e) {}
    };
  };

  window.Hype = H;
})();
