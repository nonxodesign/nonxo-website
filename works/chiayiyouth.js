/* =========================================================
   案例：第三屆嘉義有事青年節《實驗新嘉義》— 動態識別與宣傳片特效
   網址：case.html?p=chiayiyouth
   素材來源：K:\01_Case\Case_2023\0804__嘉義有事青年節
   ========================================================= */
(function () {
const I = './img/works/2023/chiayiyouth/';
const P = (n) => I + `cy-${n}.webp`;
const V = (n) => ({ src: I + `cy-${n}.mp4`, poster: I + `cy-${n}-poster.webp` });
const cap = (src, caption) => ({ src, caption });

NONXO_CASE({
    id: 'chiayiyouth',
    pageTitle: 'Chiayi Youth Festival — 嘉義有事青年節',
    year: '2023',

    theme: {
        accent: '#03FF00',          // 主色：官方識別系統中的 RGB 實驗螢光綠
        heroBg: '#000000',
        page: { bg: '#08080a', text: '#ededf0', border: 'rgba(255,255,255,.12)', secondary: '#8b8d96' },
    },

    hero: {
        style: 'full',
        media: V('hero'),
        topLeft: '/// CASE_STUDY — MOTION IDENTITY',
        topRight: 'Chiayi, TW — 2023',
        kicker: '/// 第三屆嘉義有事青年節 × 實驗新嘉義',
        title: ['Chiayi Youth', '<em>Festival</em>'],
        sub: '第三屆嘉義有事青年節《實驗新嘉義》— 動態海報與宣傳片視覺特效',
    },

    meta: [
        ['Client', '嘉義市政府<br>嘉義有事青年節'],
        ['Services', 'Motion Identity / Kinetic Poster<br>VFX &amp; Typography Animation'],
        ['Year', '2023'],
    ],

    blocks: [
        {
            type: 'statement',
            zh: '用像素訊號與深度場，<br>把嘉義地景重新<em>實驗</em>一次。',
            en: 'Re-imagining Chiayi landmarks through generative pixel patterns, depth maps, and kinetic typography.',
        },
        {
            type: 'text', layout: 'split', title: '設計理念',
            zh: [
                '第三屆嘉義有事青年節以「實驗新嘉義」為題，視覺識別系統以極黑、純白與高彩度 RGB（紅 #FE0100、藍 #0000FF、綠 #03FF00）為基調，並透過程式將嘉義最具代表性的城市地景——噴水圓環、市立美術館、中央廣場、嘉義舊監獄、城隍廟與桃城豆花——拆解為可自由變形的像素圖紋。',
                '在動態轉譯上，我們將這套程式生成系統延伸至兩大面向：一是結合深度圖（Depth Map）與數位雜訊位移，打造五款 3:4 動態地景海報，讓靜態古蹟在螢幕上產生前衛的立體呼吸感；二是為講座、市集與音樂三支宣傳片設計高張力的片頭、台詞字卡與時空隧道片尾特效，貫徹街頭、叛逆又充滿生命力的實驗精神。',
            ],
            en: [
                'Under the theme “Experimental New Chiayi”, the 3rd Chiayi Youth Festival built its visual identity on stark black, white, and raw RGB accents, algorithmically pixel-sorting iconic local landmarks into generative textures.',
                'We extended this system into motion across two fronts: depth-map-driven 3:4 kinetic posters that give historic sites a glitching spatial pulse, and high-energy title cards, kinetic dialogue supers, and portal endings for the festival’s promo films.',
            ],
        },

        // 01 動態地景海報
        { type: 'chapter', no: '01', en: 'Kinetic Landmarks', zh: '程式地景動態海報' },
        {
            type: 'gallery', cols: 3, aspect: '3/4',
            items: [
                { ...V('circle'), caption: '01 / 嘉義噴水圓環' },
                { ...V('museum'), caption: '02 / 嘉義市立美術館' },
                { ...V('temple'), caption: '03 / 綏靖侯嘉邑城隍廟' },
            ],
        },
        {
            type: 'gallery', cols: 2, aspect: '3/4',
            items: [
                { ...V('prison'), caption: '04 / 嘉義舊監獄' },
                { ...V('plaza'), caption: '05 / 嘉義市中央廣場' },
            ],
        },
        {
            type: 'feature', flip: true,
            en: 'Depth Map × Pixel Sort',
            title: '深度圖位移與地景像素圖紋',
            zh: '透過深度圖計算畫面遠近層次，搭配像素錯位與高彩度色塊字卡，讓熟悉的老嘉義地標在數位訊號的震盪中展現全新的當代張力。',
            list: [
                ['Color System', 'Black / White + RGB (#FE0100 / #0000FF / #03FF00)'],
                ['Landmarks', '圓環、美術館、舊監獄、城隍廟、中央廣場、桃城豆花'],
                ['Technique', 'Depth Map Displacement / Glitch / Kinetic Type'],
            ],
            media: [
                cap(P('poster'), '主視覺海報 — 噴水圓環'),
                cap(P('depth'), 'Depth Map — 圓環空間深度計算'),
            ],
        },
        {
            type: 'gallery', cols: 3, aspect: '1/1',
            items: [
                cap(P('pat1'), '程式生成圖紋 — 圓環'),
                cap(P('pat2'), '程式生成圖紋 — 嘉義市立美術館'),
                cap(P('pat3'), '程式生成圖紋 — 中央廣場'),
                cap(P('pat4'), '程式生成圖紋 — 嘉邑城隍廟'),
                cap(P('pat5'), '程式生成圖紋 — 嘉義舊監獄'),
                cap(P('pat6'), '程式生成圖紋 — 桃城豆花光華店'),
            ],
        },

        // 02 宣傳片字卡與特效
        { type: 'chapter', no: '02', en: 'Promo VFX & Type', zh: '宣傳片片頭、字卡與片尾特效' },
        {
            type: 'text', layout: 'split', title: '讓字卡成為表演的一部分',
            zh: '針對講座篇、市集篇與音樂篇三支宣傳片，我們將高彩度色塊與鋸齒邊框轉化為節奏俐落的動態字卡，並設計貫穿全片的雜訊轉場與片尾時空隧道，將荒誕幽默的演出氣氛推向最高點。',
            en: 'Across the talk, market, and music promos, bold RGB label blocks, jagged masks, glitch wipes, and a warped ending tunnel turn typography into an active comic beat.',
        },
        { type: 'media', size: 'full', ...V('open'), aspect: '16/9', caption: '宣傳片片頭動態' },
        {
            type: 'gallery', cols: 2, aspect: '16/9',
            items: [
                { ...V('typo'), caption: '高彩度台詞字卡動態' },
                { ...V('tunnel'), caption: '片尾時空隧道特效' },
            ],
        },

        {
            type: 'statement',
            zh: '實驗新嘉義——<br>讓城市在<em>訊號與節奏</em>裡重新開機。',
            en: 'Experimental New Chiayi — rebooting the city in signal and rhythm.',
        },
    ],

    credits: [
        { group: 'Client', people: [['', '嘉義市政府 — 第三屆嘉義有事青年節']] },
        { group: 'Motion — nonxo studio', people: [['Motion Design & VFX', 'Studio Nonxo']] },
    ],

    next: { title: 'FireBall Fest', href: './case.html?p=fireball', accent: '#FF4D00' },
});
})();
