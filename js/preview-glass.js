/* =========================================================
   NONXO Glass Preview — 螢光綠玻璃平板預覽
   用於 index.html 與 work.html 作品列 hover 浮動預覽
   - 一整塊有厚度的螢光綠玻璃（內光暈＋反光＋側邊厚度）
   - 換一個案子：整塊平板翻轉 180°，背面就是下一個作品
   - 第一次 hover：空白發光的玻璃翻過來，露出作品
   - 正反兩面用 canvas 即時畫影片（影片照常播放，不閃黑）
   （舊版保留：booklet-preview.js / booklet-noise.js / preview-hud.js）
   ========================================================= */
(function () {
    'use strict';

    const FLIP_MS = 560;    // 翻轉 180° 的時間
    const DEPTH = 12;       // 玻璃厚度（px）

    const STYLE_ID = 'nx-glass-preview-style';
    if (!document.getElementById(STYLE_ID)) {
        const st = document.createElement('style');
        st.id = STYLE_ID;
        st.textContent = `
#row-preview-container {
    perspective: 1200px;
    overflow: visible !important;
    background: transparent !important;
    box-shadow: none !important;
    border-radius: 0 !important;
}
#row-preview-container .gl-slab {
    position: absolute;
    inset: 0;
    transform-style: preserve-3d;
    will-change: transform;
    --flare: 0;      /* 翻轉中段螢光變亮 0→1→0 */
    --sheen: 0;      /* 反光位置 -1…1 */
}
#row-preview-container .gl-face {
    position: absolute;
    inset: 0;
    overflow: hidden;
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
    background: radial-gradient(120% 120% at 50% 50%, #1d2a0a 0%, #0d1405 70%);
    box-shadow:
        0 0 calc(28px + var(--flare) * 40px) rgba(204, 255, 0, calc(0.16 + var(--flare) * 0.3)),
        0 24px 70px rgba(0, 0, 0, 0.45);
}
#row-preview-container .gl-front { transform: translateZ(${DEPTH / 2}px); }
#row-preview-container .gl-back  { transform: rotateY(180deg) translateZ(${DEPTH / 2}px); }
#row-preview-container .gl-face canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    display: block;
}
#row-preview-container .gl-face.is-blank canvas { opacity: 0; }
/* 玻璃本體：淡淡的螢光綠，靠在影片上 */
#row-preview-container .gl-tint {
    position: absolute;
    inset: 0;
    pointer-events: none;
    background: linear-gradient(160deg, rgba(204, 255, 0, 0.16) 0%, rgba(140, 255, 40, 0.05) 55%, rgba(204, 255, 0, 0.12) 100%);
    mix-blend-mode: screen;
    opacity: calc(0.7 + var(--flare) * 0.6);
}
#row-preview-container .gl-face.is-blank .gl-tint {
    background: radial-gradient(90% 90% at 50% 45%, rgba(204, 255, 0, 0.42) 0%, rgba(150, 230, 0, 0.12) 60%, rgba(204, 255, 0, 0.2) 100%);
    opacity: 1;
}
/* 內光暈：玻璃邊緣往內透出的螢光 */
#row-preview-container .gl-glow {
    position: absolute;
    inset: 0;
    pointer-events: none;
    box-shadow:
        inset 0 0 0 1px rgba(226, 255, 120, 0.9),
        inset 0 0 calc(14px + var(--flare) * 10px) rgba(204, 255, 0, calc(0.55 + var(--flare) * 0.35)),
        inset 0 0 calc(46px + var(--flare) * 30px) rgba(204, 255, 0, calc(0.18 + var(--flare) * 0.2));
}
/* 反光：斜向光帶，翻轉時跟著角度掃過 */
#row-preview-container .gl-sheen {
    position: absolute;
    top: -20%;
    bottom: -20%;
    left: -60%;
    width: 70%;
    pointer-events: none;
    background: linear-gradient(100deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.20) 45%, rgba(255, 255, 255, 0.05) 60%, rgba(255, 255, 255, 0) 100%);
    transform: translateX(calc(60% + var(--sheen) * 120%)) skewX(-14deg);
    mix-blend-mode: screen;
}
/* 上緣一條細反光，像玻璃的切面 */
#row-preview-container .gl-edgehi {
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    height: 2px;
    pointer-events: none;
    background: linear-gradient(90deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.55) 30%, rgba(255, 255, 255, 0.12) 70%, rgba(255, 255, 255, 0.35));
}
/* 側邊厚度（翻轉時看得到） */
#row-preview-container .gl-side {
    position: absolute;
    top: 0;
    bottom: 0;
    width: ${DEPTH}px;
    margin-left: -${DEPTH / 2}px;
    background: linear-gradient(90deg, #7fa80a 0%, #d8ff6a 45%, #b5e61c 60%, #6f9407 100%);
    box-shadow: 0 0 18px rgba(204, 255, 0, 0.55);
}
#row-preview-container .gl-side-l { left: 0;    transform: rotateY(-90deg); }
#row-preview-container .gl-side-r { left: 100%; transform: rotateY(90deg); }
#row-preview-container .gl-side-t,
#row-preview-container .gl-side-b {
    position: absolute;
    left: 0;
    right: 0;
    height: ${DEPTH}px;
    margin-top: -${DEPTH / 2}px;
    background: linear-gradient(180deg, #7fa80a 0%, #d8ff6a 50%, #6f9407 100%);
}
#row-preview-container .gl-side-t { top: 0;    transform: rotateX(90deg); }
#row-preview-container .gl-side-b { top: 100%; transform: rotateX(-90deg); }
#row-preview-container .gl-pool {
    position: absolute;
    width: 2px;
    height: 2px;
    left: 0;
    top: 0;
    opacity: 0;
    pointer-events: none;
    overflow: hidden;
}
`;
        document.head.appendChild(st);
    }

    const isVideoUrl = (u) => /\.(mp4|webm|mov)(\?|$)/i.test(u || '');
    const posterFor = (u) => isVideoUrl(u) ? u.replace(/\.(mp4|webm|mov)(\?.*)?$/i, '.webp') : '';
    const stillOf = (u) => isVideoUrl(u) ? posterFor(u) : (u || '');
    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    const clamp01 = (v) => Math.max(0, Math.min(1, v));
    // 前段加速、後段柔和落定（不回彈）
    const ease = (t) => t < 0.4 ? 3.125 * t * t : 1 - 2.3148 * Math.pow(1 - t, 3);

    /* ---------- 預載＋預先解碼封面 ---------- */
    const stillCache = new Map();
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

        const faceHtml = (cls) => `
            <div class="gl-face ${cls}">
                <canvas></canvas>
                <div class="gl-tint"></div>
                <div class="gl-sheen"></div>
                <div class="gl-glow"></div>
                <div class="gl-edgehi"></div>
            </div>`;
        container.innerHTML = `
            <div class="gl-slab">
                ${faceHtml('gl-front')}
                ${faceHtml('gl-back')}
                <div class="gl-side gl-side-l"></div>
                <div class="gl-side gl-side-r"></div>
                <div class="gl-side-t"></div>
                <div class="gl-side-b"></div>
            </div>
            <div class="gl-pool"></div>
        `;

        const slab = container.querySelector('.gl-slab');
        const faces = [container.querySelector('.gl-front'), container.querySelector('.gl-back')].map(el => {
            const cv = el.querySelector('canvas');
            return { el, cv, ctx: cv.getContext('2d'), url: '' };
        });
        const pool = container.querySelector('.gl-pool');

        /* ---------- 影片池（最多 3 支輪用） ---------- */
        const vids = [0, 1, 2].map(() => {
            const v = document.createElement('video');
            v.loop = true; v.muted = true; v.playsInline = true; v.preload = 'auto';
            pool.appendChild(v);
            return { el: v, url: '', t: 0 };
        });
        let tick = 0;
        const vidFor = (url) => vids.find(x => x.url === url) || null;
        function useVideo(url) {
            if (!isVideoUrl(url)) return;
            let x = vidFor(url);
            if (!x) {
                const busy = faces.map(f => f.url);
                x = vids.filter(v => !busy.includes(v.url)).sort((a, b) => a.t - b.t)[0]
                    || vids.slice().sort((a, b) => a.t - b.t)[0];
                x.url = url;
                x.el.src = url;
            }
            x.t = ++tick;
            const p = x.el.play();
            if (p) p.catch(() => { });
        }
        function pauseUnused() {
            const busy = faces.map(f => f.url);
            vids.forEach(v => { if (!busy.includes(v.url)) v.el.pause(); });
        }

        /* ---------- 繪製 ---------- */
        let boxW = 480, boxH = 270;
        function measure() {
            boxW = container.offsetWidth || 480;
            boxH = container.offsetHeight || 270;
            const w = Math.max(1, Math.round(boxW * DPR)), h = Math.max(1, Math.round(boxH * DPR));
            faces.forEach(f => { if (f.cv.width !== w || f.cv.height !== h) { f.cv.width = w; f.cv.height = h; } });
        }
        function sourceFor(url) {
            if (!url) return null;
            const x = isVideoUrl(url) ? vidFor(url) : null;
            if (x && x.el.readyState >= 2 && x.el.videoWidth) return { src: x.el, iw: x.el.videoWidth, ih: x.el.videoHeight };
            const e = stillCache.get(stillOf(url));
            if (e && e.ready && e.img.naturalWidth) return { src: e.img, iw: e.img.naturalWidth, ih: e.img.naturalHeight };
            return null;
        }
        function drawFace(f) {
            f.el.classList.toggle('is-blank', !f.url);
            if (!f.url) return;
            const so = sourceFor(f.url);
            if (!so) { f.ctx.fillStyle = '#0d1405'; f.ctx.fillRect(0, 0, f.cv.width, f.cv.height); return; }
            const scale = Math.max(boxW / so.iw, boxH / so.ih);
            const sw = boxW / scale, sh = boxH / scale;
            try { f.ctx.drawImage(so.src, (so.iw - sw) / 2, (so.ih - sh) / 2, sw, sh, 0, 0, f.cv.width, f.cv.height); } catch (e) { }
        }

        /* ---------- 翻轉狀態 ---------- */
        let angle = 0;          // 累計角度（0、±180、±360…）
        let from = 0, to = 0, t0 = 0;
        let flipping = false;
        let targetUrl = '';
        let isOpen = false;
        let rafId = 0;
        let hideTimer = null;
        let urls = [];

        const faceIndexAt = (a) => (((Math.round(a / 180) % 2) + 2) % 2);   // 這個角度朝向觀者的是哪一面
        const shownFace = () => faces[faceIndexAt(flipping ? to : angle)];

        function applyAngle() {
            slab.style.transform = `rotateY(${angle.toFixed(3)}deg)`;
            const p = flipping ? clamp01((angle - from) / (to - from)) : 0;
            slab.style.setProperty('--flare', Math.sin(p * Math.PI).toFixed(3));
            slab.style.setProperty('--sheen', flipping ? (p * 2 - 1).toFixed(3) : '-1');
        }

        function frame(now) {
            rafId = 0;
            if (flipping) {
                const t = clamp01((now - t0) / FLIP_MS);
                angle = from + (to - from) * ease(t);
                if (t >= 1) {
                    angle = to;
                    flipping = false;
                    // 角度歸一，避免數字無限變大
                    if (Math.abs(angle) >= 720) { angle = angle % 360; }
                    pauseUnused();
                    if (targetUrl && shownFace().url !== targetUrl) startFlip(targetUrl, now);
                }
            }
            applyAngle();
            faces.forEach(drawFace);
            if (isOpen || flipping) rafId = requestAnimationFrame(frame);
        }
        function startLoop() { if (!rafId) rafId = requestAnimationFrame(frame); }

        let lastDir = 1;
        function startFlip(url, now, dir) {
            if (typeof dir === 'number') lastDir = dir;
            from = angle;
            to = angle + 180 * lastDir;
            t0 = now || performance.now();
            flipping = true;
            const incoming = faces[faceIndexAt(to)];
            incoming.url = url;
            useVideo(url);
        }

        let currentIndex = -1;
        function show(url, index) {
            if (!url) return;
            clearTimeout(hideTimer);
            const wasOpen = isOpen;
            isOpen = true;
            const prevIndex = currentIndex;
            currentIndex = typeof index === 'number' ? index : currentIndex + 1;
            const dir = (wasOpen && currentIndex < prevIndex) ? 1 : -1;   // 往下一案：往左翻；往上一案：往右翻
            targetUrl = url;
            warmStill(stillOf(url));
            warmVideo(url);
            [currentIndex + 1, currentIndex - 1, currentIndex + 2].forEach(i => { const u = urls[i]; if (u) { warmStill(stillOf(u)); warmVideo(u); } });
            measure();
            container.classList.add('active');

            if (!wasOpen) {
                flipping = false;
                angle = 0;
                faces[0].url = '';
                faces[1].url = '';
                if (reduceMotion) {
                    faces[0].url = url; useVideo(url);
                } else {
                    // 第一次 hover：空白發光的玻璃翻過來，露出作品
                    startFlip(url, performance.now() + 30, -1);
                }
                applyAngle();
                startLoop();
                return;
            }

            if (reduceMotion) { shownFace().url = url; useVideo(url); startLoop(); return; }

            if (flipping) {
                const p = Math.abs(angle - from) / 180;
                if (p < 0.5) {
                    // 還沒翻過一半：直接把背面換成最新的作品
                    const incoming = faces[faceIndexAt(to)];
                    incoming.url = url;
                    useVideo(url);
                }
                // 已過一半：等這次落定後自動再翻一次
            } else if (shownFace().url !== url) {
                startFlip(url, performance.now(), dir);
            }
            startLoop();
        }

        function hide() {
            isOpen = false;
            container.classList.remove('active');
            clearTimeout(hideTimer);
            hideTimer = setTimeout(() => {
                if (isOpen) return;
                flipping = false;
                angle = 0;
                faces[0].url = ''; faces[1].url = '';
                targetUrl = '';
                currentIndex = -1;
                applyAngle();
                vids.forEach(v => v.el.pause());
            }, 420);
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
