/* =========================================================
   案例：國樂團戲劇舞台投影《喧囂》— 傳統神話與民間群像動態
   網址：case.html?p=xuanxiao
   素材來源：E:\Case\2025_case\1002_戲劇投影背景
   ========================================================= */
(function () {
const I = './img/works/2025/xuanxiao/';
const P = (n) => I + `xx-${n}.webp`;
const V = (n) => ({ src: I + `xx-${n}.mp4`, poster: I + `xx-${n}-poster.webp` });
const cap = (src, caption) => ({ src, caption });

NONXO_CASE({
    id: 'xuanxiao',
    pageTitle: 'The Clamour《喧囂》— 國樂團戲劇舞台投影',
    year: '2025',

    theme: {
        accent: '#D97724',          // 主色：礦物彩繪中的朱砂金橘
        heroBg: '#0e0d0b',
        page: { bg: '#0e0d0b', text: '#f0ebe2', border: 'rgba(255,255,255,.12)', secondary: '#968d82' },
    },

    hero: {
        style: 'full',
        media: V('hero'),
        topLeft: '/// CASE_STUDY — STAGE PROJECTION',
        topRight: 'Taiwan — 2025',
        kicker: '/// 國樂團戲劇音樂會 × 曲目二《喧囂》',
        title: ['The', '<em>Clamour</em>'],
        sub: '國樂團戲劇舞台投影《喧囂》— 礦物彩繪神獸與群像動態設計',
    },

    meta: [
        ['Program', '國樂團戲劇音樂會<br>曲目二《喧囂》'],
        ['Services', 'Stage Projection Assets<br>2D Character Rigging &amp; Animation'],
        ['Format', 'ProRes 4444 Alpha Loops'],
        ['Year', '2025'],
    ],

    blocks: [
        {
            type: 'statement',
            zh: '讓古畫裡的青龍、夔牛與歌者，<br>隨著國樂鑼鼓在舞台上<em>起舞</em>。',
            en: 'Bringing mineral-pigment dragons, mythical Kui oxen, and folk performers to life on the concert stage.',
        },
        {
            type: 'text', layout: 'split', title: '設計理念',
            zh: [
                '為國樂團戲劇音樂會曲目二《喧囂》打造的舞台投影視覺，靈感取自傳統民間版畫與礦物顏料彩繪——溫潤的石綠、朱砂橘、赭黃與細緻顆粒筆觸，在漆黑劇場中散發出古樸卻極具生命力的神話氛圍。',
                '我們將青龍、傳說中「一足如雷」的夔牛，以及唱山歌、擊鼓、揮扇、牧童與雙人組等民間群像逐一拆層綁定（Rigging），製作為獨立可自由調度與疊加的透明底動態循環，讓影像能緊密貼合現場國樂團的即興張力與打擊樂節拍。',
            ],
            en: [
                'Created for Piece II “The Clamour” of a Chinese orchestra theatrical concert, the stage visuals draw from folk woodblock prints and mineral pigments — mossy green, cinnabar orange, and ochre glowing against theatrical black.',
                'Each mythical beast and folk figure — from the coiled dragon and one-legged Kui ox to drummers, fan dancers, and mountain singers — was layered and rigged into modular transparent loops so stage projection cues lock tightly to live percussion.',
            ],
        },

        // 01 神獸動態：青龍與夔牛
        { type: 'chapter', no: '01', en: 'Mythical Beasts', zh: '青龍與單足夔牛' },
        {
            type: 'gallery', cols: 2, aspect: '4/3',
            items: [
                { ...V('dragon'), caption: '青龍 — 盤旋騰躍動態循環' },
                { ...V('ox'), caption: '夔牛 — 傳說一足神獸律動' },
            ],
        },
        {
            type: 'gallery', cols: 4, aspect: '1/1',
            items: [
                cap(P('d1'), '青龍設定 01'),
                cap(P('d2'), '青龍設定 02'),
                cap(P('o1'), '夔牛設定 01'),
                cap(P('o2'), '夔牛設定 02'),
            ],
        },

        // 02 喧囂群像動態
        { type: 'chapter', no: '02', en: 'Folk Ensemble', zh: '喧囂群像角色動態' },
        {
            type: 'text', layout: 'split', title: '一筆一畫拆層綁定的民間百態',
            zh: '為了呼應曲名《喧囂》的熱鬧氣場，我們為五組不同姿態的民間人物製作專屬動態——引吭山歌、奮力擊鼓、翩然揮扇、悠然牧童與互動雙人組，在舞台大銀幕上交織出層層疊疊的節慶眾生相。',
            en: 'Five distinct folk character loops — singing, drumming, fanning, herding, and paired dancing — layer across the stage screen to build the bustling crescendo of “The Clamour”.',
        },
        {
            type: 'gallery', cols: 3, aspect: '1/1',
            items: [
                { ...V('song'), caption: '角色動態 — 山歌' },
                { ...V('drum'), caption: '角色動態 — 擊鼓' },
                { ...V('fan'), caption: '角色動態 — 揮扇' },
            ],
        },
        {
            type: 'gallery', cols: 2, aspect: '4/3',
            items: [
                { ...V('boy'), caption: '角色動態 — 牧童' },
                { ...V('duo'), caption: '角色動態 — 雙人組' },
            ],
        },
        { type: 'media', size: 'inset', src: P('ppl'), aspect: '4/3', caption: '群像角色插畫原始設定' },

        {
            type: 'statement',
            zh: '鑼鼓喧囂，神獸躍動——<br>傳統彩繪在<em>當代劇場</em>裡甦醒。',
            en: 'Where folk pigment meets the pulse of live orchestra.',
        },
    ],

    credits: [
        { group: 'Stage Visual — nonxo studio', people: [['2D Character Animation & Rigging', 'Studio Nonxo']] },
    ],

    next: { title: 'TLW Anti-Smog Screen', href: './case.html?p=tlw', accent: '#F06418' },
});
})();
