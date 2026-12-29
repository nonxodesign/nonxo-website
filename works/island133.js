/* =========================================================
   案例：ISLAND 133《無目的地找目的地》— 挪威攝影展沉浸投影
   網址：case.html?p=island133
   素材來源：K:\01_Case\Case_2023\1121__island133
   ========================================================= */
(function () {
const I = './img/works/2023/island133/';
const P = (n) => I + `is-${n}.webp`;
const V = (n) => ({ src: I + `is-${n}.mp4`, poster: I + `is-${n}-poster.webp` });
const cap = (src, caption) => ({ src, caption });

NONXO_CASE({
    id: 'island133',
    pageTitle: 'ISLAND 133 — 無目的地找目的地 挪威攝影展',
    year: '2023',

    theme: {
        accent: '#2CE0B8',          // 主色：北歐極光的冷冽碧綠
        heroBg: '#030608',
        page: { bg: '#060a0d', text: '#e8eef0', border: 'rgba(255,255,255,.12)', secondary: '#83939a' },
    },

    hero: {
        style: 'full',
        media: V('hero'),
        topLeft: '/// CASE_STUDY — EXHIBITION',
        topRight: 'Taipei, TW — 2023',
        kicker: '/// ISLAND 133 × 挪威攝影展',
        title: ['Aimless', '<em>Journey</em>'],
        sub: 'ISLAND 133《無目的地找目的地》— 挪威攝影展沉浸投影影像',
    },

    meta: [
        ['Venue', 'ISLAND 133<br>松山文創園區'],
        ['Services', 'Exhibition Projection<br>2.5D Motion / Atmospheric VFX'],
        ['Format', '3:58 Atmospheric Loop'],
        ['Year', '2023'],
    ],

    blocks: [
        {
            type: 'statement',
            zh: '在台北的暗室裡，<br>打開一扇望向<em>挪威峽灣與極光</em>的窗。',
            en: 'Opening a quiet window onto Norwegian fjords, drifting mist, and the northern lights.',
        },
        {
            type: 'text', layout: 'split', title: '設計理念',
            zh: [
                '於松山文創園區 ISLAND 133 展出的《無目的地找目的地》挪威攝影展，試圖在城市喧囂之中闢出一處讓思緒放慢的北歐場域。我們為展場空間打造長達近 4 分鐘的沉浸式投影影像，將靜態的挪威峽灣攝影、星空、極光與海霧，轉化為緩慢呼吸的動態風景。',
                '設計刻意放輕節奏、避免過度戲劇化的剪輯：透過 2.5D 分層景深、緩慢流轉的極光光帶、細微浮動的霧氣粒子與 16mm 底片燒灼質感，讓觀者走進展間便自然沉浸在靜謐、無邊際的北國時間感裡。',
            ],
            en: [
                'Presented at ISLAND 133 in Songshan Cultural and Creative Park, the Norway photography exhibition “Finding a Destination Without One” invited visitors to slow down inside an atmospheric Nordic room.',
                'We crafted a nearly four-minute ambient projection by bringing still fjord photography, starfields, and northern lights to life through subtle 2.5D parallax, drifting fog layers, and soft 16mm film texture.',
            ],
        },

        // 01 展場空間與動態光影
        { type: 'chapter', no: '01', en: 'Atmosphere', zh: '極光、峽灣與空間投影' },
        {
            type: 'story', aspect: '16/9',
            steps: [
                {
                    label: 'ACT 01 / FJORD', title: '峽灣與海霧', media: V('s1'),
                    zh: '以靜謐深藍的挪威峽灣為起點，透過分層視差與緩慢漂移的霧氣，讓靜態攝影長出遼闊的空間深度。',
                    en: 'Layered fjord plates and slow-moving mist transform still landscape photography into a living horizon.',
                },
                {
                    label: 'ACT 02 / AURORA', title: '流動極光', media: V('s2'),
                    zh: '碧綠與幽藍交織的極光在夜空中緩緩舒展，配合細緻星塵微粒，營造彷彿置身北極圈夜幕下的沉浸包覆感。',
                    en: 'Ribbons of teal and indigo aurora drift gently across the dark sky above a field of stars.',
                },
                {
                    label: 'ACT 03 / DRIFT', title: '無目的地漂流', media: V('s3'),
                    zh: '結合 16mm 底片質感與光暈過渡，將旅程中捕捉的片刻記憶串聯成一段沒有起點也沒有終點的循環影像。',
                    en: 'Subtle 16mm film burns and light drifts stitch travel memories into a seamless meditative loop.',
                },
            ],
        },
        { type: 'media', size: 'full', ...V('space'), aspect: '16/9', caption: '展間空間投影氛圍預覽' },

        // 02 影像分層與視覺素材
        { type: 'chapter', no: '02', en: 'Visual Layers', zh: '分層繪景與空間設定' },
        {
            type: 'gallery', cols: 2, aspect: '16/9',
            items: [
                cap(P('fjord'), '峽灣 2.5D 分層繪景素材'),
                cap(P('aurora'), '極光光影層疊測試'),
                cap(P('img4'), '展場視覺配置參考 01'),
                cap(P('img5'), '展場視覺配置參考 02'),
            ],
        },

        {
            type: 'statement',
            zh: '沒有目的地，<br>每一刻風景都是<em>目的地</em>。',
            en: 'Without a destination, every quiet moment becomes one.',
        },
    ],

    credits: [
        { group: 'Venue', people: [['', 'ISLAND 133 — 松山文創園區']] },
        { group: 'Projection — nonxo studio', people: [['Motion Design & Compositing', 'Studio Nonxo']] },
    ],

    next: { title: 'Lukang Peace Walk', href: './case.html?p=lukang', accent: '#E85D2A' },
});
})();
