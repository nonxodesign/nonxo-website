/* =========================================================
   案例：杉與橙 cycitrus《甘藍保寶益生菌》— 品牌形象動畫
   網址：case.html?p=cycitrus
   素材來源：K:\01_Case\Case_2024\1112_寶衛益生菌
     正片 = AE\render\Bcopy\0324__甘藍保寶_動畫_Final_2.mp4（43 秒 16:9）
     直式 = AE\render\0326__Reels\0407_new music\甘藍保寶_Animatics__Reels-v1-texture-短版 9-16 v4.mp4（25 秒 9:16）
     行銷圖檔 / 角色動態 = AI\角色V1\行銷素材\
     手繪分鏡 / 動態分鏡 = 分鏡\v4\ & 分鏡\甘藍保寶_Animatics__v10_.mp4
   ========================================================= */
(function () {
const I = './img/works/2025/eycitrus/';
const P = (n) => I + `ey-${n}.webp`;
const V = (n) => ({ src: I + `ey-${n}.mp4`, poster: I + `ey-${n}-poster.webp` });
const cap = (src, caption) => ({ src, caption });

NONXO_CASE({
    id: 'cycitrus',
    pageTitle: 'Cycitrus — 甘藍保寶益生菌動畫',
    year: '2025',

    theme: {
        accent: '#1E9B6C',          // 主色：杉與橙品牌與益生元的翠綠（白底加深提高可讀性）
        heroBg: '#121815',
        page: { bg: '#ffffff', text: '#18181b', border: 'rgba(0,0,0,.11)', secondary: '#5c6066' },
    },

    hero: {
        style: 'full',
        media: V('hero'),
        topLeft: '/// CASE_STUDY — 2D ANIMATION',
        topRight: 'Taipei, TW — 2025',
        kicker: '/// 杉與橙 cycitrus × 甘藍保寶益生菌',
        title: ['Probiotics', '<em>Battle</em>'],
        sub: '杉與橙《甘藍保寶益生菌》— 腸道保衛戰品牌動畫',
    },

    film: {
        src: I + 'ey-film.mp4',
        poster: P('film-poster'),
        label: 'Full Animation',
        meta: '杉與橙 甘藍保寶益生菌 — 0:43',
    },

    meta: [
        ['Client', '杉與橙<br>cycitrus'],
        ['Agency', '滾水影事工作室<br>Boilfilms'],
        ['Services', '2D Animation / Motion Design<br>Animatics / Compositing'],
        ['Format', '43" Main / 25" 16:9 &amp; 9:16 Reels'],
        ['Year', '2025'],
    ],

    blocks: [
        {
            type: 'statement',
            zh: '把艱澀的菌種名詞，<br>變成一場療癒的<em>腸道保衛戰</em>。',
            en: 'Turning probiotics, prebiotics, and synbiotics into a playful battle for gut peace.',
        },
        {
            type: 'text', layout: 'split', title: '設計理念',
            zh: [
                '對多數家長與消費者而言，「益生菌（Probiotics）」、「益生元（Prebiotics）」與「合生元（Synbiotics）」往往是容易混淆的營養名詞。杉與橙《甘藍保寶益生菌》主打 3 歲至全年齡皆可安心補充，並嚴選台灣在地高麗菜製成益生元、搭配百香果調味；如何讓大人小孩都能一眼看懂「益生菌與益生元的協同關係」，成為這支動畫的核心命題。',
                '我們以「腸道的戰場」為創意出發點，將三個英文詞彙轉化為朗朗上口的諧音角色——「波擺阿提」、「皮擺阿提」與「新擺阿提」。視覺上直接從產品外盒的圓潤幾何圖騰延伸，保留半透明疊色的溫暖印刷質感，再搭配節奏明快的行軍踏步與合體變身動態，把機能知識轉譯成一場輕快、有趣又療癒的小小戰役。',
            ],
            en: [
                'Probiotics, prebiotics, and synbiotics are easily mixed up by everyday families. Crafted for kids aged 3+ and the whole household with locally sourced Taiwanese cabbage prebiotics and passionfruit flavour, Cycitrus needed an animation that made the synergy between good bacteria and their fuel instantly clear.',
                'Built around the concept of a microscopic battlefield, we translated the three terms into rhyming characters — Pro-biotics, Pre-biotics, and Syn-biotics. Extending the rounded geometric motifs from the packaging with warm translucent overlays and rhythmic marching motion, nutrition science becomes a joyful, memorable story.',
            ],
        },

        { type: 'film' },

        // 01 角色設定
        { type: 'chapter', no: '01', en: 'Character System', zh: '角色設定與動態循環' },
        {
            type: 'text', layout: 'split', title: '從包裝符號長出來的軍隊',
            zh: '三個好菌角色皆呼應包裝主色——暖橘、翠綠與合體後的綠黃交融，並以柔和的疊色層次取代生硬邊線，讓扁平向量在運動時保有彈性與手感；相對地，壞菌則以低飽和炭灰與監視器黑白濾鏡呈現，一秒拉開正反派的視覺陣營。',
            en: 'Each character grows directly out of the packaging palette — warm citrus orange, fresh cabbage green, and their blended synbiotic form — using soft translucent overlaps for warmth. Bad bacteria shift into monochrome surveillance grey, creating instant contrast.',
        },
        {
            type: 'feature',
            en: 'Pro / Pre / Syn',
            title: '三大主角 × 角色循環動態',
            zh: '透過反覆出現的踏步節奏與「波・擺・阿・提／皮・擺・阿・提」口號，讓角色個性與成分功能自然綁定，並同步輸出為社群行銷素材。',
            list: [
                ['波擺阿提 Probiotics', '暖橘頭盔好菌士兵 — 守護消化道的主力軍隊'],
                ['皮擺阿提 Prebiotics', '翠綠高麗菜補給兵 — 為益生菌送上專屬能量'],
                ['新擺阿提 Synbiotics', '綠黃合體強化型態 — 彈飛壞菌、插旗扎營駐守'],
                ['壞菌 Bad Bacteria', '炭灰監視器搗蛋菌 — 蠢蠢欲動、伺機製造混亂'],
            ],
            media: [
                { ...V('pro-loop'), aspect: '1/1', caption: '波擺阿提 Probiotics — Walk Cycle' },
                { ...V('pre-loop'), aspect: '1/1', caption: '皮擺阿提 Prebiotics — Motion Loop' },
            ],
        },
        {
            type: 'gallery', cols: 2, aspect: '16/9',
            items: [
                cap(P('march-1'), '波擺阿提 — 好菌軍隊整齊行軍'),
                cap(P('march-2'), '皮擺阿提 — 益生元補給兵進場'),
            ],
        },

        // 02 劇情節奏（捲動敘事）
        { type: 'chapter', no: '02', en: 'Story in Motion', zh: '五段式動畫敘事' },
        {
            type: 'story', aspect: '16/9',
            steps: [
                {
                    label: 'SCENE 01 / ZOOM IN', title: '從餐桌潛入消化道', media: V('m-open'),
                    zh: '以明亮的城市街景開場，鏡頭一氣呵成穿過窗戶、掠過一家三口的溫馨餐桌，快速縮放潛入小朋友肚子裡忙碌的小世界。',
                    en: 'Opening on a sunlit city, the camera dives straight through the restaurant window past a family dinner and zooms into the busy world inside a child’s tummy.',
                },
                {
                    label: 'SCENE 02 / ALERT', title: '監視器裡的壞菌危機', media: V('m-virus'),
                    zh: '色調驟轉為黑白監視器畫面，蠢蠢欲動的壞菌擠到鏡頭前張望，用反差強烈的視覺節奏點出危機。',
                    en: 'The grade drops to monochrome CCTV as mischievous bad bacteria crowd the lens, setting up the conflict in seconds.',
                },
                {
                    label: 'SCENE 03 / PROBIOTICS', title: '波擺阿提，整裝出發', media: V('m-pro'),
                    zh: '伴隨「波・擺・阿・提！」的整齊口號與步伐，橘黃色益生菌大軍斜向湧入畫面，將視覺能量一口氣拉回明亮。',
                    en: 'Chanting their rhythmic march, the orange Probiotics army sweeps across the frame and restores brightness.',
                },
                {
                    label: 'SCENE 04 / PREBIOTICS', title: '皮擺阿提，補給支援', media: V('m-pre'),
                    zh: '翠綠色的益生元補給兵緊接著踏步進場，輕巧躍起、跳上益生菌掌心，準備交付專屬能量。',
                    en: 'Mint-green Prebiotics march in right behind, leaping lightly onto a Probiotic’s hand to deliver their boost.',
                },
                {
                    label: 'SCENE 05 / SYNBIOTICS', title: '合體變身，扎營駐守', media: V('m-syn'),
                    zh: '益生菌一口吞下益生元，瞬間膨脹變身為綠黃交融的「新擺阿提」，一舉彈開壞菌並在消化道插旗扎營，維持秩序。',
                    en: 'One gulp transforms them into the larger green-and-orange Synbiotic, bouncing bad bacteria away and planting flags to guard the gut.',
                },
            ],
        },
        {
            type: 'gallery', cols: 2, aspect: '16/9',
            items: [
                cap(P('eaten'), '益生元躍上掌心，為益生菌補充能量'),
                cap(P('henshin'), '合體膨脹變身 — Synbiotics 合生元'),
            ],
        },
        { type: 'media', size: 'full', src: P('camp'), aspect: '16/9', caption: '插旗扎營駐守，維持消化道秩序' },

        // 03 世界觀與包裝轉譯
        { type: 'chapter', no: '03', en: 'World & Packaging', zh: '場景美術與包裝轉譯' },
        {
            type: 'text', layout: 'split', title: '色塊與線條交織的童趣日常',
            zh: '開場的城市與餐廳採用「向量色塊搭配輕巧線條」的插畫風格，以暖黃、橘紅、草綠與天藍營造溫馨親切的家庭氣息。故事尾聲則讓外盒上的百香果、高麗菜與小鳥圖騰在白色空間裡輕盈浮現，自然帶出「100 億專利菌與母乳聯菌配方」、「在地高麗菜製成益生元」與「無麩質、無玉米澱粉」等產品特色。',
            en: 'The opening city and family dining room pair playful vector colour blocks with clean linework in warm yellow, citrus orange, grass green, and sky blue. For the finale, motifs from the packaging float into view, weaving key product benefits naturally into the closing sequence.',
        },
        { type: 'media', size: 'full', src: P('city'), aspect: '16/9', caption: 'Opening — 城市與餐廳街景設定' },
        {
            type: 'gallery', cols: 2, aspect: '16/9',
            items: [
                cap(P('rest-1'), '開場：一家三口的溫馨餐桌'),
                cap(P('rest-2'), '尾聲：小朋友開心補充，全家鼓掌'),
            ],
        },
        {
            type: 'gallery', cols: 3, aspect: '16/9',
            items: [
                cap(P('end-1'), '包裝圖騰展開 — 甘藍保寶益生菌'),
                cap(P('end-2'), '100 億專利菌與母乳聯菌配方'),
                cap(P('end-3'), '在地高麗菜製成益生元'),
            ],
        },
        { type: 'media', size: 'full', src: P('end-4'), aspect: '16/9', caption: '好菌進駐・健康和平 — 產品盒收尾畫面' },

        // 04 直式短影音與製作過程
        { type: 'chapter', no: '04', en: 'Reels & Process', zh: '直式短影音與製作流程' },
        {
            type: 'feature', flip: true,
            en: '9:16 Vertical Cut',
            title: '為社群重構的直式節奏',
            zh: '除了 43 秒橫式完整版，專案同步製作 25 秒 16:9 短版與 9:16 直式 Reels。直式版本重新編排角色行軍動線與資訊字卡位置，並設計鋁箔條包垂直落下的轉場橋段，讓手機滿版觀看同樣流暢俐落。',
            list: [
                ['Main Film', '43" — 16:9 完整品牌動畫'],
                ['Short Cut', '25" — 16:9 精簡廣告版'],
                ['Social Reels', '25" — 9:16 直式社群重構版'],
                ['Marketing Assets', '角色循環動態與多張平面主視覺素材'],
            ],
            media: [{ ...V('reels'), aspect: '9/16', caption: '9:16 Reels — 25" Vertical Cut' }],
        },
        {
            type: 'text', layout: 'split', title: '從手繪分鏡到動態測試',
            zh: '在正式進入角色綁定與完稿前，我們先以手繪分鏡（Storyboard）與動態分鏡（Animatics）反覆校準口號節拍、鏡頭推進速度與音效落點，讓每個轉場與角色互動都能精準踩在配樂拍點上。',
            en: 'Before rigging and final animation, hand-drawn storyboards and timed animatics locked every chant beat, camera zoom, and comedic pause directly to the score.',
        },
        { type: 'media', size: 'inset', ...V('animatic'), aspect: '16/9', caption: 'Animatics — 動態分鏡與節奏校準' },
        {
            type: 'gallery', cols: 4, aspect: '10/14',
            items: [
                cap(P('sb-1'), 'Storyboard 01'),
                cap(P('sb-2'), 'Storyboard 02'),
                cap(P('sb-3'), 'Storyboard 03'),
                cap(P('sb-4'), 'Storyboard 04'),
            ],
        },

        {
            type: 'statement',
            zh: '好菌進駐，健康和平。<br>一起找到<em>恢復的力量</em>。',
            en: 'Good bacteria in, gut at peace — finding the strength to recover together.',
        },
    ],

    credits: [
        { group: 'Client', people: [['', '杉與橙 cycitrus']] },
        { group: 'Creative & Production', people: [['Production', '滾水影事工作室 Boilfilms'], ['Director / Creative', '劉邦耀 Bangyao Liu']] },
        { group: 'Character & Storyboard', people: [['Character & Storyboard Concept', '劉邦耀'], ['Storyboard Artist', '陳和謙'], ['Character & Scene Illustration', 'HSIAN（hsiany.art）']] },
        { group: 'Animation — nonxo studio', people: [['2D Animation & Motion', 'Studio Nonxo']] },
    ],

    next: { title: "Moore's Law", href: './case.html?p=ase40', accent: '#0E9A94' },

    // 白底動畫畫面在 Hero 頂部與底部加上柔暗漸層，確保標題與頂部資訊清楚可讀；所有媒體容器統一純白底
    css: `.case-cycitrus .case-hero-media::after { background: linear-gradient(to bottom, rgba(12,18,15,.52) 0%, rgba(12,18,15,.08) 38%, rgba(12,18,15,.72) 100%); } .case-cycitrus .cm { background: #ffffff; }`,
});
})();
