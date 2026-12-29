/* =========================================================
   案例：Clove 一番賞《日本元祖・正宗線上抽卡》— 代言人形象廣告 VFX
   網址：case.html?p=clove
   素材來源：E:\Case\2026_case\0714_一番賞
   ========================================================= */
(function () {
const I = './img/works/2026/clove/';
const P = (n) => I + `cl-${n}.webp`;
const V = (n) => ({ src: I + `cl-${n}.mp4`, poster: I + `cl-${n}-poster.webp` });
const cap = (src, caption) => ({ src, caption });

NONXO_CASE({
    id: 'clove',
    pageTitle: 'Clove Oripa — 日本元祖・正宗線上抽卡',
    year: '2026',

    theme: {
        accent: '#F5B82E',          // 主色：日綜獎賞與黃金字卡的耀眼金
        heroBg: '#0c0405',
        page: { bg: '#110708', text: '#f4efea', border: 'rgba(255,255,255,.12)', secondary: '#a19394' },
    },

    hero: {
        style: 'full',
        media: V('hero'),
        topLeft: '/// CASE_STUDY — AI VFX & MOTION',
        topRight: 'Taipei, TW — 2026',
        kicker: '/// Clove × INTENTION — 阿部瑪利亞 × 蔡阿嘎',
        title: ['Clove', '<em>Ganso!</em>'],
        sub: 'Clove 2026 代言人形象廣告 — 日綜攝影棚 AI 造景與 3D 立體字卡特效',
    },

    meta: [
        ['Client', 'Clove<br>日本元祖線上抽卡'],
        ['Agency', 'INTENTION'],
        ['Talents', '阿部瑪利亞<br>蔡阿嘎'],
        ['Services', 'AI Set Extension / 3D Typography<br>VFX &amp; Compositing'],
        ['Year', '2026'],
    ],

    blocks: [
        {
            type: 'statement',
            zh: '一聲「Gan～so～」，<br>把日綜攝影棚與<em>好運大爆炸</em>搬進螢幕。',
            en: 'Turning a Japanese variety-show gag into explosive golden typography and AI-built studio worlds.',
        },
        {
            type: 'text', layout: 'split', title: '設計理念',
            zh: [
                '由 INTENTION 策劃、邀請阿部瑪利亞與蔡阿嘎聯手代言的 Clove 2026 形象廣告，以日綜式「誤聽反轉」貫穿全片——每當阿部說出日常詞語，蔡阿嘎總會熱血誤聽並大喊「Gan～so～（元祖）」，瞬間引爆好運降臨的超展開演出。',
                '我們負責全片最核心的後期視覺與 AI 造景：從綠幕實拍延伸出紅金配色的華麗日綜大攝影棚、參考日本黃金時代綜藝節目打造的「銀色正宗 × 金色元祖」巨型金屬立體字卡、宇宙光爆轉場，到結尾黃金 iPhone 與線上抽卡介面合成，在浮誇熱鬧中守住品牌的高級獎賞感。',
            ],
            en: [
                'Starring Maria Abe and Tsai A-Ga for Clove (agency: INTENTION), the 2026 campaign plays on a rapid-fire Japanese variety-show mishearing gag triggered by the shout “Gan-so!”',
                'We built the entire visual spectacle in post: AI-generated red-and-gold variety studio extensions behind green-screen plates, chrome-and-gold 3D hero typography, cosmic burst transitions, and the golden iPhone finale.',
            ],
        },

        // 01 日綜攝影棚與 AI 造景
        { type: 'chapter', no: '01', en: 'AI Variety Studio', zh: '綠幕實拍 × AI 日綜攝影棚' },
        {
            type: 'gallery', cols: 2, aspect: '16/9',
            items: [
                cap(P('stage1'), 'AI 攝影棚主景 — 紅金彩球與綜藝燈陣'),
                cap(P('stage2'), '攝影棚空間景深變化'),
                cap(P('lay-abe'), '開場佈局 — 阿部瑪利亞鏡頭合成預覽'),
                cap(P('lay-aga'), '開場佈局 — 蔡阿嘎鏡頭合成預覽'),
            ],
        },
        {
            type: 'gallery', cols: 2, aspect: '16/9',
            items: [
                { ...V('clip1'), caption: '正片片段 — 日常情境超展開合成' },
                { ...V('clip2'), caption: '正片片段 — 結尾抽卡與字卡總匯' },
            ],
        },

        // 02 日綜立體字卡與爆炸特效
        { type: 'chapter', no: '02', en: '3D Typography & FX', zh: '銀金立體字卡與宇宙光爆' },
        {
            type: 'text', layout: 'split', title: '銀色代表正宗，金色象徵好運',
            zh: '字體設計借鏡經典日綜節目的厚重金屬立體字：上方「正宗的一番抽卡」以冷冽銀鉻建立權威感，下方「日本元祖」則以厚實流金傳達中獎喜悅，再搭配 AI 動態文字運鏡與宇宙光爆，讓每一句口號都炸出滿屏視覺記憶點。',
            en: 'Borrowing from classic Japanese variety title art, brushed silver anchors authenticity while molten gold amplifies jackpot excitement — animated with explosive cosmic light bursts.',
        },
        { type: 'media', size: 'full', ...V('boom'), aspect: '16/9', caption: 'Scene 1-4 — 彩色光爆與巨型立體字炸裂動態' },
        {
            type: 'gallery', cols: 2, aspect: '16/9',
            items: [
                { ...V('typo1'), caption: 'AI 立體字動態測試 — 正宗的' },
                { ...V('typo2'), caption: 'AI 立體字動態測試 — 日本元祖' },
                cap(P('uni1'), '宇宙光爆字卡設定 01'),
                cap(P('uni2'), '宇宙光爆字卡設定 02'),
            ],
        },

        // 03 結尾視覺
        { type: 'chapter', no: '03', en: 'Finale KV', zh: '黃金手機與結尾主視覺' },
        {
            type: 'gallery', cols: 2, aspect: '16/9',
            items: [
                cap(P('end1'), '結尾抽卡畫面整合'),
                cap(P('end2'), '黃金 iPhone 與品牌口號字卡'),
            ],
        },

        {
            type: 'statement',
            zh: '正宗的一番抽卡，<br><em>日本元祖</em> Clove！',
            en: 'The original Japanese online gacha — Clove.',
        },
    ],

    credits: [
        { group: 'Client & Agency', people: [['Client', 'Clove'], ['Agency', 'INTENTION'], ['Talents', '阿部瑪利亞、蔡阿嘎']] },
        { group: 'VFX & Motion — nonxo studio', people: [['AI Set / 3D Type / Compositing', 'Studio Nonxo']] },
    ],

    next: { title: 'A Room of Her Own', href: './case.html?p=chiayi', accent: '#FF4FA3' },
});
})();
