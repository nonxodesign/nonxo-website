/* =========================================================
   案例：南國幻夢短片輯 Liminal South — 2024 高雄電影節標準字
   網址：case.html?p=liminal
   圖片來源：Behance 匯出（216298485），依 Behance 圖片順序編排
   ========================================================= */
(function () {
const I = './img/works/2024/liminal/';
const V = (n) => ({ src: I + `ls-${n}.mp4`, poster: I + `ls-${n}-poster.webp` });
const P = (n) => I + `ls-${n}.webp`;

NONXO_CASE({
    id: 'liminal',
    pageTitle: '南國幻夢短片輯 — Liminal South',
    year: '2024',

    theme: {
        accent: '#F2A7C6',          // 主色：標準字由粉過渡到紫的「粉」
        heroBg: '#000000',
        page: { bg: '#0a090d', text: '#ece8f2', border: 'rgba(255,255,255,.12)', secondary: '#9d97a8' },   // 夢境的夜色
    },

    hero: {
        style: 'split',
        media: V('02'),
        topLeft: '/// CASE_STUDY — LOGOTYPE DESIGN',
        topRight: 'Kaohsiung, TW — 2024',
        kicker: '/// Kaohsiung Film Festival × PTS',
        title: ['Liminal', '<em>South</em>'],
        sub: '南國幻夢短片輯 — 高雄電影節標準字設計',
    },

    meta: [
        ['Client', '高雄市電影館<br>Kaohsiung Film Archive'],
        ['Services', 'Logotype Design<br>Graphic Design'],
        ['Year', '2024'],
        ['Behance', 'View on Behance', 'https://www.behance.net/gallery/216298485/-Liminal-South'],
    ],

    blocks: [
        { type: 'media', size: 'full', src: P('01'), aspect: '1920/222', tight: true },
        { type: 'chapter', no: '01', en: 'Logotype Design', zh: '標準字設計' },
        { type: 'media', size: 'full', ...V('02'), aspect: '1800/800' },
        { type: 'statement', zh: '島國之南，流沙吟詠；<br>模糊現實邊界，<em>幻化南國之夢</em>。', en: 'South of the island, the sands sing — blurring the edge of reality into a southern dream.' },
        { type: 'media', size: 'full', src: P('03'), aspect: '1920/1096' },
        {
            type: 'text', layout: 'split', title: '南國幻夢 Liminal South',
            zh: '我們再次為 2024 年高雄電影節設計短片輯標準字。本次高雄電影館與公視合作系列主題：「南國幻夢短片輯」，三部創作短片分別呈現虛實幻境的不同樣貌，破碎感淋漓的真實。',
            en: 'In 2024 we once again designed the logotype for the Kaohsiung Film Festival’s short film programme. With PTS, the Kaohsiung Film Archive presented “Liminal South” — three original short films exploring the boundary between reality and illusion, revealing raw, fragmented truths.',
        },
        { type: 'media', size: 'full', src: P('04'), aspect: '1920/1080' },
        { type: 'media', size: 'full', src: P('05'), aspect: '2400/1306' },
        { type: 'media', size: 'full', src: P('06'), aspect: '2400/1306', tight: true },
        { type: 'media', size: 'full', src: P('07'), aspect: '2400/1306', tight: true },
        {
            type: 'text', layout: 'split',
            zh: '標準字「南國幻夢」為了切合短片輯主題，透過纖細不清、即將流逝的筆觸，描繪現實與夢境的交界。自邊界延伸出如流沙般的粒子，以此呈現夢幻國度的稍縱即逝；整體色彩從溫暖柔和的粉過渡到神秘隱晦的紫色，進一步展現夢境的流動性，最終織成一場具有南國風情的幻夢。',
            en: 'Delicate, fading strokes capture the threshold between reality and dreams. Sand-like particles drift from the edges of the letters — a dream realm that slips away — while the palette moves from warm pink to enigmatic purple, weaving a dreamscape with the atmosphere of the South.',
        },
        { type: 'media', size: 'inset', src: P('08'), aspect: '1400/1086' },
        { type: 'media', size: 'full', ...V('09'), aspect: '1400/400' },
    ],

    credits: [
        { group: 'Client', people: [['', '高雄市電影館 Kaohsiung Film Archive']] },
        { group: 'nonxo studio', people: [['Production', '叉圈影畫 nonxo studio'], ['Creative Director', 'Heqian Chen'], ['Graphic Design', 'nonxo studio']] },
    ],

    next: { title: 'Liminal Southern Love', href: './case.html?p=southernlove', accent: '#FFB066' },
});
})();
