/* =========================================================
   案例：The New Digital Era 洞察行銷世代 — HAHOW 好學校
   網址：case.html?p=hahow
   圖片來源：Behance 匯出（163481465），依 Behance 圖片順序編排
   ========================================================= */
(function () {
const I = './img/works/2023/hahow/';
const V = (n) => ({ src: I + `hh-${n}.mp4`, poster: I + `hh-${n}-poster.webp` });
const P = (n) => I + `hh-${n}.webp`;

NONXO_CASE({
    id: 'hahow',
    pageTitle: 'The New Digital Era — 洞察行銷世代',
    year: '2023',

    theme: {
        accent: '#6366FF',          // 主色：主視覺的電光藍紫
        heroBg: '#17171a',
        page: { bg: '#ffffff', text: '#141414', border: 'rgba(0,0,0,.12)', secondary: '#5f6068' },   // 白底（HC 2026-12-13）
    },

    hero: {
        style: 'full',
        media: V('hero'),
        topLeft: '/// CASE_STUDY — COURSE FILM',
        topRight: 'Taipei, TW — 2023',
        kicker: '/// HAHOW 好學校 × SoWork',
        title: ['The New', 'Digital <em>Era</em>'],
        sub: '洞察行銷世代 — 課程募資動畫',
    },

    film: {
        vimeo: '798216499',
        h: '68b47367c8',
        label: 'Course Film',
        meta: 'HAHOW — The New Digital Era 2:22',
        poster: P('film-poster'),
    },

    meta: [
        ['Client', 'HAHOW 好學校<br>SoWork 摘星社群'],
        ['Services', 'Creative & Direction<br>Animation & VFX<br>Graphic Design'],
        ['Year', '2023'],
        ['Behance', 'View on Behance', 'https://www.behance.net/gallery/163481465/The-New-Digital-Era-HAHOW'],
    ],

    blocks: [
        { type: 'media', size: 'full', src: P('01'), aspect: '1920/741' },
        { type: 'statement', zh: '洞 察 行 銷 <em>世 代</em>', en: 'Insights Into The New Digital Era' },
        {
            type: 'text', layout: 'split',
            zh: '我們與線上課程平台 HAHOW 好學校 & SoWork 摘星社群行銷顧問共同創作這支富有創意的課程募資動畫短片。',
            en: 'We worked with the online course platform Hahow & SoWork to create this creative and fun course fundraising film.',
        },
        { type: 'film' },
        {
            type: 'text', layout: 'split', title: 'Concept',
            zh: '在創作過程中，我們從創意發想、導演、動畫設計、後期合成到平面設計一手包辦，以實拍、動畫結合的方式，將創辦人 CJ Wang 身為廣告人創意、不受拘束、無俚頭風格完整呈現，再將艱澀的行銷數據內容轉化為簡易的視覺語言，以吸引觀者目光並精簡傳達老師的課程內容。',
            en: 'From creative idea, directing and motion design to compositing and graphics, we did it all. Live action and animation show CJ Wang’s creative, unrestrained, playful style as an advertiser, while difficult marketing data turns into simple visual language that catches the eye and makes the course easy to grasp.',
        },
        { type: 'media', size: 'inset', ...V('02'), aspect: '600/338' },
        { type: 'media', size: 'full', src: P('03'), aspect: '1200/224' },
        { type: 'media', size: 'inset', src: P('04'), aspect: '1400/1516' },

        // 01 GIFS
        { type: 'chapter', no: '01', en: 'GIFs', zh: '動態設計' },
        { type: 'gallery', cols: 2, items: [{ ...V('05'), aspect: '600/405' }, { ...V('06'), aspect: '600/338' }, { ...V('07'), aspect: '600/338' }, { ...V('08'), aspect: '600/338' }] },
        { type: 'media', size: 'inset', ...V('09'), aspect: '600/338' },
        { type: 'media', size: 'full', ...V('10'), aspect: '1400/261' },
        { type: 'media', size: 'inset', ...V('11'), aspect: '600/338' },
        { type: 'media', size: 'full', ...V('12'), aspect: '1400/391' },

        // 7 個章節（sticky：影片中每章的開場）
        { type: 'text', layout: 'center', zh: '課程的內容，全部都在這 <em>7 個章節</em>裡。', en: 'All of them are in these 7 chapters.' },
        {
            type: 'story', aspect: '16/9',
            steps: [
                { label: 'CHAPTER 01 / PRINCIPLE', title: '數據的定義原則', media: V('ch1'), zh: '把垃圾數據篩成有用資訊，再落實到行銷架構裡。', en: 'Filter noise into useful information, then build it into your marketing.' },
                { label: 'CHAPTER 02 / CASE', title: '數據賦能商業決策案例', media: V('ch2'), zh: '用實際案例，看數據如何轉換成行動洞察。', en: 'Real cases of data turned into actionable insight.' },
                { label: 'CHAPTER 03 / BUSINESS', title: '生意來源的數據', media: V('ch3'), zh: '從生意的起點出發，找出正確的目標受眾。', en: 'Start from where business comes from — and find the right audience.' },
                { label: 'CHAPTER 04 / INSIGHT', title: '顧客洞察', media: V('ch4'), zh: '用人物誌讀懂顧客，找到品牌切入點。', en: 'Personas that reveal the customer and the brand’s way in.' },
                { label: 'CHAPTER 05 / COMPETITORS', title: '競爭者洞察', media: V('ch5'), zh: '360° 剖析競爭品牌，鞭策顧客走向你。', en: 'A 360° view of competitors that turns customers your way.' },
                { label: 'CHAPTER 06 / INSPIRATION', title: '內容靈感數據', media: V('ch6'), zh: '零成本的創意來源，讓數據成為內容靈感。', en: 'Zero-cost creative sources: data as content inspiration.' },
                { label: 'CHAPTER 07 / KPI', title: '成功指標定義 & 儀表板', media: V('ch7'), zh: '定義 KPI，讓內容更上層樓。', en: 'Define the KPIs that take content further.' },
            ],
        },
        { type: 'media', size: 'full', ...V('13'), aspect: '1400/391' },
        { type: 'media', size: 'full', ...V('14'), aspect: '1400/533' },
        { type: 'gallery', cols: 2, aspect: '600/338', items: [V('15'), V('16'), V('17'), V('18')] },

        // 02 GRAPHICS
        { type: 'chapter', no: '02', en: 'Graphics', zh: '平面設計' },
        { type: 'media', size: 'full', src: P('19'), aspect: '1200/639' },
        { type: 'media', size: 'full', src: P('20'), aspect: '1400/499' },
        { type: 'media', size: 'full', src: P('21'), aspect: '1400/861' },
        { type: 'media', size: 'full', src: P('22'), aspect: '1200/596' },

        // 03 PROCESS
        { type: 'chapter', no: '03', en: 'Process', zh: '製作過程' },
        { type: 'gallery', cols: 2, items: [{ src: P('23'), aspect: '1068/1004' }, { src: P('24'), aspect: '862/686' }] },
        { type: 'gallery', cols: 2, items: [{ ...V('25'), aspect: '400/449' }, { ...V('26'), aspect: '600/436' }] },
        { type: 'text', layout: 'right', zh: '老師手中的「數據腦」，傳達每個人都能用數據思考。', en: 'The “data brain” held by the teacher says that everyone can think with data.' },
        { type: 'media', size: 'inset', ...V('27'), aspect: '400/229' },
        { type: 'gallery', cols: 2, items: [{ src: P('28'), aspect: '1400/788' }, { ...V('29'), aspect: '600/421' }] },
        { type: 'media', size: 'inset', ...V('30'), aspect: '600/247' },
        { type: 'media', size: 'full', src: P('31'), aspect: '1400/1068' },
    ],

    credits: [
        { group: 'Client', people: [['', 'Hahow.in'], ['Content Development', 'Alice Hsieh'], ['Content Planning', 'Ting Chen'], ['Project Management', 'Moven']] },
        { group: 'Film', people: [['Director', 'Heqian Chen'], ['DOP', 'Larry Lee'], ['1st AC', '陳星豪'], ['Sound', 'Sherwin, Xinyu Xu']] },
        { group: 'Animation — nonxo studio', people: [['Animation & Visual Design', 'Studio Nonxo']] },
    ],

    next: { title: 'The Post‧90s Generation', href: './case.html?p=post90s', accent: '#FD6714' },
});
})();
