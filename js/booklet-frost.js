/* =========================================================
   NONXO Frosted Glass Book — 毛玻璃書翻頁預覽
   用於 index.html 與 work.html 作品列 hover 浮動預覽
   - 書頁是透明毛玻璃：翻起時畫面霧化（模糊＋柔光），落下時從霧裡變清楚
   - 邊緣是極細的彩虹折射光（金→白→藍），不帶色、不發光
   - 首次 hover：五片毛玻璃（左右底頁＋三張翻頁）由深處聚合，同時翻三頁，第三頁是作品
   - 之後每換一個作品也翻三頁（兩片毛玻璃＋作品頁，約 0.64 秒）；紙面用 canvas 即時畫影片
   （舊版保留：booklet-glass.js 等）
   ========================================================= */
(function () {
    'use strict';

    const SEGS = 3;                 // 每張紙切成幾段來做彎曲
    const STEP_MS = 500;            // 換列：翻一頁的時間
    const EASE = 'cubic-bezier(0.42, 0.0, 0.25, 1)';

    const STYLE_ID = 'nx-booklet-preview-style';
    if (!document.getElementById(STYLE_ID)) {
        const st = document.createElement('style');
        st.id = STYLE_ID;
        st.textContent = `
#row-preview-container {
    perspective: 1400px;
    overflow: visible !important;
    background: transparent !important;
    box-shadow: none !important;
    border-radius: 0 !important;
}
#row-preview-container .bk-body {
    position: relative;
    width: 100%;
    height: 100%;
    transform-style: preserve-3d;
    background: #141417;
    box-shadow: 0 28px 80px rgba(0, 0, 0, 0.48), 0 4px 16px rgba(0, 0, 0, 0.28);
    border: 1px solid rgba(255, 255, 255, 0.08);
}
#row-preview-container .bk-full,
#row-preview-container .bk-base,
#row-preview-container .bk-flip-layer {
    position: absolute;
    inset: 0;
}
#row-preview-container .bk-full {
    z-index: 3;
    overflow: hidden;
    background: #141417;
}
#row-preview-container.is-flipping .bk-full {
    opacity: 0;   /* 不用 visibility，影片才不會被瀏覽器暫停 */
}
#row-preview-container canvas.bk-cv {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    display: block;
}
#row-preview-container .bk-base {
    z-index: 1;
    overflow: hidden;
    background: #141417;
}
#row-preview-container .bk-half {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 50%;
    overflow: hidden;
}
/* 左右底頁在中線各多蓋 1px，翻頁時中間不會露出縫 */
#row-preview-container .bk-half.bk-left { left: 0; width: calc(50% + 1px); }
#row-preview-container .bk-half.bk-right { left: calc(50% - 1px); width: calc(50% + 1px); }

#row-preview-container .bk-media {
    position: absolute;
    top: 0;
    height: 100%;
    object-fit: cover;
    display: none;
    pointer-events: none;
    max-width: none;
}
#row-preview-container .bk-media.show { display: block; }
#row-preview-container .bk-full .bk-media { left: 0; width: 100%; }
#row-preview-container .bk-left .bk-media { left: 0; width: 200%; }
#row-preview-container .bk-right .bk-media { left: -100%; width: 200%; }

/* 完整層：封面墊底，目前作品的影片有畫面才顯示 */
#row-preview-container .bk-full video.bk-media { display: block; opacity: 0; }
#row-preview-container .bk-full video.bk-media.cur.ready { opacity: 1; }

#row-preview-container .bk-blank .bk-media { display: none !important; }

/* 翻頁時，紙張投在底頁上的柔影 */
#row-preview-container .bk-cast {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 50%;
    z-index: 2;
    pointer-events: none;
    opacity: 0;
}
#row-preview-container .bk-cast.side-r { left: 50%; background: linear-gradient(90deg, rgba(0,0,0,.55) 0%, rgba(0,0,0,.18) 45%, rgba(0,0,0,0) 100%); }
#row-preview-container .bk-cast.side-l { left: 0; background: linear-gradient(270deg, rgba(0,0,0,.55) 0%, rgba(0,0,0,.18) 45%, rgba(0,0,0,0) 100%); }
#row-preview-container .bk-cast.is-on { animation: nxBkCast var(--fd) ease var(--fdelay, 0ms) both; }
@keyframes nxBkCast {
    0%   { opacity: 0; }
    35%  { opacity: 1; }
    70%  { opacity: 0.35; }
    100% { opacity: 0; }
}

/* ---------- 3D 紙張 ---------- */
#row-preview-container .bk-flip-layer {
    z-index: 5;
    transform-style: preserve-3d;
    pointer-events: none;
}
#row-preview-container .bk-leaf {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 50%;
    transform-style: preserve-3d;
    will-change: transform;
}
#row-preview-container .bk-leaf.dir-fwd { left: 50%; transform-origin: left center; }
#row-preview-container .bk-leaf.dir-bwd { left: 0;   transform-origin: right center; }

#row-preview-container .bk-seg {
    position: absolute;
    top: 0;
    bottom: 0;
    transform-style: preserve-3d;
}
#row-preview-container .bk-leaf > .bk-seg { width: ${(100 / SEGS).toFixed(4)}%; }
#row-preview-container .bk-seg .bk-seg { width: 100%; }
#row-preview-container .dir-fwd .bk-seg { left: 0; transform-origin: left center; }
#row-preview-container .dir-fwd .bk-seg .bk-seg { left: 100%; }
#row-preview-container .dir-bwd .bk-seg { right: 0; transform-origin: right center; }
#row-preview-container .dir-bwd .bk-seg .bk-seg { right: 100%; }

#row-preview-container .bk-face {
    position: absolute;
    inset: 0;
    overflow: hidden;
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
    background: #17171a;
}

#row-preview-container .bk-face-back { transform: rotateY(180deg); }
/* 每段往下一段多蓋 1px，彎曲時接縫不會露出細線 */
#row-preview-container .dir-fwd .bk-seg:not(.is-last) > .bk-face { right: -1px; }
/* 靠書背那一段也往中線多蓋 1px，翻頁時鉸鍊處不留縫 */
#row-preview-container .dir-fwd > .bk-seg > .bk-face { left: -1px; }
#row-preview-container .dir-bwd > .bk-seg > .bk-face { right: -1px; }
#row-preview-container .dir-bwd .bk-seg:not(.is-last) > .bk-face { left: -1px; }
#row-preview-container .bk-face .bk-media { display: block; width: calc((100% - 1px) * ${SEGS * 2}); }
#row-preview-container .bk-seg.is-last > .bk-face .bk-media { width: ${SEGS * 2 * 100}%; }

/* 光影：抬起時背光變暗，越外側的段越暗，形成弧面 */
#row-preview-container .bk-face::after {
    content: '';
    position: absolute;
    inset: 0;
    pointer-events: none;
    opacity: 0;
    background: linear-gradient(90deg, rgba(0,0,0,var(--sh0, .10)), rgba(0,0,0,var(--sh1, .30)));
}
#row-preview-container .bk-face-back::after {
    background: linear-gradient(270deg, rgba(0,0,0,var(--sh0, .10)), rgba(0,0,0,var(--sh1, .30)));
}
#row-preview-container .bk-leaf.is-turning .bk-face::after {
    animation: nxBkShade var(--fd) ease-in-out var(--fdelay, 0ms) both;
}
@keyframes nxBkShade {
    0%   { opacity: 0; }
    45%  { opacity: 1; }
    100% { opacity: 0; }
}

/* 背景材質紙 */
#row-preview-container .bk-tex .bk-face {
    background-image:
        radial-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 0),
        linear-gradient(90deg, rgba(0, 0, 0, 0.20) 0%, rgba(255, 255, 255, 0.04) 45%, rgba(0, 0, 0, 0.12) 100%);
    background-size: 4px 4px, 100% 100%;
}
#row-preview-container .bk-tex[data-t="1"] .bk-face { background-color: #1f1f24; }
#row-preview-container .bk-tex[data-t="2"] .bk-face { background-color: #17171a; }
#row-preview-container .bk-tex[data-t="3"] .bk-face { background-color: #24242a; }
#row-preview-container .bk-tex[data-t="1"] .bk-seg:not(:has(.bk-seg)) > .bk-face-front { border-right: 1px solid rgba(204, 255, 0, 0.45); }
#row-preview-container .bk-face.bk-blank {
    background-color: #1b1b1f;
    background-image:
        radial-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 0),
        linear-gradient(90deg, rgba(0, 0, 0, 0.22) 0%, rgba(255, 255, 255, 0.04) 45%, rgba(0, 0, 0, 0.14) 100%);
    background-size: 4px 4px, 100% 100%;
}

/* 整張翻轉（單一緩動，前後都柔） */
#row-preview-container .bk-leaf.dir-fwd.is-turning { animation: nxBkTurnFwd var(--fd) ${EASE} var(--fdelay, 0ms) both; }
#row-preview-container .bk-leaf.dir-bwd.is-turning { animation: nxBkTurnBwd var(--fd) ${EASE} var(--fdelay, 0ms) both; }
#row-preview-container .bk-tex.dir-fwd.is-turning { animation: nxBkTurnFwd var(--fd) ${EASE} var(--fdelay, 0ms) both, nxBkFade var(--fd) linear var(--fdelay, 0ms) both; }
#row-preview-container .bk-tex.dir-bwd.is-turning { animation: nxBkTurnBwd var(--fd) ${EASE} var(--fdelay, 0ms) both, nxBkFade var(--fd) linear var(--fdelay, 0ms) both; }
@keyframes nxBkTurnFwd {
    from { transform: translateZ(var(--z0, 1px)) rotateY(0deg); }
    to   { transform: translateZ(var(--z1, 1px)) rotateY(-180deg); }
}
@keyframes nxBkTurnBwd {
    from { transform: translateZ(var(--z0, 1px)) rotateY(0deg); }
    to   { transform: translateZ(var(--z1, 1px)) rotateY(180deg); }
}
@keyframes nxBkFade {
    0%      { opacity: 0; }
    14%, 86% { opacity: 1; }
    100%    { opacity: 0; }
}

/* 紙張彎曲：外緣先帶起；過了中線外緣慢一點，直接落下攤平（不回彈） */
#row-preview-container .dir-fwd.is-turning .bk-seg .bk-seg { animation: nxBkBendFwd var(--fd) ease-in-out var(--fdelay, 0ms) both; }
#row-preview-container .dir-bwd.is-turning .bk-seg .bk-seg { animation: nxBkBendBwd var(--fd) ease-in-out var(--fdelay, 0ms) both; }
@keyframes nxBkBendFwd {
    0%   { transform: rotateY(0deg); }
    28%  { transform: rotateY(-14deg); }
    52%  { transform: rotateY(0deg); animation-timing-function: ease-out; }
    66%  { transform: rotateY(8deg); animation-timing-function: cubic-bezier(0.3, 0, 0.2, 1); }
    100% { transform: rotateY(0deg); }
}
@keyframes nxBkBendBwd {
    0%   { transform: rotateY(0deg); }
    28%  { transform: rotateY(14deg); }
    52%  { transform: rotateY(0deg); animation-timing-function: ease-out; }
    66%  { transform: rotateY(-8deg); animation-timing-function: cubic-bezier(0.3, 0, 0.2, 1); }
    100% { transform: rotateY(0deg); }
}

/* 書背：一條萊姆綠細線 */
#row-preview-container .bk-spine {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 50%;
    width: 1px;
    transform: translateX(-50%) translateZ(14px);
    z-index: 20;
    pointer-events: none;
    background: linear-gradient(180deg, rgba(255, 220, 170, 0.5), rgba(255, 255, 255, 0.6) 50%, rgba(150, 195, 255, 0.5));
    display: none;   /* HC：頁面中間不要縫隙 */
}
#row-preview-container .bk-cast { display: none !important; }

/* 整本書：不要邊框、不要陰影（HC） */
#row-preview-container .bk-body {
    border: 0 !important;
    border-image: none !important;
    box-shadow: none !important;
}
/* 表面一層很淡的玻璃反光（不帶色） */
#row-preview-container .bk-gloss {
    position: absolute;
    inset: 0;
    z-index: 30;
    pointer-events: none;
    transform: translateZ(16px);
    background: linear-gradient(118deg, rgba(255, 255, 255, 0.10) 0%, rgba(255, 255, 255, 0.03) 28%, rgba(255, 255, 255, 0) 45%);
}
/* 空白玻璃頁：透明，看得到底下 */
#row-preview-container .bk-tex .bk-face,
#row-preview-container .bk-face.bk-blank {
    background: rgba(255, 255, 255, 0.025) !important;
}
/* 每頁的萊姆綠細邊框：上下兩邊每段都有，外緣只畫在最外段 */
#row-preview-container .bk-face::after {
    display: none !important;
    content: '';
    position: absolute;
    inset: 0;
    pointer-events: none;
    opacity: 1 !important;
    animation: none !important;
    background: none !important;
    border-style: solid;
    border-width: 1px 0;
    border-image: linear-gradient(90deg, rgba(255, 214, 160, 0.85), rgba(255, 255, 255, 0.95) 45%, rgba(150, 195, 255, 0.85)) 1;
}
#row-preview-container .dir-fwd .bk-seg.is-last > .bk-face-front::after,
#row-preview-container .dir-bwd .bk-seg.is-last > .bk-face-back::after { border-right-width: 1px; }
#row-preview-container .dir-fwd .bk-seg.is-last > .bk-face-back::after,
#row-preview-container .dir-bwd .bk-seg.is-last > .bk-face-front::after { border-left-width: 1px; }

/* 開場：左右兩片底頁由深處往前聚合 */
#row-preview-container .bk-base .bk-half.is-converge-l { animation: nxGbInL 520ms cubic-bezier(0.2, 0.8, 0.2, 1) both; }
#row-preview-container .bk-base .bk-half.is-converge-r { animation: nxGbInR 520ms cubic-bezier(0.2, 0.8, 0.2, 1) both; }
@keyframes nxGbInL { from { opacity: 0; transform: translate3d(-26px, 0, 0) scale(0.94); } to { opacity: 1; transform: none; } }
@keyframes nxGbInR { from { opacity: 0; transform: translate3d(26px, 0, 0) scale(0.94); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) {
    #row-preview-container .bk-flip-layer { display: none; }
}
`;
        document.head.appendChild(st);
    }


    const isVideoUrl = (u) => /\.(mp4|webm|mov)(\?|$)/i.test(u || '');
    const posterFor = (u) => isVideoUrl(u) ? u.replace(/\.(mp4|webm|mov)(\?.*)?$/i, '.webp') : '';
    const stillOf = (u) => isVideoUrl(u) ? posterFor(u) : (u || '');
    const absUrl = (u) => { try { return new URL(u, location.href).href; } catch (e) { return u; } };
    const DPR = Math.min(window.devicePixelRatio || 1, 2);

    /* ---------- 預載＋預先解碼封面（影片還沒有畫面時，紙上先畫封面） ---------- */
    const stillCache = new Map();   // still url -> { img, ready, p }
    function warmStill(src) {
        if (!src) return null;
        let e = stillCache.get(src);
        if (!e) {
            const img = new Image();
            img.decoding = 'async';
            e = { img, ready: false, p: null };
            img.src = src;
            const done = () => { e.ready = true; };
            e.p = (img.decode ? img.decode() : new Promise((res, rej) => { img.onload = res; img.onerror = rej; }))
                .then(done, done);
            stillCache.set(src, e);
        }
        return e;
    }

    const warmedVideos = new Set();
    function warmVideo(u) {
        if (!u || !isVideoUrl(u) || warmedVideos.has(u) || !window.fetch) return;
        warmedVideos.add(u);
        try { fetch(u, { priority: 'low' }).then(r => r.blob()).catch(() => { }); } catch (e) { }
    }

    window.createNonxoBookletPreview = function (container, opts) {
        if (!container) return null;
        const reduceMotion = Boolean(opts && opts.reduceMotion);

        container.innerHTML = `
            <div class="bk-body">
                <div class="bk-base">
                    <div class="bk-half bk-left"></div>
                    <div class="bk-half bk-right"></div>
                    <div class="bk-cast side-r"></div>
                    <div class="bk-cast side-l"></div>
                </div>
                <div class="bk-full">
                    <img class="bk-media show" alt="">
                </div>
                <div class="bk-flip-layer"></div>
                <div class="bk-spine" aria-hidden="true"></div>
                <div class="bk-gloss" aria-hidden="true"></div>
            </div>
        `;

        const fullEl = container.querySelector('.bk-full');
        const fullImg = fullEl.querySelector('img');
        const leftEl = container.querySelector('.bk-base .bk-left');
        const rightEl = container.querySelector('.bk-base .bk-right');
        const castR = container.querySelector('.bk-cast.side-r');
        const castL = container.querySelector('.bk-cast.side-l');
        const layer = container.querySelector('.bk-flip-layer');

        /* ---------- 影片池：每個作品一支 <video>，最多 3 支輪用 ---------- */
        const vids = [0, 1, 2].map(() => {
            const v = document.createElement('video');
            v.className = 'bk-media';
            v.loop = true;
            v.muted = true;
            v.playsInline = true;
            v.preload = 'auto';
            v.addEventListener('loadeddata', () => v.classList.add('ready'));
            fullEl.appendChild(v);
            return { el: v, url: '', t: 0 };
        });
        let tick = 0;

        function vidFor(url) {
            return vids.find(x => x.url === url) || null;
        }
        function claimVid(url, keep) {
            let x = vidFor(url);
            if (!x) {
                const free = vids.filter(v => !keep.includes(v.url)).sort((a, b) => a.t - b.t);
                x = free[0] || vids.slice().sort((a, b) => a.t - b.t)[0];
                x.url = url;
                x.el.classList.remove('ready');
                x.el.src = url;
            }
            x.t = ++tick;
            return x;
        }
        function playVid(url) {
            const x = vidFor(url);
            if (!x) return;
            const p = x.el.play();
            if (p) p.catch(() => { });
        }

        /* ---------- canvas 繪製：從影片（或封面）裁出對應區塊 ---------- */
        const surfaces = new Set();  // { cv, ctx, url, x0, w }  x0/w 以整個預覽框寬為單位（px）
        let boxW = 480, boxH = 270;

        /* ---------- 雜訊：4 張預先算好的靜電畫面輪播 ---------- */
        let noiseTiles = [];
        function buildNoise() {
            const w = Math.round(boxW), h = Math.round(boxH);
            if (noiseTiles.length && noiseTiles[0].width === w && noiseTiles[0].height === h) return;
            noiseTiles = [0, 1, 2, 3].map(() => {
                const cv = document.createElement('canvas');
                cv.width = w; cv.height = h;
                const cx = cv.getContext('2d');
                const im = cx.createImageData(w, h);
                const d = im.data;
                for (let i = 0; i < d.length; i += 4) {
                    const v = Math.random() < 0.6 ? (Math.random() * 55) | 0 : (80 + Math.random() * 130) | 0;   // 偏暗，貼近炭灰底
                    d[i] = d[i + 1] = d[i + 2] = v;
                    d[i + 3] = 255;
                }
                cx.putImageData(im, 0, 0);
                return cv;
            });
        }
        let noiseFrame = 0;

        /* 紙張目前翻到哪（0＝平放在起點，1＝落地） */
        const progressCache = new Map();
        function leafProgress(leaf) {
            if (!leaf) return 1;
            if (progressCache.has(leaf)) return progressCache.get(leaf);
            let p = 0;
            try {
                const m = new DOMMatrixReadOnly(getComputedStyle(leaf).transform);
                p = Math.abs(Math.atan2(-m.m13, m.m11)) / Math.PI;
            } catch (e) { }
            progressCache.set(leaf, p);
            return p;
        }
        let revealLeaf = null;   // 最新一張帶作品的紙：它決定底下新頁的雜訊量

        const clamp01 = (v) => Math.max(0, Math.min(1, v));
        function noiseAmount(s) {   // ＝霧化程度
            switch (s.mode) {
                case 'frost':  return 1;
                case 'front':  return Math.pow(clamp01(leafProgress(s.leaf) / 0.5), 1.4);          // 翹起 → 散成雜訊
                case 'back':   return Math.pow(clamp01((1 - leafProgress(s.leaf)) / 0.5), 1.3);    // 落下 → 收斂清楚
                case 'reveal': return 0;   // 底下露出的新頁保持清楚，避免中線出現霧／清的分界
                default:       return 0;
            }
        }

        function makeSurface(parent, url, x0, w, meta) {
            const cv = document.createElement('canvas');
            cv.className = 'bk-cv';
            cv.width = Math.max(1, Math.round(w * DPR));
            cv.height = Math.max(1, Math.round(boxH * DPR));
            parent.appendChild(cv);
            const ctx = cv.getContext('2d');
            const s = Object.assign({ cv, ctx, url, x0, w, mode: 'pile', leaf: null, d: 0 }, meta || {});
            surfaces.add(s);
            draw(s);
            return s;
        }
        function dropSurfacesIn(el) {
            surfaces.forEach(s => { if (el.contains(s.cv)) surfaces.delete(s); });
        }

        function sourceFor(url) {
            if (!url) return null;
            if (isVideoUrl(url)) {
                const x = vidFor(url);
                if (x && x.el.readyState >= 2 && x.el.videoWidth) return { src: x.el, iw: x.el.videoWidth, ih: x.el.videoHeight };
            }
            const e = stillCache.get(stillOf(url));
            if (e && e.ready && e.img.naturalWidth) return { src: e.img, iw: e.img.naturalWidth, ih: e.img.naturalHeight };
            return null;
        }

        const canFilter = (() => { try { const c = document.createElement('canvas').getContext('2d'); c.filter = 'blur(2px)'; return c.filter === 'blur(2px)'; } catch (e) { return false; } })();

        function draw(s) {
            const c = s.ctx;
            const W = s.cv.width, H = s.cv.height;
            const n = noiseAmount(s);           // 0＝清楚，1＝完全霧化
            const so = sourceFor(s.url);
            const frostPane = s.mode === 'frost';
            c.globalAlpha = 1;
            c.filter = 'none';
            if (frostPane) c.clearRect(0, 0, W, H);
            else { c.fillStyle = '#141417'; c.fillRect(0, 0, W, H); }
            if (so) {
                const scale = Math.max(boxW / so.iw, boxH / so.ih);
                const sx0 = (so.iw - boxW / scale) / 2;
                const sy0 = (so.ih - boxH / scale) / 2;
                const sx = sx0 + s.x0 / scale;
                const sw = s.w / scale;
                const sh = boxH / scale;
                const blur = n * 16 * DPR;
                try {
                    if (blur > 0.3 && canFilter) {
                        // 毛玻璃：模糊，邊緣往外多取一點避免四周變暗
                        c.filter = `blur(${blur.toFixed(1)}px) saturate(${(1 - n * 0.25).toFixed(2)})`;
                        const pad = blur * 1.5;
                        const ps = pad / (W / sw);
                        c.globalAlpha = frostPane ? 0.5 : 1;
                        c.drawImage(so.src, sx - ps, sy0 - ps, sw + ps * 2, sh + ps * 2, -pad, -pad, W + pad * 2, H + pad * 2);
                        c.filter = 'none';
                    } else {
                        c.globalAlpha = frostPane ? 0.5 : 1;
                        c.drawImage(so.src, sx, sy0, sw, sh, 0, 0, W, H);
                    }
                } catch (e) { }
                c.globalAlpha = 1;
            }
            if (n > 0.01) {
                // 透過毛玻璃的柔光：中間偏亮、帶一點冷色
                const cx = (boxW / 2 - s.x0) / s.w * W;
                const g = c.createRadialGradient(cx, H * 0.45, 0, cx, H * 0.45, Math.max(W, H) * 1.1);
                g.addColorStop(0, `rgba(235, 240, 255, ${(0.20 * n).toFixed(3)})`);
                g.addColorStop(0.55, `rgba(170, 195, 255, ${(0.08 * n).toFixed(3)})`);
                g.addColorStop(1, 'rgba(255, 255, 255, 0)');
                c.fillStyle = g;
                c.fillRect(0, 0, W, H);
            }
        }

        let rafId = 0;
        function loop() {
            progressCache.clear();
            noiseFrame = (noiseFrame + 1) % 997;
            surfaces.forEach(draw);
            rafId = surfaces.size ? requestAnimationFrame(loop) : 0;
        }
        function startLoop() { if (!rafId) rafId = requestAnimationFrame(loop); }

        /* ---------- 狀態 ---------- */
        let urls = [];
        let currentUrl = '';
        let currentIndex = -1;
        let flightDir = '';
        let hideTimer = null;
        let isOpen = false;
        let gen = 0;
        let inFlight = [];

        function setBase(el, url, half, mode) {
            dropSurfacesIn(el);
            el.innerHTML = '';
            el.classList.toggle('bk-blank', !url);
            if (url) makeSurface(el, url, half === 'L' ? 0 : boxW / 2 - 1, boxW / 2 + 1, { mode: mode || 'pile' });
        }

        function setFull(url) {
            const s = stillOf(url);
            if (fullImg.getAttribute('src') !== s) fullImg.src = s;
            vids.forEach(x => x.el.classList.toggle('cur', x.url === url && isVideoUrl(url)));
        }

        function inFlightUrls() {
            const list = [currentUrl];
            inFlight.forEach(f => list.push(f.front, f.back));
            return list;
        }

        function settle() {
            // 全部落地：完整層接手，停掉用不到的影片與 canvas
            container.classList.remove('is-flipping');
            revealLeaf = null;
            setBase(leftEl, '', 'L');
            setBase(rightEl, '', 'R');
            vids.forEach(x => { if (x.url !== currentUrl) x.el.pause(); });
        }

        function clearFlights() {
            inFlight.forEach(f => { clearTimeout(f.timer); dropSurfacesIn(f.el); f.el.remove(); });
            inFlight = [];
            castR.classList.remove('is-on');
            castL.classList.remove('is-on');
        }

        /* 建一張會彎的紙：SEGS 段巢狀鉸鍊，每段正反面各一塊 canvas */
        function buildLeaf(dir, o) {
            const leaf = document.createElement('div');
            leaf.className = 'bk-leaf dir-' + dir + (o.tex ? ' bk-tex' : '');
            if (o.tex) leaf.dataset.t = o.tex > 0.8 ? '1' : '2';
            const segW = boxW / 2 / SEGS;
            let parent = leaf;
            for (let k = 0; k < SEGS; k++) {
                const seg = document.createElement('div');
                const last = k === SEGS - 1;
                seg.className = 'bk-seg' + (last ? ' is-last' : '');
                seg.style.setProperty('--sh0', (0.06 + k * 0.10).toFixed(2));
                seg.style.setProperty('--sh1', (0.16 + k * 0.10).toFixed(2));
                ['front', 'back'].forEach(side => {
                    const face = document.createElement('div');
                    face.className = 'bk-face bk-face-' + side;
                    seg.appendChild(face);
                    const fw = segW + (last ? 0 : 1);
                    // 雜訊紙（開機頁）：x0 只用來錯開雜訊圖樣
                    const frost = o.tex || (side === 'front' && o.blankFront);
                    const url = frost ? ((side === 'front' ? o.frostFront : o.frostBack) || o.frostUrl) : (side === 'front' ? o.front : o.back);
                    if (frost) face.classList.add('bk-blank');
                    if (!url) return;
                    let slice;
                    if (dir === 'fwd') slice = side === 'front' ? SEGS + k : SEGS - 1 - k;
                    else slice = side === 'front' ? SEGS - 1 - k : SEGS + k;
                    // 非最後一段的面多 1px 蓋住接縫：起點在另一側時往回 1px
                    // 面的寬度：非最後段往外多 1px；第一段（書背側）再多 1px
                    const shift = k === 0 ? 1 : ((!last && ((dir === 'fwd') === (side === 'back'))) ? 1 : 0);
                    const w = segW + (last ? 0 : 1) + (k === 0 ? 1 : 0);
                    makeSurface(face, url, slice * segW - shift, w, { mode: frost ? 'frost' : side, leaf });
                });
                parent.appendChild(seg);
                parent = seg;
            }
            return leaf;
        }

        function launch(el, delay, dur, z0, z1, info) {
            el.style.setProperty('--fdelay', delay + 'ms');
            el.style.setProperty('--fd', dur + 'ms');
            el.style.setProperty('--z0', z0 + 'px');
            el.style.setProperty('--z1', z1 + 'px');
            layer.appendChild(el);
            void el.offsetWidth;
            el.classList.add('is-turning');
            const myGen = gen;
            const f = { el, timer: 0, done: false, front: info.front || '', back: info.back || '' };
            const land = () => {
                if (f.done || myGen !== gen) return;
                f.done = true;
                clearTimeout(f.timer);
                if (info.land) setBase(flightDir === 'bwd' ? rightEl : leftEl, info.land, flightDir === 'bwd' ? 'R' : 'L');
                dropSurfacesIn(el);
                el.remove();
                inFlight = inFlight.filter(x => x !== f);
                if (!inFlight.length) settle();
            };
            el.addEventListener('animationend', (e) => {
                if (e.target === el && /^nxBkTurn/.test(e.animationName)) land();
            });
            f.timer = setTimeout(land, delay + dur + 500);
            inFlight.push(f);
        }

        function castShadow(dir, delay, dur) {
            const c = dir === 'bwd' ? castL : castR;
            c.style.setProperty('--fdelay', delay + 'ms');
            c.style.setProperty('--fd', dur + 'ms');
            c.classList.remove('is-on');
            void c.offsetWidth;
            c.classList.add('is-on');
        }

        function measure() {
            boxW = container.offsetWidth || 480;
            boxH = container.offsetHeight || 270;
            // （毛玻璃版不需要雜訊圖）
        }

        function prepVideo(url, keep) {
            if (!isVideoUrl(url)) return;
            const x = claimVid(url, keep);
            if (x.el.paused) { try { x.el.currentTime = 0; } catch (e) { } }
            playVid(url);
        }

        function startOpen(url) {
            clearFlights();
            measure();
            flightDir = 'fwd';
            prepVideo(url, [url]);
            setFull(url);
            container.classList.add('is-flipping');
            setBase(leftEl, '', 'L');
            setBase(rightEl, url, 'R', 'reveal');
            // 首次 hover：五片毛玻璃（左右底頁＋三張翻頁）由深處聚合，同時翻三頁，第三頁是作品
            [leftEl, rightEl].forEach((el, k) => {
                const c = k ? 'is-converge-r' : 'is-converge-l';
                el.classList.remove(c); void el.offsetWidth; el.classList.add(c);
            });
            launch(buildLeaf('fwd', { tex: 1, frostUrl: url }), 0,   520, 70, 0.6, {});
            launch(buildLeaf('fwd', { tex: 1, frostUrl: url }), 110, 540, 46, 1.2, {});
            const mediaLeaf = buildLeaf('fwd', { blankFront: true, frostUrl: url, back: url });
            revealLeaf = mediaLeaf;
            launch(mediaLeaf, 220, 560, 24, 1.8, { back: url, land: url });
            startLoop();
            container.classList.add('active');
        }

        function startStep(url, prevUrl, dir) {
            measure();
            if (inFlight.length && dir !== flightDir) clearFlights();   // 中途反向：舊紙直接落地
            prepVideo(url, inFlightUrls().concat(url, prevUrl));
            if (!inFlight.length) {
                flightDir = dir;
                container.classList.add('is-flipping');
                setBase(dir === 'fwd' ? leftEl : rightEl, prevUrl, dir === 'fwd' ? 'L' : 'R');
            }
            setBase(dir === 'fwd' ? rightEl : leftEl, url, dir === 'fwd' ? 'R' : 'L', 'reveal');
            setFull(url);
            // 每換一個作品都翻三頁：兩片毛玻璃先掀起（正面是目前作品的霧影、背面是新作品的霧影），第三頁帶出新作品
            const z = 1 + inFlight.length * 0.6;
            launch(buildLeaf(dir, { tex: 1, frostFront: prevUrl, frostBack: url }), 0,   STEP_MS - 40, z + 2.4, z + 0.2, {});
            launch(buildLeaf(dir, { tex: 1, frostFront: prevUrl, frostBack: url }), 70,  STEP_MS - 20, z + 1.8, z + 0.6, {});
            const leaf = buildLeaf(dir, { front: prevUrl, back: url });
            revealLeaf = leaf;
            launch(leaf, 140, STEP_MS, z + 1.2, z + 1.2, { front: prevUrl, back: url, land: url });
            startLoop();
            container.classList.add('active');
        }

        function warmAround(index) {
            if (!urls.length || index < 0) return;
            [index + 1, index - 1, index + 2].forEach(i => {
                const u = urls[i];
                if (!u) return;
                warmStill(stillOf(u));
                warmVideo(u);
            });
        }

        function whenStills(list, fn) {
            const need = list.map(u => warmStill(stillOf(u))).filter(e => e && !e.ready);
            if (!need.length) { fn(); return; }
            const myGen = gen;
            const myUrl = currentUrl;
            Promise.all(need.map(e => e.p)).then(() => {
                if (myGen === gen && isOpen && myUrl === currentUrl) fn();
            });
        }

        function show(url, index) {
            if (!url) return;
            clearTimeout(hideTimer);

            const wasOpen = isOpen;
            isOpen = true;
            if (wasOpen && url === currentUrl) {
                container.classList.add('active');
                return;
            }

            const prevUrl = wasOpen ? currentUrl : '';
            const prevIndex = currentIndex;
            currentUrl = url;
            currentIndex = typeof index === 'number' ? index : prevIndex + 1;
            warmAround(currentIndex);
            warmVideo(url);

            if (reduceMotion) {
                whenStills([url], () => {
                    prepVideo(url, [url]);
                    setFull(url);
                    vids.forEach(x => { if (x.url !== url) x.el.pause(); });
                    container.classList.add('active');
                });
                return;
            }

            if (!wasOpen || !prevUrl) {
                gen++;
                whenStills([url], () => startOpen(url));
            } else {
                const dir = currentIndex < prevIndex ? 'bwd' : 'fwd';
                whenStills([url, prevUrl], () => startStep(url, prevUrl, dir));
            }
        }

        function hide() {
            isOpen = false;
            gen++;
            container.classList.remove('active');
            clearTimeout(hideTimer);
            hideTimer = setTimeout(() => {
                if (isOpen) return;
                clearFlights();
                settle();
                vids.forEach(x => x.el.pause());
            }, 400);
        }

        function preload(list) {
            urls = Array.isArray(list) ? list.slice() : [];
            const run = () => urls.forEach(u => warmStill(stillOf(u)));
            if ('requestIdleCallback' in window) requestIdleCallback(run, { timeout: 1500 });
            else setTimeout(run, 300);
        }

        return { show, hide, preload };
    };
})();
