/* =========================================================
   案例：the place 老爺行旅〈旅人影像展〉— 拼貼動態影像
   網址：case.html?p=theplace
   素材來源：E:\Case\2026_case\0902_老爺行旅
     成片 = export\1106_老爺行旅_Bcopy\1201_老爺行旅_Bcopy（橫式 v5 / 直式 v3，23 秒）
     C03 圖層 = Footage\插畫\1103_new\整理new_c03_v1.psd
     C5–C7 長拼貼 = Footage\分鏡\c5 c6 c7_v2.png（1920 × 10177）
     提案 = AI\老爺行旅_動畫腳本_v2b.pdf（2026.09.15）
   ========================================================= */
(function () {
const I = './img/works/2026/theplace/';
const P = (n) => I + `tp-${n}.webp`;
const V = (n) => ({ src: I + `tp-${n}.mp4`, poster: I + `tp-${n}-poster.webp` });

// C03 拆解：每一層的位置（% of 1920×1080）與 z 高度
const LAYERS = [
    ['x-0', 0, 0, 100, 100, 0],
    ['x-1', 8.125, 0, 88.438, 100, 1],
    ['x-2', 31.042, 46.389, 39.062, 52.963, 2],
    ['x-3', 32.604, 44.352, 40.417, 54.815, 3],
    ['x-4', 40.99, 8.704, 18.802, 43.426, 4],
    ['x-5', 0, 51.667, 100, 48.333, 5],
    ['x-6', 0, 0, 23.854, 70, 6],
    ['x-7', 82.188, 5, 17.812, 95, 6],
    ['x-8', 7.552, 11.111, 35.573, 20.278, 7],
];
const explodeHtml = `
<figure class="tpx rv">
    <div class="tpx-view"><div class="tpx-stage">
        ${LAYERS.map(([n, l, t, w, h, z]) => `<img class="tpx-l" src="${P(n)}" style="left:${l}%;top:${t}%;width:${w}%;height:${h}%;--z:${z}" alt="" loading="lazy" decoding="async">`).join('')}
    </div></div>
    <figcaption class="cm-cap">C03 拆解 — 紙底 / 房間 / 白紙墊底 / 桌椅 / 紫色杯與花 / 沙發 / 撕邊 / 手寫字<span class="tpx-hint"> · 移動滑鼠，換個角度看</span></figcaption>
</figure>`;

// C5–C7 長拼貼：往下捲 = 鏡頭往上飛
const longHtml = `
<div class="tpl">
    <div class="tpl-pin">
        <div class="tpl-frame">
            <img class="tpl-ph" src="${P('long-xs')}" width="160" height="848" alt="" aria-hidden="true">
            <img class="tpl-img" data-src="${P('long')}" data-srcset="${P('long-s')} 800w, ${P('long')} 1400w" sizes="(max-width: 767px) 92vw, 1100px" width="1400" height="7421" alt="C5–C7 長拼貼" decoding="async">
            <div class="tpl-load">Loading</div>
            <div class="tpl-hud"><span>/// C5 — C7<em class="tpl-dim"> · 1920 × 10,177 px</em></span><span><b class="tpl-y">10,177</b> px <i class="nx-arrow nx-u"></i></span></div>
        </div>
    </div>
</div>`;

// 橫直兩版並排
const formatsHtml = `
<div class="tpf">
    <figure class="rv"><div class="cm" style="aspect-ratio:16/9"><video class="tpf-h" data-src="${I}tp-fmt-h.mp4" poster="${I}tp-fmt-h-poster.webp" muted loop playsinline preload="none"></video></div><figcaption class="cm-cap">16:9 — Landscape</figcaption></figure>
    <figure class="rv rv-d1"><div class="cm" style="aspect-ratio:9/16"><video class="tpf-v" data-src="${I}tp-fmt-v.mp4" poster="${I}tp-fmt-v-poster.webp" muted loop playsinline preload="none"></video></div><figcaption class="cm-cap">9:16 — Vertical</figcaption></figure>
</div>`;

NONXO_CASE({
    id: 'theplace',
    pageTitle: 'the place — An Unfinished Map',
    year: '2026',

    theme: {
        accent: '#7F58A8',          // 主色：the place 的品牌紫
        page: { bg: '#e7e2ec', text: '#221d2a', border: 'rgba(34,29,42,.13)', secondary: '#6e6879' },   // 拼貼用的淡紫卡紙
    },

    hero: {
        style: 'full',
        media: V('hero'),
        topLeft: '/// CASE_STUDY — MOTION COLLAGE',
        topRight: 'Tainan · Taichung · Nangang — 2026',
        kicker: '/// the place × Traveller Photo Exhibition',
        title: ['An Unfinished', '<em>Map</em>'],
        sub: '旅途中的每一件事，都是貼進剪貼簿的一張紙',
    },

    // 正片（含聲音）
    film: { src: I + 'tp-film.mp4', poster: P('film-poster'), label: 'Full Film', meta: '23" — 16:9' },

    meta: [
        ['Client', '老爺酒店集團<br>the place 老爺行旅'],
        ['Agency', '平凡編集'],
        ['Services', 'Concept &amp; Script<br>Art Direction<br>Collage Animation'],
        ['Format', '23" — 16:9 / 9:16'],
        ['Year', '2026'],
    ],

    blocks: [
        { type: 'text', layout: 'center', zh: '旅行從來不是整齊的。早上的一杯咖啡、窗外的一片天、大廳裡突然跳起來的小孩——它們一張一張被貼上去，邊緣歪歪的，彼此疊在一起，最後才拼成一段旅程。<br><br><strong>the place 老爺行旅</strong>在台南、台中、南港有三間旅店，向住過的旅人募集照片，收到一千多張，辦成一場「旅人影像展」。這支 23 秒的邀請函，我們把它做成一本還沒貼完的剪貼簿——一頁頁翻到最後才發現，所有旅途中美好的風景，都是我們在老爺行旅的每一刻。', en: 'Trips are never tidy. A morning coffee, a patch of sky, a kid suddenly jumping in the lobby — they get pasted in one by one, edges crooked, overlapping, until they add up to a journey. the place, Hotel Royal’s lifestyle hotels in Tainan, Taichung and Nangang, asked past guests for their photos, received over a thousand and turned them into a Traveller Photo Exhibition. We made its 23-second invitation as a scrapbook that isn’t finished yet — turn to the last page and you find that every beautiful view along the way was a moment spent at the place.' },
        { type: 'statement', zh: '旅途中發生的每一件事，<br>都像貼進<em>剪貼簿</em>，<br>一層一層，不斷重疊。', en: 'Everything that happens on a trip gets pasted into the scrapbook — layer over layer.' },
        {
            type: 'text', layout: 'split', title: '像拆一個盲盒',
            zh: '這支片沒有 3D，也沒有乾淨俐落的轉場，只有層層疊疊的拼貼。紫色卡紙沿著撕線拉開，裡面藏著客房、餐廳和大廳；每翻開一層，就有一張旅人的照片「啪」地貼回它被拍下的位置——從馬克杯到餐桌，從窗景回窗邊。<br><br>挖空的空間照片、墊上毛邊白紙，沒有對齊的透視。看起來不像在逛飯店，我想我們更像在偷翻別人的旅行手帳。',
            en: 'We pitched it as unboxing a blind box: a purple card tears open along its perforation to reveal rooms, a restaurant and a lobby — and with every layer, a traveller’s photo is pasted back onto the spot where it was taken: breakfast onto the table, the view onto the window. The whole film is paper collage — interiors cut out, backed with torn white paper and set in deliberately clashing perspectives, so it reads like a handmade scrapbook rather than a 3D space.',
        },

        // 01 撕開
        { type: 'chapter', no: '01', en: 'Torn Open', zh: '撕開' },
        {
            type: 'text', layout: 'split', title: '一張會被撕開的卡紙',
            zh: '開場是一張印著 Logo 的紫色厚卡紙，兩邊各有一道撕線，看了就很想撕。中間那條被扯開的瞬間，第一個房間從紙縫裡探出頭——紙的厚度、纖維和毛邊全部留著，第一秒就跟觀眾講清楚：接下來的一切，都是紙做的。',
            en: 'The film opens on a thick purple card printed with the logo, a perforated strip on each side. As the middle strip tears away like the lid of a blind box, the first room appears through the gap — the thickness, fibres and torn edge of the paper kept intact, telling the viewer from the first second that everything here is made of paper.',
        },
        { type: 'media', size: 'full', ...V('c-open'), aspect: '16/9' },

        // 02 房間
        { type: 'chapter', no: '02', en: 'Paper Rooms', zh: '用紙蓋房間' },
        { type: 'media', size: 'full', ...V('c-cup'), aspect: '16/9' },
        { type: 'html', html: explodeHtml },
        { type: 'gallery', cols: 2, aspect: '16/9', items: [P('01'), P('02')] },

        // 03 貼回去
        { type: 'chapter', no: '03', en: 'Pasted Moments', zh: '把照片貼回去' },
        {
            type: 'text', layout: 'split', title: '照片回到拍下它的位置',
            zh: '到了 Zebra 餐廳，斑馬玩偶從沙發後面偷偷探頭。接著旅人的照片一張張掉進畫面，而且每一張都找得到自己的座位：早餐落在桌上，窗邊的背影貼回窗前。同一個空間，被不同旅人的片刻一層又一層貼滿。',
            en: 'In the Zebra restaurant, the zebra plush peeks out from behind the sofa. Then the travellers’ photos land one by one, each matched to its real spot — breakfast on the table, a silhouette at the window. The same space, refilled with other people’s moments.',
        },
        { type: 'media', size: 'full', ...V('c-zebra'), aspect: '16/9' },
        { type: 'gallery', cols: 2, aspect: '16/9', items: [P('03'), P('04')] },
        { type: 'media', size: 'inset', src: P('sb-note'), caption: '分鏡備註 — 照片跟著實景位置貼上（桌上餐點、窗邊景色）' },

        // 04 一鏡到底
        { type: 'chapter', no: '04', en: 'One Long Collage', zh: '一鏡到底' },
        {
            type: 'text', layout: 'split', title: '一萬像素高的拼貼',
            zh: '從餐廳到大廳，鏡頭一刀都沒剪。C5 到 C7 其實是同一張 1920 × 10,177 px 的超長拼貼：紫色杯子、天空、在大廳櫃檯前跟斑馬一起跳起來的孩子、懸在半空的天橋，一路疊到「成為彼此的風景」。<br><br>往下捲，就是鏡頭往上飛的路線，自己開一趟看看。',
            en: 'From the restaurant to the lobby there is no cut. Shots C5–C7 are a single 1920 × 10,177 px collage — the purple cup, the sky, kids jumping with the zebra at reception, the floating sky bridge — all the way up to “becoming each other’s view”. Scroll down to fly the camera up.',
        },
        { type: 'html', html: longHtml },
        { type: 'gallery', cols: 3, aspect: '16/9', items: [P('05'), P('06'), P('07')] },

        // 05 成為彼此的風景
        { type: 'chapter', no: '05', en: 'Each Other’s View', zh: '成為彼此的風景' },
        {
            type: 'text', layout: 'split', title: '最後收進同一個紙洞',
            zh: '旅人的照片像寄丟的明信片，在雲裡飄來飄去。最後，客房、餐廳、大廳和建築外觀全被收進同一個撕開的紙洞，像闔上剪貼簿前的最後一頁，拼成影像展的主視覺：「停下腳步，一起讓想像完成我們的足跡」。',
            en: 'Travellers’ photos drift through the clouds like postcards. Finally the rooms, restaurant, lobby and façade gather inside one torn opening to form the exhibition key visual: “Pause, and let imagination complete our footsteps.”',
        },
        { type: 'media', size: 'full', ...V('c-view'), aspect: '16/9' },
        { type: 'gallery', cols: 2, aspect: '16/9', items: [P('08'), P('09')] },
        { type: 'media', size: 'full', ...V('c-kv'), aspect: '16/9' },

        // 06 橫直兩版
        { type: 'chapter', no: '06', en: 'Two Formats', zh: '橫直兩版' },
        {
            type: 'text', layout: 'split', title: '直式不是裁切',
            zh: '影片同時交付 16:9 與 9:16。直式版把每一場拼貼重新排過：物件的位置、手寫字的落點、主視覺的構圖，都為手機直立觀看重新安排。',
            en: 'Delivered in 16:9 and 9:16. The vertical cut isn’t a crop — every collage was re-laid out for a phone held upright: object placement, handwriting and the final key visual were all recomposed.',
        },
        { type: 'html', html: formatsHtml },
        { type: 'gallery', cols: 5, aspect: '9/16', items: [P('vt-01'), P('vt-02'), P('vt-03'), P('vt-04'), P('vt-05')] },

        // 07 幕後
        { type: 'chapter', no: '07', en: 'Behind the Scene', zh: '從提案開始' },
        {
            type: 'text', layout: 'split', title: '提案時就把畫面拼出來',
            zh: '初次的提案，我們直接用拼貼做出 8 格分鏡：撕開的 Logo、房間、紫色杯、Zebra 餐廳、大廳與天橋，到最後的主視覺。確認方向後先做一版動態分鏡測試節奏與配樂，再進入正式動畫。',
            en: 'For the very first proposal we built the storyboard directly as collage — eight frames from the torn logo, rooms, purple cup, Zebra restaurant, lobby and sky bridge to the final key visual. Once approved, an animatic tested pacing and music before full animation.',
        },
        {
            type: 'gallery', cols: 4, aspect: '16/9', items: [
                { src: P('sb-01'), caption: '01 撕開盲盒' }, { src: P('sb-02'), caption: '02 房內一隅' }, { src: P('sb-03'), caption: '03 紫色咖啡杯' }, { src: P('sb-04'), caption: '04 Zebra 餐廳' },
                { src: P('sb-05'), caption: '05 大廳' }, { src: P('sb-06'), caption: '06 錯位透視' }, { src: P('sb-07'), caption: '07 鏡頭拉遠' }, { src: P('sb-08'), caption: '08 主視覺' },
            ],
        },
        { type: 'media', size: 'inset', ...V('c-anim'), aspect: '1188/664', caption: '09.23 動態分鏡 — 先用提案畫面測節奏與配樂' },

        { type: 'statement', zh: '停下腳步，<br>一起讓想像完成我們的<em>足跡</em>。', en: 'Pause — and let imagination complete our footsteps.' },
        { type: 'media', size: 'full', src: P('10'), aspect: '16/9' },
    ],

    credits: [
        { group: 'Client', people: [['', '老爺酒店集團 Hotel Royal'], ['', 'the place 老爺行旅']] },
        { group: 'Agency', people: [['', '平凡編集']] },
        { group: 'Concept & Motion — nonxo studio', people: [['Concept & Script', 'Studio Nonxo'], ['Art Direction & Collage', 'Studio Nonxo'], ['Animation & Compositing', 'Studio Nonxo']] },
        { group: 'Photography', people: [['', '旅人影像展 投稿旅人'], ['', 'the place 老爺行旅 空間攝影']] },
    ],

    next: { title: 'Ten Years, One Butterfly', zh: '華泰名品城十週年', href: './case.html?p=gloria10', accent: '#D81E6E' },

    css: `
/* C03 圖層拆解：捲到畫面中央時，一層層紙往上分開 */
.tpx{margin:0}
.tpx-view{position:relative;aspect-ratio:16/9;container-type:inline-size;perspective:2400px;perspective-origin:50% 20%}
.tpx-stage{position:absolute;inset:0;transform-style:preserve-3d;transform:rotateX(calc(var(--my,0)*-10deg)) rotateY(calc(var(--mx,0)*14deg)) translateY(calc(var(--e,0)*3cqw)) rotateX(calc(var(--e,0)*54deg)) rotateZ(calc(var(--e,0)*-30deg)) scale(calc(1 - var(--e,0)*.3))}
.tpx-l{position:absolute;display:block;max-width:none;transform:translateZ(calc(var(--z)*(var(--e,0)*3.4cqw + var(--h,0)*1cqw)));filter:drop-shadow(0 calc(var(--s,0)*1.2cqw) calc(var(--s,0)*1.6cqw) rgba(34,20,60,calc(var(--s,0)*.22)))}
.tpx-hint{opacity:.6}
@media (hover:none){.tpx-hint{display:none}}
/* C5–C7 長拼貼：sticky 視窗，往下捲＝鏡頭往上 */
.tpl{position:relative;height:420vh}
.tpl-pin{position:sticky;top:0;height:100vh;z-index:3}
.tpl-frame{position:absolute;left:0;top:0;width:100%;height:100%;overflow:hidden;background:#dad5dd}
.tpl-img,.tpl-ph{position:absolute;left:0;top:0;width:100%;height:auto;display:block;max-width:none;will-change:transform}
.tpl-ph{filter:blur(6px);transform-origin:50% 0}
.tpl-img{opacity:0;transition:opacity .6s ease}
.tpl-frame.is-loaded .tpl-img{opacity:1}
.tpl-load{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:#fff;opacity:.85;transition:opacity .4s;animation:tplBlink 1.1s steps(2) infinite;pointer-events:none}
.tpl-frame.is-loaded .tpl-load{opacity:0;animation:none}
@keyframes tplBlink{50%{opacity:.35}}
.tpl-hud{position:absolute;left:0;right:0;bottom:0;display:flex;justify-content:space-between;align-items:center;padding:.9rem 1.1rem;font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:#fff;background:linear-gradient(transparent,rgba(20,14,30,.55));pointer-events:none}
.tpl-hud b{font-weight:500;font-variant-numeric:tabular-nums}
.tpl-hud em{font-style:normal}
.tpl-hud .nx-arrow{margin-left:.35em}
/* 橫直兩版並排（同高） */
.tpf{display:grid;grid-template-columns:1.7778fr .5625fr;gap:clamp(.75rem,1.6vw,1.5rem);align-items:end}
.tpf figure{margin:0}
@media (max-width:767px){
  .tpl{height:340vh}
  .tpl-dim{display:none}
  .tpf{grid-template-columns:1fr}
  .tpf figure:last-child{width:62%;margin:0 auto}
}`,

    script(root) {
        const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
        const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
        const ease = (t) => t * t * (3 - 2 * t);

        // 1) C03 圖層拆解
        const tpx = root.querySelector('.tpx-view');
        const stage = tpx && tpx.querySelector('.tpx-stage');
        // 2) 長拼貼
        const tpl = root.querySelector('.tpl');
        const frame = tpl && tpl.querySelector('.tpl-frame');
        const img = tpl && tpl.querySelector('.tpl-img');
        const yLbl = tpl && tpl.querySelector('.tpl-y');
        const SRC_H = 10177, SRC_W = 1920;

        const near = new Set();
        const io = new IntersectionObserver((es) => es.forEach(e => e.isIntersecting ? near.add(e.target) : near.delete(e.target)), { rootMargin: '30% 0px' });
        if (tpx) io.observe(tpx);
        if (tpl) io.observe(tpl);
        // 長拼貼：先顯示模糊小圖，接近時才載入大圖，載完淡入
        const ph = tpl && tpl.querySelector('.tpl-ph');
        const done = () => frame.classList.add('is-loaded');
        if (img) {
            const go = () => {
                if (img.dataset.loading) return; img.dataset.loading = '1';
                img.addEventListener('load', done, { once: true });
                img.srcset = img.dataset.srcset; img.src = img.dataset.src;
                if (img.complete && img.naturalWidth) done();
            };
            const pre = new IntersectionObserver((es) => { if (es.some(e => e.isIntersecting)) { go(); pre.disconnect(); } }, { rootMargin: '200% 0px' });
            pre.observe(tpl);
        }

        // 滑鼠 3D：游標位置 → 傾斜角度，hover 時紙層再多分開一點
        const tilt = { mx: 0, my: 0, h: 0, tx: 0, ty: 0, th: 0 };
        if (tpx && !reduce && matchMedia('(hover: hover) and (pointer: fine)').matches) {
            tpx.addEventListener('pointermove', (ev) => {
                const r = tpx.getBoundingClientRect();
                tilt.tx = clamp(((ev.clientX - r.left) / r.width) * 2 - 1, -1, 1);
                tilt.ty = clamp(((ev.clientY - r.top) / r.height) * 2 - 1, -1, 1);
                tilt.th = 1;
            });
            tpx.addEventListener('pointerleave', () => { tilt.tx = tilt.ty = tilt.th = 0; });
        }

        let lastY = '';
        function frameLoop() {
            const vh = innerHeight;
            if (stage && near.has(tpx)) {
                const r = tpx.getBoundingClientRect();
                const p = clamp((vh - r.top) / (vh + r.height), 0, 1);
                const e = reduce ? .6 : ease(clamp((Math.sin(Math.PI * p) - .2) / .6, 0, 1));
                tilt.mx += (tilt.tx - tilt.mx) * .08;
                tilt.my += (tilt.ty - tilt.my) * .08;
                tilt.h += (tilt.th - tilt.h) * .06;
                stage.style.setProperty('--e', e.toFixed(4));
                stage.style.setProperty('--mx', tilt.mx.toFixed(4));
                stage.style.setProperty('--my', tilt.my.toFixed(4));
                stage.style.setProperty('--h', tilt.h.toFixed(4));
                stage.style.setProperty('--s', Math.max(e, tilt.h * .45).toFixed(4));
            }
            if (img && near.has(tpl)) {
                // 一開始滿版 100vh，捲動時縮成 16:9（手機 4:5）
                const r = tpl.getBoundingClientRect();
                const vw = document.documentElement.clientWidth;
                const colW = tpl.clientWidth, colL = r.left;
                const mob = innerWidth < 768;
                const hh = Math.min(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 104, vh * .2);
                const tH = mob ? Math.min(colW * 5 / 4, vh - hh - 48) : Math.min(colW * 9 / 16, vh - hh - 64);
                const tW = mob ? Math.min(colW, tH * 4 / 5) : Math.min(colW, tH * 16 / 9);
                const tL = (colW - tW) / 2, tT = hh + (vh - hh - tH) / 2;
                const travel = Math.max(1, r.height - vh);
                const p = clamp(-r.top / travel, 0, 1);
                const q = reduce ? 1 : ease(clamp(p / .3, 0, 1));
                const lerp = (a, b) => a + (b - a) * q;
                const fw = lerp(vw, tW), fh = lerp(vh, tH);
                frame.style.width = fw.toFixed(1) + 'px';
                frame.style.height = fh.toFixed(1) + 'px';
                frame.style.left = lerp(-colL, tL).toFixed(1) + 'px';
                frame.style.top = lerp(0, tT).toFixed(1) + 'px';
                const ih = fw * SRC_H / SRC_W;
                const y = -(ih - fh) * (1 - p);
                img.style.transform = `translate3d(0,${y.toFixed(1)}px,0)`;
                if (ph) ph.style.transform = img.style.transform;
                const srcY = Math.round((1 - p) * (SRC_H - fh * SRC_W / fw));
                const lbl = srcY.toLocaleString('en-US');
                if (lbl !== lastY) { yLbl.textContent = lbl; lastY = lbl; }
            }
            requestAnimationFrame(frameLoop);
        }
        requestAnimationFrame(frameLoop);

        // 3) 橫直兩版：直式跟著橫式的時間走
        const vh = root.querySelector('.tpf-h'), vv = root.querySelector('.tpf-v');
        if (vh && vv) vh.addEventListener('timeupdate', () => {
            if (vv.readyState > 1 && !vv.paused && Math.abs(vv.currentTime - vh.currentTime) > .2) vv.currentTime = vh.currentTime;
        });
    },
});
})();
