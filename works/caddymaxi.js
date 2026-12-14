/* =========================================================
   案例：Volkswagen Caddy Maxi 福斯商旅
   網址：case.html?p=caddymaxi
   圖片來源：舊網站 volkswagen-caddymaxi.html（依舊站圖片順序編排）
   ========================================================= */
(function () {
const I = './img/works/2018/caddymaxi/';
const V = (n) => ({ src: I + `cm-${n}.mp4`, poster: I + `cm-${n}-poster.webp` });
const P = (n) => I + `cm-${n}.webp`;
const pair = (n) => ({ type: 'gallery', cols: 2, aspect: '16/9', items: [{ ...V('g' + n), bg: '#ffffff', fit: 'contain' }, P('0' + n)] });

NONXO_CASE({
    id: 'caddymaxi',
    pageTitle: 'Caddy Maxi — Volkswagen 福斯商旅',
    year: '2018',

    theme: {
        accent: '#2BA6DE',          // 主色：Caddy Maxi 字樣的藍
        heroBg: '#16202a',
        page: { bg: '#ffffff', text: '#16202a', border: 'rgba(0,0,0,.12)', secondary: '#5b6670' },   // 動態字卡的白底
    },

    hero: {
        style: 'full',
        media: P('04'),
        topLeft: '/// CASE_STUDY — SOCIAL AD ANIMATION',
        topRight: 'Taipei, TW — 2018',
        kicker: '/// Volkswagen Commercial Vehicles',
        title: ['Caddy', '<em>Maxi</em>'],
        sub: '福斯商旅 Caddy Maxi — 外出的空間神器',
    },

    meta: [
        ['Client', '福斯汽車 Volkswagen'],
        ['Services', 'Animation<br>Typography Motion'],
        ['Year', '2018'],
        ['Film', 'Watch on Facebook', 'https://www.facebook.com/VW.Bulli.Taiwan/videos/1419960321389947/'],
    ],

    blocks: [
        { type: 'statement', zh: '你不需要<em>魔術</em>，<br>Caddy Maxi 絕對夠裝。', en: 'Typography animation for Volkswagen Caddy Maxi.' },
        { type: 'media', size: 'inset', src: P('logo'), aspect: '1280/1359' },

        { type: 'chapter', no: '01', en: 'Typography Motion', zh: '動態字卡' },
        pair(1), pair(2), pair(3), pair(4), pair(5), pair(6),
    ],

    next: { title: 'TAFCAA 心律不整病友會', href: './case.html?p=tafcaa', accent: '#C8503A' },
});
})();
