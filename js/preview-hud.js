/* =========================================================
   NONXO HUD Preview — 綠色透明玻璃（HUD）雙面板預覽
   用於 index.html 與 work.html 作品列 hover 浮動預覽
   - 預覽由左右兩片玻璃面板組成，各自顯示畫面的一半
   - 換列：兩片向左右分開（變成綠色 HUD 玻璃），隨即迅速拼回，構成新作品
   - 第一次 hover：兩片從分開的狀態直接拼合
   - 畫面用 canvas 即時繪製影片（同一支影片，左右兩半永遠同步）
   （舊版保留：booklet-preview.js 翻書、booklet-noise.js 翻書＋雜訊）
   ========================================================= */
(function () {
    'use strict';

    const SPLIT_MS = 150;   // 分開
    const SNAP_MS = 230;    // 拼回
    const GAP = 0.13;       // 分開距離（每片位移＝預覽寬 × GAP）
    const TILT = 16;        // 分開時面板往外轉的角度

    const STYLE_ID = 'nx-hud-preview-style';
    if (!document.getElementById(STYLE_ID)) {
        const st = document.createElement('style');
        st.id = STYLE_ID;
        st.textContent = `
#row-preview-container {
    perspective: 1100px;
    overflow: visible !important;
    background: transparent !important;
    box-shadow: none !important;
    border-radius: 0 !important;
}
#row-preview-container .hd-body {
    position: relative;
    width: 100%;
    height: 100%;
    transform-style: preserve-3d;
    --g: 0;          /* 玻璃程度 0＝清楚影像，1＝綠色 HUD 玻璃 */
}
#row-preview-container .hd-pane {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 50%;
    overflow: hidden;
    background: rgba(12, 22, 8, calc(1 - var(--g) * 0.7));
    -webkit-backdrop-filter: blur(calc(var(--g) * 6px));
    backdrop-filter: blur(calc(var(--g) * 6px));
    will-change: transform;
    box-shadow: 0 24px 70px rgba(0, 0, 0, calc(0.45 - var(--g) * 0.2));
}
/* 兩片在中線各多蓋 0.5px，拼合時不留細縫 */
#row-preview-container .hd-pane.hd-l { left: 0; width: calc(50% + 0.5px); transform-origin: right center; }
#row-preview-container .hd-pane.hd-r { left: calc(50% - 0.5px); width: calc(50% + 0.5px); transform-origin: left center; }
#row-preview-container .hd-pane canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    display: block;
    filter: grayscale(calc(var(--g) * 0.6)) contrast(calc(1 + var(--g) * 0.1));
    opacity: calc(1 - var(--g) * 0.45);
}
/* 綠色玻璃：色層 + 掃描線 + 斜向反光 */
#row-preview-container .hd-glass {
    position: absolute;
    inset: 0;
    pointer-events: none;
    opacity: var(--g);
    background:
        linear-gradient(115deg, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0) 32%),
        repeating-linear-gradient(0deg, rgba(204, 255, 0, 0.10) 0 1px, transparent 1px 3px),
        linear-gradient(160deg, rgba(204, 255, 0, 0.16), rgba(40, 255, 150, 0.08));
    mix-blend-mode: screen;
}
#row-preview-container .hd-tint {
    position: absolute;
    inset: 0;
    pointer-events: none;
    background: #9dff3a;
    mix-blend-mode: color;
    opacity: calc(var(--g) * 0.5);
}
/* HUD 邊框：玻璃時亮，靜止時只剩很淡的四角 */
#row-preview-container .hd-frame {
    position: absolute;
    inset: 0;
    pointer-events: none;
    border: 1px solid rgba(204, 255, 0, calc(var(--g) * 0.7));
}
#row-preview-container .hd-l .hd-frame { border-right-color: rgba(204, 255, 0, calc(var(--g) * 0.35)); }
#row-preview-container .hd-r .hd-frame { border-left-color: rgba(204, 255, 0, calc(var(--g) * 0.35)); }
#row-preview-container .hd-corner {
    position: absolute;
    width: 14px;
    height: 14px;
    pointer-events: none;
    border-color: rgba(204, 255, 0, calc(0.55 + var(--g) * 0.45));
    border-style: solid;
    border-width: 0;
}
#row-preview-container .hd-c-tl { top: 6px; left: 6px; border-top-width: 1px; border-left-width: 1px; }
#row-preview-container .hd-c-bl { bottom: 6px; left: 6px; border-bottom-width: 1px; border-left-width: 1px; }
#row-preview-container .hd-c-tr { top: 6px; right: 6px; border-top-width: 1px; border-right-width: 1px; }
#row-preview-container .hd-c-br { bottom: 6px; right: 6px; border-bottom-width: 1px; border-right-width: 1px; }
#row-preview-container .hd-label {
    position: absolute;
    font-family: 'JetBrains Mono', ui-monospace, monospace;
    font-size: 9px;
    letter-spacing: 0.14em;
    color: #CCFF00;
    opacity: var(--g);
    pointer-events: none;
    white-space: nowrap;
    text-shadow: 0 0 6px rgba(204, 255, 0, 0.6);
}
#row-preview-container .hd-l .hd-label { top: 10px; left: 26px; }
#row-preview-container .hd-r .hd-label { bottom: 10px; right: 26px; }
/* 拼合瞬間，接縫閃一條萊姆綠 */
#row-preview-container .hd-seam {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 50%;
    width: 2px;
    margin-left: -1px;
    background: #CCFF00;
    box-shadow: 0 0 14px rgba(204, 255, 0, 0.9);
    opacity: 0;
    pointer-events: none;
    transform: translateZ(2px);
}
#row-preview-container .hd-seam.is-flash { animation: nxHdSeam 0.32s ease-out both; }
@keyframes nxHdSeam {
    0%   { opacity: 1; transform: translateZ(2px) scaleY(1); }
    100% { opacity: 0; transform: translateZ(2px) scaleY(1.04); }
}
#row-preview-container .hd-pool {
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
    const easeIn = (t) => t * t * t;
    const easeOutExpo = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
    const clamp01 = (v) => Math.max(0, Math.min(1, v));

    /* ---------- 預載＋預先解碼封面（影片還沒有畫面時先畫封面） ---------- */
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

        container.innerHTML = `
            <div class="hd-body">
                <div class="hd-pane hd-l">
                    <canvas></canvas>
                    <div class="hd-tint"></div>
                    <div class="hd-glass"></div>
                    <div class="hd-frame"></div>
                    <span class="hd-corner hd-c-tl"></span><span class="hd-corner hd-c-bl"></span>
                    <span class="hd-label hd-label-l"></span>
                </div>
                <div class="hd-pane hd-r">
                    <canvas></canvas>
                    <div class="hd-tint"></div>
                    <div class="hd-glass"></div>
                    <div class="hd-frame"></div>
                    <span class="hd-corner hd-c-tr"></span><span class="hd-corner hd-c-br"></span>
                    <span class="hd-label hd-label-r"></span>
                </div>
                <div class="hd-seam"></div>
                <div class="hd-pool"></div>
            </div>
        `;

        const body = container.querySelector('.hd-body');
        const paneL = container.querySelector('.hd-l');
        const paneR = container.querySelector('.hd-r');
        const cvL = paneL.querySelector('canvas');
        const cvR = paneR.querySelector('canvas');
        const ctxL = cvL.getContext('2d');
        const ctxR = cvR.getContext('2d');
        const labelL = container.querySelector('.hd-label-l');
        const labelR = container.querySelector('.hd-label-r');
        const seam = container.querySelector('.hd-seam');
        const pool = container.querySelector('.hd-pool');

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
                x = vids.filter(v => v.url !== shownUrl).sort((a, b) => a.t - b.t)[0];
                x.url = url;
                x.el.src = url;
            }
            x.t = ++tick;
            const p = x.el.play();
            if (p) p.catch(() => { });
            vids.forEach(v => { if (v !== x && v.url !== shownUrl) v.el.pause(); });
        }

        /* ---------- 繪製 ---------- */
        let boxW = 480, boxH = 270;
        function measure() {
            boxW = container.offsetWidth || 480;
            boxH = container.offsetHeight || 270;
            const w = Math.max(1, Math.round((boxW / 2 + 0.5) * DPR)), h = Math.max(1, Math.round(boxH * DPR));
            [cvL, cvR].forEach(cv => { if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } });
        }
        function sourceFor(url) {
            if (!url) return null;
            const x = isVideoUrl(url) ? vidFor(url) : null;
            if (x && x.el.readyState >= 2 && x.el.videoWidth) return { src: x.el, iw: x.el.videoWidth, ih: x.el.videoHeight };
            const e = stillCache.get(stillOf(url));
            if (e && e.ready && e.img.naturalWidth) return { src: e.img, iw: e.img.naturalWidth, ih: e.img.naturalHeight };
            return null;
        }
        function drawHalf(ctx, cv, so, half) {
            if (!so) { ctx.fillStyle = '#0f120d'; ctx.fillRect(0, 0, cv.width, cv.height); return; }
            const scale = Math.max(boxW / so.iw, boxH / so.ih);
            const sx0 = (so.iw - boxW / scale) / 2;
            const sy0 = (so.ih - boxH / scale) / 2;
            const halfW = boxW / 2 / scale;
            const sw = (boxW / 2 + 0.5) / scale;
            const sx = sx0 + (half ? halfW - 0.5 / scale : 0);
            try { ctx.drawImage(so.src, sx, sy0, sw, boxH / scale, 0, 0, cv.width, cv.height); } catch (e) { }
        }

        /* ---------- 動畫狀態 ---------- */
        let shownUrl = '';      // 面板上正在顯示的作品
        let targetUrl = '';     // 想要顯示的作品
        let targetIndex = -1;
        let phase = 'idle';     // idle | split | snap
        let phaseStart = 0;
        let phaseFrom = 0;      // 進入此階段時的分開量
        let sep = 0;            // 0＝拼合，1＝完全分開
        let isOpen = false;
        let rafId = 0;
        let hideTimer = null;
        let urls = [];

        function setLabels(index) {
            const n = String((index >= 0 ? index : 0) + 1).padStart(2, '0');
            const total = String(Math.max(urls.filter(Boolean).length, index + 1)).padStart(2, '0');
            labelL.textContent = 'NX / ' + n;
            labelR.textContent = 'SIGNAL ' + n + '—' + total;
        }

        function applySep() {
            const s = sep;
            if (s <= 0.0005) {
                // 完全拼合：拿掉 3D 變形，避免中線出現次像素細縫
                paneL.style.transform = 'none';
                paneR.style.transform = 'none';
                body.style.setProperty('--g', '0');
                return;
            }
            const dx = boxW * GAP * s;
            paneL.style.transform = `translate3d(${(-dx).toFixed(2)}px,0,0) rotateY(${(TILT * s).toFixed(2)}deg)`;
            paneR.style.transform = `translate3d(${dx.toFixed(2)}px,0,0) rotateY(${(-TILT * s).toFixed(2)}deg)`;
            // 玻璃感跟著分開量走，拼回時比分開量更快變清楚
            body.style.setProperty('--g', clamp01(s * 1.25).toFixed(3));
        }

        function frame(now) {
            rafId = 0;
            if (phase === 'split') {
                const t = clamp01((now - phaseStart) / SPLIT_MS);
                sep = phaseFrom + (1 - phaseFrom) * easeIn(t);
                if (t >= 1) {
                    // 分到最開：換上新作品，立刻拼回
                    shownUrl = targetUrl;
                    useVideo(shownUrl);
                    setLabels(targetIndex);
                    phase = 'snap'; phaseStart = now; phaseFrom = 1;
                }
            } else if (phase === 'snap') {
                const t = clamp01((now - phaseStart) / SNAP_MS);
                sep = phaseFrom * (1 - easeOutExpo(t));
                if (t >= 1) {
                    sep = 0;
                    phase = 'idle';
                    seam.classList.remove('is-flash');
                    void seam.offsetWidth;
                    seam.classList.add('is-flash');
                    if (targetUrl !== shownUrl) startSplit(now);
                }
            }
            applySep();
            const so = sourceFor(shownUrl);
            drawHalf(ctxL, cvL, so, 0);
            drawHalf(ctxR, cvR, so, 1);
            if (isOpen || phase !== 'idle') rafId = requestAnimationFrame(frame);
        }
        function startLoop() { if (!rafId) rafId = requestAnimationFrame(frame); }

        function startSplit(now) {
            phase = 'split';
            phaseStart = now || performance.now();
            phaseFrom = sep;
        }

        function show(url, index) {
            if (!url) return;
            clearTimeout(hideTimer);
            const wasOpen = isOpen;
            isOpen = true;
            targetUrl = url;
            targetIndex = typeof index === 'number' ? index : targetIndex + 1;
            warmStill(stillOf(url));
            warmVideo(url);
            [targetIndex + 1, targetIndex - 1, targetIndex + 2].forEach(i => { const u = urls[i]; if (u) { warmStill(stillOf(u)); warmVideo(u); } });
            measure();

            if (!wasOpen) {
                // 第一次 hover：直接從分開的狀態拼合成作品
                shownUrl = url;
                useVideo(url);
                setLabels(targetIndex);
                if (reduceMotion) { sep = 0; phase = 'idle'; }
                else { sep = 1; phase = 'snap'; phaseStart = performance.now() + 40; phaseFrom = 1; }
                applySep();
                container.classList.add('active');
                startLoop();
                return;
            }
            container.classList.add('active');
            if (url === shownUrl && phase !== 'split') { startLoop(); return; }
            if (reduceMotion) { shownUrl = url; useVideo(url); setLabels(targetIndex); startLoop(); return; }
            if (phase === 'idle' || phase === 'snap') startSplit();   // 拼回途中又換：從目前位置再分開
            startLoop();
        }

        function hide() {
            isOpen = false;
            container.classList.remove('active');
            clearTimeout(hideTimer);
            hideTimer = setTimeout(() => {
                if (isOpen) return;
                phase = 'idle'; sep = 0; applySep();
                shownUrl = ''; targetUrl = '';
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
