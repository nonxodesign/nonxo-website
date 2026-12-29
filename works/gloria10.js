/* =========================================================
   案例：華泰名品城十週年 — VFX & Motion（case.html?p=gloria10）
   素材來源：E:\Case\2025_case\0711_華泰十周年（成片 AE\export\1015_final，無字版 AE\export\export）
   ========================================================= */
(function () {
const I = './img/works/2025/gloria10/';
const P = (n) => I + `gt-${n}.webp`;
const V = (n) => ({ src: I + `gt-${n}.mp4`, poster: I + `gt-${n}-poster.webp` });
const clip = (n, caption) => ({ type: 'media', aspect: '16/9', ...V(n), caption });
const cap = (m, caption) => ({ ...(typeof m === 'string' ? { src: m } : m), caption });
const GUIDE = '<svg viewBox="60 42 218 232" aria-hidden="true"><g class="wing l"><path fill="#E9538E" d="M 60.5 159.6 L 60.5 53.3 C 60.5 44.6 68.9 42 74.8 43.3 C 121.2 53.6 162.6 101.2 162.4 176.9 L 77.5 176.9 C 66.3 176.9 60.5 172.1 60.5 159.6"/><path fill="#E40077" d="M 162.4 188.5 C 162.4 188.5 117.1 187.3 103.2 192.1 C 85.7 198.2 75.6 207 71.2 223.2 C 65.1 246 78.4 268.4 103.5 272.4 C 123.5 275.7 141 262.7 151.3 239.5 C 161.8 215.5 162.4 188.5 162.4 188.5"/></g><g class="wing r"><path fill="#E9538E" d="M 277.3 159.6 L 277.3 53.3 C 277.3 44.6 268.9 42 263 43.3 C 216.6 53.6 175.2 101.2 175.4 176.9 L 260.3 176.9 C 271.5 176.9 277.3 172.1 277.3 159.6"/><path fill="#E40077" d="M 175.4 188.5 C 175.4 188.5 220.7 187.3 234.5 192.1 C 252.1 198.2 262.3 207 266.6 223.2 C 272.6 246 259.4 268.4 234.3 272.4 C 214.3 275.7 196.8 262.7 186.5 239.5 C 175.9 215.5 175.4 188.5 175.4 188.5"/></g></svg>';   // 華泰名品城標誌的蝴蝶（graphics\butterfly.ai 原稿，形狀與顏色不改）

NONXO_CASE({
    id: 'gloria10',
    pageTitle: 'Ten Years, One Butterfly — 華泰名品城十週年',
    year: '2025',
    theme: {
        accent: '#D81E6E',
        heroBg: '#000',
        page: { bg: '#f4f1ea', text: '#1d1a1c', border: 'rgba(0,0,0,.14)', secondary: '#6b6266' },   // 剪貼簿的紙
    },
    hero: {
        style: 'full', media: V('hero'),
        topLeft: '/// CASE_STUDY — VFX & Motion', topRight: 'Taoyuan, TW — 2025',
        kicker: '/// Gloria Outlets 10th Anniversary',
        title: ['Ten Years,', 'One <em>Butterfly</em>'],
        sub: '華泰名品城十週年 — 形象影片',
    },
    meta: [
        ['Client', '華泰名品城 Gloria Outlets'],
        ['Agency', '言射廣告 HSIEHAD'],
        ['Services', 'VFX / Motion Graphics'],
        ['Format', '60" / 20"'],
        ['Year', '2025'],
    ],
    blocks: [
        { type: 'statement', zh: '十年不算長，<br>但剛好夠<em>深刻</em>。', en: 'Ten years isn’t long. It’s long enough.' },
        { type: 'film', film: { src: I + 'gt-film.mp4', poster: P('film-poster'), title: '華泰名品城十週年', label: 'Full Film', meta: '60" — 2025' } },

        { type: 'statement', zh: '手機叮了一聲，<br>掉進<em>十年前</em>。', en: 'One ping, and we fall ten years back.' },
        {
            type: 'text', layout: 'split', title: '一隻蝴蝶，串起十年份的素材',
            zh: '華泰名品城十歲了。影片從一則通知開始：蝴蝶從手機螢幕飛出來，把女主角帶進時空隧道，隧道的另一頭是十年份的廣告、活動照片與節慶現場。<br><br>這些素材的年代、畫質和色調都不一樣。我們用蝴蝶把它們串在一起，也替每一段回憶換一種容器：剪貼簿、相框牆、底片、時間軸。',
            en: 'Gloria Outlets turns ten. A butterfly slips out of a phone and pulls us through a tunnel into a decade of commercials, event photos and holidays. No two sources match, so the butterfly ties them together and each memory gets its own container: scrapbook, picture wall, film strip, timeline.',
        },
        clip('v-tunnel', '蝴蝶飛出手機，再一起被吸進時空隧道'),
        { type: 'gallery', cols: 2, aspect: '16/9', items: [P('h01'), P('h04')] },

        { type: 'chapter', no: '01', en: 'Follow the Wings', zh: '蝴蝶帶路' },
        { type: 'text', layout: 'split', title: '牠飛過的地方，就是下一段回憶', zh: '蝴蝶是舊素材之間的轉場，也是觀眾的視線。牠經過沙發、繞過噴水池，最後停在相框牆上，每一次出現都把人帶進下一個年份。', en: 'The butterfly is both the transition and the eye-line. Past a sofa, around the fountain, onto a wall of frames: every pass opens another year.' },
        { type: 'media', src: P('h13'), aspect: '16/9' },
        { type: 'gallery', cols: 2, aspect: '16/9', items: [P('h12'), P('h15')] },
        { type: 'gallery', cols: 3, aspect: '16/9', items: [P('h05'), P('h06'), P('h10'), P('h11'), P('h14'), P('h16')] },

        { type: 'chapter', no: '02', en: 'Paper & Tape', zh: '會動的剪貼簿' },
        { type: 'text', layout: 'split', title: '從粗剪長出來的剪貼簿', zh: '粗剪階段，拼貼和年表都只是把照片擺上去，先確認節奏。進到後期，才重做成撕紙、膠帶、手寫字，以及一條往前走的時間軸。', en: 'In the rough cut the collage and the timeline were placeholders, there to test the rhythm. In post they became torn paper, tape, handwriting and a timeline that keeps moving forward.' },
        { type: 'gallery', cols: 2, aspect: '16/9', items: [cap(V('v-colA'), '拼貼 — 粗剪'), cap(V('v-colB'), '拼貼 — 完成')] },
        { type: 'media', src: P('h09'), aspect: '16/9' },
        { type: 'gallery', cols: 2, aspect: '16/9', items: [P('h07'), P('h08')] },

        { type: 'chapter', no: '03', en: '2015 <i class="nx-arrow"></i> 2028', zh: '十年，與下一站' },
        { type: 'text', layout: 'split', title: '時間軸走到還沒發生的那一年', zh: '從 2015 年一期開幕，一路走到 2028 年的嘉義店。照片、色紙與年份標籤釘在同一條線上，鏡頭往前推，十年就過去了。', en: 'From the first opening in 2015 to the Chiayi site planned for 2028, photos, paper scraps and year tags are pinned to one line. Push forward, and ten years go by.' },
        { type: 'gallery', cols: 2, aspect: '16/9', items: [cap(V('v-timA'), '年表 — 粗剪'), cap(V('v-timB'), '年表 — 完成')] },
        { type: 'gallery', cols: 2, aspect: '16/9', items: [P('h18'), P('h19'), P('h20'), P('h21')] },
        { type: 'gallery', cols: 3, aspect: '16/9', items: [P('h17'), P('h22'), P('h23')] },
    ],
    credits: [
        { group: 'Client', people: [['', '華泰名品城 Gloria Outlets']] },
        { group: 'Agency', people: [['', '言射廣告 HSIEHAD']] },
        { group: 'Post — nonxo studio', people: [['VFX & Motion', 'Studio Nonxo']] },
    ],
    css: `
.case-hero .case-kicker{color:#fff}
.case-hero .case-title em{color:#FF6BA6}
.case-hero-media::after{content:"";position:absolute;inset:0;background:linear-gradient(75deg,rgba(0,0,0,.72),rgba(0,0,0,.38) 38%,transparent 68%)}
@media (max-width:768px){.case-hero-media::after{display:none}.b-gallery figure:last-child:nth-child(odd){grid-column:1/-1}}
.b-chapter .zh{opacity:1;color:var(--secondary-text)}
.fs-guide{position:fixed;left:0;top:0;width:58px;height:58px;z-index:30;pointer-events:none;opacity:0;transition:opacity .5s;will-change:transform}
.fs-guide svg{width:100%;height:100%;display:block;overflow:visible}
.fs-guide.on{opacity:1}
.fs-guide .wing{transform-origin:168.9px 182px;animation:fsflap .5s ease-in-out infinite alternate}
@keyframes fsflap{to{transform:scaleX(.45)}}
@media (max-width:1023px),(prefers-reduced-motion:reduce){.fs-guide{display:none}}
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

    next: { title: 'GLORIDAY', zh: '華泰名品城聖誕村', href: './case.html?p=gloriday', accent: '#FFD36B' },
});
})();
