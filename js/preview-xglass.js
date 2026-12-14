/* =========================================================
   NONXO X-Glass Preview — 兩片毛玻璃交叉成 X 的預覽
   用於 index.html 與 work.html 作品列 hover 浮動預覽
   - 兩片透明毛玻璃互相垂直、交叉成 X；正對觀者的那片清楚顯示作品影片
   - 側面那片只看得到一道斜斜的霧面玻璃與細彩虹邊
   - 換一個作品：整個 X 轉 90°，另一片轉到正面，顯示下一個作品
   - 越斜的玻璃越霧（模糊＋柔光），轉正時變清楚
   （舊版保留：booklet-frost.js 等）
   ========================================================= */
(function () {
    'use strict';

    const ROT_MS = 620;     // 轉 90° 的時間
    const REST_YAW = -7;    // 靜止時微微側一點，讓另一片玻璃露出來（度）
    const REST_PITCH = 4;

    const STYLE_ID = 'nx-xglass-preview-style';
    if (!document.getElementById(STYLE_ID)) {
        const st = document.createElement('style');
        st.id = STYLE_ID;
        st.textContent = `
#row-preview-container {
    perspective: 1300px;
    overflow: visible !important;
    background: transparent !important;
    box-shadow: none !important;
    border-radius: 0 !important;
}
#row-preview-container .xg-cross {
    position: absolute;
    inset: 0;
    transform-style: preserve-3d;
    will-change: transform;
}
#row-preview-container .xg-pane {
    position: absolute;
    inset: 0;
    transform-style: preserve-3d;
}
#row-preview-container .xg-pane.xg-b { transform: rotateY(90deg); }
#row-preview-container .xg-face {
    position: absolute;
    inset: 0;
    overflow: hidden;
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
    background: rgba(255, 255, 255, 0.025);
}
#row-preview-container .xg-face.xg-back { transform: rotateY(180deg); }
#row-preview-container .xg-face canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    display: block;
}
/* 極細的彩虹折射邊 */
#row-preview-container .xg-face::after {
    content: '';
    position: absolute;
    inset: 0;
    pointer-events: none;
    border: 1px solid transparent;
    border-image: linear-gradient(135deg, rgba(255, 210, 150, 0.85), rgba(255, 255, 255, 0.95) 38%, rgba(130, 180, 255, 0.85) 72%, rgba(255, 255, 255, 0.5)) 1;
}
/* 很淡的無色反光 */
#row-preview-container .xg-face::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
    pointer-events: none;
    background: linear-gradient(118deg, rgba(255, 255, 255, 0.10) 0%, rgba(255, 255, 255, 0.02) 30%, rgba(255, 255, 255, 0) 45%);
}
#row-preview-container .xg-pool {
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
    const RAD = Math.PI / 180;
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
    const canFilter = (() => { try { const c = document.createElement('canvas').getContext('2d'); c.filter = 'blur(2px)'; return c.filter === 'blur(2px)'; } catch (e) { return false; } })();

    window.createNonxoBookletPreview = function (container, opts) {
        if (!container) return null;
        const reduceMotion = Boolean(opts && opts.reduceMotion);

        const paneHtml = (cls) => `
            <div class="xg-pane ${cls}">
                <div class="xg-face xg-front"><canvas></canvas></div>
                <div class="xg-face xg-back"><canvas></canvas></div>
            </div>`;
        container.innerHTML = `
            <div class="xg-cross">
                ${paneHtml('xg-a')}
                ${paneHtml('xg-b')}
            </div>
            <div class="xg-pool"></div>
        `;

        const cross = container.querySelector('.xg-cross');
        const panes = ['.xg-a', '.xg-b'].map((sel, i) => {
            const el = container.querySelector(sel);
            const faces = Array.from(el.querySelectorAll('canvas')).map(cv => ({ cv, ctx: cv.getContext('2d') }));
            return { el, faces, url: '', offset: i * 90 };
        });
        const pool = container.querySelector('.xg-pool');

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
                const busy = panes.map(p => p.url);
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
            const busy = panes.map(p => p.url);
            vids.forEach(v => { if (!busy.includes(v.url)) v.el.pause(); });
        }

        /* ---------- 繪製 ---------- */
        let boxW = 480, boxH = 270;
        function measure() {
            boxW = container.offsetWidth || 480;
            boxH = container.offsetHeight || 270;
            const w = Math.max(1, Math.round(boxW * DPR)), h = Math.max(1, Math.round(boxH * DPR));
            panes.forEach(p => p.faces.forEach(f => { if (f.cv.width !== w || f.cv.height !== h) { f.cv.width = w; f.cv.height = h; } }));
        }
        function sourceFor(url) {
            if (!url) return null;
            const x = isVideoUrl(url) ? vidFor(url) : null;
            if (x && x.el.readyState >= 2 && x.el.videoWidth) return { src: x.el, iw: x.el.videoWidth, ih: x.el.videoHeight };
            const e = stillCache.get(stillOf(url));
            if (e && e.ready && e.img.naturalWidth) return { src: e.img, iw: e.img.naturalWidth, ih: e.img.naturalHeight };
            return null;
        }

        // n：霧化程度（0＝正對、清楚；1＝側對、全霧）
        function drawPane(p, n) {
            const so = sourceFor(p.url);
            // 正對時不透明（乾淨預覽）；越側越透明，透得到另一片
            const alpha = 1 - 0.72 * Math.pow(n, 0.7);
            p.faces.forEach(f => {
                const c = f.ctx, W = f.cv.width, H = f.cv.height;
                c.filter = 'none';
                c.globalAlpha = 1;
                c.clearRect(0, 0, W, H);
                if (so) {
                    const scale = Math.max(boxW / so.iw, boxH / so.ih);
                    const sw = boxW / scale, sh = boxH / scale;
                    const sx = (so.iw - sw) / 2, sy = (so.ih - sh) / 2;
                    const blur = n * 16 * DPR;
                    c.globalAlpha = alpha;
                    try {
                        if (blur > 0.3 && canFilter) {
                            c.filter = `blur(${blur.toFixed(1)}px)`;
                            const pad = blur * 1.5, ps = pad * sw / W;
                            c.drawImage(so.src, sx - ps, sy - ps, sw + ps * 2, sh + ps * 2, -pad, -pad, W + pad * 2, H + pad * 2);
                            c.filter = 'none';
                        } else {
                            c.drawImage(so.src, sx, sy, sw, sh, 0, 0, W, H);
                        }
                    } catch (e) { }
                    c.globalAlpha = 1;
                }
                if (n > 0.01) {
                    const g = c.createRadialGradient(W / 2, H * 0.45, 0, W / 2, H * 0.45, Math.max(W, H) * 0.8);
                    g.addColorStop(0, `rgba(235, 240, 255, ${(0.22 * n).toFixed(3)})`);
                    g.addColorStop(0.6, `rgba(160, 190, 255, ${(0.07 * n).toFixed(3)})`);
                    g.addColorStop(1, 'rgba(255, 255, 255, 0)');
                    c.fillStyle = g;
                    c.fillRect(0, 0, W, H);
                }
            });
        }

        /* ---------- 旋轉狀態 ---------- */
        let angle = 0;          // 累計角度（0、±90、±180…）
        let from = 0, to = 0, t0 = 0;
        let turning = false;
        let targetUrl = '';
        let isOpen = false;
        let rafId = 0;
        let hideTimer = null;
        let urls = [];
        let lastDir = -1;

        // 在角度 a 時，正對觀者的是哪一片（A 在 0°、B 在 90°）
        const facingAt = (a) => panes[(((Math.round(a / 90)) % 2) + 2) % 2];
        const shownPane = () => facingAt(turning ? to : angle);

        function applyAngle() {
            cross.style.transform = `rotateX(${REST_PITCH}deg) rotateY(${(angle + REST_YAW).toFixed(3)}deg)`;
        }

        function frame(now) {
            rafId = 0;
            if (turning) {
                const t = clamp01((now - t0) / ROT_MS);
                angle = from + (to - from) * ease(t);
                if (t >= 1) {
                    angle = to;
                    turning = false;
                    if (Math.abs(angle) >= 720) angle = angle % 360;
                    pauseUnused();
                    if (targetUrl && shownPane().url !== targetUrl) startTurn(targetUrl, now);
                }
            }
            applyAngle();
            panes.forEach(p => {
                const world = (angle + REST_YAW + p.offset) * RAD;
                drawPane(p, 1 - Math.abs(Math.cos(world)));
            });
            if (isOpen || turning) rafId = requestAnimationFrame(frame);
        }
        function startLoop() { if (!rafId) rafId = requestAnimationFrame(frame); }

        function startTurn(url, now, dir) {
            if (typeof dir === 'number') lastDir = dir;
            from = angle;
            to = angle + 90 * lastDir;
            t0 = now || performance.now();
            turning = true;
            facingAt(to).url = url;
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
            const dir = (wasOpen && currentIndex < prevIndex) ? 1 : -1;
            targetUrl = url;
            warmStill(stillOf(url));
            warmVideo(url);
            [currentIndex + 1, currentIndex - 1, currentIndex + 2].forEach(i => { const u = urls[i]; if (u) { warmStill(stillOf(u)); warmVideo(u); } });
            measure();
            container.classList.add('active');

            if (!wasOpen) {
                turning = false;
                angle = 0;
                panes[0].url = ''; panes[1].url = '';
                if (reduceMotion) { panes[0].url = url; useVideo(url); }
                else {
                    // 第一次 hover：空的那片先正對，X 轉 90° 帶出作品
                    angle = 90;
                    startTurn(url, performance.now() + 30, -1);
                }
                applyAngle();
                startLoop();
                return;
            }

            if (reduceMotion) { shownPane().url = url; useVideo(url); startLoop(); return; }

            if (turning) {
                if (Math.abs(angle - from) / 90 < 0.5) {
                    // 還沒轉過一半：直接把要轉到正面的那片換成最新的作品
                    facingAt(to).url = url;
                    useVideo(url);
                }
                // 已過一半：轉完後自動再轉一次
            } else if (shownPane().url !== url) {
                startTurn(url, performance.now(), dir);
            }
            startLoop();
        }

        function hide() {
            isOpen = false;
            container.classList.remove('active');
            clearTimeout(hideTimer);
            hideTimer = setTimeout(() => {
                if (isOpen) return;
                turning = false;
                angle = 0;
                panes[0].url = ''; panes[1].url = '';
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
