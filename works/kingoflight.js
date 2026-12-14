/* =========================================================
   案例：美秀集團《電火王》MV — King of Light
   網址：case.html?p=kingoflight
   圖片來源：舊網站 amazingshow-kingoflight.html（依舊站圖片順序編排）
   ========================================================= */
(function () {
const I = './img/works/2019/kingoflight/';
const V = (n) => ({ src: I + `kol-${n}.mp4`, poster: I + `kol-${n}-poster.webp` });
const P = (n) => I + `kol-${n}.webp`;

NONXO_CASE({
    id: 'kingoflight',
    pageTitle: '美秀集團 電火王 — King of Light',
    year: '2019',

    theme: {
        accent: '#E2231A',          // 主色：手寫字的朱紅
        heroBg: '#1b1410',
        page: { bg: '#F4E9C8', text: '#1b1410', border: 'rgba(0,0,0,.14)', secondary: '#6b5a48' },   // 廟口紙紮的米黃
    },

    hero: {
        style: 'full',
        media: P('01'),
        topLeft: '/// CASE_STUDY — MUSIC VIDEO',
        topRight: 'Taiwan — 2019',
        kicker: '/// 美秀集團 Amazing Show',
        title: ['King of', '<em>Light</em>'],
        sub: '美秀集團《電火王》MV',
    },

    film: {
        vimeo: '340843497',
        label: 'Official Music Video',
        meta: '美秀集團 — 電火王 King of Light',
        poster: P('03'),
    },

    meta: [
        ['Client', '美秀集團 Amazing Show'],
        ['Agency', 'INTO FLOW'],
        ['Services', 'Motion Design<br>Typography Motion'],
        ['Year', '2019'],
    ],

    blocks: [
        { type: 'statement', zh: '咻——　<em>碰嘎！</em>', en: 'King of Light — Amazing Show' },

        { type: 'film' },

        { type: 'media', size: 'full', src: P('02'), aspect: '1193/665' },

        { type: 'text', layout: 'center', zh: '啊啊啊啊啊啊啊啊啊啊<br>啊啊啊啊啊啊啊啊啊啊<br><br>咻——　碰嘎！' },
        { type: 'gallery', cols: 2, aspect: '16/9', items: [V('g2'), V('g3')] },
        { type: 'gallery', cols: 2, aspect: '1193/670', items: [P('04'), P('06')] },
        { type: 'media', size: 'full', src: P('07'), aspect: '2000/1125' },
        { type: 'media', size: 'full', src: P('05'), aspect: '1193/672' },
    ],

    credits: [
        { group: 'Music', people: [['Words & Music', '狗柏'], ['Arrangement', '美秀集團、Dennis'], ['Music Producer', '吳永吉、Dennis'], ['Artist', '美秀集團']] },
        { group: 'Production', people: [['Production Company', 'INTO FLOW'], ['Director', '林宏叡'], ['Cinematography', '高興萱'], ['2nd Camera', 'Reago'], ['Editing & Color', 'Reago'], ['Art', 'Reago'], ['Lighting', '高興']] },
        { group: 'Design', people: [['Styling', '廖貽暄'], ['Graphic Design', '和平製品 Paixpro'], ['Illustration', '趙子翔'], ['Visual Consultant', 'Jauchen Wu'], ['Motion Design', '叉圈 Nonxo® Workshop']] },
        { group: 'Cast', people: [['後勤補給長', '劉修齊'], ['三陽豹主人', '劉兆宇'], ['水果攤情侶', '劉兆宇、墨墨']] },
    ],

    next: { title: 'Taipei Fringe Festival', href: './case.html?p=fringe', accent: '#3FE0C0' },
});
})();
