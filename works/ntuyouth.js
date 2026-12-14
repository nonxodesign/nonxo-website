/* =========================================================
   案例：國立台灣大學 優秀青年代表 — 獎章設計提案
   網址：case.html?p=ntuyouth
   圖片來源：舊網站 ntu-projectO.html（依舊站圖片順序編排）
   ========================================================= */
(function () {
const I = './img/works/2015/ntuyouth/';
const P = (n) => I + `ny-${n}.webp`;

NONXO_CASE({
    id: 'ntuyouth',
    pageTitle: 'Outstanding College Youth — 國立台灣大學 優秀青年代表',
    year: '2015',

    theme: {
        accent: '#3A3F47',          // 主色：髮絲紋金屬的深灰
        heroBg: '#ececec',
        heroText: '#151515',
        page: { bg: '#ececec', text: '#151515', border: 'rgba(0,0,0,.12)', secondary: '#64676c' },
    },
    css: '.case-ntuyouth .case-title{font-size:clamp(3rem,7.5vw,10rem)}',

    hero: {
        style: 'split',
        media: P('07'),
        topLeft: '/// CASE_STUDY — GRAPHIC PROPOSAL',
        topRight: 'Taipei, TW — 2015',
        kicker: '/// National Taiwan University',
        title: ['Outstanding', '<em>Youth</em>'],
        sub: '國立台灣大學 優秀青年代表 — 提案稿件',
    },

    meta: [
        ['Client', '國立台灣大學<br>National Taiwan University'],
        ['Services', 'Graphic Design<br>Proposal'],
        ['Year', '2015'],
    ],

    blocks: [
        { type: 'statement', zh: '敦品勵學、<em>愛國愛人</em>。', en: 'Outstanding College Youth of National Taiwan University' },
        {
            type: 'text', layout: 'split',
            zh: '臺大優秀青年（Outstanding College Youth of National Taiwan University）選拔活動旨在表揚品學兼優、符合本校校訓「敦品勵學、愛國愛人」，足以作為全校楷模的優秀臺大學子，包括在學術研究上具有特殊創見、舉辦愛國愛校具體活動、參與服務學習課程、學生社團活動或領導學程等表現優異或具有其他優良事蹟者。',
            en: 'The Outstanding College Youth award honours NTU students who embody the university motto — integrity, diligence, patriotism and love for people — through research, service, student activities or leadership. This is our proposal for the award’s medal and print.',
        },
        { type: 'media', size: 'full', src: P('02'), aspect: '3612/2686' },
        { type: 'gallery', cols: 2, aspect: '3612/2686', items: [P('03'), P('04')] },
        { type: 'gallery', cols: 2, aspect: '3612/2686', items: [P('05'), P('06')] },
    ],

    next: { title: 'Visual Psychology 視覺心理學', href: './case.html?p=visualpsy', accent: '#3FAE8C' },
});
})();
