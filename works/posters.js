/* =========================================================
   案例：Collection of NONXO — Poster & Flyer
   網址：case.html?p=posters
   圖片來源：舊網站 poster_collection.html（依舊站圖片順序編排）
   ========================================================= */
(function () {
const I = './img/works/2016/posters/';
const P = (n) => I + `ps-${n}.webp`;

NONXO_CASE({
    id: 'posters',
    pageTitle: 'Poster Collection — Collection of NONXO I',
    year: '2016',

    theme: {
        accent: '#D7261E',          // 主色：紅色圓
        heroBg: '#eeeeee',
        heroText: '#151515',
        page: { bg: '#eeeeee', text: '#151515', border: 'rgba(0,0,0,.12)', secondary: '#626262' },
    },
    css: '.case-posters .case-title{font-size:clamp(3rem,7.5vw,10rem)}',

    hero: {
        style: 'split',
        media: P('06'),
        topLeft: '/// COLLECTION — POSTER & FLYER',
        topRight: 'Taipei, TW — 2014–2016',
        kicker: '/// Collection of NONXO I',
        title: ['Poster', '<em>Collection</em>'],
        sub: '海報與傳單設計選集 2014 – 2016',
    },

    meta: [
        ['Client', 'Various'],
        ['Services', 'Poster<br>Flyer<br>Graphic Design'],
        ['Year', '2014 – 2016'],
    ],

    blocks: [
        {
            type: 'text', layout: 'split', title: 'Collection of NONXO I',
            zh: '作品選自 2014 – 2016 年間的海報與傳單設計，部分作品有獨立的案例頁，可以深入觀看整組設計物件的產生歷程與成果。',
            en: 'A selection of posters and flyers from 2014 – 2016. Some of them have their own case pages with the full design process.',
        },
        { type: 'media', size: 'full', src: P('00'), aspect: '1280/738' },
        { type: 'gallery', cols: 2, aspect: '1200/1054', items: [{ src: P('01'), caption: '45°の敬意' }, { src: P('02'), caption: 'Taipei Film Award' }] },
        { type: 'gallery', cols: 2, aspect: '1200/1054', items: [P('03'), P('04')] },
        { type: 'gallery', cols: 2, aspect: '1200/1054', items: [P('05'), P('07')] },
    ],

    next: { title: 'Logo Collection', href: './case.html?p=logos', accent: '#E4572E' },
});
})();
