/* =========================================================
   案例：動物星球頻道《拉丁美洲 動物面對面》Latin American Uncovered
   網址：case.html?p=latin
   圖片來源：舊網站 animalplanet-latin.html（依舊站圖片順序編排）
   ========================================================= */
(function () {
const I = './img/works/2018/latin/';
const V = (n) => ({ src: I + `la-${n}.mp4`, poster: I + `la-${n}-poster.webp` });
const P = (n) => I + `la-${n}.webp`;

NONXO_CASE({
    id: 'latin',
    pageTitle: '拉丁美洲 動物面對面 — Latin American Uncovered',
    year: '2018',

    theme: {
        accent: '#1E9E4A',          // 主色：地球的綠
        heroBg: '#ffffff',
        heroText: '#1a1a17',
        page: { bg: '#f3efe6', text: '#1a1a17', border: 'rgba(0,0,0,.12)', secondary: '#6b665b' },   // 草原的沙色
    },
    css: '.case-latin .case-hero-media::after{display:none}',

    hero: {
        style: 'split',
        media: V('hero'),
        topLeft: '/// CASE_STUDY — TV PROMO ANIMATION',
        topRight: 'Taipei, TW — 2018',
        kicker: '/// Animal Planet',
        title: ['Latin', '<em>America</em>'],
        sub: '動物星球頻道《拉丁美洲 動物面對面》Latin American Uncovered',
    },

    film: {
        youtube: 'wBr0EeGiKp4',
        label: 'TV Promo',
        meta: '拉丁美洲 動物面對面 Latin American Uncovered',
        poster: P('01'),
    },

    meta: [
        ['Client', '動物星球頻道 Animal Planet'],
        ['Services', 'Animation<br>Motion Design'],
        ['Year', '2018'],
    ],

    blocks: [
        { type: 'gallery', cols: 2, aspect: '16/9', items: [P('02'), P('03')] },
        { type: 'film' },
    ],

    next: { title: 'Caddy Maxi 福斯商旅', href: './case.html?p=caddymaxi', accent: '#2BA6DE' },
});
})();
