(() => {
  'use strict';
  const DATA_URL = './media/little_mg/mg_data.json';
  const SPREADS_PER_BATCH = 5;
  const MAX_MOUNTED = 12;

  const $ = (s) => document.querySelector(s);
  const wall = $('#mg-canvas');
  const sentinel = $('#mg-sentinel');
  const box = $('#mg-dialog');
  const player = $('#dlgVideo');
  const seedInput = $('#seedInput');
  const countLabel = $('#countLabel');
  const mobile = matchMedia('(max-width: 760px)');

  const fonts = [
    '"Bricolage Grotesque","Arial Black",Arial',
    '"Space Grotesk","Helvetica Neue",Arial',
    '"JetBrains Mono",Consolas,monospace'
  ];

  const CAT_LABELS = {
    type: 'Typography',
    vfx: 'Visual Effects',
    cg: '3D Motion',
    ad: 'Advertising'
  };

  const PLANS = [
    [[64, 5, 30], [38, 22, 19], [3, 40, 23], [46, 51, 30], [11, 61, 16], [3, 0, 38], [56, 33, 40], [7, 17, 28], [79, 46, 19]],
    [[5, 4, 29], [65, 26, 19], [32, 42, 22], [4, 53, 24], [72, 5, 18], [44, 1, 28], [24, 29, 38], [68, 57, 29], [40, 63, 23]],
    [[45, 4, 29], [10, 25, 19], [72, 37, 22], [31, 47, 34], [4, 8, 13], [6, 0, 36], [28, 29, 40], [70, 56, 27], [5, 55, 21]],
    [[58, 9, 30], [29, 8, 19], [6, 44, 31], [57, 48, 24], [83, 53, 14], [3, 2, 28], [34, 36, 40], [5, 24, 22], [39, 50, 17]]
  ];
  const PHONE_PLAN = [[4, 20, 52], [65, 32, 29], [6, 98, 36], [34, 134, 60], [72, 7, 24], [4, 2, 64], [40, 84, 56], [5, 68, 56], [0, 0, 0]];

  let config = { video_base_url: './media/little_mg/videos/', poster_base_url: './media/little_mg/posters/' };
  let allItems = [];
  let currentCat = 'all';
  let seed = 100000;
  let rand = () => Math.random();
  let spreadsPlan = [];
  let renderedSpreads = 0;
  let order = [];
  let nodes = [];
  let words = [];
  let pos = 0;
  let paused = false;

  let raf = 0, dx = 0, dy = 0, tx = 0, ty = 0;
  let smoothScroll = scrollY;

  const mountedVideos = new Set();
  const visibleVideos = new Set();

  const enc = (n) => encodeURIComponent(n);
  const vidUrl = (a) => config.video_base_url + enc(a.video);
  const imgUrl = (a) => config.poster_base_url + enc(a.poster);
  const catText = (a) => (a.cat || 'cg').split(' ').map((k) => CAT_LABELS[k] || k).join(' / ');

  function makeRand(s) {
    return () => {
      s = (Math.imul(1664525, s) + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function mix(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const k = Math.floor(rand() * (i + 1));
      [a[k], a[i]] = [a[i], a[k]];
    }
    return a;
  }

  function freshSeed() {
    let n;
    do { n = Math.floor(100000 + Math.random() * 900000); } while (n === seed);
    return n;
  }

  function makeEl(tag, cls, parent, text) {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text !== undefined) el.textContent = text;
    parent.append(el);
    return el;
  }

  // --- 2-Viewport Memory Liberation Engine ---
  function mountVideo(v) {
    if (!v.isConnected) return;
    if (!v.hasAttribute('src')) {
      v.src = vidUrl(v._data);
      v.addEventListener('loadeddata', () => v.classList.add('is-ready'), { once: true });
    }
    mountedVideos.add(v);
    if (!paused && !box.open && !document.hidden) {
      v.play().catch(() => {});
    }
    if (mountedVideos.size > MAX_MOUNTED) {
      evictFarthest(v);
    }
  }

  function unloadVideo(v) {
    if (!v) return;
    try {
      v.pause();
      v.classList.remove('is-ready');
      if (v.hasAttribute('src')) {
        v.removeAttribute('src');
        v.load();
      }
    } catch (_) {}
    mountedVideos.delete(v);
    visibleVideos.delete(v);
  }

  function evictFarthest(keep) {
    const mid = innerHeight / 2;
    let far = null, maxD = -1;
    for (const v of mountedVideos) {
      if (v === keep || visibleVideos.has(v)) continue;
      const r = v.getBoundingClientRect();
      const d = Math.abs((r.top + r.bottom) / 2 - mid);
      if (d > maxD) { maxD = d; far = v; }
    }
    if (far) unloadVideo(far);
  }

  function syncPlayback() {
    $('#pauseBtn').textContent = paused ? 'PLAY' : 'PAUSE';
    for (const v of mountedVideos) {
      if (!paused && !box.open && !document.hidden && visibleVideos.has(v)) {
        if (!v.hasAttribute('src')) mountVideo(v);
        else v.play().catch(() => {});
      } else {
        v.pause();
      }
    }
    wake();
  }

  const playIO = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const v = e.target;
      if (!v.isConnected) continue;
      if (e.isIntersecting) {
        visibleVideos.add(v);
        mountVideo(v);
      } else {
        visibleVideos.delete(v);
        v.pause();
      }
    }
  }, { rootMargin: '35% 0px 35% 0px' });

  const memIO = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) unloadVideo(e.target);
    }
  }, { rootMargin: '200% 0px 200% 0px' });

  const sentinelIO = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) renderNextSpreads();
  }, { rootMargin: '900px 0px' });

  function buildLayout(s) {
    seed = s;
    seedInput.value = String(s);
    rand = makeRand(s);

    playIO.disconnect();
    memIO.disconnect();
    for (const v of Array.from(mountedVideos)) unloadVideo(v);
    wall.replaceChildren();
    nodes = [];
    words = [];
    order = [];
    spreadsPlan = [];
    renderedSpreads = 0;

    const pool = currentCat === 'all'
      ? allItems
      : allItems.filter((a) => (a.cat || '').split(' ').includes(currentCat));

    countLabel.textContent = `/// LITTLE MG · ${pool.length} WORKS`;

    const tall = mix(pool.filter((a) => a.width / a.height <= 1.05));
    const flat = mix(pool.filter((a) => a.width / a.height > 1.05));

    const numSpreads = Math.ceil(pool.length / 5);
    let patternBag = [];
    let fontBag = [];

    for (let i = 0; i < numSpreads; i++) {
      if (!patternBag.length) patternBag = mix([0, 1, 2, 3]);
      if (!fontBag.length) fontBag = mix(fonts);

      const row = [];
      const pickFlat = () => flat.length ? flat.pop() : (tall.length ? tall.pop() : null);
      const pickTall = () => tall.length ? tall.pop() : (flat.length ? flat.pop() : null);

      const c0 = pickFlat(); if (c0) row.push(c0);
      const c1 = pickTall(); if (c1) row.push(c1);
      for (let k = 0; k < 3; k++) {
        const c = pickFlat();
        if (c) row.push(c);
      }
      if (!row.length) break;

      const widest = row.reduce((a, b) => (a.width / a.height > b.width / b.height ? a : b));
      if (widest.width / widest.height > 2) {
        const j = row.indexOf(widest);
        [row[0], row[j]] = [row[j], row[0]];
      }

      const base = order.length;
      order.push(...row);

      // Pure upward parallax speeds (px of extra upward travel across viewport):
      // Every item moves UPWARD as you scroll down — only at different speeds!
      // 0 = 1.0x base speed, +55 = ~1.06x, +115 = ~1.12x, +190 = ~1.20x
      const videoSpeeds = mix([0, 45, 95, 145, 70]);
      const wordSpeeds = rand() < 0.5 ? [190, 120] : [130, 195];
      const noteSpeeds = [25, 60];

      spreadsPlan.push({
        idx: i,
        totalSpreads: numSpreads,
        base,
        row,
        pattern: patternBag.pop(),
        font: fontBag.pop() + ',"ZevHeiTC-N Web",sans-serif',
        flip: rand() < 0.5,
        jitters: Array.from({ length: 9 }, () => rand()),
        depths: [...videoSpeeds, ...wordSpeeds, ...noteSpeeds]
      });
    }

    renderNextSpreads();
    syncPlayback();
  }

  function shortWord(en) {
    const clean = (en || 'MOTION').replace(/[^A-Za-z0-9\s\-&]/g, '').trim();
    const parts = clean.split(/\s+/);
    return parts.slice(0, 2).join(' ') || 'MOTION';
  }

  function renderNextSpreads() {
    if (renderedSpreads >= spreadsPlan.length) {
      sentinel.textContent = `END OF ARCHIVE — ${order.length} WORKS · SEED #${seed}`;
      return;
    }

    const end = Math.min(renderedSpreads + SPREADS_PER_BATCH, spreadsPlan.length);
    const frag = document.createDocumentFragment();
    const newlyAddedWords = [];

    for (let si = renderedSpreads; si < end; si++) {
      const sp = spreadsPlan[si];
      const section = makeEl('section', 'mg-spread', frag);
      const plan = mobile.matches ? PHONE_PLAN : PLANS[sp.pattern];

      function place(el, k, ampOverride) {
        let [x, y, w] = plan[k];
        const jitter = sp.jitters[k];
        const depth = sp.depths[k];
        if (k < 5) {
          const nw = w * (0.88 + 0.14 * jitter);
          x += (w - nw) * 0.5;
          w = nw;
        }
        if (sp.flip) x = 100 - x - w;
        el.style.cssText = `left:${x}%;top:${y}cqw;width:${w}%;${sp.flip && k >= 5 && k <= 6 ? 'text-align:right;' : ''}`;
        el.classList.add('mg-node');
        nodes.push({ el, section, y, depth, amp: ampOverride ?? (k < 5 ? 1.0 : 0.7) });
        return el;
      }

      sp.row.forEach((a, k) => {
        const globalIdx = sp.base + k;
        const b = place(makeEl('button', 'mg-pic mg-tile hover-trigger', section), k, 1.0);
        b.type = 'button';
        b.setAttribute('aria-label', `Play ${a.en} ${a.zh}`);
        b.onclick = () => openDialog(globalIdx);

        const pbox = makeEl('div', 'mg-pic-box', b);
        pbox.style.setProperty('--ratio', `${a.width} / ${a.height}`);

        const poster = makeEl('img', 'mg-poster', pbox);
        poster.src = imgUrl(a);
        poster.alt = a.en;
        poster.loading = 'lazy';
        poster.decoding = 'async';

        const v = makeEl('video', '', pbox);
        v.muted = true;
        v.loop = true;
        v.playsInline = true;
        v.preload = 'none';
        v.setAttribute('muted', '');
        v.setAttribute('playsinline', '');
        v._data = a;
        playIO.observe(v);
        memIO.observe(v);

        const cap = makeEl('div', 'mg-cap', b);
        const capTop = makeEl('div', 'mg-cap-top', cap);
        makeEl('span', 'mg-cap-en', capTop, a.en);
        makeEl('span', 'mg-num', capTop, String(globalIdx + 1).padStart(3, '0'));
        makeEl('span', 'mg-cap-zh', cap, a.zh);
      });

      const lead0 = sp.row[0];
      const lead1 = sp.row[1] || sp.row[0];
      const titlePairs = sp.idx === 0
        ? [['LIT—', '零散動態選集'], ['TLE', '叉圈設計檔案庫']]
        : sp.idx === 1
          ? [['MO—', '動態視覺實驗'], ['TION', '二零一六至二零二六']]
          : [[shortWord(lead0.en), lead0.zh], [shortWord(lead1.en), lead1.zh]];

      titlePairs.forEach(([enTxt, zhTxt], k) => {
        const wrap = place(makeEl('div', 'mg-word', section), 5 + k, 1.35);
        wrap.setAttribute('aria-hidden', 'true');
        const enEl = makeEl('span', 'mg-word-en', wrap, enTxt);
        enEl.style.fontFamily = sp.font;
        makeEl('span', 'mg-word-zh', wrap, zhTxt);
        const entry = [enEl, wrap, mobile.matches ? (sp.idx < 2 ? 15 : 9.5) : (sp.idx < 2 ? 10.5 : 8.0)];
        words.push(entry);
        newlyAddedWords.push(entry);
      });

      const feat = sp.row[3] || sp.row[0];
      const note = place(makeEl('div', 'mg-note', section), 7, 0.55);
      makeEl('span', 'mg-meta', note, `${String(sp.idx + 1).padStart(2, '0')} / ${String(sp.totalSpreads).padStart(2, '0')}　${feat.year || 'ARCHIVE'}`);
      const nb = makeEl('b', '', note, feat.en);
      nb.style.fontFamily = sp.font;
      makeEl('span', 'mg-note-zh', note, feat.zh);
      makeEl('span', 'mg-note-cat', note, catText(feat));

      const side = place(makeEl('aside', 'mg-idx', section), 8, 0.45);
      makeEl('small', '', side, `/// INDEX ${String(sp.idx + 1).padStart(2, '0')}`);
      sp.row.forEach((a, k) => {
        const globalIdx = sp.base + k;
        const btn = makeEl('button', 'hover-trigger', side);
        btn.type = 'button';
        makeEl('i', '', btn, String(globalIdx + 1).padStart(3, '0'));
        makeEl('span', '', btn, a.en);
        btn.title = `${a.en} · ${a.zh}`;
        btn.onclick = () => openDialog(globalIdx);
      });
    }

    wall.appendChild(frag);
    renderedSpreads = end;
    fitWords(newlyAddedWords);
    wake();

    sentinel.textContent = renderedSpreads < spreadsPlan.length
      ? `SCROLL FOR MORE (${Math.min(renderedSpreads * 5, order.length)} / ${order.length})`
      : `END OF ARCHIVE — ${order.length} WORKS · SEED #${seed}`;
  }

  function fitWords(targetList = words) {
    const wallW = wall.clientWidth || innerWidth;
    for (const [enEl, wrap, maxCqw] of targetList) {
      if (!enEl.isConnected) continue;
      enEl.style.fontSize = '100px';
      const range = document.createRange();
      range.selectNodeContents(enEl);
      const measured = range.getBoundingClientRect().width;
      const wrapW = wrap.clientWidth || wallW * 0.35;
      const px = Math.min(wallW * maxCqw / 100, wrapW * 98 / Math.max(1, measured));
      enEl.style.fontSize = Math.max(18, px) + 'px';
    }
    wake();
  }

  function wake() {
    if (!raf) raf = requestAnimationFrame(draw);
  }

  function draw() {
    raf = 0;
    const moving = !paused && !box.open;
    dx += (tx - dx) * 0.085;
    dy += (ty - dy) * 0.085;
    smoothScroll += (scrollY - smoothScroll) * 0.14;
    const scrollLag = scrollY - smoothScroll;

    const width = wall.clientWidth;
    const h = innerHeight;
    const rects = new Map();

    for (const { el, section, y, depth } of nodes) {
      if (!section.isConnected) continue;
      if (!rects.has(section)) rects.set(section, section.getBoundingClientRect().top);
      const cy = rects.get(section) + scrollLag + y * width / 100;
      if (cy < -width * 0.9 || cy > h + 420) continue;
      // progress: +1 at bottom -> 0 at center -> -1 at top
      // Positive depth means py goes +depth -> 0 -> -depth (moves UPWARD faster!)
      const progress = Math.max(-1.2, Math.min(1.2, (cy - h * 0.5) / h));
      const m = Math.min(1.1, Math.max(0.5, width / 1200));
      const py = moving ? (progress * depth * m) : 0;
      const px = moving ? (dx * (depth / 120) * 14 * m) : 0;
      el.style.transform = `translate3d(${px.toFixed(1)}px,${py.toFixed(1)}px,0)`;
    }

    const line = $('#mg-line');
    if (line) {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - h);
      line.style.transform = `scaleX(${Math.min(1, scrollY / maxScroll)})`;
    }

    const stillMoving = Math.abs(dx - tx) + Math.abs(dy - ty) > 0.002 || Math.abs(scrollY - smoothScroll) > 0.5;
    if (moving && stillMoving) wake();
  }

  function openDialog(i) {
    if (!order.length) return;
    pos = (i + order.length) % order.length;
    const a = order[pos];
    if (!box.open) {
      box.showModal();
      if (window.lenis) window.lenis.stop();
    }
    syncPlayback();

    player.poster = imgUrl(a);
    player.src = vidUrl(a);
    player.muted = !a.has_audio;
    player.play().catch(() => {});

    $('#dlgEn').textContent = `${String(pos + 1).padStart(3, '0')} / ${a.en}`;
    $('#dlgZh').textContent = a.zh;
    $('#dlgMeta').textContent = [
      a.year || null,
      a.role_en || catText(a),
      `${a.width}×${a.height}`,
      a.duration ? `${a.duration.toFixed(1)}s` : null,
      `FILE: ${a.original_filename}`
    ].filter(Boolean).join('  ·  ');

    const caseBtn = $('#dlgCaseBtn');
    if (a.case_url) {
      caseBtn.href = a.case_url;
      caseBtn.style.display = 'inline-flex';
    } else {
      caseBtn.style.display = 'none';
    }
  }

  $('#dlgPrev').onclick = () => openDialog(pos - 1);
  $('#dlgNext').onclick = () => openDialog(pos + 1);
  $('#dlgClose').onclick = () => box.close();
  box.onclose = () => {
    player.pause();
    player.removeAttribute('src');
    player.load();
    if (window.lenis) window.lenis.start();
    syncPlayback();
  };
  box.onclick = (e) => { if (e.target === box) box.close(); };
  box.onkeydown = (e) => {
    if (e.target === player) return;
    if (e.key === 'ArrowLeft') openDialog(pos - 1);
    if (e.key === 'ArrowRight') openDialog(pos + 1);
  };

  function resetLayout(n) {
    if (window.lenis) window.lenis.scrollTo(0, { immediate: true });
    else scrollTo(0, 0);
    buildLayout(n);
    if (!paused) wall.animate([{ opacity: 0.2 }, { opacity: 1 }], { duration: 380 });
  }

  $('#pauseBtn').onclick = () => { paused = !paused; syncPlayback(); };
  $('#shuffleBtn').onclick = $('#againBtn').onclick = () => resetLayout(freshSeed());
  $('#topBtn').onclick = () => {
    if (window.lenis) window.lenis.scrollTo(0, { duration: 1.2 });
    else scrollTo({ top: 0, behavior: 'smooth' });
  };

  document.querySelectorAll('.mg-cats button').forEach((btn) => {
    btn.onclick = () => {
      document.querySelectorAll('.mg-cats button').forEach((b) => b.classList.remove('is-on'));
      btn.classList.add('is-on');
      currentCat = btn.dataset.cat;
      resetLayout(seed);
    };
  });

  seedInput.onfocus = () => seedInput.select();
  seedInput.onkeydown = (e) => {
    if (e.key === 'Enter') {
      if (/^[1-9]\d{5}$/.test(seedInput.value)) resetLayout(+seedInput.value);
      seedInput.blur();
    }
  };
  seedInput.onblur = () => { seedInput.value = String(seed); };

  addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse' && !paused) {
      tx = (e.clientX / innerWidth) * 2 - 1;
      ty = (e.clientY / innerHeight) * 2 - 1;
      wake();
    }
  });
  document.documentElement.onpointerleave = () => { tx = ty = 0; wake(); };
  addEventListener('scroll', wake, { passive: true });
  if (window.lenis) window.lenis.on('scroll', wake);
  addEventListener('resize', () => fitWords());
  mobile.onchange = () => buildLayout(seed);
  document.addEventListener('visibilitychange', syncPlayback);
  document.fonts.ready.then(() => fitWords());

  fetch(DATA_URL)
    .then((r) => r.json())
    .then((data) => {
      config.video_base_url = data.video_base_url || config.video_base_url;
      config.poster_base_url = data.poster_base_url || config.poster_base_url;
      allItems = data.items || [];
      sentinelIO.observe(sentinel);
      buildLayout(freshSeed());
    })
    .catch((err) => {
      sentinel.textContent = 'FAILED TO LOAD mg_data.json';
      console.error(err);
    });
})();
