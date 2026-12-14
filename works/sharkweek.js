/* =========================================================
   案例：Discovery 週六鯊魚夜 Shark Week
   網址：case.html?p=sharkweek
   圖片來源：舊網站 discovery-sharkweek.html（依舊站圖片順序編排）
   ========================================================= */
(function () {
const I = './img/works/2018/sharkweek/';
const V = (n) => ({ src: I + `sw-${n}.mp4`, poster: I + `sw-${n}-poster.webp` });
const P = (n) => I + `sw-${n}.webp`;

NONXO_CASE({
    id: 'sharkweek',
    pageTitle: '週六鯊魚夜 — Discovery Shark Week',
    year: '2018',

    theme: {
        accent: '#FF3B30',          // 主色：「鯊魚夜」標題的紅
        heroBg: '#04101f',
        page: { bg: '#071a2e', text: '#e9f1f7', border: 'rgba(255,255,255,.14)', secondary: '#8fa6b8' },   // 深海藍
    },

    hero: {
        style: 'full',
        media: P('04'),
        topLeft: '/// CASE_STUDY — TV PROMO ANIMATION',
        topRight: 'Taipei, TW — 2018',
        kicker: '/// Discovery Channel × 蕭敬騰 Jam Hsiao',
        title: ['Shark', '<em>Week</em>'],
        sub: 'Discovery 週六鯊魚夜',
    },

    meta: [
        ['Client', '探索頻道 Discovery'],
        ['Endorser', '蕭敬騰 Jam Hsiao'],
        ['Services', 'Animation<br>Typography Motion'],
        ['Year', '2018'],
    ],

    blocks: [
        { type: 'statement', zh: '鯊魚是海洋頂尖的掠食者，<br>但每年卻有<em>一億隻</em>鯊魚被捕殺。', en: '沒了鯊魚，海洋生態將失去平衡。' },
        { type: 'media', size: 'full', ...V('hero'), aspect: '16/9' },
        { type: 'media', size: 'inset', ...V('type'), aspect: '950/400', bg: '#ffffff' },
        {
            type: 'text', layout: 'split', title: '了解鯊魚、保護鯊魚',
            zh: '鯊魚是海洋頂尖的掠食者，但每年卻有一億隻鯊魚被捕殺；沒了鯊魚，海洋生態將失去平衡。了解鯊魚、保護鯊魚，就在 Discovery 週六鯊魚夜。',
            en: 'Sharks are the ocean’s apex predators, yet a hundred million are killed every year. Without them the ocean loses its balance. Get to know sharks and protect them — Saturday Shark Night on Discovery.',
        },
        { type: 'media', size: 'inset', src: P('board'), aspect: '1085/826', bg: '#ffffff', caption: 'Storyboard' },
        { type: 'gallery', cols: 2, aspect: '16/9', items: [P('02'), P('03')] },
        { type: 'gallery', cols: 2, aspect: '16/9', items: [P('05'), P('06')] },
    ],

    next: { title: 'Latin America Uncovered', href: './case.html?p=latin', accent: '#1E9E4A' },
});
})();
