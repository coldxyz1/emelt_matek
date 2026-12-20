/* Emelt matek – alkalmazáslogika (hash-router, nézetek, gyakorló, kártyák, keresés). */
(function () {
  'use strict';
  const D = window.DATA, G = window.GEN, CHECK = window.GENCHECK;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const main = $('#main');
  const RM = matchMedia('(prefers-reduced-motion: reduce)');

  const TOPICS = [
    { id: 'algebra', name: 'Algebra, számelmélet, logika' },
    { id: 'analizis', name: 'Függvények, sorozatok, analízis' },
    { id: 'geometria', name: 'Geometria, trigonometria, koordinátageometria' },
    { id: 'kombi', name: 'Kombinatorika, gráfok, valószínűség, statisztika' },
  ];
  const topicName = (id) => (TOPICS.find((t) => t.id === id) || {}).name || '';

  /* ---------- Tárolás (try/catch, mert privát módban dobhat) ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem('em_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('em_' + k, JSON.stringify(v)); } catch (e) { /* nincs tárhely */ } },
  };
  const seen = store.get('seen', {});
  const markSeen = (key) => { if (!seen[key]) { seen[key] = 1; store.set('seen', seen); } };
  const stats = store.get('stats', { ok: 0, all: 0, best: 0 });

  /* ---------- Képletek (KaTeX auto-render, betöltés után is) ---------- */
  let pending = [];
  function math(el) {
    if (window.renderMathInElement) {
      try {
        window.renderMathInElement(el, {
          delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }],
          throwOnError: false, strict: 'ignore',
        });
      } catch (e) { console.warn(e); }
    } else pending.push(el);
  }
  window.__mathReady = () => { const p = pending; pending = []; p.forEach((el) => el.isConnected && math(el)); if (window.__mathReadyCards && $('#fc')) window.__mathReadyCards(); };

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ptsNum = (p) => { const m = String(p || '').match(/(\d+)/); return m ? +m[1] : 0; };

  /* ---------- Lépésenkénti megoldás piros margós pontokkal ---------- */
  function stepsHTML(steps, revealAll) {
    return `<ol class="steps">${steps.map((s, i) => {
      const t = Array.isArray(s) ? s[0] : s.t, p = Array.isArray(s) ? s[1] : s.p;
      return `<li class="step${revealAll ? ' drawn' : ''}" ${revealAll || i === 0 ? '' : 'hidden'} data-p="${ptsNum(p)}"><div class="body">${t}</div>${p ? `<span class="mark">${esc(p)}</span>` : ''}</li>`;
    }).join('')}</ol>`;
  }
  function wireSteps(root, opts = {}) {
    const list = $('.steps', root), steps = $$('.step', list), total = steps.reduce((a, s) => a + +s.dataset.p, 0);
    const next = $('[data-act="next"]', root), all = $('[data-act="all"]', root), tally = $('.tally', root);
    let shown = steps.filter((s) => !s.hidden).length;
    const upd = () => {
      const got = steps.slice(0, shown).reduce((a, s) => a + +s.dataset.p, 0);
      if (tally) tally.innerHTML = total ? (shown === steps.length ? circleHTML(`${got}/${total} pont`) : `${got}/${total} pont`) : '';
      if (shown === steps.length) { if (next) next.disabled = true; if (all) all.disabled = true; const c = $('.circle', root); if (c) requestAnimationFrame(() => c.classList.add('on')); }
    };
    const draw = (s) => { s.hidden = false; s.classList.add('new'); requestAnimationFrame(() => s.classList.add('drawn')); math(s); };
    if (opts.firstDrawn !== false && steps[0]) draw(steps[0]);
    next && next.addEventListener('click', () => { if (shown < steps.length) { draw(steps[shown++]); upd(); steps[shown - 1].scrollIntoView({ block: 'nearest', behavior: RM.matches ? 'auto' : 'smooth' }); } });
    all && all.addEventListener('click', () => { while (shown < steps.length) draw(steps[shown++]); upd(); });
    upd();
  }
  const circleHTML = (txt) => `<span class="circle"><svg viewBox="0 0 120 50" preserveAspectRatio="none"><path d="M100 8 C 70 -2, 12 2, 6 24 C 2 44, 70 52, 108 38 C 124 30, 118 10, 88 6"/></svg>${txt}</span>`;
  const stepCtl = (hasPts) => `<div class="steps-ctl"><button class="btn small" data-act="next">Következő lépés</button><button class="btn small ghost" data-act="all">Teljes megoldás</button>${hasPts ? '<span class="tally"></span>' : ''}</div>`;

  /* ---------- Nézetek ---------- */
  function vHome() {
    const nT = D.types.length, nS = D.tetelek.length;
    const seenT = D.types.filter((t) => seen['t:' + t.id]).length, seenS = D.tetelek.filter((t) => seen['s:' + t.n]).length;
    const demo = D.types.find((t) => t.id === 'gyokos').pelda[0];
    return `<div class="page"><section class="hero">
      <div>
        <h1>Emelt matek érettségi,<span class="l2">pontról pontra.</span></h1>
        <p class="lede">Mind a ${nT} írásbeli feladattípus kidolgozva, a ${nS} szóbeli tétel definíciókkal és bizonyításokkal, és végtelen gyakorló feladat. Minden megoldás úgy van leírva, ahogy a javító tanár pontozza.</p>
        <div class="hero-cta"><a class="btn" href="#/tipusok">Feladattípusok</a><a class="btn ghost" href="#/tetelek">Szóbeli tételek</a><a class="btn ghost" href="#/gyakorlo">Gyakorlás</a></div>
      </div>
      <div class="paper demo" id="demo">
        <div class="task-no">7. feladat</div>
        <p class="task-q">${demo.q}</p>
        ${stepsHTML(demo.steps)}
        <div class="total"><span id="demoTotal"></span></div>
      </div>
    </section>

    <section class="block sheet wide"><h2>Az érettségi pontozása</h2>
      <div class="scroll-x"><table class="scoretable">
        <thead><tr><th>Vizsgarész</th><th class="hide-m">Feladatok</th><th class="num">Max. pont</th><th class="num">Haladásod</th></tr></thead>
        <tbody>
          <tr><td>Írásbeli I. rész<span class="show-m">4 kötelező feladat</span></td><td class="hide-m">4 feladat, mind kötelező</td><td class="num">51</td><td class="hand">${seenT}/${nT}</td></tr>
          <tr><td>Írásbeli II. rész<span class="show-m">5-ből 4 feladat</span></td><td class="hide-m">5 feladatból 4 választott, egyenként 16 pont</td><td class="num">64</td><td class="hand">↑ típusok</td></tr>
          <tr><td>Szóbeli<span class="show-m">1 tétel, 20 perc</span></td><td class="hide-m">1 húzott tétel, 20 perc</td><td class="num">35</td><td class="hand">${seenS}/${nS}</td></tr>
          <tr class="sum"><td>Összesen</td><td class="hide-m">240 perc írásbeli + 20 perc szóbeli</td><td class="num">150</td><td class="hand">${stats.ok} helyes</td></tr>
        </tbody></table></div>
      <p class="muted" style="margin-top:10px">A jobb oldali oszlop a saját haladásod: megnyitott típusok, tételek és helyesen megoldott gyakorló feladatok.</p>
    </section>

    <section class="block sheet wide"><h2>Tartalom</h2>${tocHTML()}</section></div>`;
  }
  function afterHome() {
    const demo = $('#demo'); const steps = $$('.step', demo); let i = 0, got = 0;
    const tot = steps.reduce((a, s) => a + +s.dataset.p, 0), totalEl = $('#demoTotal');
    const tick = () => {
      if (!demo.isConnected) return;
      if (i < steps.length) {
        const s = steps[i++]; s.hidden = false; s.classList.add('new'); requestAnimationFrame(() => s.classList.add('drawn'));
        got += +s.dataset.p; totalEl.textContent = `${got}/${tot} pont`;
        setTimeout(tick, RM.matches ? 0 : 750);
      } else {
        totalEl.innerHTML = circleHTML(`${tot}/${tot}`); requestAnimationFrame(() => $('.circle', demo).classList.add('on'));
      }
    };
    steps.forEach((s) => (s.hidden = true));
    setTimeout(tick, RM.matches ? 0 : 1100);
  }

  function tocHTML(filter) {
    return `<div class="toc-grid toc">${TOPICS.filter((tp) => !filter || filter === tp.id).map((tp) => {
      const items = D.types.filter((t) => t.topic === tp.id);
      return `<div><h3>${tp.name}</h3><ol>${items.map((t) => `<li><a class="spot" href="#/t/${t.id}"><span class="t">${t.title}</span><span class="dots"></span><span class="n">${(t.gyak || []).length + (t.gen ? 1 : 0) + (t.pelda || []).length}</span><span class="seen">${seen['t:' + t.id] ? '✓' : ''}</span></a></li>`).join('')}</ol></div>`;
    }).join('')}</div>`;
  }

  function vTypes() {
    return `<div class="page sheet wide"><p class="crumb">Írásbeli</p><h1>Feladattípusok</h1>
      <p class="lede">Témakörönként minden típus: mikor ismered fel, milyen lépésekben oldod meg, egy kidolgozott feladat pontozással, a tipikus hibák, és gyakorló feladatok. A szám a feladatok darabszáma (a ∞ generátor 1-nek számít).</p>
      <div class="filter" role="group" aria-label="Témakör szűrő"><button class="chip" aria-pressed="true" data-f="">Mind</button>${TOPICS.map((t) => `<button class="chip" aria-pressed="false" data-f="${t.id}">${t.name.split(',')[0]}</button>`).join('')}</div>
      <div id="tocWrap">${tocHTML()}</div></div>`;
  }
  function afterTypes() {
    $$('.chip').forEach((c) => c.addEventListener('click', () => {
      $$('.chip').forEach((x) => x.setAttribute('aria-pressed', String(x === c)));
      $('#tocWrap').innerHTML = tocHTML(c.dataset.f); math($('#tocWrap'));
    }));
  }

  function vType(id) {
    const i = D.types.findIndex((t) => t.id === id); if (i < 0) return v404();
    const t = D.types[i]; markSeen('t:' + id);
    const prev = D.types[i - 1], next = D.types[i + 1];
    const ex = (t.pelda || [])[0];
    return `<div class="page sheet"><p class="crumb"><a href="#/tipusok">Feladattípusok</a> / ${topicName(t.topic)}</p>
      <h1>${t.title}</h1>
      ${t.mikor ? `<div class="block" style="margin-top:1rem"><h2>Mikor találkozol vele?</h2>${t.mikor}</div>` : ''}
      ${t.modszer ? `<div class="block method"><h2>Megoldási módszer</h2>${t.modszer}</div>` : ''}
      ${ex ? `<div class="block" id="ex"><h2>Kidolgozott feladat</h2>
        <div class="paper problem"><p class="q">${ex.q}</p>${stepsHTML(ex.steps)}${stepCtl(true)}</div></div>` : ''}
      ${t.hibak ? `<div class="block mistakes"><h2>Tipikus hibák, amiért pontot vonnak le</h2>${t.hibak}</div>` : ''}
      <div class="block"><h2>Gyakorlás</h2>
        ${t.gen ? `<div class="paper drill" id="drill"></div>` : ''}
        ${(t.gyak || []).length ? `<h3>Feladatok megoldással</h3><div class="fixed-list">${t.gyak.map((g, k) => `<div class="paper problem fx" data-k="${k}"><p class="q"><b>${k + 1}.</b> ${g.q}</p>
          ${g.a ? `<details class="sol"><summary>Végeredmény</summary><p class="ans-key">${g.a}</p></details>` : ''}
          <details class="sol steps-d"><summary>Megoldás lépésenként</summary>${stepsHTML(g.steps)}${stepCtl(false)}</details></div>`).join('')}</div>` : ''}
      </div>
      <nav class="pager">${prev ? `<a href="#/t/${prev.id}"><small>← Előző</small>${prev.title}</a>` : '<span></span>'}${next ? `<a href="#/t/${next.id}" style="text-align:right"><small>Következő →</small>${next.title}</a>` : ''}</nav></div>`;
  }
  function afterType(id) {
    const t = D.types.find((x) => x.id === id); if (!t) return;
    const ex = $('#ex'); if (ex) wireSteps(ex);
    $$('.fx').forEach((el) => { const d = $('.steps-d', el); let wired = false; d.addEventListener('toggle', () => { if (d.open && !wired) { wired = true; wireSteps(d); } }); });
    if (t.gen && G[t.gen]) drill($('#drill'), () => G[t.gen](), null);
  }

  /* ---------- Gyakorló generátoros feladat ---------- */
  function drill(box, make, label, onResult) {
    let task;
    const render = () => {
      task = make();
      box.innerHTML = `<div class="head"><span class="tag">${label ? esc(label) : '∞ véletlen feladat'}</span></div>
        <p class="q">${task.q}</p>
        <div class="dock"><form class="answer" autocomplete="off"><input name="a" inputmode="text" aria-label="Válasz" placeholder="Válasz…"><button class="btn" type="submit">Ellenőrzés</button></form>
        <div class="fmt">Formátum: ${esc(task.fmt || 'szám')}. Tizedesvessző és tört (pl. 5/36) is jó.</div></div>
        <div class="verdict" aria-live="polite"></div>
        <div class="sol-area" hidden>${stepsHTML(task.steps)}${stepCtl(true)}</div>
        <div class="steps-ctl"><button class="btn small ghost" data-act="show">Megoldás lépésenként</button><button class="btn small ghost" data-act="new">Új feladat</button></div>`;
      math(box);
      const form = $('form', box), inp = $('input', box), ver = $('.verdict', box), sol = $('.sol-area', box);
      let wired = false, answered = false;
      const openSol = () => { if (!wired) { sol.hidden = false; wired = true; wireSteps(sol); } };
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const r = CHECK(task, inp.value);
        if (r.msg && !('ok' in r && r.ok)) { ver.className = 'verdict no'; ver.innerHTML = `Hmm. <span class="small">${esc(r.msg)}</span>`; }
        else if (r.ok) {
          ver.className = 'verdict ok'; ver.textContent = 'Helyes! ✓';
          burst($('button[type=submit]', box));
        } else {
          ver.className = 'verdict no'; ver.innerHTML = 'Nem jó. <span class="small">Próbáld újra, vagy nézd meg a megoldást lépésenként.</span>';
          box.classList.remove('shake'); void box.offsetWidth; box.classList.add('shake');
        }
        if (!answered && !r.msg) { answered = true; onResult && onResult(!!r.ok); }
      });
      $('[data-act="show"]', box).addEventListener('click', (e) => { openSol(); e.currentTarget.disabled = true; });
      $('[data-act="new"]', box).addEventListener('click', () => { render(); $('input', box).focus({ preventScroll: true }); });
    };
    render();
  }

  function vTetelek() {
    return `<div class="page sheet"><p class="crumb">Szóbeli</p><h1>A 25 szóbeli tétel</h1>
      <p class="lede">A 2026-os központi tételsor 25 címe, szó szerint. Minden tételnél: a felelet vázlata, a kimondandó definíciók, tételek bizonyítással, alkalmazások, matematikatörténet és egy kitűzött feladat. A szóbelin egy definíciót és egy tételt bizonyítással kell előadni – itt mindegyikből többet találsz, válassz!</p>
      <ol class="tlist">${D.tetelek.map((t) => `<li><a class="spot" href="#/s/${t.n}"><span class="no">${t.n}.</span><span>${t.title}</span><span class="seen">${seen['s:' + t.n] ? '✓' : ''}</span></a></li>`).join('')}</ol></div>`;
  }

  function vTetel(n) {
    n = +n; const i = D.tetelek.findIndex((t) => t.n === n); if (i < 0) return v404();
    const t = D.tetelek[i]; markSeen('s:' + n);
    const prev = D.tetelek[i - 1], next = D.tetelek[i + 1];
    return `<div class="page sheet"><p class="crumb"><a href="#/tetelek">Szóbeli tételek</a> / ${n}. tétel</p>
      <h1 class="long">${t.title}</h1>
      ${t.vazlat ? `<div class="block" style="margin-top:1rem"><h2>A felelet vázlata</h2><div class="outline">${t.vazlat}</div></div>` : ''}
      <div class="block"><h2>Definíciók</h2>${t.defs.map((d) => `<div class="paper defcard"><h3>${d.name}</h3>${d.html}</div>`).join('')}</div>
      <div class="block"><h2>Tételek és bizonyítások</h2>${t.thms.map((h, k) => `<div class="paper thm"><span class="label">Tétel ${k + 1}</span><h3>${h.name}</h3>${h.note}
        <details${k === 0 ? ' open' : ''}><summary class="btn small ghost">Bizonyítás</summary><div>${h.proof}</div></details></div>`).join('')}</div>
      ${t.alk ? `<div class="block"><h2>Alkalmazások</h2>${t.alk}</div>` : ''}
      ${t.tort ? `<div class="block"><h2>Matematikatörténet</h2>${t.tort}</div>` : ''}
      ${(t.feladat || []).length ? `<div class="block" id="sf"><h2>Kitűzött feladat</h2>${t.feladat.map((f) => `<div class="paper problem"><p class="q">${f.q}</p>${stepsHTML(f.steps)}${stepCtl(false)}</div>`).join('')}</div>` : ''}
      <nav class="pager">${prev ? `<a href="#/s/${prev.n}"><small>← ${prev.n}. tétel</small>${prev.plain.split('.')[0]}</a>` : '<span></span>'}${next ? `<a href="#/s/${next.n}" style="text-align:right"><small>${next.n}. tétel →</small>${next.plain.split('.')[0]}</a>` : ''}</nav></div>`;
  }
  function afterTetel() { $$('#sf .problem').forEach((p) => wireSteps(p)); }

  /* ---------- Gyakorló oldal: vegyes feladatok + kártyák ---------- */
  let gyTab = 'mix', gyTopic = '';
  function vGyak() {
    return `<div class="page sheet"><p class="crumb">Gyakorló</p><h1>Gyakorlás</h1>
      <div class="tabs" role="tablist"><button role="tab" aria-selected="${gyTab === 'mix'}" data-tab="mix">Vegyes feladatok</button><button role="tab" aria-selected="${gyTab === 'cards'}" data-tab="cards">Definíció- és tételkártyák</button></div>
      <div id="gyBody"></div></div>`;
  }
  function afterGyak() {
    $$('.tabs button').forEach((b) => b.addEventListener('click', () => { gyTab = b.dataset.tab; $$('.tabs button').forEach((x) => x.setAttribute('aria-selected', String(x === b))); paintGy(); }));
    paintGy();
  }
  function paintGy() {
    const body = $('#gyBody');
    if (gyTab === 'mix') {
      body.innerHTML = `<p class="muted">Véletlenszerű, érettségi stílusú feladatok a kiválasztott témakörökből. Minden feladathoz lépésenkénti, pontozott megoldás tartozik.</p>
        <div class="filter" role="group" aria-label="Témakör"><button class="chip" data-f="" aria-pressed="${!gyTopic}">Minden témakör</button>${TOPICS.map((t) => `<button class="chip" data-f="${t.id}" aria-pressed="${gyTopic === t.id}">${t.name.split(',')[0]}</button>`).join('')}</div>
        <div class="stats"><span>Helyes:<b id="sOk">${stats.ok}</b></span><span>Próbálkozás:<b id="sAll">${stats.all}</b></span><span>Sorozat:<b id="sStr">0</b></span><span>Legjobb sorozat:<b id="sBest">${stats.best}</b></span></div>
        <div class="paper drill" id="mix"></div>`;
      $$('.chip', body).forEach((c) => c.addEventListener('click', () => { gyTopic = c.dataset.f; paintGy(); }));
      let streak = 0;
      const pool = D.types.filter((t) => t.gen && G[t.gen] && (!gyTopic || t.topic === gyTopic));
      let cur;
      drill($('#mix'), () => { cur = pool[Math.floor(Math.random() * pool.length)]; return G[cur.gen](); }, null, (ok) => {
        stats.all++; if (ok) { stats.ok++; streak++; stats.best = Math.max(stats.best, streak); } else streak = 0;
        store.set('stats', stats);
        $('#sOk').textContent = stats.ok; $('#sAll').textContent = stats.all; $('#sStr').textContent = streak; $('#sBest').textContent = stats.best;
      });
      // A címke a feladattípusra mutat
      const fixTag = () => { const tag = $('#mix .tag'); if (tag && cur) tag.innerHTML = `<a href="#/t/${cur.id}">${cur.title}</a>`; math(tag); };
      fixTag(); $('#mix').addEventListener('click', (e) => { if (e.target.closest('[data-act="new"]')) setTimeout(fixTag, 0); });
    } else cards(body);
  }

  function cards(body) {
    const deck = [];
    D.tetelek.forEach((t) => {
      t.defs.forEach((d) => deck.push({ kind: `Definíció · ${t.n}. tétel`, front: d.name, back: d.html }));
      t.thms.forEach((h) => deck.push({ kind: `Tétel + bizonyítás · ${t.n}. tétel`, front: h.name, back: (h.note || '') + h.proof }));
    });
    let order = store.get('cardOrder', null);
    if (!order || order.length !== deck.length) { order = deck.map((_, i) => i).sort(() => Math.random() - 0.5); }
    let pos = store.get('cardPos', 0) % deck.length, known = store.get('known', {});
    body.innerHTML = `<p class="muted">Koppints a kártyára a megfordításhoz (vagy szóköz). A szóbelin a definíció pontos kimondása 2, a tétel kimondása 2, a bizonyítása 4 pontot ér.</p>
      <div class="stats"><span>Kártya:<b id="cPos"></b></span><span>Tudom:<b id="cKnown"></b></span></div>
      <div class="card-stage"><div class="fcard paper" id="fc" tabindex="0" role="button" aria-label="Kártya megfordítása"><div class="face front"></div><div class="face back"></div></div></div>
      <div class="card-ctl dock"><button class="btn ghost" data-c="prev">← Előző</button><button class="btn" data-c="flip">Fordít</button><button class="btn ghost" data-c="again">Még gyakorlom</button><button class="btn red" data-c="ok">Tudom ✓</button></div>`;
    const fc = $('#fc');
    const show = () => {
      const c = deck[order[pos]];
      fc.style.transition = 'none'; fc.classList.remove('flip'); void fc.offsetWidth; fc.style.transition = '';
      $('.front', fc).innerHTML = `<span class="kind">${c.kind}</span><h3>${c.front}</h3><span class="hint">Mondd ki / bizonyítsd fejben, aztán fordíts.</span>`;
      $('.back', fc).innerHTML = `<span class="kind">${c.kind}</span><div style="margin-top:10px">${c.back}</div>`;
      math(fc);
      fitCard();
      $('#cPos').textContent = `${pos + 1}/${deck.length}`; $('#cKnown').textContent = Object.keys(known).length;
      store.set('cardOrder', order); store.set('cardPos', pos);
    };
    function fitCard() { // a kártya magassága igazodik a hosszabb oldalhoz, így nincs belső görgetés
      fc.style.minHeight = '260px'; requestAnimationFrame(() => { const h = Math.max(...$$('.face', fc).map((f) => f.scrollHeight)); fc.style.minHeight = Math.max(260, h + 2) + 'px'; });
    }
    window.__mathReadyCards = fitCard;
    const go = (d) => { pos = (pos + d + deck.length) % deck.length; show(); };
    fc.addEventListener('click', () => fc.classList.toggle('flip'));
    fc.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); fc.classList.toggle('flip'); } });
    // Húzás balra/jobbra mobilon
    let sx = null;
    fc.addEventListener('pointerdown', (e) => { sx = e.clientX; });
    fc.addEventListener('pointerup', (e) => { if (sx == null) return; const dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 60) { e.stopPropagation(); go(dx < 0 ? 1 : -1); } });
    fc.addEventListener('pointercancel', () => { sx = null; });
    $$('[data-c]', body).forEach((b) => b.addEventListener('click', () => {
      const a = b.dataset.c;
      if (a === 'flip') fc.classList.toggle('flip');
      else if (a === 'prev') go(-1);
      else if (a === 'ok') { known[order[pos]] = 1; store.set('known', known); burst(b); go(1); }
      else if (a === 'again') { delete known[order[pos]]; store.set('known', known); const cur = order.splice(pos, 1)[0]; order.splice(Math.min(order.length, pos + 4), 0, cur); show(); }
    }));
    show();
  }

  function vVizsga() {
    return `<div class="page sheet"><p class="crumb">Tudnivalók</p><h1>Vizsgaleírás és írásmód</h1>
      <p class="lede">Az emelt szintű matematika érettségi írásbelivel és mindenki számára kötelező szóbelivel zárul. Itt azt találod, hogyan épül fel, és hogyan kell leírni egy megoldást, hogy minden pontot megkapj.</p>
      <p>Az oldal a <b>2024. május–júniusi vizsgaidőszaktól érvényes részletes vizsgakövetelményeket</b> követi – 2026-ban is ezek vannak érvényben –, a szóbeli tételek pedig a 2026-os központi tételsor címeit szó szerint.</p>
      <h2>Írásbeli: 240 perc, 115 pont</h2>
      <ul><li><b>I. rész:</b> 4 feladat (összesen 51 pont), mind kötelező. Emelt szinten egyszerűbbnek számítanak, többnyire középszintű tudással is megoldhatók; közülük legalább három több részkérdésből áll.</li>
      <li><b>II. rész:</b> 5 feladat, egyenként 16 pont, ebből <b>4-et kell megoldani</b> (64 pont). Legalább kettő valós élethelyzetet dolgoz fel: szövegértés, modellalkotás és az eredmény értelmezése is kell hozzá. A ki nem választott feladat sorszámát be kell írni a kijelölt négyzetbe. Ha ezt nem teszed meg, és mind az ötbe belekezdesz, a kitűzés szerinti utolsó feladat nem kerül értékelésre.</li>
      <li>Az időt szabadon oszthatod be a két rész és a feladatok között, a sorrendet is te döntöd el.</li>
      <li>Segédeszközök: függvénytáblázat (akár többféle is), szöveges adatok tárolására és megjelenítésére nem alkalmas zsebszámológép, körző, vonalzó, szögmérő.</li></ul>
      <h2>Mi változott 2024-től (és érvényes 2026-ban)?</h2>
      <ul>
        <li><b>A vizsga szerkezete nem változott</b> (240 perc, 51 + 64 pont, kötelező szóbeli), a témakörök tartalma igen.</li>
        <li><b>Új emelt szintű gráfelmélet:</b> séta, kör, komplementer gráf, izomorf gráfok, a teljes gráf éleinek száma, és bizonyítandó: bármely legalább 2 csúcsú egyszerű gráfban van két azonos fokú csúcs. → <a href="#/t/graf">Gráfok</a>, <a href="#/s/16">16. tétel</a></li>
        <li><b>Statisztika:</b> doboz-ábrák összehasonlítása, középérték választása indoklással, következtetések levonása adatokból; kvartilis, átlagos abszolút eltérés. → <a href="#/t/statisztika">Leíró statisztika</a>, <a href="#/s/8">8. tétel</a></li>
        <li><b>Hatványfüggvények</b> ($x^n$) tulajdonságai és alkalmazása emelt követelmény lett. → <a href="#/t/fuggvenytrans">Függvénytulajdonságok</a></li>
        <li><b>Pénzügyi számítások</b> (gyűjtőjáradék, törlesztőrészlet) már középszinten is szerepelnek, emelten a 10. tétel része. → <a href="#/t/kamat">Kamatos kamat</a></li>
        <li>Lekerült: logaritmusos egyenletrendszerek, az $x$ tengellyel párhuzamos tengelyű parabola, az általános függvénytranszformációs alak. Ezek az oldalon nem szerepelnek gyakorló feladatként.</li>
        <li>A Pitagorasz-, a Thalész- és a szinusztétel bizonyítása középszintű követelmény lett – a szóbelin továbbra is jó választás bizonyítandó tételnek.</li>
      </ul>
      <h2>Így írd le, hogy megkapd a pontokat</h2>
      <ol class="rules">
        <li><b>Gondolatmenet, nem csak eredmény.</b> A javítókulcs lépésenként pontoz. A puszta végeredmény indoklás nélkül általában csak töredékpontot ér.</li>
        <li><b>Kikötések és értelmezési tartomány</b> (gyökös, logaritmusos, törtes egyenletek). Ezért külön pont jár, és ezek nélkül a hamis gyök bent maradhat.</li>
        <li><b>Ellenőrzés:</b> behelyettesítéssel, vagy hivatkozz arra, hogy ekvivalens átalakításokat végeztél. Nem ekvivalens lépés (négyzetre emelés, beszorzás ismeretlennel) után kötelező.</li>
        <li><b>Nevezd meg a felhasznált tételt</b>: „a koszinusztétel szerint", „a Viète-formulák alapján", „a logaritmus azonossága miatt". Ha egy tétel feltétele van (pl. derékszög), mondd ki, hogy teljesül.</li>
        <li><b>Geometriában készíts ábrát</b>, és jelöld rajta a betűzést és az adatokat. Ez gyakran maga is pontot ér, és a javító ebből követi a gondolatmenetedet.</li>
        <li><b>Kerekíts csak a végén</b>, a közbülső eredményeket pontosabban vidd tovább. A végeredményt a feladat által kért pontossággal és <span class="note">mértékegységgel</span> add meg.</li>
        <li><b>Szöveges feladatnál szöveges válasz:</b> „A doboz térfogata 4 cm-es kivágásnál maximális, 1024 cm³." Írd le az ismeretlenek jelentését és a lehetséges értékeik halmazát is.</li>
        <li><b>Szélsőértéknél igazolj:</b> az $f'(x)=0$ önmagában nem elég, mutasd meg az előjelváltást (vagy $f''$ előjelét), és nézd meg az értelmezési tartomány végpontjait is.</li>
        <li><b>Valószínűségnél nevezd meg a modellt</b> (klasszikus, binomiális, hipergeometrikus), írd fel a képletet a konkrét számokkal, és csak utána számolj.</li>
        <li><b>A számológépes lépést is írd fel:</b> pl. $\\binom{10}{3}=120$ vagy $\\lg 1{,}4 / \\lg 1{,}04 \\approx 8{,}58$. A gép használata nem helyettesíti a matematikai indoklást.</li>
        <li><b>Ha több megoldás van, mindet add meg</b> (pl. trigonometrikus egyenlet, paraméteres feladat), periódussal vagy a megadott intervallumra szűkítve.</li>
        <li><b>Az áthúzott rész nem számít.</b> Ha két különböző megoldást hagysz bent, a javító csak az egyiket értékeli (általában a gyengébbet), ezért húzd át a rosszat.</li>
      </ol>
      <h2>Szóbeli: 20 perc, 35 pont</h2>
      <p>A 25 központi tételből egyet húzol, majd felkészülés után önállóan, összefüggően fejted ki. A vizsgáztató csak akkor kérdez közbe, ha teljesen elakadtál vagy rossz irányba mentél.</p>
      <div class="scroll-x"><table class="scoretable"><thead><tr><th>Szempont</th><th class="num">Pont</th></tr></thead><tbody>
        <tr><td>A felelet felépítése, tartalma (logikus, arányos, tartalmilag gazdag)</td><td class="num">10</td></tr>
        <tr><td>Egy definíció pontos kimondása</td><td class="num">2</td></tr>
        <tr><td>Egy tétel kimondása (2) és bizonyítása (4)</td><td class="num">6</td></tr>
        <tr><td>A kitűzött feladat megoldása (5, ha segítség kellett az elinduláshoz)</td><td class="num">8</td></tr>
        <tr><td>Alkalmazások, matematikatörténeti vonatkozások</td><td class="num">4</td></tr>
        <tr><td>Matematikai nyelvhasználat, kommunikáció</td><td class="num">5</td></tr>
        <tr class="sum"><td>Összesen</td><td class="num">35</td></tr></tbody></table></div>
      <h3>Felelet-sablon (kb. 20 perc)</h3>
      <ol><li>Bevezetés: a témakör helye, alapfogalmak (1–2 perc).</li><li>Definíció pontosan, a nevével együtt (1 perc).</li><li>Tétel kimondása, majd bizonyítása lépésenként, a táblán / papíron vázlattal (5–6 perc).</li><li>A kitűzött feladat megoldása hangosan gondolkodva (5–6 perc).</li><li>Alkalmazások: legalább 2–3 konkrét példa, matematikán belül és kívül, plusz egy történeti vonatkozás (2–3 perc).</li></ol>
      <p class="muted">A tételcímek a 2026. május–júniusi vizsgaidőszak hivatalos 25 tételes tételsorát követik. Ha az Oktatási Hivatal egy későbbi évre módosítja őket, a hivatalos lista az irányadó.</p></div>`;
  }

  const v404 = () => `<div class="page sheet"><h1>Ez az oldal nem létezik</h1><p>Lehet, hogy elírás van a címben. <a href="#/">Vissza a kezdőlapra</a>, vagy keress a jobb felső sarokban.</p></div>`;

  /* ---------- Router + View Transitions ---------- */
  const routes = [
    [/^#?\/?$/, () => [vHome(), afterHome, 'home']],
    [/^#\/tipusok$/, () => [vTypes(), afterTypes, 'tipusok']],
    [/^#\/t\/([\w-]+)$/, (m) => [vType(m[1]), () => afterType(m[1]), 'tipusok']],
    [/^#\/tetelek$/, () => [vTetelek(), null, 'tetelek']],
    [/^#\/s\/(\d+)$/, (m) => [vTetel(m[1]), afterTetel, 'tetelek']],
    [/^#\/gyakorlo$/, () => [vGyak(), afterGyak, 'gyakorlo']],
    [/^#\/vizsga$/, () => [vVizsga(), null, 'vizsga']],
  ];
  let first = true;
  function render() {
    const h = location.hash || '#/';
    let out = [v404(), null, ''];
    for (const [re, fn] of routes) { const m = h.match(re); if (m) { out = fn(m); break; } }
    const swap = () => {
      main.innerHTML = out[0];
      $$('[data-nav]').forEach((a) => { if (a.dataset.nav === out[2]) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
      math(main);
      out[1] && out[1]();
      spotlight(main);
      if (!first) window.scrollTo(0, 0);
      const h1 = $('h1', main); document.title = (h1 ? h1.textContent.replace(/\s+/g, ' ').trim() + ' – ' : '') + 'Emelt matek';
    };
    if (!first && document.startViewTransition && !RM.matches) {
      try { const vt = document.startViewTransition(swap); vt.ready.catch(() => {}); vt.finished.catch(() => {}); vt.updateCallbackDone.catch(() => {}); } catch (e) { swap(); }
    } else swap();
    if (first) { first = false; window.__bootHide && window.__bootHide(); }
  }
  window.addEventListener('hashchange', render);

  /* ---------- Szövegkiemelő spotlight (pointer követés) ---------- */
  function spotlight(root) {
    $$('.spot', root).forEach((el) => el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect(); el.style.setProperty('--mx', `${e.clientX - r.left}px`); el.style.setProperty('--my', `${e.clientY - r.top}px`);
    }));
  }

  /* ---------- Tintafolt-konfetti helyes válasznál ---------- */
  const fx = $('#fx'), ctx = fx.getContext('2d'); let parts = [], raf = 0;
  function sizeFx() { const d = Math.min(devicePixelRatio || 1, 2); fx.width = innerWidth * d; fx.height = innerHeight * d; ctx.setTransform(d, 0, 0, d, 0, 0); }
  sizeFx(); addEventListener('resize', sizeFx);
  function burst(el) {
    if (RM.matches || !el) return;
    const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    const cols = ['#c8102e', '#1f3d8f', '#17223b', '#f2c200'];
    for (let i = 0; i < 46; i++) {
      const a = Math.random() * Math.PI * 2, v = 3 + Math.random() * 6;
      parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 4, r: 2 + Math.random() * 3.5, c: cols[i % cols.length], life: 1, rot: Math.random() * 6, w: Math.random() < 0.5 });
    }
    if (!raf) raf = requestAnimationFrame(tickFx);
  }
  function tickFx() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    parts = parts.filter((p) => p.life > 0);
    for (const p of parts) {
      p.vy += 0.25; p.vx *= 0.985; p.x += p.vx; p.y += p.vy; p.life -= 0.016; p.rot += 0.2;
      ctx.globalAlpha = Math.max(0, p.life); ctx.fillStyle = p.c;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      if (p.w) ctx.fillRect(-p.r, -p.r / 3, p.r * 2, p.r / 1.5); else { ctx.beginPath(); ctx.arc(0, 0, p.r, 0, 7); ctx.fill(); }
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    raf = parts.length ? requestAnimationFrame(tickFx) : 0;
    if (!raf) ctx.clearRect(0, 0, innerWidth, innerHeight);
  }

  /* ---------- Keresés ---------- */
  const dlg = $('#search'), q = $('#q'), qres = $('#qres');
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\$[^$]*\$/g, ' ');
  const index = [
    ...D.types.map((t) => ({ href: `#/t/${t.id}`, title: t.plain, sub: topicName(t.topic), hay: norm(t.plain + ' ' + (t.mikor || '') + ' ' + t.id) })),
    ...D.tetelek.map((t) => ({ href: `#/s/${t.n}`, title: `${t.n}. tétel: ${t.plain}`, sub: 'Szóbeli tétel', hay: norm(`${t.n}. tetel ${t.plain} ${t.defs.map((d) => d.plain).join(' ')} ${t.thms.map((h) => h.plain).join(' ')}`) })),
    { href: '#/vizsga', title: 'Vizsgaleírás és írásmód', sub: 'Pontozás, segédeszközök, szóbeli', hay: 'vizsga pontozas szobeli irasbeli segedeszkoz fuggvenytabla' },
  ];
  let act = 0;
  function doSearch() {
    const terms = norm(q.value).split(/\s+/).filter(Boolean);
    const score = (it) => { const t = norm(it.title); return terms.reduce((a, w) => a + (t.startsWith(w) ? 4 : t.includes(w) ? 2 : 0), 0); };
    const hits = terms.length ? index.filter((it) => terms.every((w) => it.hay.includes(w))).map((it, i) => [score(it), i, it]).sort((a, b) => b[0] - a[0] || a[1] - b[1]).map((x) => x[2]).slice(0, 12) : index.slice(0, 8);
    act = 0;
    qres.innerHTML = hits.length ? hits.map((h, i) => `<li><a href="${h.href}" class="${i === 0 ? 'act' : ''}">${esc(h.title.replace(/\$/g, ''))}<small>${esc(h.sub)}</small></a></li>`).join('') : '<li class="muted" style="padding:12px">Nincs találat. Próbálj rövidebb szót, pl. „log" vagy „kör".</li>';
  }
  const openSearch = () => { if (dlg.open) return; dlg.showModal(); q.value = ''; doSearch(); q.focus(); };
  $('#searchBtn').addEventListener('click', openSearch);
  q.addEventListener('input', doSearch);
  q.addEventListener('keydown', (e) => {
    const links = $$('a', qres); if (!links.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); links[act].classList.remove('act'); act = (act + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length; links[act].classList.add('act'); links[act].scrollIntoView({ block: 'nearest' }); }
    if (e.key === 'Enter') { e.preventDefault(); location.hash = links[act].getAttribute('href'); dlg.close(); }
  });
  qres.addEventListener('click', (e) => { if (e.target.closest('a')) dlg.close(); });
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  addEventListener('keydown', (e) => {
    if (e.key === '/' && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); }
  });

  /* ---------- Service worker (network-first) ---------- */
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }

  render();
})();
