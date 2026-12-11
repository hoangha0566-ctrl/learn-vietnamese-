/*
 * HOẠT HÌNH: Nam mặc và cởi đồ, có phụ đề.
 * Dùng lại nhân vật SVG và phông cảnh của game. Nội dung lời thoại ở D.animation.
 */
(function () {
  'use strict';
  const { D, $, $$, esc, store, Speech, Sfx, verbColor } = window.App;
  const A = D.animation, G = D.game;
  const root = $('#animRoot');
  if (!root || !A || !window.App.charSVG) return;

  const items = G.items;
  const warmPts = Object.fromEntries(G.scenes.A.items.map((x) => [x.id, x.points]));
  const coolB = G.scenes.B;

  // Danh sách phẳng các bước
  const steps = [];
  A.parts.forEach((p, pi) => p.steps.forEach((s, si) => steps.push({ ...s, pi, si })));

  const plain = (t) => t.replace(/\[\[(.+?)\]\]/g, '$1');
  const rich = (t) => esc(t).replace(/\[\[(.+?)\]\]/g, (m, v) => `<b class="a-verb" style="--vc:${verbColor(v)}">${v}</b>`);
  const verbOf = (s) => (s.do === 'remove' ? 'cởi' : s.verb || items[s.item].verb);

  // Nhân vật riêng cho phần này (đổi id để không trùng với game)
  const svg = window.App.charSVG()
    .replace(/(id="|url\(#)(pScarf|pSock|gCheekCold|gCheekWarm|gCheekHot)/g, '$1an_$2')
    .replace('id="charSvg"', 'id="animSvg"')
    .replace('aria-label="Nhân vật Nam"', 'aria-hidden="true"');

  let trackHTML = '', scriptHTML = '';
  A.parts.forEach((p, pi) => {
    const segs = steps.map((s, i) => (s.pi === pi ? `<button type="button" class="a-seg" data-i="${i}" aria-label="Câu ${i + 1}"></button>` : '')).join('');
    trackHTML += `<div class="a-tpart" style="flex:${p.steps.length}">${segs}</div>`;
    scriptHTML += `<li class="a-sh">Phần ${pi + 1} · ${esc(p.title)} <small>${esc(p.titleEn)}</small></li>` +
      steps.map((s, i) => (s.pi === pi ? `<li><button type="button" class="a-line" data-i="${i}">
        <span class="a-ln">${i + 1}</span><span><span class="a-lvi">${rich(s.vi)}</span><small class="a-len">${esc(s.en)}</small></span></button></li>` : '')).join('');
  });

  root.innerHTML = `
    <div class="anim">
      <div class="stage anim-stage" id="aStage" data-scene="A">
        <div class="sky sky-1"></div><div class="sky sky-2"></div>
        <div class="sun"><div class="rays"></div></div>
        <div class="snow" aria-hidden="true"></div>
        <div class="wind" aria-hidden="true"></div>
        <div class="ground"><div class="ground-snow"></div></div>
        <div class="a-top"><span class="a-part" id="aPart"></span><span class="a-temp" id="aTemp"></span></div>
        <div class="char-wrap a-char" id="aChar">${svg}</div>
        <div class="fx" id="aFx" aria-hidden="true"></div>
        <div class="a-sub" id="aSub" aria-live="polite">
          <p class="a-vi" id="aVi"></p><p class="a-en" id="aEn"></p><p class="a-note" id="aNote"></p>
        </div>
        <button type="button" class="a-big" id="aBig" aria-label="Phát">▶</button>
      </div>
      <div class="a-track" id="aTrack">${trackHTML}</div>
      <div class="a-ctrl">
        <div class="a-btns">
          <button type="button" class="btn a-ib" id="aPrev" aria-label="Câu trước" title="Câu trước">⏮</button>
          <button type="button" class="btn primary a-play" id="aPlay">▶ Phát</button>
          <button type="button" class="btn a-ib" id="aNext" aria-label="Câu sau" title="Câu sau">⏭</button>
          <button type="button" class="btn" id="aRestart">↺ Xem lại</button>
        </div>
        <div class="a-opts">
          <label class="a-tg"><input type="checkbox" id="aOptEn"> Phụ đề tiếng Anh</label>
          <label class="a-tg"><input type="checkbox" id="aOptRead"> 🔊 Đọc phụ đề</label>
          <label class="a-tg">Tốc độ
            <select id="aSpeed"><option value="0.75">0.75×</option><option value="1">1×</option><option value="1.25">1.25×</option></select>
          </label>
        </div>
      </div>
      <details class="a-script" open>
        <summary>📜 Lời thoại · Transcript <small>(bấm một câu để xem lại)</small></summary>
        <ol id="aList">${scriptHTML}</ol>
      </details>
    </div>`;

  const el = {
    stage: $('#aStage'), svg: $('#animSvg'), char: $('#aChar'), fx: $('#aFx'), part: $('#aPart'), temp: $('#aTemp'),
    vi: $('#aVi'), en: $('#aEn'), note: $('#aNote'), sub: $('#aSub'), big: $('#aBig'), play: $('#aPlay'),
    track: $('#aTrack'), list: $('#aList'), optEn: $('#aOptEn'), optRead: $('#aOptRead'), speed: $('#aSpeed')
  };

  // Tuyết + gió
  $('.snow', el.stage).innerHTML = Array.from({ length: 40 }, () => {
    const s = 6 + Math.random() * 14;
    return `<i style="left:${Math.random() * 100}%;font-size:${s}px;animation-duration:${5 + Math.random() * 7}s;animation-delay:${-Math.random() * 10}s;--dx:${(Math.random() * 60 - 30).toFixed(0)}px">${Math.random() < 0.5 ? '❄' : '•'}</i>`;
  }).join('');
  $('.wind', el.stage).innerHTML = Array.from({ length: 6 }, (_, i) =>
    `<i style="top:${12 + i * 11}%;animation-delay:${-i * 0.7}s;animation-duration:${2.6 + (i % 3) * 0.8}s;width:${60 + (i % 4) * 30}px"></i>`).join('');

  // Tuỳ chọn (lưu lại)
  el.optEn.checked = store.get('animEn', true);
  el.optRead.checked = store.get('animRead', true);
  el.speed.value = String(store.get('animSpeed', 1));
  if (!el.speed.value) el.speed.value = '1';
  const applyEn = () => el.sub.classList.toggle('no-en', !el.optEn.checked);
  applyEn();
  el.optEn.addEventListener('change', () => { store.set('animEn', el.optEn.checked); applyEn(); });
  el.optRead.addEventListener('change', () => { store.set('animRead', el.optRead.checked); if (!el.optRead.checked) Speech.stop(); });
  el.speed.addEventListener('change', () => store.set('animSpeed', +el.speed.value));

  /* ---------- Trạng thái ---------- */
  let cur = 0, playing = false, ended = false, timer = 0, token = 0;

  function wornAt(i) {
    const s = steps[i], part = A.parts[s.pi];
    const worn = new Set(part.startWorn || []);
    for (let k = i - s.si; k <= i; k++) {
      const t = steps[k];
      if (t.do === 'wear') worn.add(t.item);
      else if (t.do === 'remove') worn.delete(t.item);
    }
    return worn;
  }
  function levelOf(part, worn) {
    if (part.mode === 'warmth') return Math.min(1, [...worn].reduce((a, id) => a + (warmPts[id] || 0), 0) / 100);
    if (part.mode === 'cool') {
      const done = coolB.removeItems.filter((id) => !worn.has(id)).length + coolB.wearItems.filter((id) => worn.has(id)).length;
      return done / (coolB.removeItems.length + coolB.wearItems.length);
    }
    return 1;
  }

  function render(i, animate) {
    const s = steps[i], part = A.parts[s.pi];
    const worn = wornAt(i), p = levelOf(part, worn);
    if (!animate) el.svg.classList.add('no-anim');
    $$('.wear', el.svg).forEach((g) => g.classList.toggle('on', worn.has(g.dataset.item)));
    if (!animate) { void el.svg.getBoundingClientRect(); requestAnimationFrame(() => el.svg.classList.remove('no-anim')); }

    el.stage.dataset.scene = part.scene;
    el.stage.style.setProperty('--p', p.toFixed(3));
    let mood;
    if (part.mode === 'warmth') mood = p >= 1 ? 'happy' : p >= 0.45 ? 'ok' : 'cold';
    else if (part.mode === 'cool') mood = p >= 1 ? 'happy' : p >= 0.67 ? 'ok' : 'hot';
    else mood = 'happy';
    el.svg.dataset.mood = mood;
    el.char.classList.toggle('shiver', part.mode === 'warmth' && p < 0.8);
    el.char.classList.toggle('shiver-hard', part.mode === 'warmth' && p < 0.4);
    el.char.classList.toggle('fanning', part.mode === 'cool' && p < 1);
    el.char.classList.remove('bounce');
    if (animate && p >= 1 && part.mode !== 'fixed' && (s.do !== 'none' || s.si === part.steps.length - 1)) {
      void el.char.offsetWidth; el.char.classList.add('bounce');
    }

    el.part.textContent = `Phần ${s.pi + 1}/${A.parts.length} · ${part.title}`;
    el.temp.textContent = (part.scene === 'A' ? '❄️ ' : '☀️ ') + part.temp;

    el.vi.innerHTML = rich(s.vi);
    el.en.textContent = s.en;
    el.note.innerHTML = s.note ? rich(s.note) : '';
    el.sub.classList.remove('pop'); void el.sub.offsetWidth; el.sub.classList.add('pop');

    $$('.a-seg', el.track).forEach((b) => {
      const k = +b.dataset.i;
      b.classList.toggle('done', k < i); b.classList.toggle('now', k === i);
    });
    $$('.a-line', el.list).forEach((b) => {
      const on = +b.dataset.i === i;
      b.classList.toggle('now', on);
      if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
    const now = $('.a-line.now', el.list);
    if (now && el.list.scrollHeight > el.list.clientHeight) {
      el.list.scrollTop = now.offsetTop - el.list.clientHeight / 2 + now.offsetHeight / 2; // ol là position:relative
    }

    if (animate && s.do !== 'none') effect(s);
  }

  function effect(s) {
    const it = items[s.item], v = verbOf(s);
    const chip = document.createElement('div');
    chip.className = 'a-chip ' + (s.do === 'remove' ? 'off' : 'on');
    chip.innerHTML = `<span>${it.emoji}</span><b style="--vc:${verbColor(v)}">${esc(v)}</b> ${esc(it.name)}${s.do === 'remove' ? ' ra' : ''}`;
    el.fx.appendChild(chip);
    setTimeout(() => chip.remove(), 1900);
    for (let k = 0; k < 8; k++) {
      const sp = document.createElement('span');
      sp.className = 'spark';
      sp.textContent = s.do === 'remove' ? '💨' : '✨';
      const a = (Math.PI * 2 * k) / 8, r = 60 + Math.random() * 40;
      sp.style.setProperty('--tx', Math.cos(a) * r + 'px');
      sp.style.setProperty('--ty', Math.sin(a) * r - 30 + 'px');
      el.fx.appendChild(sp);
      setTimeout(() => sp.remove(), 1000);
    }
    Sfx.click();
  }

  /* ---------- Phát ---------- */
  const speed = () => +el.speed.value || 1;
  const durOf = (s) => Math.min(5000, Math.max(2600, 1800 + 70 * s.vi.length)) / speed();

  function schedule() {
    clearTimeout(timer);
    const my = ++token, s = steps[cur];
    let tDone = false, sDone = true;
    const next = () => {
      if (my !== token || !playing || !tDone || !sDone) return;
      if (cur >= steps.length - 1) { finish(); return; }
      cur++; render(cur, true); schedule();
    };
    if (el.optRead.checked) {
      // Đọc câu tiếng Việt; chờ đọc xong (tối đa 12 giây) rồi mới sang câu sau
      sDone = !Speech.say(plain(s.vi), () => setTimeout(() => { sDone = true; next(); }, 500), 0.9 * speed());
      if (!sDone) setTimeout(() => { sDone = true; next(); }, 12000);
    }
    timer = setTimeout(() => { tDone = true; next(); }, durOf(s));
  }

  function setPlaying(on) {
    playing = on;
    el.stage.classList.toggle('playing', on);
    el.play.textContent = on ? '⏸ Dừng' : ended ? '↺ Xem lại' : '▶ Phát';
    el.big.textContent = ended ? '↺' : '▶';
    el.big.setAttribute('aria-label', ended ? 'Xem lại' : 'Phát');
    el.big.hidden = on;
  }
  function play() {
    if (ended) { ended = false; cur = 0; }
    setPlaying(true);
    render(cur, true);
    schedule();
  }
  function pause() {
    if (!playing) return;
    token++; clearTimeout(timer); Speech.stop();
    setPlaying(false);
  }
  function finish() {
    token++; clearTimeout(timer);
    ended = true; setPlaying(false);
    Sfx.win && Sfx.win();
  }
  function jump(i, animate) {
    token++; clearTimeout(timer); Speech.stop();
    ended = false;
    cur = Math.max(0, Math.min(steps.length - 1, i));
    render(cur, !!animate);
    if (playing) schedule();
    else {
      setPlaying(false);
      if (el.optRead.checked) Speech.say(plain(steps[cur].vi), null, 0.9 * speed());
    }
  }

  el.play.addEventListener('click', () => (playing ? pause() : play()));
  el.big.addEventListener('click', (e) => { e.stopPropagation(); play(); });
  el.stage.addEventListener('click', (e) => { if (!e.target.closest('.a-big')) playing ? pause() : play(); });
  $('#aPrev').addEventListener('click', () => jump(cur - 1, false));
  $('#aNext').addEventListener('click', () => { if (cur < steps.length - 1) jump(cur + 1, true); });
  $('#aRestart').addEventListener('click', () => { ended = false; cur = 0; render(0, false); play(); });
  el.track.addEventListener('click', (e) => { const b = e.target.closest('.a-seg'); if (b) jump(+b.dataset.i, false); });
  el.list.addEventListener('click', (e) => { const b = e.target.closest('.a-line'); if (b) jump(+b.dataset.i, false); });

  document.addEventListener('section:show', (e) => { if (e.detail !== 'anim') pause(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });

  render(0, false);
  setPlaying(false);
})();
