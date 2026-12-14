/* =========================================================
   案例：45°の敬意 — 實踐大學教育推廣部 日本禮儀課程
   網址：case.html?p=manner
   圖片來源：舊網站 usc-manner.html（依舊站圖片順序編排）
   ========================================================= */
(function () {
const I = './img/works/2016/manner/';
const P = (n) => I + `mn-${n}.webp`;

NONXO_CASE({
    id: 'manner',
    pageTitle: '45°の敬意 — The 45° Respect',
    year: '2016',

    theme: {
        accent: '#E0646C',          // 主色：DM 上的櫻粉
        heroBg: '#F6E7E4',
        heroText: '#231c1e',
        page: { bg: '#F6E7E4', text: '#231c1e', border: 'rgba(0,0,0,.12)', secondary: '#7a6266' },   // 和紙粉
    },
    css: '.case-manner .case-title{font-size:clamp(3rem,7.5vw,10rem)}',

    hero: {
        style: 'split',
        media: P('hero'),
        topLeft: '/// CASE_STUDY — GRAPHIC DESIGN',
        topRight: 'Taipei, TW — 2016',
        kicker: '/// Shih Chien University',
        title: ['45°の', '<em>敬意</em>'],
        sub: '45°の敬意 The 45° Respect — 實踐大學教育推廣部',
    },

    meta: [
        ['Client', '實踐大學教育推廣部<br>Shih Chien University'],
        ['Services', 'Graphic Design<br>DM<br>Poster'],
        ['Year', '2016'],
    ],

    blocks: [
        { type: 'statement', zh: '人與人之間的交流，常常不需要言語，<br>僅僅只須一個溫暖的 <em>45°の敬意</em>。', en: 'Communication between people often does not require words — only a warm 45° respect.' },
        { type: 'media', size: 'full', src: P('dm'), aspect: '1300/820' },
        {
            type: 'text', layout: 'split', title: '禮貌是件大事',
            zh: '禮儀隱藏在生活中的小細節裡，卻是一個大學問；在以禮貌著稱的日本，這更是一個不可忽視的文化。日文漢字中，「躾」這個字假名寫法是「しつけ」，讀音是 shi tsu ke，由「身」及「美」組合而成，意即將美好的事物加在身上，或許使自身表現得更美好，也是其涵意。<br><br>因而從人際交往中最簡單也最頻繁的互動——「鞠躬」出發，以鞠躬的角度做延伸，從鞠躬的敬意感受到禮儀的溫暖。',
            en: 'Manners hide in the small details of life. In Japanese, 躾 (shitsuke) combines “body” and “beauty”. We started from the simplest, most frequent gesture between people — the bow — and extended its angle into the design, so the respect of a bow carries the warmth of etiquette.',
        },
        { type: 'media', size: 'full', src: P('angle'), aspect: '1300/820' },
        { type: 'media', size: 'full', src: P('dm2'), aspect: '1300/820' },
        { type: 'gallery', cols: 2, aspect: '1300/820', items: [P('d7'), P('d8')] },
        { type: 'media', size: 'inset', src: P('poster'), aspect: '1200/1054' },
        { type: 'media', size: 'full', src: P('banner'), aspect: '1300/821' },
    ],

    next: { title: 'Needle Work 歐式納紗刺繡', href: './case.html?p=needlepoint', accent: '#6E9C98' },
});
})();
