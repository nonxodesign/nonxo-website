/* =========================================================
   案例：台灣心房顫動暨心律不整病友會 TAFCAA — 識別設計
   網址：case.html?p=tafcaa
   圖片來源：舊網站 ntuh-tafcaa.html（依舊站圖片順序編排）
   ========================================================= */
(function () {
const I = './img/works/2015/tafcaa/';
const P = (n) => I + `tf-${n}.webp`;

NONXO_CASE({
    id: 'tafcaa',
    pageTitle: 'TAFCAA — 台灣心房顫動暨心律不整病友會 識別設計',
    year: '2015',

    theme: {
        accent: '#C8503A',          // 主色：心電圖線條的紅
        heroBg: '#22262b',
        page: { bg: '#f2f2f0', text: '#1c2026', border: 'rgba(0,0,0,.12)', secondary: '#5f656d' },   // 診間的白
    },

    hero: {
        style: 'full',
        media: P('hero'),
        topLeft: '/// CASE_STUDY — IDENTITY',
        topRight: 'Taipei, TW — 2015',
        kicker: '/// National Taiwan University Hospital',
        title: ['TAFCAA', '<em>Identity</em>'],
        sub: '台灣心房顫動暨心律不整病友會 — 識別設計',
    },

    meta: [
        ['Client', 'TAFCAA<br>台灣心房顫動暨心律不整病友會'],
        ['Services', 'Visual Identity<br>Logo Design'],
        ['Year', '2015'],
    ],

    blocks: [
        { type: 'statement', zh: '把<em>心跳</em>寫進標誌裡。', en: 'Taiwan Atrial Fibrillation & Cardiac Arrhythmia Alliance' },
        { type: 'media', size: 'full', src: P('logo'), aspect: '1280/800' },
        { type: 'media', size: 'full', src: P('grid'), aspect: '1280/800' },
        { type: 'gallery', cols: 2, aspect: '1280/800', items: [P('color'), P('vars')] },
        { type: 'media', size: 'full', src: P('lockup'), aspect: '1280/800' },
        { type: 'gallery', cols: 2, aspect: '1280/800', items: [P('light'), P('dark')] },
        { type: 'media', size: 'full', src: P('book'), aspect: '1280/800' },
    ],

    next: { title: 'APEC 亞太創新社會企業大會', href: './case.html?p=apsec', accent: '#2BB39A' },
});
})();
