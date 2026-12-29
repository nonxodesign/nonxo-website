/* =========================================================
   案例：Collection of NONXO II — Logotype & Logomark
   網址：case.html?p=logos
   圖片來源：舊網站 nonxo-bracket.html（依舊站順序）＋ khaleesi-branding.html 的標誌
   ========================================================= */
(function () {
const I = './img/works/2017/logos/';
const P = (n) => I + `lg-${n}.webp`;

NONXO_CASE({
    id: 'logos',
    pageTitle: 'Logo Collection — Collection of NONXO II',
    year: '2017',

    theme: {
        accent: '#E4572E',
        heroBg: '#f2f2f0',
        heroText: '#151515',
        page: { bg: '#f2f2f0', text: '#151515', border: 'rgba(0,0,0,.12)', secondary: '#62635f' },   // 跟標誌底稿同色
    },
    css: '.case-logos .case-title{font-size:clamp(3rem,7.5vw,10rem)}',

    hero: {
        mobileAspect: '16/9',   // 手機主圖不裁切
        style: 'split',
        media: P('01'),
        topLeft: '/// COLLECTION — LOGOTYPE & LOGOMARK',
        topRight: 'Taipei, TW',
        kicker: '/// Collection of NONXO II',
        title: ['Logo', '<em>Collection</em>'],
        sub: '標誌、商標與圖騰設計選集',
    },

    meta: [
        ['Client', 'Various'],
        ['Services', 'Logotype<br>Logomark<br>Visual Identity'],
        ['Year', '2014 – 2017'],
    ],

    blocks: [
        {
            type: 'text', layout: 'split', title: 'Collection of NONXO II',
            zh: '作品選自歷年來的各類標誌、商標及圖騰設計。我們專注於設計精簡扼要的標誌，藉以傳達準確的企業及個人形象。',
            en: 'A selection of logotypes, logomarks and emblems. We focus on concise marks that carry a precise image of a company or a person.',
        },
        { type: 'gallery', cols: 3, aspect: '1227/927', items: [
            P('02'),
            P('03'),
            P('04'),
            P('05'),
            P('06'),
            P('07'),
            P('08'),
            P('09'),
            P('10'),
            P('11'),
            P('12'),
            P('13'),
            P('14'),
            P('15'),
            P('16'),
            P('17'),
            P('18'),
            P('19'),
            P('20'),
            P('21'),
            P('22'),
            P('23'),
            P('24'),
            P('25'),
            P('26'),
            P('27'),
            P('28'),
            P('29'),
            P('30'),
            P('31'),
            P('32'),
            P('33'),
            P('34'),
            P('35'),
            P('36'),
            P('37'),
            P('38'),
            P('39'),
            P('khaleesi'),
        ] },
    ],

    next: { title: 'Legalon', href: './case.html?p=legalon', accent: '#E5262A' },
});
})();
