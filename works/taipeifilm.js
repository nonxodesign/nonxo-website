/* =========================================================
   案例：台北電影獎 動畫類 — 視覺設計創作（非官方）
   網址：case.html?p=taipeifilm
   圖片來源：舊網站 TaipeiFilm.html（依舊站圖片順序編排）
   ========================================================= */
(function () {
const I = './img/works/2015/taipeifilm/';
const P = (n) => I + `tpf-${n}.webp`;

NONXO_CASE({
    id: 'taipeifilm',
    pageTitle: '台北電影獎 動畫類 — Taipei Film Award',
    year: '2015',

    theme: {
        accent: '#19A3A6',          // 主色：ANIMATION 字樣的青
        heroBg: '#000000',
        page: { bg: '#0b0b0b', text: '#ededed', border: 'rgba(255,255,255,.12)', secondary: '#9a9a9a' },
    },
    css: '.case-taipeifilm .case-title{font-size:clamp(3rem,7.5vw,10rem)}',

    hero: {
        mobileAspect: '16/9',   // 手機主圖不裁切
        style: 'split',
        media: P('key'),
        topLeft: '/// CASE_STUDY — GRAPHIC DESIGN',
        topRight: 'Taipei, TW — 2015',
        kicker: '/// Self-initiated（非官方）',
        title: ['Taipei', '<em>Film Award</em>'],
        sub: '台北電影獎 — 動畫類 視覺設計創作',
    },

    meta: [
        ['Client', 'N/A（設計創作，非官方）'],
        ['Services', 'Typography<br>Editorial Design'],
        ['Year', '2015'],
    ],

    blocks: [
        { type: 'statement', zh: '台・北・電・影・<em>獎</em>', en: '此為設計創作（非官方）。內容取自 2015 第十七屆台北電影節官方資料。' },
        { type: 'media', size: 'full', src: P('hero'), aspect: '1376/778' },
        { type: 'media', size: 'full', src: P('mark'), aspect: '1321/765', bg: '#ffffff' },
        { type: 'media', size: 'full', src: P('b02'), aspect: '1059/737' },
        { type: 'media', size: 'full', src: P('b03'), aspect: '1059/737' },
        { type: 'media', size: 'full', src: P('b04'), aspect: '1060/739' },
    ],

    next: { title: 'Poster Collection', href: './case.html?p=posters', accent: '#D7261E' },
});
})();
