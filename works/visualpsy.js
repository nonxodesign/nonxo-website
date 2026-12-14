/* =========================================================
   案例：視覺心理學 Visual Psychology — 自主創作
   網址：case.html?p=visualpsy
   圖片來源：舊網站 nonxo-visualpsy.html（依舊站圖片順序編排）
   ========================================================= */
(function () {
const I = './img/works/2016/visualpsy/';
const P = (n) => I + `vp-${n}.webp`;

NONXO_CASE({
    id: 'visualpsy',
    pageTitle: '視覺心理學 — Visual Psychology',
    year: '2016',

    theme: {
        accent: '#3FAE8C',          // 主色：字形裡的薄荷綠
        heroBg: '#f3f3f1',
        heroText: '#151515',
        page: { bg: '#f3f3f1', text: '#151515', border: 'rgba(0,0,0,.12)', secondary: '#62645f' },
    },
    css: '.case-visualpsy .case-title{font-size:clamp(3rem,7.5vw,10rem)}',

    hero: {
        style: 'split',
        media: P('05'),
        topLeft: '/// CASE_STUDY — TYPOGRAPHY',
        topRight: 'Taipei, TW — 2016',
        kicker: '/// Self-initiated',
        title: ['Visual', '<em>Psych.</em>'],
        sub: '視覺心理學 Visual Psychology — 字體實驗',
    },

    meta: [
        ['Client', 'Nonxo（自主創作）'],
        ['Services', 'Typography<br>Graphic Design'],
        ['Year', '2016'],
    ],

    blocks: [
        { type: 'statement', zh: '<em>視</em>・覺・心・理・學', en: 'Visual Psychology' },
        { type: 'media', size: 'full', src: P('01'), aspect: '16/9' },
        { type: 'gallery', cols: 2, aspect: '16/9', items: [P('02'), P('03')] },
        { type: 'media', size: 'full', src: P('04'), aspect: '16/9' },
    ],

    next: { title: 'Taipei Film Award 台北電影獎', href: './case.html?p=taipeifilm', accent: '#19A3A6' },
});
})();
