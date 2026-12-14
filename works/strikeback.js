/* =========================================================
   案例：Strike Back《奪還》— 2026 中信兄弟形象短片 AI 視覺特效
   網址：case.html?p=strikeback
   圖片來源：Behance 匯出（247547429），依 Behance 圖片順序編排
   ========================================================= */
(function () {
const I = './img/works/2026/strikeback/';
const V = (n) => ({ src: I + `sb-${n}.mp4`, poster: I + `sb-${n}-poster.webp` });
const P = (n) => I + `sb-${n}.webp`;

NONXO_CASE({
    id: 'strikeback',
    pageTitle: 'Strike Back《奪還》— CTBC Brothers 2026',
    year: '2026',

    theme: {
        accent: '#FFC72C',          // 主色：中信兄弟的黃
        heroBg: '#000000',
        page: { bg: '#14110e', text: '#f3ede4', border: 'rgba(255,255,255,.12)', secondary: '#a59c90' },   // 熔岩燒過的炭黑
    },

    hero: {
        style: 'full',
        media: V('hero'),
        topLeft: '/// CASE_STUDY — AI VFX',
        topRight: 'Taichung, TW — 2026',
        kicker: '/// CTBC Brothers 2026 Image Film',
        title: ['Strike', '<em>Back</em>'],
        sub: '《奪還》— 2026 中信兄弟形象短片',
    },

    film: {
        vimeo: '1191417193',
        label: 'Image Film',
        meta: 'CTBC Brothers 2026 — Strike Back 1:30',
        poster: P('film-poster'),
    },

    meta: [
        ['Client', '中信兄弟<br>CTBC Brothers'],
        ['Services', 'AI VFX<br>Compositing<br>Post-production'],
        ['Year', '2026'],
        ['Behance', 'View on Behance', 'https://www.behance.net/gallery/247547429/Strike-Back-AI-VFX-for-CTBC-Brothers-2026'],
    ],

    blocks: [
        { type: 'media', size: 'full', ...V('01'), aspect: '1400/600' },
        {
            type: 'text', layout: 'split', title: '當頂尖 AI 特效遇上中信兄弟',
            zh: '這次，我們將最前沿的 AI 視覺特效，注入台灣職棒的殿堂級球隊——中信兄弟的靈魂之中。這部全新形象片不僅僅只是一場劃時代的影像革命，更是對極致速度與爆發力的最高致敬。全片以「奪還」為核心信念，將球員在綠幕前揮灑的真實汗水與肌肉律動，與磅礴的 AI 動態特效完美交織，打破現實的物理邊際，將挑戰巔峰、重返榮耀的艱鉅之路化為具象的視覺衝擊。',
            en: 'We brought the future of AI VFX to the heart of the CTBC Brothers. Under the theme “Strike Back”, the real grit of the players on green screen meets explosive AI effects — breaking the limits of reality and turning the hard road back to glory into pure visual impact.',
        },
        { type: 'film' },
        { type: 'gallery', cols: 2, aspect: '600/337', items: [V('02'), V('03')] },
        { type: 'gallery', cols: 3, aspect: '600/337', tight: true, items: [V('04'), V('05'), V('06')] },
        { type: 'media', size: 'inset', ...V('07'), aspect: '600/337' },
        { type: 'media', size: 'full', ...V('08'), aspect: '1400/594' },
        { type: 'gallery', cols: 2, aspect: '600/338', items: [{ ...V('09'), caption: 'Final Comp' }, { ...V('10'), caption: 'Final Comp' }] },
        { type: 'statement', zh: '每一球的揮擊、每一次的奔跑，<br>都是無數訓練與<em>意志</em>的結晶。', en: 'Every swing, every sprint — forged by training and willpower.' },
        {
            type: 'text', layout: 'center',
            zh: '如同中信兄弟多年來凝聚的團隊精神，讓這股由數據與創意交織而成的熱血，<br>在萬人歡呼的球場中，為球迷獻上棒球運動中最純粹的力量美學與感官震撼！',
            en: 'Like the Brothers’ team spirit, a fusion of data and heart brings the ultimate power aesthetics to the fans.',
        },
        { type: 'media', size: 'full', ...V('11'), aspect: '1400/788' },

        // 01 幕後
        { type: 'chapter', no: '01', en: 'Behind the Scene', zh: '幕後' },
        {
            type: 'text', layout: 'split',
            zh: '儘管 AI 具備建構震撼場景與視覺的能力，但現實上，並不是單純把人物去背後與生成的畫面合成那麼簡單。為了讓生成的視覺能精準契合腳本與鏡頭，我們經歷了無數次的迭代與模型調適。<br><br>更關鍵的挑戰在於解決 AI 產出中常見的動作異常與臉部、肢體形變等技術瑕疵，這些都需透過專業的後期修補與逐幀校正，確保每一格畫面都能展現球員最完美的張力。',
            en: 'AI can build stunning worlds, but the work goes far beyond cutting out players and compositing them. Matching the visuals to script and camera took endless iterations and model tuning — and the hardest part was fixing typical AI flaws, from unnatural motion to distorted faces and limbs, through frame-by-frame post-production.',
        },
        { type: 'gallery', cols: 2, aspect: '600/337', items: [V('12'), V('13')] },

        // 02 Workflow
        { type: 'chapter', no: '02', en: 'Workflow', zh: '製作流程' },
        { type: 'text', layout: 'split', zh: '雖然有 AI 的幫忙，但要讓它聽話並做出「熱血感」其實很不簡單。我們把整個製作過程拆解成這幾個步驟：', en: 'AI helped, but guiding it to the right direction — with the right intensity — was far from simple. Here is how we broke the production down.' },
        { type: 'text', layout: 'split', title: '01. 抓出視覺風格', zh: '先使用 AI 不設限地測試出多組最具有視覺張力與故事的風格圖，不斷迭代後，才定下影片最終的場景風格（圖右）。後續製作都按照這張圖的設定延伸，實際拍攝時球員身上的光影跟背景色調都能保持一致。', en: 'Finding the Vibe — we explored many style frames with AI, then locked the final scene style (right). Everything after followed it, keeping lighting and palette consistent on set.' },
        { type: 'gallery', cols: 2, items: [{ src: P('14'), aspect: '2400/1290' }, { src: P('15'), aspect: '1400/788' }] },
        { type: 'text', layout: 'split', title: '02. 規劃各種鏡頭角度', zh: '有了整體世界觀，我們利用 AI 延伸出不同遠近、不同角度的草圖，在實拍前就先看到大約的構圖；提案時也能讓客戶更清楚最終成品的樣貌，減少了很多溝通成本。', en: 'Planning the Shots — AI sketches at different distances and angles previewed the compositions before the shoot and made the pitch clearer for the client.' },
        { type: 'media', size: 'full', src: P('16'), aspect: '1200/444' },
        { type: 'text', layout: 'split', title: '03. 照著角度進棚實拍', zh: '有了前面的參考，我們在現場就能更精準地抓到光影位置，也讓球員們更快速且精準地了解自己該做什麼演出。', en: 'Action! On Green Screen — with those references, lighting could be placed precisely, and the players knew exactly what to perform.' },
        { type: 'media', size: 'full', src: P('17'), aspect: '1200/462' },
        { type: 'text', layout: 'split', title: '04. 生成與合成動態影片', zh: '我們將背景圖片餵給 AI，讓它根據實拍的球員素材生成出震撼的視覺影片。不論龍捲風、電閃雷鳴還是山崩地裂，都是在這個階段由 AI 運算出來，並以特效的方式把球員合成進去。', en: 'AI World-Building & Compositing — tornadoes, lightning storms and collapsing mountains were generated here, then composited with the live-action players.' },
        { type: 'gallery', cols: 3, aspect: '16/9', items: [P('18'), P('19'), V('07')] },
        { type: 'gallery', cols: 3, aspect: '16/9', tight: true, items: [P('21'), P('22'), V('23')] },
        { type: 'gallery', cols: 3, aspect: '16/9', tight: true, items: [P('24'), P('25'), V('06')] },
        { type: 'text', layout: 'split', title: '05. 沒完沒了的重複測試', zh: '這是最花時間的地方！AI 生出來的背景不一定每次都完美，必須重複「生成背景」跟「合成球員」，來回調整直到背景的光影跟球員的動作達到完美。', en: 'The Back-and-Forth — the most time-consuming part: generate, composite, review, repeat, until light and motion matched perfectly.' },
        { type: 'text', layout: 'split', title: '06. 最終的後製處理', zh: '儘管 AI 加速了工作流程，但許多細節瑕疵沒辦法靠重複生成解決，例如臉部、背景的瑕疵或光影上的不和諧，最終還是要回到 AE 裡進行調整。', en: 'Final Touches in After Effects — faces, background flaws and lighting mismatches were refined by hand.' },
        { type: 'media', size: 'full', src: P('27'), aspect: '1200/650' },

        // 03 球場側拍
        { type: 'chapter', no: '03', en: 'Live Playback at the Stadium', zh: '球場側拍' },
        { type: 'media', size: 'full', ...V('28'), aspect: '1200/675' },
        { type: 'media', size: 'full', ...V('29'), aspect: '1400/400' },
    ],

    credits: [
        { group: 'Client', people: [['', '中信兄弟 CTBC Brothers']] },
        { group: 'Production', people: [['Director', '林宏叡'], ['Assistant Director', '李佳穎'], ['Project', '林奕伸'], ['Producer', '林育為'], ['Production Assistant', '劉彥宏'], ['DOP', '莊竣瑋'], ['Camera Assistants', '馬崇智 邱翊凱 傅㨗'], ['Gaffer', '陳陽'], ['Lighting Crew', '歐志軍 陳煒傑 鐘于倫 孫泰龍'], ['Editor', '吳秉樺'], ['Colorist', '李芷璇'], ['Music & Mix', 'Eddy'], ['BTS', '林育為']] },
        { group: 'AD / VFX — nonxo studio', people: [['AI VFX & Compositing', 'Studio Nonxo']] },
    ],

    next: { title: '八宝山 Opening', href: './case.html?p=babaoshan', accent: '#FF2E4D' },
});
})();
