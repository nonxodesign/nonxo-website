/* =========================================================
   案例：特力屋《特優絲防霾紗網》— AI 創意廣告雙篇（住家異味篇 × 空污過敏篇）
   網址：case.html?p=tlw
   素材來源：E:\Case\2026_case\1004_特力屋 & 1106_特力屋_防霾紗網B
   ========================================================= */
(function () {
const I = './img/works/2026/tlw/';
const P = (n) => I + `tl-${n}.webp`;
const V = (n) => ({ src: I + `tl-${n}.mp4`, poster: I + `tl-${n}-poster.webp` });
const cap = (src, caption) => ({ src, caption });

NONXO_CASE({
    id: 'tlw',
    pageTitle: 'TLW 特力屋《特優絲防霾紗網》— AI Commercial Series',
    year: '2026',

    theme: {
        accent: '#F06418',          // 主色：特力屋品牌活力橘
        heroBg: '#141210',
        page: { bg: '#ffffff', text: '#18181b', border: 'rgba(0,0,0,.11)', secondary: '#5c6066' },
    },

    hero: {
        style: 'full',
        media: V('hero'),
        topLeft: '/// CASE_STUDY — AI COMMERCIAL',
        topRight: 'Taipei, TW — 2026',
        kicker: '/// 特力屋 TLW × 特優絲防霾紗網',
        title: ['Breathe', '<em>Clean</em>'],
        sub: '特力屋《特優絲防霾紗網》— 住家異味篇 × 空污過敏篇 AI 創意廣告',
    },

    film: {
        src: I + 'tl-filmA.mp4',
        poster: P('filmA-poster'),
        label: 'Film A — 住家異味篇',
        meta: '特力屋 特優絲防霾紗網 — 0:33',
    },

    meta: [
        ['Client', '特力屋<br>TLW'],
        ['Product', '特優絲防霾紗網'],
        ['Services', 'AI Image &amp; Video Production<br>Character Design / VFX / Compositing'],
        ['Format', '30" × 2 Films (16:9 &amp; 4:5)'],
        ['Year', '2026'],
    ],

    blocks: [
        {
            type: 'statement',
            zh: '把看不見的油煙與空污，<br>用 AI 影像變成最直覺的<em>生活痛點</em>。',
            en: 'Turning invisible kitchen smoke and urban smog into vivid, relatable AI-crafted commercials.',
        },
        {
            type: 'text', layout: 'split', title: '設計理念',
            zh: [
                '特力屋《特優絲防霾紗網》主打高達 98% 的 PM2.5 與落塵阻隔率，但「空氣與異味」本身是肉眼看不見的抽象機能。我們以全 AI 影像製程操刀兩支 30 秒廣告——「A 篇：住家異味篇（煎魚油煙）」與「B 篇：空污過敏篇（新聞快報與衛生紙山）」，將居家空氣困擾具象化為誇張又充滿共鳴的視覺橋段。',
                '為了確保全 AI 生成廣告具備真實商業片的敘事連貫度，我們從角色三視角定裝、空間剖面與家具物件表做起，嚴格鎖定人物臉部、光線色溫與居家木質調性，再結合動態字卡與特寫特效，完整呈現「為家戴上口罩」的產品記憶點。',
            ],
            en: [
                'Blocking 98% of PM2.5 and dust is an invisible benefit. Across two 30-second AI-produced commercials for TLW — “Kitchen Odour” and “Smog & Allergy” — we turned airborne nuisances into unmistakable visual punchlines.',
                'To achieve live-action commercial consistency with generative AI, every shot was anchored by character turnaround sheets, room cross-sections, and lighting specs before animating smoke, weather broadcasts, and macro mesh close-ups.',
            ],
        },

        // 01 住家異味篇（Film A）
        { type: 'chapter', no: '01', en: 'Film A — Kitchen Odour', zh: '住家異味篇：把油煙擋在窗外' },
        { type: 'film' },
        {
            type: 'gallery', cols: 2, aspect: '16/9',
            items: [
                cap(P('a-fish'), '視覺化痛點 — 滾滾襲來的鄰居煎魚油煙'),
                cap(P('a-coffee'), '對比轉折 — 窗內只留下陽光與手沖咖啡香'),
                cap(P('a-mesh'), '產品特寫 — 手指輕觸細密黑色防霾紗網'),
                cap(P('a-scene'), '居家光線與空間定調'),
            ],
        },

        // 02 空污過敏篇（Film B）
        { type: 'chapter', no: '02', en: 'Film B — Smog & Allergy', zh: '空污過敏篇：為家戴上口罩' },
        {
            type: 'film',
            film: {
                src: I + 'tl-filmB.mp4',
                poster: P('filmB-poster'),
                label: 'Film B — 空污過敏篇',
                meta: '特力屋 特優絲防霾紗網 — 0:32',
            },
        },
        {
            type: 'gallery', cols: 2, aspect: '16/9',
            items: [
                cap(P('b-news'), '新聞播報開場 — 空污警報拉響'),
                cap(P('b-tissue'), '過敏日常 — 堆成小山的衛生紙'),
                cap(P('b-room'), '暖木客廳剖面空間設定'),
                cap(P('b-end'), '結尾定格 — 安心深呼吸的居家空間'),
            ],
        },

        // 03 AI 角色定裝與一致性控制
        { type: 'chapter', no: '03', en: 'Character Consistency', zh: 'AI 角色三視圖與定裝設定' },
        {
            type: 'text', layout: 'split', title: '先建好角色與場景庫，再開機生成',
            zh: '跨鏡頭的 AI 廣告最考驗角色一致性。我們為兩支片的主角群——居家男子、媽媽、過敏女兒與新聞主播——建立完整正側視角與穿搭基準表，確保每個切鏡表情自然、服裝與光影完全連戲。',
            en: 'Multi-shot AI filmmaking hinges on continuity. Dedicated turnaround sheets for every cast member locked faces, outfits, and lighting before a single video shot was generated.',
        },
        { type: 'media', size: 'full', src: P('char-man'), aspect: '16/9', caption: 'Film A 主角 — 三視角穿搭基準表' },
        {
            type: 'gallery', cols: 3, aspect: '3/4',
            items: [
                cap(P('char-mom'), 'Film B — 媽媽角色設定'),
                cap(P('char-girl'), 'Film B — 女兒角色設定'),
                cap(P('char-anchor'), 'Film B — 新聞主播角色設定'),
            ],
        },

        {
            type: 'statement',
            zh: '濾淨率 98%，<br>為家戴上看不見的<em>防護罩</em>。',
            en: '98% filtration — keeping clean air in and city smog out.',
        },
    ],

    credits: [
        { group: 'Client', people: [['', '特力屋 TLW']] },
        { group: 'AI Production — nonxo studio', people: [['AI Video / Direction / Compositing', 'Studio Nonxo']] },
    ],

    next: { title: 'Clove Oripa', href: './case.html?p=clove', accent: '#F5B82E' },

    css: `.case-tlw .case-hero-media::after { background: linear-gradient(to bottom, rgba(0,0,0,.45) 0%, rgba(0,0,0,.05) 40%, rgba(0,0,0,.72) 100%); }`,
});
})();
