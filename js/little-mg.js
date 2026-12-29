/* Little MG 動態牆：每次載入隨機排列，可依分類篩選、重新洗牌
   資料在 js/little-mg-data.js；影片在 img/works/little-mg/ */
(function () {
    'use strict';
    const DATA = window.NONXO_LITTLE_MG || [];
    const DIR = './img/works/little-mg/';
    const BATCH = 40;
    const wall = document.getElementById('mg-rows');
    const more = document.getElementById('mg-more');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let filter = 'all', order = [], shown = 0;

    function shuffle(a) {
        a = a.slice();
        for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
        return a;
    }
    // 洗牌後把同一個案子的片段拆開，不要連在一起
    function spread(a) {
        const src = shuffle(a), out = [];
        while (src.length) {
            const recent = out.slice(-6).map(x => x.t);
            const k = src.findIndex(x => !recent.includes(x.t));
            out.push(src.splice(k < 0 ? 0 : k, 1)[0]);
        }
        return out;
    }

    // 只播放畫面附近的影片；離得遠就卸載，手機才不會被幾十支影片拖住
    const near = new IntersectionObserver((es) => es.forEach(e => {
        const v = e.target.querySelector('video');
        if (e.isIntersecting) {
            e.target.classList.add('is-in');
            v.poster = v.dataset.poster;
            if (still) return;
            if (!v.getAttribute('src')) v.src = v.dataset.src;
            v.play().catch(() => { });
        } else if (v.getAttribute('src')) { v.pause(); v.removeAttribute('src'); v.load(); }
    }), { rootMargin: '35% 0px' });

    function tile(x, w, h) {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'mg-tile hover-trigger';
        b.style.width = w + 'px'; b.style.height = h + 'px';
        b.setAttribute('aria-label', '放大看：' + x.t);
        const v = document.createElement('video');
        v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'none';
        v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
        v.dataset.src = DIR + x.id + '.mp4'; v.dataset.poster = DIR + x.id + '.webp';
        const c = document.createElement('span');
        c.className = 'cap'; c.textContent = x.t;
        b.append(v, c);
        b.addEventListener('click', () => open(order.indexOf(x), b));
        near.observe(b);
        return b;
    }

    // 每列挑一個不同的目標高度，湊滿寬度後再等比縮放，左右切齊
    const HEIGHTS = { l: [.17, .25, .2, .31, .15, .23], s: [.42, .56, .36, .62] };
    function layout() {
        const list = order.slice(0, shown);
        const W = wall.clientWidth, small = W < 700, gap = small ? 6 : 8;
        const hs = small ? HEIGHTS.s : HEIGHTS.l;
        near.disconnect(); wall.textContent = '';
        const put = (items, h) => {
            const row = document.createElement('div'); row.className = 'mg-row';
            let used = 0;
            items.forEach((x, i) => {
                const last = i === items.length - 1 && items.full;
                const w = last ? W - used : Math.round(h * x.w / x.h);
                used += w + gap; row.appendChild(tile(x, w, Math.round(h)));
            });
            wall.appendChild(row);
        };
        let row = [], sum = 0, n = 0;
        list.forEach((x) => {
            const r = x.w / x.h;
            if (r > 4) { const one = [x]; one.full = true; put(one, W / r); return; }   // 細長條自己一列
            row.push(x); sum += r;
            const target = W * hs[n % hs.length];
            const h = (W - gap * (row.length - 1)) / sum;
            if (h <= target * 1.12) { row.full = true; put(row, h); row = []; sum = 0; n++; }
        });
        // 後面還有的話，最後沒湊滿的一列留給下一批，牆的底部才會切齊
        if (row.length && shown < order.length) shown -= row.length;
        else if (row.length) {
            const h = (W - gap * (row.length - 1)) / sum, cap = W * (small ? .7 : .3);
            row.full = h <= cap; put(row, Math.min(h, cap));
        }
        const left = order.length - shown;
        more.hidden = left <= 0;
        more.textContent = `再看 ${take(shown) - shown} 支`;
    }

    // 剩不到半批就一次放完
    function take(n) { return order.length - n - BATCH < BATCH / 2 ? order.length : n + BATCH; }

    function deal() {
        order = spread(DATA.filter(x => filter === 'all' || x.c.split(' ').includes(filter)));
        shown = take(0);
        layout();
    }
    function toTop() {
        const y = document.getElementById('mg-wall').getBoundingClientRect().top + scrollY
            - document.querySelector('.mg-bar').offsetHeight - document.querySelector('.glass-header').offsetHeight;
        if (scrollY > y) lenis.scrollTo(y, { immediate: true });
    }

    document.querySelectorAll('.mg-filters button').forEach(b => b.addEventListener('click', () => {
        filter = b.dataset.f;
        document.querySelectorAll('.mg-filters button').forEach(o => o.setAttribute('aria-pressed', o === b));
        deal(); toTop();
    }));
    document.getElementById('mg-shuffle').addEventListener('click', () => { deal(); toTop(); });
    more.addEventListener('click', () => { shown = take(shown); layout(); });

    let lastW = wall.clientWidth, t;
    addEventListener('resize', () => {
        clearTimeout(t);
        t = setTimeout(() => { if (wall.clientWidth !== lastW) { lastW = wall.clientWidth; layout(); } }, 150);
    });

    // ---- 放大看 ----
    const box = document.getElementById('mg-box'), bv = box.querySelector('video');
    const name = box.querySelector('.n'), link = box.querySelector('a');
    let at = 0;
    function show(i) {
        at = (i + order.length) % order.length;
        const x = order[at];
        bv.poster = DIR + x.id + '.webp'; bv.src = DIR + x.id + '.mp4';
        // 小檔最多放大到原尺寸的 1.6 倍，避免糊掉
        bv.style.width = Math.round(x.w * 1.6) + 'px'; bv.style.aspectRatio = x.w + ' / ' + x.h;
        bv.play().catch(() => { });
        name.textContent = x.t;
        link.hidden = !x.p; if (x.p) link.href = './case.html?p=' + x.p;
    }
    let from = null;
    function open(i, el) { from = el; box.classList.add('is-open'); lenis.stop(); show(i); box.querySelector('.x').focus({ preventScroll: true }); }
    function close() {
        box.classList.remove('is-open'); bv.pause(); bv.removeAttribute('src'); bv.load(); lenis.start();
        if (from && from.isConnected) from.focus({ preventScroll: true });
    }
    box.querySelector('.prev').addEventListener('click', () => show(at - 1));
    box.querySelector('.next').addEventListener('click', () => show(at + 1));
    box.querySelector('.x').addEventListener('click', close);
    box.querySelector('.mg-stage').addEventListener('click', (e) => { if (e.target !== bv) close(); });
    addEventListener('keydown', (e) => {
        if (!box.classList.contains('is-open')) return;
        if (e.key === 'Escape') close();
        else if (e.key === 'ArrowLeft') show(at - 1);
        else if (e.key === 'ArrowRight') show(at + 1);
        else if (e.key === 'Tab') {
            const f = [...box.querySelectorAll('button, a:not([hidden])')], i = f.indexOf(document.activeElement);
            e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
        }
    });

    deal();
})();
