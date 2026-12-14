/* =========================================================
   NONXO Booklet Preview — 跨頁小冊子 3D 左右翻頁預覽器
   用於 index.html 與 work.html 作品列 hover 浮動預覽
   ========================================================= */
(function () {
    'use strict';

    const STYLE_ID = 'nx-booklet-preview-style';
    if (!document.getElementById(STYLE_ID)) {
        const st = document.createElement('style');
        st.id = STYLE_ID;
        st.textContent = `
#row-preview-container {
    perspective: 1150px;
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
    opacity: 0;
    pointer-events: none;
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
#row-preview-container .bk-half.bk-left { left: 0; }
#row-preview-container .bk-half.bk-right { left: 50%; }

#row-preview-container .bk-media {
    position: absolute;
    top: 0;
    height: 100%;
    object-fit: cover;
    display: none;
    pointer-events: none;
}
#row-preview-container .bk-media.show { display: block; }
#row-preview-container .bk-full .bk-media { left: 0; width: 100%; }
#row-preview-container .bk-left .bk-media,
#row-preview-container .bk-crop-left .bk-media { left: 0; width: 200%; max-width: none; }
#row-preview-container .bk-right .bk-media,
#row-preview-container .bk-crop-right .bk-media { left: -100%; width: 200%; max-width: none; }

/* 3D 翻頁層 */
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
    opacity: 0;
}
#row-preview-container .bk-leaf.dir-fwd {
    left: 50%;
    transform-origin: left center;
}
#row-preview-container .bk-leaf.dir-bwd {
    left: 0;
    transform-origin: right center;
}
#row-preview-container .bk-face {
    position: absolute;
    inset: 0;
    overflow: hidden;
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
    background: #17171a;
}
#row-preview-container .bk-face-back {
    transform: rotateY(180deg);
}

/* 翻頁中的動態折影光澤 */
#row-preview-container .bk-face::after {
    content: '';
    position: absolute;
    inset: 0;
    pointer-events: none;
    opacity: 0;
}
#row-preview-container .bk-leaf.is-turning .bk-face::after {
    animation: nxBkShade var(--fd, 320ms) ease var(--fdelay, 0ms) both;
}
@keyframes nxBkShade {
    0%   { opacity: 0; background: rgba(0, 0, 0, 0.34); }
    48%  { opacity: 1; background: rgba(0, 0, 0, 0.34); }
    100% { opacity: 0; background: rgba(0, 0, 0, 0.34); }
}

/* 背景材質過渡紙頁（3 張炭灰顆粒紙連翻，落地淡隱避免遮住新頁） */
#row-preview-container .bk-tex-leaf .bk-face {
    background-image:
        radial-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 0),
        linear-gradient(90deg, rgba(0, 0, 0, 0.28) 0%, rgba(255, 255, 255, 0.04) 45%, rgba(0, 0, 0, 0.16) 100%);
    background-size: 4px 4px, 100% 100%;
    border-right: 1px solid rgba(255, 255, 255, 0.12);
}
#row-preview-container .bk-tex-leaf[data-t="1"] .bk-face { background-color: #1f1f24; border-right-color: rgba(204, 255, 0, 0.45); }
#row-preview-container .bk-tex-leaf[data-t="2"] .bk-face { background-color: #17171a; }
#row-preview-container .bk-tex-leaf[data-t="3"] .bk-face { background-color: #24242a; }

/* 材質紙翻頁：翻到終點自然淡出不殘留（前快後慢優雅收尾） */
#row-preview-container .bk-tex-leaf.dir-fwd.is-turning {
    animation: nxBkTexFwd var(--fd, 420ms) cubic-bezier(0.14, 0.90, 0.20, 1) var(--fdelay, 0ms) both;
}
#row-preview-container .bk-tex-leaf.dir-bwd.is-turning {
    animation: nxBkTexBwd var(--fd, 420ms) cubic-bezier(0.14, 0.90, 0.20, 1) var(--fdelay, 0ms) both;
}
@keyframes nxBkTexFwd {
    0%   { opacity: 1; transform: translateZ(var(--fz0, 8px)) rotateY(0deg); }
    82%  { opacity: 1; transform: translateZ(var(--fz1, 2px)) rotateY(-172deg); }
    100% { opacity: 0; transform: translateZ(var(--fz1, 2px)) rotateY(-180deg); }
}
@keyframes nxBkTexBwd {
    0%   { opacity: 1; transform: translateZ(var(--fz0, 8px)) rotateY(0deg); }
    82%  { opacity: 1; transform: translateZ(var(--fz1, 2px)) rotateY(172deg); }
    100% { opacity: 0; transform: translateZ(var(--fz1, 2px)) rotateY(180deg); }
}

/* 媒體主頁翻頁：更長的慢速緩衝落地，全程維持 opacity:1 直到落地瞬間無縫交接 */
#row-preview-container .bk-media-leaf.dir-fwd.is-turning {
    animation: nxBkMediaFwd var(--fd, 540ms) cubic-bezier(0.10, 0.92, 0.16, 1) var(--fdelay, 0ms) both;
}
#row-preview-container .bk-media-leaf.dir-bwd.is-turning {
    animation: nxBkMediaBwd var(--fd, 540ms) cubic-bezier(0.10, 0.92, 0.16, 1) var(--fdelay, 0ms) both;
}
@keyframes nxBkMediaFwd {
    0%   { opacity: 1; transform: translateZ(var(--fz0, 3px)) rotateY(0deg); }
    100% { opacity: 1; transform: translateZ(var(--fz1, 10px)) rotateY(-180deg); }
}
@keyframes nxBkMediaBwd {
    0%   { opacity: 1; transform: translateZ(var(--fz0, 3px)) rotateY(0deg); }
    100% { opacity: 1; transform: translateZ(var(--fz1, 10px)) rotateY(180deg); }
}

/* 跨頁正中央折線陰影（柔和擴散，營造實體小冊子跨頁感） */
#row-preview-container .bk-spine {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 50%;
    width: 112px;
    transform: translateX(-50%) translateZ(14px);
    z-index: 20;
    pointer-events: none;
    background: linear-gradient(
        90deg,
        transparent 0%,
        rgba(0, 0, 0, 0.03) 18%,
        rgba(0, 0, 0, 0.14) 38%,
        rgba(0, 0, 0, 0.28) 49.5%,
        rgba(255, 255, 255, 0.06) 51.5%,
        rgba(0, 0, 0, 0.12) 60%,
        rgba(0, 0, 0, 0.03) 82%,
        transparent 100%
    );
}
#row-preview-container .bk-spine::after {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    left: 50%;
    width: 1px;
    transform: translateX(-0.5px);
    background: rgba(0, 0, 0, 0.22);
}
`;
        document.head.appendChild(st);
    }

    const isVideoUrl = (u) => /\.(mp4|webm|mov)(\?|$)/i.test(u || '');
    const posterFor = (u) => isVideoUrl(u) ? u.replace(/\.(mp4|webm|mov)(\?.*)?$/i, '.webp') : '';

    function setMedia(slot, url, autoplay) {
        if (!slot || !url) return;
        const vid = isVideoUrl(url);
        if (vid) {
            const poster = posterFor(url);
            if (poster) {
                if (slot.posterSrc !== poster) {
                    slot.posterSrc = poster;
                    slot.img.src = poster;
                }
                slot.img.classList.add('show');
                slot.video.poster = poster;
            } else {
                slot.img.classList.remove('show');
            }
            if (slot.src !== url) {
                slot.src = url;
                slot.video.src = url;
            }
            slot.video.classList.add('show');
            if (autoplay) {
                const p = slot.video.play();
                if (p) p.catch(() => { });
            }
        } else {
            slot.video.classList.remove('show');
            slot.video.pause();
            if (slot.src !== url) {
                slot.src = url;
                slot.posterSrc = url;
                slot.img.src = url;
            }
            slot.img.classList.add('show');
        }
    }

    function setStaticImage(slot, url) {
        if (!slot || !url) return;
        const imgUrl = isVideoUrl(url) ? posterFor(url) : url;
        slot.video.classList.remove('show');
        slot.video.pause();
        if (imgUrl && slot.posterSrc !== imgUrl) {
            slot.posterSrc = imgUrl;
            slot.img.src = imgUrl;
        }
        slot.img.classList.add('show');
    }

    function createSlot(parent) {
        const img = document.createElement('img');
        img.className = 'bk-media';
        img.alt = '';
        const video = document.createElement('video');
        video.className = 'bk-media';
        video.loop = true;
        video.muted = true;
        video.playsInline = true;
        video.preload = 'none';
        parent.appendChild(img);
        parent.appendChild(video);
        return { img, video, src: '', posterSrc: '' };
    }

    window.createNonxoBookletPreview = function (container, opts) {
        if (!container) return null;
        const reduceMotion = Boolean(opts && opts.reduceMotion);

        container.innerHTML = `
            <div class="bk-body">
                <div class="bk-base">
                    <div class="bk-half bk-left"></div>
                    <div class="bk-half bk-right"></div>
                </div>
                <div class="bk-full"></div>
                <div class="bk-flip-layer">
                    <div class="bk-leaf bk-media-leaf" data-role="media">
                        <div class="bk-face bk-face-front"></div>
                        <div class="bk-face bk-face-back"></div>
                    </div>
                    <div class="bk-leaf bk-tex-leaf" data-t="1">
                        <div class="bk-face bk-face-front"></div>
                        <div class="bk-face bk-face-back"></div>
                    </div>
                    <div class="bk-leaf bk-tex-leaf" data-t="2">
                        <div class="bk-face bk-face-front"></div>
                        <div class="bk-face bk-face-back"></div>
                    </div>
                    <div class="bk-leaf bk-tex-leaf" data-t="3">
                        <div class="bk-face bk-face-front"></div>
                        <div class="bk-face bk-face-back"></div>
                    </div>
                </div>
                <div class="bk-spine" aria-hidden="true"></div>
            </div>
        `;

        const fullEl = container.querySelector('.bk-full');
        const leftEl = container.querySelector('.bk-base .bk-left');
        const rightEl = container.querySelector('.bk-base .bk-right');
        const mediaLeaf = container.querySelector('.bk-media-leaf');
        const frontFace = mediaLeaf.querySelector('.bk-face-front');
        const backFace = mediaLeaf.querySelector('.bk-face-back');
        const texLeaves = Array.from(container.querySelectorAll('.bk-tex-leaf'));
        const allLeaves = [mediaLeaf, ...texLeaves];

        const fullSlot = createSlot(fullEl);
        const leftSlot = createSlot(leftEl);
        const rightSlot = createSlot(rightEl);
        const frontSlot = createSlot(frontFace);
        const backSlot = createSlot(backFace);
        const allSlots = [fullSlot, leftSlot, rightSlot, frontSlot, backSlot];

        let currentUrl = '';
        let currentIndex = -1;
        let flipTimer = null;
        let hideTimer = null;
        let isOpen = false;
        let flipId = 0;

        function finishFlip(myId) {
            if (myId !== flipId) return;
            clearTimeout(flipTimer);
            container.classList.remove('is-flipping');
            allLeaves.forEach(l => l.classList.remove('is-turning'));
            [leftSlot, rightSlot, frontSlot, backSlot].forEach(s => s.video.pause());
        }

        mediaLeaf.addEventListener('animationend', (e) => {
            if (e.target === mediaLeaf) finishFlip(flipId);
        });

        function show(url, index) {
            if (!url) return;
            clearTimeout(hideTimer);

            if (url === currentUrl) {
                if (fullSlot.video.classList.contains('show')) {
                    const p = fullSlot.video.play();
                    if (p) p.catch(() => { });
                }
                isOpen = true;
                container.classList.add('active');
                return;
            }

            const prevUrl = currentUrl;
            const prevIndex = currentIndex;
            const shouldFlip = Boolean(prevUrl && isOpen && !reduceMotion);
            currentUrl = url;
            currentIndex = typeof index === 'number' ? index : prevIndex + 1;

            setMedia(fullSlot, url, true);

            if (!shouldFlip) {
                finishFlip(++flipId);
                isOpen = true;
                container.classList.add('active');
                return;
            }

            const myId = ++flipId;
            clearTimeout(flipTimer);

            const dir = (currentIndex < prevIndex) ? 'bwd' : 'fwd';

            if (dir === 'fwd') {
                setStaticImage(leftSlot, prevUrl);
                setMedia(rightSlot, url, true);
                frontFace.className = 'bk-face bk-face-front bk-crop-right';
                backFace.className = 'bk-face bk-face-back bk-crop-left';
                setStaticImage(frontSlot, prevUrl);
                setMedia(backSlot, url, true);
            } else {
                setMedia(leftSlot, url, true);
                setStaticImage(rightSlot, prevUrl);
                frontFace.className = 'bk-face bk-face-front bk-crop-left';
                backFace.className = 'bk-face bk-face-back bk-crop-right';
                setStaticImage(frontSlot, prevUrl);
                setMedia(backSlot, url, true);
            }

            const schedule = [
                { el: texLeaves[0], delay: 0,   dur: 380, z0: 9, z1: 2 },
                { el: texLeaves[1], delay: 52,  dur: 420, z0: 7, z1: 4 },
                { el: texLeaves[2], delay: 104, dur: 460, z0: 5, z1: 6 },
                { el: mediaLeaf,    delay: 155, dur: 540, z0: 3, z1: 10 },
            ];

            allLeaves.forEach(l => l.classList.remove('is-turning', 'dir-fwd', 'dir-bwd'));
            container.classList.add('is-flipping');
            void container.offsetWidth;

            schedule.forEach(({ el, delay, dur, z0, z1 }) => {
                el.style.setProperty('--fdelay', delay + 'ms');
                el.style.setProperty('--fd', dur + 'ms');
                el.style.setProperty('--fz0', z0 + 'px');
                el.style.setProperty('--fz1', z1 + 'px');
                el.classList.add(dir === 'fwd' ? 'dir-fwd' : 'dir-bwd', 'is-turning');
            });

            flipTimer = setTimeout(() => finishFlip(myId), 740);

            isOpen = true;
            container.classList.add('active');
        }

        function hide() {
            isOpen = false;
            container.classList.remove('active');
            hideTimer = setTimeout(() => {
                if (!isOpen) {
                    finishFlip(++flipId);
                    allSlots.forEach(s => s.video.pause());
                }
            }, 300);
        }

        function preload(urls) {
            if (!Array.isArray(urls)) return;
            urls.forEach((u) => {
                const p = isVideoUrl(u) ? posterFor(u) : u;
                if (p) { const im = new Image(); im.src = p; }
            });
        }

        return { show, hide, preload };
    };
})();
