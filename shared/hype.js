/* HypeGame – shared base for every game. All player-facing text is English.
 *
 * Include (from games/<slug>/index.html):
 *   <link rel="stylesheet" href="../../shared/hype.css">
 *   <script src="../../shared/hype.js"></script>
 *
 * API:
 *   Hype.init({ slug, title, emoji, date, hook, startLabel, gyro:false, onStart })
 *     Shows the splash + back pill. onStart() runs when the player taps Start
 *     (a user gesture, so audio/gyro are unlocked) and again on every "Play again".
 *     `emoji` is one emoji that stands for the game; it leads the share text.
 *     `hook` is THE one sentence that connects the game to the news (max ~90 characters,
 *     plain facts, no rules). It is shown big. The splash has nothing else to read:
 *     no how-to list. Teach the controls inside the round with Hype.hint (see below).
 *     (Legacy: `news` + `howto` still render the old long card when `hook` is missing.)
 *   Hype.hint(html, { ms:2200, pos:'bottom'|'top'|'center' })
 *     Big in-game coach mark, e.g. Hype.hint('👆 tap to jump'). ms:0 keeps it up until the next
 *     Hype.hint(...) or Hype.hint(null). Never blocks input. Use it for the tutorial: show a hint
 *     when its moment comes, and clear it as soon as the player has done the thing.
 *   Hype.firstRun   true until this player has finished one round of this game (localStorage).
 *     Use it to make the first round gentler / more guided and to skip coaching for returning players.
 *   Hype.end({ score, unit, verdict, lowerIsBetter:false, shareEmoji })
 *     Shows the end overlay: score, best, verdict, share preview, Play again / Share / All games.
 *     The share text is built here, always in this shape (no pitch line, ever):
 *         <emoji> <title>
 *         <shareEmoji>            ← optional: one Wordle-style line that tells how the round went
 *         Score: <score> <unit>   ← "High score:" when it is the player's best
 *         → <link to the game>
 *     shareEmoji: a short emoji string (max ~12 glyphs, one line) built from what actually
 *     happened in the round, e.g. '🟩🟩🟥🟩⬛' per decision, or '🧥🧥▫️' for lives left.
 *   Hype.sfx(name)   'blip' | 'good' | 'bad' | 'win' | 'lose' | 'jump' | 'coin' | 'boom'
 *   Hype.tone(freq, dur, type, vol)  custom tone
 *   Hype.vibrate(ms|pattern)
 *   Hype.tilt        {x, y} in -1..1 (gyro on mobile, arrow keys/mouse as fallback),
 *                    only active with init({gyro:true}). Hype.hasGyro → true once real sensor data arrives.
 *   Hype.fitCanvas(canvas, w, h)  canvas with fixed logical size w×h, letterboxed to the
 *                    viewport, DPR-sharp. Returns ctx.
 *                    Hype.toCanvas(canvas, clientX, clientY) → {x, y} in logical coordinates.
 *   Hype.toast(text)
 *   Hype.rand(a,b), Hype.pick(arr), Hype.shuffle(arr), Hype.clamp(v,a,b)
 */
(function () {
  const H = {};
  let cfg = {};
  let audio = null;

  // ---------- helpers ----------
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

  // ---------- Coach mark ----------
  let hintEl = null, hintTimer = 0;
  H.firstRun = true;
  H.hint = function (html, opts = {}) {
    clearTimeout(hintTimer);
    if (hintEl) { hintEl.remove(); hintEl = null; }
    if (!html) return;
    hintEl = el('div', { className: 'hype-hint hype-hint-' + (opts.pos || 'bottom') }, html);
    hintEl.setAttribute('role', 'status');
    document.body.appendChild(hintEl);
    const ms = opts.ms == null ? 2200 : opts.ms;
    if (ms > 0) { const mine = hintEl; hintTimer = setTimeout(() => { if (hintEl === mine) { mine.remove(); hintEl = null; } }, ms); }
  };

  // ---------- Overlays ----------
  let startOv, endOv;
  H.init = function (c) {
    cfg = c;
    document.title = c.title + ' · HypeGame';
    document.documentElement.lang = 'en';
    document.body.classList.add('hype-game');
    const home = '../../index.html#' + encodeURIComponent(c.slug || '');
    cfg._home = home;
    const back = el('a', { className: 'hype-back', href: home }, '<span aria-hidden="true">←</span>HypeGame');
    back.setAttribute('aria-label', 'Back to all games');
    document.body.appendChild(back);

    try { H.firstRun = !localStorage.getItem('hype-played-' + c.slug); } catch (e) { H.firstRun = true; }
    startOv = el('div', { className: 'hype-overlay' });
    startOv.innerHTML = c.hook ? `
      <div class="hype-card hype-splash">
        <span class="hype-tag">Breaking</span><span class="hype-date">${esc(c.date || '')}</span>
        <h1 class="hype-title">${c.emoji ? `<span aria-hidden="true">${esc(c.emoji)}</span> ` : ''}${esc(c.title)}</h1>
        <p class="hype-hook">${c.hook}</p>
        <div class="hype-btns"><button class="hype-btn" data-act="start">${esc(c.startLabel || 'Play')}</button></div>
        <p class="hype-disclaimer">Satire. A game about the news, not a statement of fact. · <a href="https://falkebert.de/">Imprint: Falk Ebert</a></p>
      </div>` : `
      <div class="hype-card">
        <span class="hype-tag">Breaking</span><span class="hype-date">${esc(c.date || '')}</span>
        <h1 class="hype-title">${esc(c.title)}</h1>
        <p class="hype-news">${c.news || ''}</p>
        <ul class="hype-howto">${(c.howto || []).map((h) => `<li>${h}</li>`).join('')}</ul>
        <div class="hype-btns"><button class="hype-btn" data-act="start">${esc(c.startLabel || 'Play')}</button></div>
        <p class="hype-disclaimer">Satire. A game about the news, not a statement of fact. · <a href="https://falkebert.de/">Imprint: Falk Ebert</a></p>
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

  // ---------- Share ----------
  // One fixed shape for every game. No pitch line.
  H.shareText = function ({ score, unit, isBest, shareEmoji } = {}) {
    const url = (cfg.url || (location.origin + location.pathname)).replace(/index\.html$/, '');
    const head = [cfg.emoji, cfg.title].filter(Boolean).join(' ');
    const lines = [head];
    if (shareEmoji) lines.push(String(shareEmoji).split('\n')[0]);
    lines.push((isBest ? 'High score: ' : 'Score: ') + score + (unit ? (/^%/.test(unit) ? '' : ' ') + unit : ''));
    lines.push('→ ' + url);
    return lines.join('\n');
  };
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) {}
    try {
      const ta = el('textarea', { value: text });
      Object.assign(ta.style, { position: 'fixed', opacity: '0', top: '0', left: '0' });
      document.body.appendChild(ta); ta.select();
      const ok = document.execCommand('copy'); ta.remove(); return ok;
    } catch (e) { return false; }
  }

  H.end = function ({ score, unit = 'points', verdict = '', lowerIsBetter = false, shareEmoji = '' } = {}) {
    const key = 'hype-best-' + cfg.slug;
    let best = null;
    try { best = JSON.parse(localStorage.getItem(key)); } catch (e) {}
    const isNew = typeof score === 'number' && (best === null || (lowerIsBetter ? score < best : score > best));
    if (isNew) { best = score; try { localStorage.setItem(key, JSON.stringify(score)); } catch (e) {} }
    H.hint(null);
    H.firstRun = false; try { localStorage.setItem('hype-played-' + cfg.slug, '1'); } catch (e) {}
    const share = H.shareText({ score, unit, isBest: isNew || score === best, shareEmoji });
    endOv.innerHTML = `
      <div class="hype-card">
        <span class="hype-tag">${isNew ? 'New high score' : 'Result'}</span>
        <div class="hype-score">${esc(score)}<small>${esc(unit)}</small></div>
        <div class="hype-best">${best !== null ? 'Best: ' + esc(best) + ' ' + esc(unit) : ''}</div>
        <p class="hype-verdict">${verdict}</p>
        <button class="hype-share" data-act="copy" aria-label="Copy result">
          <span class="hype-share-text">${esc(share)}</span>
          <span class="hype-share-hint">tap to copy</span>
        </button>
        <div class="hype-btns">
          <button class="hype-btn" data-act="again">Play again</button>
          <button class="hype-btn ghost" data-act="share">Share</button>
          <a class="hype-btn ghost hype-btn-link" href="${cfg._home || '../../index.html'}">All games</a>
        </div>
      </div>`;
    endOv.hidden = false;
    endOv.scrollTop = 0;
    endOv.querySelector('[data-act=again]').onclick = () => { endOv.hidden = true; H.sfx('blip'); cfg.onStart && cfg.onStart(); };
    const doCopy = async () => { H.toast((await copyText(share)) ? 'Copied' : 'Could not copy'); };
    endOv.querySelector('[data-act=copy]').onclick = doCopy;
    endOv.querySelector('[data-act=share]').onclick = async () => {
      const touch = window.matchMedia && matchMedia('(pointer: coarse)').matches;
      if (touch && navigator.share) { try { await navigator.share({ text: share }); } catch (e) {} }
      else doCopy();
    };
  };

  window.Hype = H;
})();
