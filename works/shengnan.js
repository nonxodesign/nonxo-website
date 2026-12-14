/* =========================================================
   案例：Sheng-Nan Chang 個人識別 ＋ Travels in Paris 系列
   網址：case.html?p=shengnan
   圖片來源：舊網站 sn_idnentity.html + sn-travelsinparis.html（依舊站圖片順序編排）
   ========================================================= */
(function () {
const I = './img/works/2016/shengnan/';
const P = (n) => I + `sn-${n}.webp`;

NONXO_CASE({
    id: 'shengnan',
    pageTitle: 'Travels in Paris — Sheng-Nan Chang',
    year: '2016',

    theme: {
        accent: '#2E9BD6',          // 主色：信封的藍
        heroBg: '#1d1d1d',
        page: { bg: '#d9d8d4', text: '#1b1b1a', border: 'rgba(0,0,0,.12)', secondary: '#5e5d59' },   // 清水模灰
    },

    hero: {
        style: 'full',
        media: P('sn-4'),
        topLeft: '/// CASE_STUDY — IDENTITY & GRAPHICS',
        topRight: 'Taipei, TW — 2016',
        kicker: '/// Sheng-Nan Chang',
        title: ['Travels', 'in <em>Paris</em>'],
        sub: 'Sheng-Nan Chang 個人識別 ＋ 巴黎漫遊系列',
    },

    meta: [
        ['Client', 'Sheng-Nan Chang'],
        ['Services', 'Personal Identity<br>Graphic Design<br>Packaging'],
        ['Photographer', 'Kuo-chun Dai'],
        ['Year', '2016'],
    ],

    blocks: [
        { type: 'statement', zh: '<em>Je voyage avec vous.</em>', en: '© Sheng-Nan Chang' },

        { type: 'chapter', no: '01', en: 'Personal Identity', zh: '個人識別設計' },
        { type: 'media', size: 'full', src: P('emboss'), aspect: '2300/1550' },
        { type: 'gallery', cols: 2, aspect: '1280/835', items: [P('grid'), P('cards')] },
        { type: 'gallery', cols: 2, aspect: '1280/835', items: [P('c1'), { src: P('c2'), fit: 'contain', bg: '#7FD3C0' }] },

        { type: 'chapter', no: '02', en: 'Travels in Paris', zh: '巴黎漫遊系列' },
        { type: 'gallery', cols: 2, aspect: '1280/850', items: [P('snw-11'), P('snw-5')] },
        { type: 'gallery', cols: 2, aspect: '1280/850', items: [P('snw-10'), P('snw-7')] },
        { type: 'media', size: 'full', src: P('snw-6'), aspect: '1280/850' },
        { type: 'gallery', cols: 2, aspect: '1280/850', items: [P('sn-9'), P('sn-10')] },
        { type: 'gallery', cols: 2, aspect: '1280/850', items: [P('sn-7'), P('sn-2')] },
        { type: 'media', size: 'full', src: P('sn-1'), aspect: '1280/850' },
        { type: 'gallery', cols: 3, aspect: '1280/850', items: [P('sn-6'), P('sn-3'), P('sn-5')] },
    ],

    next: { title: 'Outstanding College Youth', href: './case.html?p=ntuyouth', accent: '#3A3F47' },
});
})();
