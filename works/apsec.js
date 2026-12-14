/* =========================================================
   案例：亞太創新社會企業大會 APEC — 活動識別
   網址：case.html?p=apsec
   圖片來源：舊網站 apsec.html（依舊站圖片順序編排）
   ========================================================= */
(function () {
const I = './img/works/2015/apsec/';
const P = (n) => I + `ap-${n}.webp`;

NONXO_CASE({
    id: 'apsec',
    pageTitle: 'APEC — 亞太創新社會企業大會 活動識別',
    year: '2015',

    theme: {
        accent: '#2BB39A',          // 主色：迴紋針的青綠
        heroBg: '#f4f4f2',
        heroText: '#151515',
        page: { bg: '#f4f4f2', text: '#151515', border: 'rgba(0,0,0,.12)', secondary: '#5b5e62' },
    },
    css: '.case-apsec .case-title{font-size:clamp(3rem,7.5vw,10rem)}',

    hero: {
        style: 'split',
        media: P('poster'),
        topLeft: '/// CASE_STUDY — EVENT IDENTITY',
        topRight: 'Taipei, TW — 2015',
        kicker: '/// AIESEC Taiwan',
        title: ['APEC', '<em>Identity</em>'],
        sub: 'Asia Pacific Social Entrepreneur Congress — 亞太創新社會企業大會',
    },

    meta: [
        ['Client', 'AIESEC Taiwan<br>國際經濟商管學生會'],
        ['Services', 'Event Identity<br>Poster<br>Print Design'],
        ['Year', '2015'],
    ],

    blocks: [
        { type: 'statement', zh: '「年輕並不是本錢」', en: 'Redefine Your Future.' },
        { type: 'media', size: 'full', src: P('logo'), aspect: '1280/800' },
        { type: 'media', size: 'full', src: P('type'), aspect: '1280/800' },
        { type: 'media', size: 'full', src: P('banner'), aspect: '1229/527' },
        { type: 'media', size: 'full', src: P('cards'), aspect: '1250/938' },
        { type: 'gallery', cols: 2, aspect: '1280/800', items: [P('p5'), P('p6')] },
        { type: 'media', size: 'full', src: P('pattern'), aspect: '1434/530' },
    ],

    next: { title: '45°の敬意', href: './case.html?p=manner', accent: '#E0646C' },
});
})();
