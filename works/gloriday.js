/* =========================================================
   案例：華泰聖誕 GLORIDAY — VFX（case.html?p=gloriday）
   素材來源：E:\Case\2026_case\1122_華泰聖誕（成片 export\大檔\1123_…HD_v4，剪輯版 Footage\1120_…Bcopy）
   ========================================================= */
(function () {
const I = './img/works/2026/gloriday/';
const P = (n) => I + `gd-${n}.webp`;
const V = (n) => ({ src: I + `gd-${n}.mp4`, poster: I + `gd-${n}-poster.webp` });
const cap = (m, caption) => ({ ...(typeof m === 'string' ? { src: m } : m), caption });
const GUIDE = '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 2l5 19 14-12-9 17 20 6-20 6 9 17-14-12-5 19-5-19-14 12 9-17L2 32l20-6-9-17 14 12z"/></svg>';

// 星星的路線：秒數為成片時間
const stops = [
    ['00:01', 'x01', '夜空', '流星劃過，快許願'],
    ['00:04', 'x03', '招牌', '跟著它，樂園的燈亮了'],
    ['00:05', 'x04', '摩天輪', '繞了一圈，像在等她'],
    ['00:06', 'x05', '禮物盒', '打開盒子，光撲了上來'],
    ['00:08', 'x06', '櫥窗', '飛過的折扣，一個個亮起'],
    ['00:11', 'x09', '馬戲團', '差一點，就抓到了'],
    ['00:16', 'x13', '聖誕樹裡', '走進樹裡，四面都是光'],
    ['00:18', 'x15', '樹頂', '願望停在最高的地方'],
];
const routeHtml = `<ol class="gd-route">${stops.map(([t, k, n, d], i) => `<li class="rv" style="transition-delay:${(i % 4) * .07}s"><span class="t">${t}</span><figure><img src="${P(k)}" alt="${n}" loading="lazy" decoding="async"></figure><h3>${n}</h3><p>${d}</p></li>`).join('')}</ol>`;

NONXO_CASE({
    id: 'gloriday',
    pageTitle: 'GLORIDAY — 華泰名品城聖誕村',
    year: '2026',
    theme: {
        accent: '#FFD36B',
        heroBg: '#000',
        page: { bg: '#1a0a10', text: '#f8efe9', border: 'rgba(255,255,255,.14)', secondary: '#b99fa3' },   // 帳篷的酒紅
    },
    hero: {
        style: 'full', media: V('hero'),
        topLeft: '/// CASE_STUDY — VFX', topRight: 'Taoyuan, TW — 2026',
        kicker: '/// Christmas Wonderland',
        title: ['<em>GLORIDAY</em>'],
        sub: '桃園華泰名品城聖誕村',
    },
    meta: [
        ['Client', '華泰名品城 Gloria Outlets'],
        ['Agency', '言射廣告 HSIEHAD'],
        ['Services', 'VFX / Compositing'],
        ['Format', '20" — 16:9'],
        ['Year', '2026'],
    ],
    blocks: [
        { type: 'statement', zh: '聖誕節的<br><em>夢幻樂園</em>', en: 'A Christmas wonderland.' },
        { type: 'film', film: { youtube: '35BdJfuNPUs', poster: P('x16'), title: '華泰名品城 GLORIDAY', label: 'Full Film', meta: '20" — 2026' } },
        {
            type: 'text', layout: 'split', title: '跟著流星，走進聖誕奇境',
            zh: '這個冬天，華泰名品城變成一座馬戲聖誕樂園。影片從一顆劃過夜空的流星開始，她抬頭看見，就一路追了進去。<br><br>它飛過摩天輪、旋轉木馬和馬戲團的舞台，經過的地方都染上一層金色。最後它停在二十公尺高的聖誕樹頂，整座樂園下起了雪。',
            en: 'This winter, Gloria Outlets becomes a circus of Christmas lights. A shooting star crosses the sky, and she follows it in. It passes the ferris wheel, the carousel and the circus stage, leaving gold behind it. Then it settles on top of a twenty-metre tree, and the whole park begins to snow.',
        },
        { type: 'media', src: P('x02'), aspect: '16/9' },

        { type: 'chapter', no: '01', en: 'Wish', zh: '許個願吧！' },
        { type: 'html', html: routeHtml },

        { type: 'chapter', no: '02', en: 'Wonder', zh: '讓魔法亮起來' },
        { type: 'text', layout: 'split', title: '魔法發生以前，它是一張貼紙', zh: '剪輯時，我們先用一張黃色星星貼紙標出它會飛過哪裡。接著換成會發光的星星，加上金色拖尾，讓光落在她臉上、盒子裡和地板上。<br><br>拖拉中間的分割線，看魔法發生。', en: 'In the edit, a flat yellow sticker showed where the star would fly. We replaced it with a glowing one, gave it a golden trail, and let the light land on her face, the box and the floor. Drag the line to watch the magic happen.' },
        { type: 'compare', before: P('cmp1a'), after: P('cmp1b'), labels: ['剪輯', '完成'], style: 'glow', caption: '禮物盒裡的金色光' },
        { type: 'compare', before: P('cmp2a'), after: P('cmp2b'), labels: ['剪輯', '完成'], style: 'glow', start: 60, caption: '和星星擦身而過' },
        { type: 'compare', before: P('cmp3a'), after: P('cmp3b'), labels: ['剪輯', '完成'], style: 'glow', caption: '走進聖誕樹裡' },
        { type: 'gallery', cols: 2, aspect: '16/9', items: [cap(V('v-star'), '許願的那顆星'), cap(V('v-tree'), '它飛上樹頂，點亮最後一盞燈')] },

        { type: 'chapter', no: '03', en: 'Wander', zh: '走進飄雪的樂園' },
        { type: 'gallery', cols: 2, aspect: '16/9', items: [P('x07'), P('x08'), P('x10'), P('x11'), P('x12'), P('x14')] },
    ],
    credits: [
        { group: 'Client', people: [['', '華泰名品城 Gloria Outlets']] },
        { group: 'Agency', people: [['', '言射廣告 HSIEHAD']] },
        { group: 'Post — nonxo studio', people: [['VFX & Compositing', 'Studio Nonxo']] },
    ],
    css: `
.case-hero .case-kicker{color:#fff}
.case-film-play,.case-film-play .txt{color:#1a0a10}
.case-film-play .tri{border-left-color:#1a0a10}
.case-hero-media::after{content:"";position:absolute;inset:0;background:linear-gradient(75deg,rgba(0,0,0,.72),rgba(0,0,0,.38) 38%,transparent 68%)}
@media (max-width:768px){.case-hero-media::after{display:none}.b-gallery figure:last-child:nth-child(odd){grid-column:1/-1}}
.b-chapter .zh{opacity:1;color:var(--secondary-text)}
.fs-guide{position:fixed;left:0;top:0;width:58px;height:58px;z-index:30;pointer-events:none;opacity:0;transition:opacity .5s;will-change:transform;color:#FFD36B;filter:drop-shadow(0 0 12px rgba(255,205,90,.7))}
.fs-guide svg{width:100%;height:100%;display:block;fill:currentColor;overflow:visible}
.fs-guide.on{opacity:1}
.fs-guide .wing{transform-origin:32px 32px;animation:fsflap .5s ease-in-out infinite alternate}
@keyframes fsflap{to{transform:scaleX(.45)}}
@media (max-width:1023px),(prefers-reduced-motion:reduce){.fs-guide{display:none}}

.gd-route{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:2.4rem .9rem}
.gd-route li{position:relative;padding-top:2.1rem}
.gd-route li::before{content:"";position:absolute;top:.55rem;left:0;right:-.9rem;border-top:1px dashed color-mix(in srgb,var(--accent-color) 55%,transparent)}
.gd-route .t{position:absolute;top:0;left:0;background:var(--bg-color);padding-right:.6rem;font-family:'JetBrains Mono',monospace;font-size:12px;line-height:1.15rem;color:var(--accent-color)}
.gd-route figure{margin:0;aspect-ratio:16/9;overflow:hidden;background:#000}
.gd-route img{width:100%;height:100%;object-fit:cover;display:block}
.gd-route h3{font-family:"ZevHeiTC-N Web",sans-serif;font-weight:900;font-size:1rem;letter-spacing:.06em;margin:.8rem 0 .25rem}
.gd-route p{font-size:.82rem;line-height:1.7;color:var(--secondary-text)}
@media (max-width:768px){.gd-route{grid-template-columns:1fr 1fr}}
`,

    // 帶路的角色：在左側資訊欄下方的空白處跟著捲動飛，不會蓋到內容
    script: (root) => {
        const body = root.querySelector('.case-body'), side = root.querySelector('.case-side');
        if (!side || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
        const g = document.createElement('div');
        g.className = 'fs-guide'; g.setAttribute('aria-hidden', 'true'); g.innerHTML = GUIDE;
        root.appendChild(g);
        let x = 0, y = innerHeight, raf = 0;
        const tick = (t) => {
            raf = requestAnimationFrame(tick);
            const b = body.getBoundingClientRect(), s = side.getBoundingClientRect();
            const show = b.top < innerHeight * .5 && b.bottom > innerHeight * .8 && innerHeight - s.bottom > 120;
            g.classList.toggle('on', show);
            if (!show) return;
            const p = -b.top / 420, top = s.bottom + 24, h = innerHeight - top - 90, w = s.width - 58;
            const dx = s.left + w * (.5 + .5 * Math.sin(p + t / 2600)) - x;
            x += dx * .06; y += (top + h * (.5 + .5 * Math.sin(p * .63 + t / 1900)) - y) * .06;
            g.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${Math.max(-22, Math.min(22, dx * .25)).toFixed(1)}deg)`;
        };
        new IntersectionObserver(([e]) => { if (e.isIntersecting) { if (!raf) raf = requestAnimationFrame(tick); } else { cancelAnimationFrame(raf); raf = 0; g.classList.remove('on'); } }).observe(body);
    },

    next: { title: 'National Day × NPM', href: './case.html?p=npm', accent: '#B30505' },
});
})();
