/* =========================================================
   案例：K Series 影展 — 視覺識別與片頭動畫
   網址：case.html?p=kseries
   圖片來源：舊網站 kseries.html（依舊站圖片順序編排）
   ========================================================= */
(function () {
const I = './img/works/2021/kseries/';
const V = (n) => ({ src: I + `ks-${n}.mp4`, poster: I + `ks-${n}-poster.webp` });
const P = (n) => I + `ks-${n}.webp`;

NONXO_CASE({
    id: 'kseries',
    pageTitle: 'K Series — 高雄電影館創作計畫',
    year: '2021',

    theme: {
        accent: '#E1251B',          // 主色：手裡劍的紅
        heroBg: '#000000',
        page: { bg: '#0a0909', text: '#f0ecea', border: 'rgba(255,255,255,.12)', secondary: '#a09894' },   // 戲院的黑
    },

    hero: {
        style: 'full',
        media: P('01'),
        topLeft: '/// CASE_STUDY — VISUAL IDENTITY & MOTION',
        topRight: 'Kaohsiung, TW — 2021',
        kicker: '/// Kaohsiung Film Archive',
        title: ['K', '<em>Series</em>'],
        sub: 'K Series 影展 — 視覺識別與片頭動畫',
    },

    meta: [
        ['Client', '高雄市電影館<br>Kaohsiung Film Archive'],
        ['Services', 'Visual Identity<br>Motion Design<br>Direction'],
        ['Year', '2021'],
    ],

    blocks: [
        { type: 'statement', zh: '三振、KO、<em>Kick Out</em>，<br>打破疫情，突破黑暗。', en: 'K Series © breaking through.' },
        {
            type: 'text', layout: 'split', title: 'K Series © breaking through',
            zh: '我們為 K Series 影展創作揭開序幕的視覺設計以及片頭動畫，並強調三振、KO、Kick Out 精神，打破疫情突破黑暗。',
            en: 'We designed the visual identity and opening animation for the K SERIES film festival to emphasize its spirit: Strikeout, KO, Kick Out — breaking through the pandemic and the darkness.',
        },
        { type: 'media', size: 'full', ...V('02'), aspect: '1400/788' },

        { type: 'chapter', no: '01', en: 'K Symbol Concept', zh: '光圈與手裡劍' },
        {
            type: 'text', layout: 'split',
            zh: 'K Series 影展中共有五部影像作品，K 代表高雄，每部作品都以高雄深刻的故事為本。我們以影展精神為概念延伸出手裡劍的意象，讓五部作品各佔一角、彼此相聚、環繞成為相機的光圈符號，象徵這些作品中的議題不斷被聚焦，並化為銳利的刀刃，劃破了這一切。',
            en: 'There are five films in the K Series. K stands for Kaohsiung — each film is based on a profound Kaohsiung story. From the festival’s spirit we extended the image of a shuriken: the five films each take a corner and gather into the symbol of a camera aperture — issues constantly brought into focus, finally turning into a sharp blade that cuts through it all.',
        },
        { type: 'media', size: 'full', src: P('03'), aspect: '16/9' },
        { type: 'gallery', cols: 2, aspect: '1/1', items: [V('04'), V('05')] },

        { type: 'chapter', no: '02', en: 'Motion Design', zh: '片頭動畫' },
        {
            type: 'text', layout: 'split',
            zh: '在動態設計中，Logo Symbol 先以相機光圈的形式出現，而後旋轉變化成手裡劍，最終劃破畫面，嶄露光芒。',
            en: 'In motion, the logo symbol first appears as an aperture, then rotates into a shuriken, and finally cuts through the screen to reveal its light.',
        },
        { type: 'media', size: 'full', ...V('06'), aspect: '1400/788' },
        { type: 'media', size: 'inset', src: P('07'), aspect: '1920/2812' },
        { type: 'media', size: 'full', ...V('08'), aspect: '1400/500' },
    ],

    credits: [
        { group: 'Presented by', people: [['Present', 'Kaohsiung Film Fund'], ['EP', 'Kaohsiung Film Archive'], ['Co-EP', 'Graduate'], ['Advisor', 'Bureau of Cultural Affairs, Kaohsiung City Government']] },
        { group: 'Studio', people: [['Studio', 'Nonxo Studio'], ['Director', 'He Qian Chen'], ['Animation', 'Xin Yu Xu, He Qian Chen']] },
        { group: 'Sound', people: [['Sound Design', '3H Sound Studio Ltd.'], ['Sound Designer', 'Patrick Tu']] },
    ],

    next: { title: 'Shark Week 週六鯊魚夜', href: './case.html?p=sharkweek', accent: '#FF3B30' },
});
})();
