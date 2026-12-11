(function () {
  'use strict';
  const D = window.APP_DATA;

  /* ---------- Tiện ích ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  // Danh sách đáp án đúng: "answer" có thể là chuỗi hoặc mảng
  const answers = (q) => (Array.isArray(q.answer) ? q.answer : [q.answer]);
  const verbColor = (v) => (D.verbs.find((x) => x.verb === v) || {}).color || '#888';

  const store = {
    get(k, d) { try { const v = localStorage.getItem('lvc_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('lvc_' + k, JSON.stringify(v)); } catch (e) { /* bỏ qua */ } }
  };

  /* ---------- Phát âm (Web Speech API, giọng vi-VN nếu máy có) ---------- */
  const Speech = {
    voice: null,
    init() {
      if (!('speechSynthesis' in window)) return;
      const pick = () => { this.voice = speechSynthesis.getVoices().find((v) => /^vi/i.test(v.lang)) || null; };
      pick();
      speechSynthesis.addEventListener && speechSynthesis.addEventListener('voiceschanged', pick);
    },
    // onEnd (tuỳ chọn): gọi khi đọc xong. Trả về true nếu thật sự có đọc.
    say(text, onEnd, rate = 0.9) {
      if (!Sfx.on || !('speechSynthesis' in window)) return false;
      try {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'vi-VN'; u.rate = rate;
        if (this.voice) u.voice = this.voice;
        if (onEnd) { u.onend = onEnd; u.onerror = onEnd; }
        speechSynthesis.speak(u);
        return true;
      } catch (e) { return false; }
    },
    stop() { try { 'speechSynthesis' in window && speechSynthesis.cancel(); } catch (e) { /* bỏ qua */ } }
  };

  /* ---------- Hiệu ứng âm thanh (WebAudio, không cần file) ---------- */
  const Sfx = {
    on: store.get('sound', true),
    ctx: null,
    tone(freqs, dur = 0.12, type = 'sine', vol = 0.18) {
      if (!this.on) return;
      try {
        this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)();
        const c = this.ctx; let t = c.currentTime;
        freqs.forEach((f) => {
          const o = c.createOscillator(), g = c.createGain();
          o.type = type; o.frequency.value = f;
          g.gain.setValueAtTime(0.0001, t);
          g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
          o.connect(g).connect(c.destination);
          o.start(t); o.stop(t + dur + 0.03);
          t += dur * 0.75;
        });
      } catch (e) { /* bỏ qua */ }
    },
    good() { this.tone([523, 659, 784], 0.11, 'triangle'); },
    bad() { this.tone([233, 185], 0.16, 'square', 0.08); },
    click() { this.tone([660], 0.05, 'sine', 0.06); },
    win() { this.tone([523, 659, 784, 1047, 1319], 0.14, 'triangle'); }
  };

  const soundBtn = $('#soundBtn');
  const paintSound = () => { soundBtn.textContent = Sfx.on ? '🔊' : '🔇'; soundBtn.setAttribute('aria-pressed', String(Sfx.on)); };
  soundBtn.addEventListener('click', () => {
    Sfx.on = !Sfx.on; store.set('sound', Sfx.on); paintSound();
    if (!Sfx.on && 'speechSynthesis' in window) speechSynthesis.cancel();
  });
  paintSound();
  Speech.init();

  // Nút đọc dùng chung: <button data-say="...">
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-say]');
    if (b) { e.stopPropagation(); Speech.say(b.dataset.say); }
  });

  /* ---------- Điều hướng ---------- */
  const SECS = ['flash', 'verbs', 'anim', 'ex', 'game'];
  function paintVisited() {
    const v = store.get('visited', []);
    $$('#tabs button').forEach((b) => b.classList.toggle('visited', v.includes(b.dataset.sec)));
  }
  function show(sec, scroll = true) {
    if (!SECS.includes(sec)) sec = store.get('lastSec', 'flash');
    if (!SECS.includes(sec)) sec = 'flash';
    SECS.forEach((s) => { $('#sec-' + s).hidden = s !== sec; });
    $$('#tabs button').forEach((b) => {
      const on = b.dataset.sec === sec;
      b.classList.toggle('active', on);
      if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    const v = store.get('visited', []);
    if (!v.includes(sec)) { v.push(sec); store.set('visited', v); }
    store.set('lastSec', sec);
    paintVisited();
    if (location.hash !== '#' + sec) history.replaceState(null, '', '#' + sec);
    if (scroll) window.scrollTo({ top: 0 });
    document.dispatchEvent(new CustomEvent('section:show', { detail: sec }));
  }
  $('#tabs').addEventListener('click', (e) => { const b = e.target.closest('button[data-sec]'); if (b) show(b.dataset.sec); });
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-go]'); if (b) show(b.dataset.go); });
  window.addEventListener('hashchange', () => show(location.hash.slice(1)));

  /* ---------- PHẦN 1: FLASHCARD ---------- */
  const FC = {
    cards: D.flashcards,
    known: new Set(store.get('fcKnown', [])),
    weak: new Set(store.get('fcWeak', [])),
    order: [], pos: 0,
    el: {},
    init() {
      ['flashcard', 'fcEmoji', 'fcWord', 'fcEn', 'fcColl', 'fcEx', 'fcExEn', 'fcBadge', 'fcCount', 'fcProgText', 'fcProgBar']
        .forEach((id) => { this.el[id] = $('#' + id); });
      this.buildOrder(false);
      this.el.flashcard.addEventListener('click', () => this.flip());
      this.el.flashcard.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.flip(); } });
      $('#fcFlip').addEventListener('click', () => this.flip());
      $('#fcPrev').addEventListener('click', () => this.go(-1));
      $('#fcNext').addEventListener('click', () => this.go(1));
      $('#fcYes').addEventListener('click', () => this.mark(true));
      $('#fcNo').addEventListener('click', () => this.mark(false));
      $('#fcShuffle').addEventListener('click', () => { this.buildOrder(true); this.render(); Sfx.click(); });
      $('#fcSpeak').addEventListener('click', () => {
        const c = this.cur();
        Speech.say(this.el.flashcard.classList.contains('flipped') ? c.example : c.word);
      });
      $('#fcReset').addEventListener('click', () => {
        this.known.clear(); this.weak.clear(); this.save(); this.buildOrder(false); this.render();
      });
      document.addEventListener('keydown', (e) => {
        if ($('#sec-flash').hidden || /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return;
        if (e.key === 'ArrowRight') this.go(1);
        if (e.key === 'ArrowLeft') this.go(-1);
      });
      this.render();
    },
    // Thẻ "chưa thuộc" xuất hiện 2 lần khi xáo trộn
    buildOrder(doShuffle) {
      const idx = this.cards.map((_, i) => i);
      let order = doShuffle ? shuffle(idx) : idx;
      if (doShuffle) {
        const weak = shuffle(idx.filter((i) => this.weak.has(this.cards[i].word)));
        weak.forEach((i) => { const at = Math.min(order.length, order.indexOf(i) + 3 + ((Math.random() * 4) | 0)); order.splice(at, 0, i); });
      }
      this.order = order; this.pos = 0;
    },
    cur() { return this.cards[this.order[this.pos]]; },
    save() { store.set('fcKnown', [...this.known]); store.set('fcWeak', [...this.weak]); },
    flip() { this.el.flashcard.classList.toggle('flipped'); Sfx.click(); },
    go(d) {
      this.pos = (this.pos + d + this.order.length) % this.order.length;
      this.render();
    },
    mark(ok) {
      if (this.busy) return;
      this.busy = true;
      const c = this.cur(), id = this.order[this.pos];
      if (ok) { this.known.add(c.word); this.weak.delete(c.word); Sfx.good(); }
      else {
        this.known.delete(c.word); this.weak.add(c.word); Sfx.bad();
        // chèn lại thẻ này sau 3 thẻ nữa
        if (!this.order.slice(this.pos + 1, this.pos + 4).includes(id)) this.order.splice(Math.min(this.pos + 3, this.order.length), 0, id);
      }
      this.save();
      const card = this.el.flashcard;
      card.classList.add(ok ? 'swipe-right' : 'swipe-left');
      setTimeout(() => { card.classList.remove('swipe-right', 'swipe-left'); this.busy = false; this.go(1); }, 260);
    },
    render() {
      const c = this.cur(), el = this.el;
      el.flashcard.classList.remove('flipped');
      el.fcEmoji.textContent = c.emoji;
      el.fcWord.textContent = c.word;
      el.fcEn.textContent = c.en;
      el.fcColl.innerHTML = [c.verb, ...(c.alt || [])].map((v) => `<span class="vtag" style="--vc:${verbColor(v)}">${esc(v)}</span>`).join(' / ') + ` ${esc(c.word)}`;
      el.fcEx.innerHTML = `${esc(c.example)} <button class="speak sm" type="button" data-say="${esc(c.example)}" aria-label="Nghe câu ví dụ">🔊</button>`;
      el.fcExEn.textContent = c.exampleEn;
      const k = this.known.has(c.word), w = this.weak.has(c.word);
      el.fcBadge.textContent = k ? '✓ Đã thuộc' : w ? '↻ Ôn lại' : '';
      el.fcBadge.className = 'fc-badge ' + (k ? 'is-good' : w ? 'is-bad' : '');
      el.fcCount.textContent = `Thẻ ${this.pos + 1} / ${this.order.length}`;
      const n = this.known.size, total = this.cards.length;
      el.fcProgText.innerHTML = n >= total
        ? `🎉 <b>Đã thuộc ${n}/${total}</b> — tuyệt vời! Sang phần Học động từ nhé.`
        : `Đã thuộc <b>${n}/${total}</b>`;
      el.fcProgBar.style.width = (n / total) * 100 + '%';
    }
  };

  /* ---------- PHẦN 2: HỌC ĐỘNG TỪ ---------- */
  function highlightVerb(sentence, verb) {
    const re = new RegExp(`(^|[\\s,])(${verb})(?=[\\s.,!?]|$)`, 'giu');
    return esc(sentence).replace(re, '$1<b class="hl">$2</b>');
  }
  function renderVerbs() {
    $('#verbNote').innerHTML = '⚠️ ' + D.verbNote;
    $('#verbGrid').innerHTML = D.verbs.map((v) => `
      <article class="verb-card" style="--vc:${v.color}">
        <div class="verb-top">
          <h3 class="verb-word">${esc(v.verb)}</h3>
          <button class="speak" type="button" data-say="${esc(v.verb)}" aria-label="Nghe ${esc(v.verb)}">🔊</button>
        </div>
        <p class="verb-en">${esc(v.en)}</p>
        <p class="verb-tip">${esc(v.tip)}</p>
        <div class="verb-items">${v.items.map((i) => `<span class="chip">${i.emoji} ${esc(i.name)}</span>`).join('')}</div>
        <div class="verb-ex">
          <button class="speak sm" type="button" data-say="${esc(v.example)}" aria-label="Nghe câu ví dụ">🔊</button>
          <div><p>${highlightVerb(v.example, v.verb)}</p><small>${esc(v.exampleEn)}</small></div>
        </div>
      </article>`).join('');
  }

  /* ---------- PHẦN 3: BÀI TẬP ---------- */
  const VERB_LIST = D.verbs.map((v) => v.verb);
  const selectHTML = (i) => `<select class="vsel" data-i="${i}" aria-label="Chọn động từ"><option value="">— chọn —</option>${VERB_LIST.map((o) => `<option value="${esc(o)}">${esc(o)}</option>`).join('')}</select>`;

  function exShell(id, ex, bodyHTML, withCheck = true) {
    return `
      <div class="ex-head"><h3>${esc(ex.title)}</h3><p>${esc(ex.instruction)}</p></div>
      <div class="ex-body">${bodyHTML}</div>
      <div class="ex-foot">
        ${withCheck ? '<button class="btn primary" type="button" data-act="check">✓ Kiểm tra</button>' : ''}
        <button class="btn" type="button" data-act="reset">↺ Làm lại</button>
        <div class="ex-score" aria-live="polite"></div>
      </div>`;
  }

  function selectExercise(root, ex, kind) {
    const render = () => {
      let body = '';
      if (kind === 'fill') {
        body = `<ol class="ex-list">${ex.items.map((q, i) => {
          const [a, b] = q.text.split('___');
          return `<li class="ex-row" data-i="${i}"><span class="sent">${esc(a)}${selectHTML(i)}${esc(b)}</span><span class="fix"></span></li>`;
        }).join('')}</ol>`;
      } else if (kind === 'match') {
        body = `<div class="match">${ex.items.map((q, i) => `
          <div class="ex-row match-row" data-i="${i}">
            <span class="m-item"><span class="m-emoji">${q.emoji || ''}</span>${esc(q.item)}</span>
            <span class="m-line" aria-hidden="true"></span>${selectHTML(i)}<span class="fix"></span>
          </div>`).join('')}</div>`;
      } else {
        body = `<div class="pic-grid">${ex.items.map((q, i) => `
          <div class="ex-row pic-card" data-i="${i}">
            <div class="pic-emoji" aria-label="Hình ${i + 1}">${q.emoji}</div>
            <div class="pic-name" data-name="${esc(q.item)}">?</div>
            ${selectHTML(i)}<span class="fix"></span>
          </div>`).join('')}</div>`;
      }
      root.innerHTML = exShell(root.id, ex, body);
    };
    root.addEventListener('change', (e) => {
      const s = e.target.closest('.vsel');
      if (s) { s.style.setProperty('--vc', s.value ? verbColor(s.value) : ''); s.classList.toggle('chosen', !!s.value); }
    });
    root.addEventListener('click', (e) => {
      const b = e.target.closest('[data-act]');
      if (!b) return;
      if (b.dataset.act === 'reset') { render(); return; }
      let ok = 0;
      $$('.ex-row', root).forEach((row) => {
        const i = +row.dataset.i, q = ex.items[i], s = $('.vsel', row), fix = $('.fix', row);
        const right = answers(q).includes(s.value);
        row.classList.remove('ok', 'no');
        row.classList.add(right ? 'ok' : 'no');
        s.disabled = true;
        fix.innerHTML = right ? (answers(q).length > 1 ? `✓ <small>(${answers(q).map(esc).join(' / ')})</small>` : '✓') : `✗ → <b>${answers(q).map(esc).join(' / ')}</b>`;
        const nm = $('.pic-name', row); if (nm) nm.textContent = nm.dataset.name;
        if (right) ok++;
      });
      b.disabled = true;
      showScore(root, ok, ex.items.length);
    });
    render();
  }

  function showScore(root, ok, total) {
    const sc = $('.ex-score', root);
    const pct = ok / total;
    sc.className = 'ex-score show ' + (pct === 1 ? 'is-good' : pct >= 0.6 ? 'is-mid' : 'is-bad');
    sc.innerHTML = `Điểm: <b>${ok}/${total}</b> ${pct === 1 ? '🎉 Xuất sắc!' : pct >= 0.6 ? '👍 Khá tốt!' : '💪 Cố lên!'}`;
    pct === 1 ? Sfx.win() : Sfx.good();
  }

  // Đoạn văn của bài đọc:
  // - [[động từ]] được tô màu theo động từ, chạm vào xem nghĩa;
  // - các từ trong "glossary" tự được gạch chân, chạm vào xem nghĩa (cụm dài được ưu tiên).
  const reEsc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  function passageHTML(ex) {
    const P = ex.passage;
    if (!P) return '';
    const plain = P.paragraphs.join(' ').replace(/\[\[|\]\]/g, '');
    const gloss = P.glossary || [];
    const meaning = new Map(gloss.map((g) => [g.word.toLocaleLowerCase('vi'), g.en]));
    const words = gloss.map((g) => g.word).sort((x, y) => y.length - x.length).map(reEsc);
    const re = words.length ? new RegExp(`(?<![\\p{L}\\p{M}])(${words.join('|')})(?![\\p{L}\\p{M}])`, 'giu') : null;
    const wordBtn = (shown, en, color) =>
      `<button type="button" class="gw${color ? ' vk' : ''}"${color ? ` style="--vc:${color}"` : ''} data-w="${esc(shown)}" data-en="${esc(en)}">${esc(shown)}</button>`;
    const plainPart = (t) => {
      if (!re) return esc(t);
      let out = '', last = 0;
      t.replace(re, (m, _w, off) => {
        out += esc(t.slice(last, off)) + wordBtn(m, meaning.get(m.toLocaleLowerCase('vi')) || '');
        last = off + m.length; return m;
      });
      return out + esc(t.slice(last));
    };
    const para = (t) => t.split(/(\[\[.+?\]\])/).map((seg) => {
      const m = seg.match(/^\[\[(.+?)\]\]$/);
      if (!m) return plainPart(seg);
      const v = (D.verbs.find((x) => x.verb === m[1]) || {});
      return wordBtn(m[1], v.en || '', verbColor(m[1]));
    }).join('');
    return `<article class="reading" lang="vi">
        <div class="reading-head"><div><span class="lvl">${esc(ex.level || '')}</span><h4>${esc(P.heading)}</h4>${P.headingEn ? `<small>${esc(P.headingEn)}</small>` : ''}</div>
          <button class="speak" type="button" data-say="${esc(plain)}" aria-label="Nghe cả bài">🔊</button></div>
        ${P.paragraphs.map((t) => `<p>${para(t)}</p>`).join('')}
        <p class="tap-hint">👆 Chạm vào từ được gạch chân để xem nghĩa · <i>Tap an underlined word for its meaning</i></p>
      </article>
      ${gloss.length ? `<details class="gloss"><summary>Từ mới · New words (${gloss.length})</summary><dl>${gloss.map((g) => `<div><dt>${esc(g.word)}</dt><dd>${esc(g.en)}</dd></div>`).join('')}</dl></details>` : ''}
      <h4 class="q-head">Câu hỏi · Questions</h4>`;
  }

  // Bong bóng giải nghĩa khi chạm vào một từ trong bài đọc
  const pop = document.createElement('div');
  pop.className = 'word-pop'; pop.hidden = true; pop.setAttribute('role', 'status');
  document.body.appendChild(pop);
  let popFor = null;
  const hidePop = () => { pop.hidden = true; if (popFor) popFor.classList.remove('on'); popFor = null; };
  document.addEventListener('click', (e) => {
    const w = e.target.closest('.gw');
    if (!w) { if (!e.target.closest('.word-pop')) hidePop(); return; }
    if (popFor === w) { hidePop(); return; }
    hidePop();
    popFor = w; w.classList.add('on');
    pop.innerHTML = `<b>${esc(w.dataset.w)}</b><span>${esc(w.dataset.en || '—')}</span>
      <button class="speak sm" type="button" data-say="${esc(w.dataset.w)}" aria-label="Nghe">🔊</button>`;
    pop.hidden = false;
    const r = w.getBoundingClientRect(), pw = pop.offsetWidth, ph = pop.offsetHeight;
    const left = Math.max(8, Math.min(r.left + r.width / 2 - pw / 2, document.documentElement.clientWidth - pw - 8));
    const above = r.top - ph - 10 > 70;
    pop.classList.toggle('below', !above);
    pop.style.left = left + window.scrollX + 'px';
    pop.style.top = (above ? r.top - ph - 10 : r.bottom + 10) + window.scrollY + 'px';
    pop.style.setProperty('--ax', (r.left + r.width / 2 - left) + 'px');
    Speech.say(w.dataset.w);
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hidePop(); });
  window.addEventListener('resize', hidePop);

  function mcqExercise(root, ex) {
    let answered = 0, ok = 0;
    const render = () => {
      answered = 0; ok = 0;
      const body = passageHTML(ex) + `<ol class="mcq">${ex.items.map((q, i) => `
        <li class="mcq-q" data-i="${i}">
          <p class="sent">${esc(q.text).replace('___', '<span class="blank">___</span>')}</p>
          <div class="mcq-opts">${q.options.map((o) => `<button class="opt" type="button" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div>
          <p class="mcq-fb" aria-live="polite"></p>
        </li>`).join('')}</ol>`;
      root.innerHTML = exShell(root.id, ex, body, false);
    };
    root.addEventListener('click', (e) => {
      if (e.target.closest('[data-act="reset"]')) { render(); return; }
      const b = e.target.closest('.opt');
      if (!b) return;
      const li = b.closest('.mcq-q');
      if (li.classList.contains('done')) return;
      const q = ex.items[+li.dataset.i], ok_ = answers(q), right = ok_.includes(b.dataset.v);
      li.classList.add('done', right ? 'ok' : 'no');
      $$('.opt', li).forEach((o) => {
        o.disabled = true;
        if (ok_.includes(o.dataset.v)) o.classList.add('right');
      });
      if (!right) b.classList.add('wrong');
      const blank = $('.blank', li);
      if (blank) { blank.textContent = right ? b.dataset.v : ok_[0]; blank.classList.add(right ? 'is-good' : 'is-bad'); }
      const note = q.note ? ` <small>${esc(q.note)}</small>` : '';
      $('.mcq-fb', li).innerHTML = (right ? '✓ Đúng rồi!' : `✗ Sai rồi. Đáp án đúng: <b>${ok_.map(esc).join(' / ')}</b>`) + note;
      right ? Sfx.good() : Sfx.bad();
      answered++; if (right) ok++;
      if (answered === ex.items.length) setTimeout(() => showScore(root, ok, ex.items.length), 250);
    });
    render();
  }

  /* ---------- Bài tự luận: đọc câu trả lời, tìm cặp "động từ + món đồ" ---------- */
  const VERB_RE_SRC = '(mặc(?!\\s+dù)|đội|đi|đeo|quàng|thắt|cởi|mang(?!\\s+theo))';
  const B_ = '(?<![\\p{L}\\p{M}])', E_ = '(?![\\p{L}\\p{M}])';
  // Từ có thể đứng giữa "đi" và món đồ: "đi một đôi giày", "đi thêm tất"
  const FILLER = /^(?:\s|,|một|hai|ba|cái|chiếc|đôi|bộ|thêm|cả|những|các|vào)*$/u;

  function analyzeFree(text, lex) {
    const forms = [];
    lex.forEach((l) => [l.item, ...(l.alias || [])].forEach((f) => forms.push([f.toLocaleLowerCase('vi'), l])));
    forms.sort((a, b) => b[0].length - a[0].length);
    const byForm = new Map(forms);
    const itemRe = new RegExp(`${B_}(${forms.map((f) => reEsc(f[0])).join('|')})${E_}`, 'gu');
    const verbRe = new RegExp(`${B_}${VERB_RE_SRC}${E_}`, 'gu');
    const out = [];
    text.toLocaleLowerCase('vi').split(/[.!?;\n]+/).forEach((s) => {
      const items = [...s.matchAll(itemRe)].map((m) => ({ k: 'i', i: m.index, end: m.index + m[0].length, w: m[0] }));
      const verbs = [...s.matchAll(verbRe)]
        .map((m) => ({ k: 'v', i: m.index, end: m.index + m[1].length, w: m[1] }))
        .filter((v) => !items.some((it) => v.i < it.end && v.end > it.i)) // "quàng" trong "khăn quàng"
        .filter((v) => {
          if (v.w !== 'đi' && v.w !== 'mang') return true; // "đi làm", "đi bộ" không phải mang đồ
          const nx = items.find((it) => it.i >= v.end);
          return nx && FILLER.test(s.slice(v.end, nx.i));
        });
      let cur = null, neg = false;
      [...items, ...verbs].sort((a, b) => a.i - b.i).forEach((e) => {
        if (e.k === 'v') { cur = e.w; neg = /(?:không|chẳng|chưa)\s+$/u.test(s.slice(Math.max(0, e.i - 9), e.i)); }
        else out.push({ item: byForm.get(e.w), form: e.w, verb: cur, neg });
      });
    });
    return out;
  }

  function freeExercise(root, ex) {
    const lex = ex.lexicon;
    const findLex = (name) => lex.find((l) => l.item === name);
    const V = (v) => `<span class="vtag" style="--vc:${verbColor(v)}">${esc(v)}</span>`;
    const render = () => {
      const body = `<ol class="free">${ex.prompts.map((q, i) => `
        <li class="free-q" data-i="${i}">
          <p class="sent"><b>${esc(q.q)}</b><br><i>${esc(q.qEn)}</i></p>
          <textarea id="free-${i}" class="free-ta" rows="3" lang="vi" placeholder="Ví dụ: Tôi mặc …, tôi đội …, tôi đi …"></textarea>
          <div class="free-btns">
            <button class="btn primary" type="button" data-act="fcheck">✓ Kiểm tra</button>
            <button class="btn ghost" type="button" data-act="fsample">💬 Câu trả lời mẫu</button>
          </div>
          <div class="free-fb" aria-live="polite"></div>
          <p class="free-sample" hidden>💬 ${esc(q.sample)} <button class="speak sm" type="button" data-say="${esc(q.sample)}" aria-label="Nghe câu mẫu">🔊</button></p>
        </li>`).join('')}</ol>`;
      root.innerHTML = exShell(root.id, ex, body, false);
    };
    root.addEventListener('click', (e) => {
      const b = e.target.closest('[data-act]');
      if (!b) return;
      if (b.dataset.act === 'reset') { render(); return; }
      const li = b.closest('.free-q'), q = ex.prompts[+li.dataset.i];
      if (b.dataset.act === 'fsample') { const sp = $('.free-sample', li); sp.hidden = !sp.hidden; return; }
      const text = $('.free-ta', li).value.trim(), fb = $('.free-fb', li);
      if (!text) { fb.innerHTML = '<p class="warn">✍️ Hãy viết câu trả lời trước nhé. · <i>Write your answer first.</i></p>'; return; }
      const found = analyzeFree(text, lex);
      if (!found.length) {
        fb.innerHTML = '<p class="warn">🤔 Mình chưa thấy món đồ nào. Hãy viết câu có <b>động từ + món đồ</b>, ví dụ “Tôi mặc áo khoác”. · <i>No clothing items found. Write verb + item.</i></p>';
        return;
      }
      const seen = new Set(), rows = [];
      let bad = 0;
      found.forEach((r) => {
        const key = r.item.item + '|' + r.verb + '|' + r.neg;
        if (seen.has(key)) return; seen.add(key);
        const okV = r.item.verbs, right = okV.join(' / ');
        const neg = r.neg ? 'không ' : '';
        if (!r.verb) { bad++; rows.push(`<li class="no">⚠️ <b>${esc(r.form)}</b>: thiếu động từ → ${okV.map(V).join(' / ')} ${esc(r.form)}</li>`); }
        else if (okV.includes(r.verb) || r.verb === 'cởi') rows.push(`<li class="ok">✓ ${neg}${V(r.verb)} ${esc(r.form)}</li>`);
        else if (r.verb === 'mang' && okV.includes('đi')) rows.push(`<li class="ok">✓ mang ${esc(r.form)} <small>(cách nói miền Nam; trong bài dùng “đi ${esc(r.form)}”)</small></li>`);
        else { bad++; rows.push(`<li class="no">✗ ${neg}${esc(r.verb)} ${esc(r.form)} → <b>${neg}${esc(right)} ${esc(r.form)}</b></li>`); }
      });
      const wornNames = new Set(found.filter((r) => r.verb && r.verb !== 'cởi' && !r.neg).map((r) => r.item.item));
      const mentioned = new Set(found.filter((r) => !r.neg).map((r) => r.item.item));
      const misfit = (q.avoid || []).filter((x) => wornNames.has(x));
      const missing = (q.recommend || []).filter((g) => !g.split('|').some((x) => mentioned.has(x)));
      const sugg = missing.map((g) => { const x = g.split('|')[0], l = findLex(x); return `${l ? V(l.verbs[0]) : ''} ${esc(x)}`; });
      const allGood = !bad && !misfit.length;
      fb.innerHTML = `
        <p class="free-sum ${allGood ? 'is-good' : 'is-bad'}">${allGood
          ? `🎉 Dùng động từ đúng hết rồi! (${rows.length} cụm) · <i>All verbs correct!</i>`
          : `Có ${bad + misfit.length} chỗ cần sửa. · <i>${bad + misfit.length} thing(s) to fix.</i>`}</p>
        <ul class="free-list">${rows.join('')}</ul>
        ${misfit.map((x) => `<p class="warn">🤨 <b>${esc(x)}</b> không hợp với tình huống này. · <i>Not a good fit here.</i></p>`).join('')}
        ${sugg.length ? `<p class="free-hint">💡 Có thể thêm · <i>You could add:</i> ${sugg.join(', ')}</p>` : ''}`;
      allGood ? Sfx.good() : Sfx.bad();
    });
    render();
  }

  function renderExercises() {
    const E = D.exercises;
    const defs = [['ex1', E.fill, 'fill'], ['ex2', E.match, 'match'], ['ex3', E.picture, 'pic'], ['ex4', E.mcq, 'mcq'],
      ...(E.readings || []).map((r, i) => ['ex' + (5 + i), r, 'mcq']),
      ...(E.free ? [['ex' + (5 + (E.readings || []).length), E.free, 'free']] : [])];
    $('#exList').innerHTML = defs.map(([id]) => `<div class="ex-card" id="${id}"></div>`).join('');
    $('#exJump').innerHTML = defs.map(([id, ex]) => `<button class="chip-btn" type="button" data-jump="${id}">${esc(ex.title.split('·')[0].trim())}${ex.level ? ' · ' + esc(ex.level) : ''}</button>`).join('');
    $('#exJump').addEventListener('click', (e) => {
      const b = e.target.closest('[data-jump]');
      if (b) $('#' + b.dataset.jump).scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    defs.forEach(([id, ex, kind]) => {
      const root = $('#' + id);
      if (kind === 'mcq') mcqExercise(root, ex);
      else if (kind === 'free') freeExercise(root, ex);
      else selectExercise(root, ex, kind);
    });
  }

  /* ---------- Khởi động ---------- */
  window.App = { D, $, $$, esc, shuffle, store, Speech, Sfx, verbColor };
  FC.init();
  renderVerbs();
  renderExercises();
  // game.js chạy sau và gọi App.show lần đầu
  window.App.show = show;
  document.addEventListener('DOMContentLoaded', () => show(location.hash.slice(1), false));
})();
