/* =========================================================
   案例：彰化鹿港《平安行》特展 — L 型廊道與五片布幔沉浸投影
   網址：case.html?p=lukang
   素材來源：E:\Case\2025_case\0915_彰化鹿港平安行
   ========================================================= */
(function () {
const I = './img/works/2025/lukang/';
const P = (n) => I + `lk-${n}.webp`;
const V = (n) => ({ src: I + `lk-${n}.mp4`, poster: I + `lk-${n}-poster.webp` });
const cap = (src, caption) => ({ src, caption });

NONXO_CASE({
    id: 'lukang',
    pageTitle: 'Lukang Peace Walk — 彰化鹿港《平安行》特展投影',
    year: '2025',

    theme: {
        accent: '#E85D2A',          // 主色：迎平安橘紅喜慶色
        heroBg: '#0c0806',
        page: { bg: '#100c0a', text: '#f2ece6', border: 'rgba(255,255,255,.12)', secondary: '#9c9188' },
    },

    hero: {
        style: 'full',
        media: V('hero'),
        topLeft: '/// CASE_STUDY — EXHIBITION',
        topRight: 'Lukang, TW — 2025',
        kicker: '/// 彰化鹿港《平安行》特展 × 3/3 TRIO DESIGN',
        title: ['Lukang', '<em>Peace Walk</em>'],
        sub: '彰化鹿港《平安行》特展 — 入口廊道 L 牆與五片布幔雙區投影動畫',
    },

    meta: [
        ['Exhibition', '彰化鹿港《平安行》特展'],
        ['Space Design', '3/3 TRIO DESIGN'],
        ['Services', 'Exhibition Projection<br>2D Motion / AI Animation'],
        ['Format', 'Dual 3840×1200 Panoramic Loop'],
        ['Year', '2025'],
    ],

    blocks: [
        {
            type: 'statement',
            zh: '從入口廊道到懸掛布幔，<br>用流動光影陪觀者走一趟<em>平安行</em>。',
            en: 'Guiding visitors through Lukang’s heritage with panoramic L-wall projection and drifting cloth banners.',
        },
        {
            type: 'text', layout: 'split', title: '設計理念',
            zh: [
                '彰化鹿港《平安行》特展以台灣民間信仰與祈福文化為核心，空間由 3/3 TRIO DESIGN 規劃，我們負責展場兩大重點投影區域——「01 入口廊道：迎平安（L 型雙牆面投影）」與「02 布幔區（五片懸掛布幔投影）」。',
                '為了讓寬幅 3840×1200 的雙機拼接畫面在實體空間中自然呼吸，我們在入口 L 牆融合 AI 動態活化傳統插畫人物與瑞獸（人物、玉兔、祥虎），搭配煙火、彩帶與喜慶書法文字迎賓；進入布幔區後則轉為沉靜空靈的雲霧與聖光光束，投射於五幅 120×200 cm 的實體印刷布幔之上，營造由熱鬧入靜謐的祈福動線。',
            ],
            en: [
                'Rooted in Lukang’s folk rituals and blessings, the “Peace Walk” exhibition features two 3840×1200 panoramic projection zones designed in collaboration with 3/3 TRIO DESIGN.',
                'At the entrance L-wall, AI-animated folk characters, auspicious animals, confetti, and festive lettering welcome visitors. Deeper inside, five suspended 120×200 cm printed banners come alive with drifting clouds and soft beams of light.',
            ],
        },

        // 01 入口廊道 L 牆投影
        { type: 'chapter', no: '01', en: 'Entrance L-Wall', zh: '入口廊道：迎平安（3840×1200）' },
        { type: 'media', size: 'full', ...V('projA'), aspect: '16/5', caption: 'Projection A — L 型雙牆面（300×244 cm + 250×244 cm）全景投影' },
        {
            type: 'text', layout: 'split', title: '用 AI 讓平面插畫走進廊道',
            zh: '從平面插畫拆解出的人物與吉祥瑞獸，先透過 AI 影片生成細膩的動態循環，再合成回 3840×1200 寬幅畫面，並疊加煙火、彩帶與「迎平安」喜慶字樣，讓觀者踏進展間的第一秒就感受到熱鬧祝願。',
            en: 'Characters and auspicious creatures extracted from the exhibition artwork were animated via AI loops and composited back into the 3840×1200 L-wall alongside fireworks and festive calligraphy.',
        },
        {
            type: 'gallery', cols: 3, aspect: '4/3',
            items: [
                { ...V('ai-man'), caption: 'AI 動態活化 — 迎賓人物' },
                { ...V('ai-rabbit'), caption: 'AI 動態活化 — 祥兔' },
                { ...V('ai-tiger'), caption: 'AI 動態活化 — 祥虎' },
            ],
        },
        {
            type: 'gallery', cols: 2, aspect: '16/9',
            items: [
                cap(P('refA'), '入口廊道動畫牆面設定'),
                cap(P('refA2'), '入口廊道對側展牆視覺'),
            ],
        },

        // 02 五片布幔區投影
        { type: 'chapter', no: '02', en: 'Hanging Banners', zh: '布幔區：五幅雲霧與光束投影' },
        { type: 'media', size: 'full', ...V('projB'), aspect: '16/5', caption: 'Projection B — 五片 120×200 cm 懸掛布幔（3840×1200）雲霧光束疊加' },
        {
            type: 'gallery', cols: 5, aspect: '12/20',
            items: [
                cap(P('ban1'), '布幔 01'),
                cap(P('ban2'), '布幔 02'),
                cap(P('ban3'), '布幔 03'),
                cap(P('ban4'), '布幔 04'),
                cap(P('ban5'), '布幔 05'),
            ],
        },
        { type: 'media', size: 'inset', src: P('refB'), aspect: '16/9', caption: '布幔區展牆底圖與雲霧層次參考' },

        {
            type: 'statement',
            zh: '光影緩流，雲霧輕揚——<br>願每一段步伐皆是<em>平安行</em>。',
            en: 'Drifting clouds and warm light — wishing peace on every step.',
        },
    ],

    credits: [
        { group: 'Exhibition', people: [['Exhibition', '彰化鹿港《平安行》特展'], ['Space Design', '3/3 TRIO DESIGN']] },
        { group: 'Projection — nonxo studio', people: [['Projection & Motion Design', 'Studio Nonxo']] },
    ],

    next: { title: 'The Clamour — Stage Projection', href: './case.html?p=xuanxiao', accent: '#D97724' },
});
})();
