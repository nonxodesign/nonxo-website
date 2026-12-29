/* =========================================================
   案例：嘉義文學館《自己的房間，時代的風景》— 張李德和特展投影動畫
   網址：case.html?p=chiayi
   素材來源：
     投影檔 = E:\Case\2025_case\0808_嘉義文學館\AE\export\0920_mpeg2\A3.mp4 & 0905_mpeg\B.mp4
     現場影片與側拍 = F:\Photos\A7CII\250928_嘉義文學館\film\export & 張李_側拍
   ========================================================= */
(function () {
const I = './img/works/2025/chiayi/';
const P = (n) => I + `cy-${n}.webp`;
const V = (n) => ({ src: I + `cy-${n}.mp4`, poster: I + `cy-${n}-poster.webp` });
const cap = (src, caption) => ({ src, caption });

NONXO_CASE({
    id: 'chiayi',
    pageTitle: 'A Room of Her Own — 嘉義文學館 張李德和特展',
    year: '2025',

    theme: {
        accent: '#FF4FA3',          // 主色：金屬光澤漸層中的洋紅粉（呼應荷花、戰火光浪與祝壽燈籠）
        heroBg: '#000000',
        page: { bg: '#070709', text: '#ededf0', border: 'rgba(255,255,255,.12)', secondary: '#8e9099' },
    },

    hero: {
        style: 'full',
        media: V('hero'),
        topLeft: '/// CASE_STUDY — PROJECTION',
        topRight: 'Chiayi, TW — 2025',
        kicker: '/// 嘉義文學館 東門町 1923 × 平凡製作 × CHOU YI 周依',
        title: ['A Room of', '<em>Her Own</em>'],
        sub: '《自己的房間，時代的風景》— 張李德和特展沉浸式投影動畫',
    },

    meta: [
        ['Organizer', '嘉義市政府文化局'],
        ['Curator', '平凡製作<br>Studio Ordinary'],
        ['Key Visual', 'CHOU YI 周依'],
        ['Services', 'Concept &amp; Script / Projection Design<br>2D Motion / Sound Design'],
        ['Venue', '嘉義文學館：東門町 1923<br>2025.09.09 — 11.02'],
    ],

    blocks: [
        {
            type: 'statement',
            zh: '走入<em>她的房間</em>，<br>看見跨越一甲子的時代風景。',
            en: 'Step into her room — six poems transformed into luminous landscapes across translucent gauze.',
        },
        {
            type: 'text', layout: 'split', title: '展覽背景與設計理念',
            zh: [
                '適逢嘉義建城 321 年，嘉義文學館（東門町 1923）推出《自己的房間，時代的風景：張李德和特展》。以「詩、書、畫」聞名的張李德和，是嘉義近代極具代表性的女性創作者；展覽透過她的詩作與史料，看見一位身處傳統體制中的女性，如何在自己的一方天地裡回應時代、實踐自我，進而折射出整個嘉義的現代化風貌。',
                '展覽主視覺由插畫藝術家周依 CHOU YI 操刀，以強烈鮮豔的金屬漸層色彩、自由線條與適度留白，揉合張李德和「琳瑯山閣」的蘭花、蝴蝶與日常閱讀彈琴意象，既前衛又古典。我們承襲這套鮮明語彙，跳脫傳統古詩展演常見的水墨留白框架，在東門町 1923 的百年木構暗室裡，設計出「主牆詩詞（投影 A）× 懸掛多層半透明紗幕（投影 B）」的雙層沉浸投影——當光影穿透層疊紗幕、伴隨廚房聲響、空襲轟鳴與山林鳥鳴流動於觀者四周，讀詩成為一場走進歷史現場的感官體驗。',
            ],
            en: [
                'Marking Chiayi’s 321st year, Chiayi Literature Museum (Dongmencho 1923) presented “A Room of Her Own, Landscapes of an Era”, a special exhibition on pioneering poet, calligrapher, and painter Chang Li Te-Ho — exploring how a woman within traditional structures responded to her era and shaped Chiayi’s cultural landscape.',
                'Building on Taiwanese illustrator CHOU YI’s bold key visual — vivid iridescent gradients, free linework, and motifs from Chang’s Linlang Pavilion — we crafted a dual-layer projection inside the historic timber room. Projection A anchors vertical poetry on the main wall while Projection B drifts across suspended translucent gauze curtains, turning six poems into a living spatial dialogue.',
            ],
        },

        // 01 展場實景與紗幕光影
        { type: 'chapter', no: '01', en: 'Exhibition Space', zh: '展場實景與多層紗幕投影' },
        {
            type: 'media', size: 'full', src: P('site-2'), aspect: '3/2',
            caption: '東門町 1923 投影展間 — 觀者席地而坐，沉浸於〈考察感想〉山海光影之中',
        },
        {
            type: 'gallery', cols: 2, aspect: '3/2',
            items: [
                cap(P('site-1'), '光影穿透層疊紗幕 — 〈古曆八月二日八秩與喜壽〉'),
                cap(P('site-3'), '前層藍綠光線與後方詩詞主牆交織出立體景深'),
            ],
        },
        {
            type: 'text', layout: 'split', title: '在百年木構裡，讓詩詞懸浮於空氣中',
            zh: '展場位於歷史建築「嘉義文學館：東門町 1923」，木造屋架下垂掛多片錯落的半透明紗幕。觀者脫鞋坐上地墊，前方的投影 B 隨氣流與紗質微微晃動，後方的投影 A 則沉穩映出直排詩句，讓平面動態在真實建築尺度中長出前後景深與呼吸感。',
            en: 'Inside the historic timber structure of Dongmencho 1923, staggered translucent gauze panels hang from the rafters. Seated on floor cushions, visitors watch atmospheric light shimmer across the front scrims while vertical poems anchor the back wall.',
        },
        {
            type: 'gallery', cols: 3, aspect: '16/9',
            items: [
                { ...V('live-3'), caption: 'LIVE 01 — 〈恭和阿翁見示瑤韻〉紗幕實拍' },
                { ...V('live-1'), caption: 'LIVE 02 — 〈考察感想〉紗幕實拍' },
                { ...V('live-2'), caption: 'LIVE 03 — 〈八秩與喜壽〉紗幕實拍' },
            ],
        },
        {
            type: 'gallery', cols: 2, aspect: '3/2',
            items: [
                cap(P('site-ext'), '主展區 — 嘉義文學館：東門町 1923（嘉義市東區公明路 236 號）'),
                cap(P('site-rig'), '木構屋頂下懸掛的多層半透明紗幕與雙投影機配置'),
                cap(P('site-5'), '雙層投影全景 — 紗幕與主牆同步交錯'),
                cap(P('site-4'), '透過木窗格望向暗室中的蘭花光影與觀者剪影'),
            ],
        },

        // 02 六首詩詞 × 雙層投影（HC：併成一段，橫向切換、上下交疊）
        { type: 'chapter', no: '02', en: 'Six Poems', zh: '六首詩・雙層投影' },
        {
            type: 'text', layout: 'split', title: '主牆讀詩，紗幕造境',
            zh: '兩軌 2 分 46 秒的影像以時間軸完全同步：投影 A 負責清晰的直排詩句與焦點構圖；投影 B 則刻意留黑並放大氛圍元素，投射於前方多層紗幕上，避免干擾文字閱讀，同時讓光影在空間中形成前後穿梭的包覆感。',
            en: 'Two synchronized 2:46 channels divide the visual work: Projection A holds the vertical typography and focal vignettes, while Projection B enlarges pure atmospheric motifs onto the translucent front scrims.',
        },
        {
            type: 'hmerge', aspect: '16/9', scale: [1.2, 1.5], blur: 5, step: 105,   // step：每首詩的捲動距離（vh）
            items: [
                {
                    label: 'POEM 01 / 1912', title: '〈恭和阿翁見示瑤韻〉',
                    zh: '「女紅中饋貴兼長，姑姒名傳烹飪香。願拜下風資切手，寸蔥方肉佐烝嘗。」——以主視覺延伸出光澤繽紛的碗盤、飄散蒸氣與切蔥節奏，在輕鬆爵士與廚房聲響中，勾勒文學與日常煙火氣交織的開場。',
                    en: 'Iridescent bowls, curling steam, and kitchen ambience turn a poem on culinary craft into a lively, tactile opening.',
                    top: { ...V('p1'), caption: 'Projection A — 〈恭和阿翁見示瑤韻〉主牆詩詞' },
                    bottom: { ...V('b1'), caption: 'Projection B — 紗幕層：浮動光澤碗盤與蒸氣' },
                },
                {
                    label: 'POEM 02 / 1930s', title: '〈賦女狀元〉',
                    zh: '「鬉鬢卸罷換烏紗，吐鳳才高賦落霞。」——提取主視覺中的書法線條與立體光柱，讓紙張與筆墨於暗室中自由流轉，最後凝聚出草書筆意，展現女詩人豪邁出眾的才情。',
                    en: 'Floating paper pillars and luminous calligraphic ribbons weave through the darkness, echoing the poet’s acclaimed wit.',
                    top: { ...V('p2'), caption: 'Projection A — 〈賦女狀元〉主牆詩詞' },
                    bottom: { ...V('b2'), caption: 'Projection B — 紗幕層：流動書法線條' },
                },
                {
                    label: 'POEM 03 / 1930s', title: '〈臺展入選……祝宴賦此志謝〉',
                    zh: '「月白風清菊豔秋，群賢濟濟共登樓。」——承接詩詞的空間流動，於畫面中央綻放張李德和入選臺展的名作《庭前所見》荷花水盆意象，串聯詩與畫的雙重藝術成就。',
                    en: 'Celebrating her Taiwan Art Exhibition honour, the lotus basin from her painting “Seen in the Courtyard” blooms at centre stage.',
                    top: { ...V('p3'), caption: 'Projection A — 〈臺展入選〉主牆詩詞' },
                    bottom: { ...V('b3'), caption: 'Projection B — 紗幕層：飄落花鈴' },
                },
                {
                    label: 'POEM 04 / 1945', title: '〈空襲行〉節錄',
                    zh: '「昭和乙酉四月三，忽地飛機迫市南。狂呼喚起家大小，防空壕裡避危慘。」——斜落如雨的機槍火線與翻湧的赤紅桃紅光浪，配合空襲轟鳴聲效，將戰火下搖晃的大地化作強烈視覺衝擊。',
                    en: 'Diagonal tracer streaks and surging crimson-magenta waves capture the tremor of the 1945 air raids.',
                    top: { ...V('p4'), caption: 'Projection A — 〈空襲行〉翻湧光浪' },
                    bottom: { ...V('b4'), caption: 'Projection B — 紗幕層：斜落機槍火雨' },
                },
                {
                    label: 'POEM 05 / 1950s', title: '〈考察感想〉',
                    zh: '「潛心考察遍風塵，歷盡山林與海濱。」——戰火平息後，畫面轉為開闊的翠綠山巒、湛藍浪花與橘紅旭日，以流暢幾何曲線描繪環島考察所見的台灣山海韻律。',
                    en: 'Sweeping emerald hills, azure waves, and a striped rising sun trace her island-wide journeys from mountain to coast.',
                    top: { ...V('p5'), caption: 'Projection A — 〈考察感想〉山林海濱' },
                    bottom: { ...V('b5'), caption: 'Projection B — 紗幕層：流動山海線條' },
                },
                {
                    label: 'POEM 06 / 1972', title: '〈八秩與喜壽適蘭開一朵感興〉',
                    zh: '「一堂童語慶連天，燈燭交輝興欲仙。花與兒孫爭熱鬧，清香特放壽人前。」——盛放的紫粉蘭花與高懸光澤燈籠緩緩點亮展間，以溫馨喜慶的氛圍為張李德和 80 華誕獻上圓滿句點。',
                    en: 'Blooming orchids and glowing magenta lanterns celebrate Chang Li Te-Ho’s 80th birthday in quiet splendour.',
                    top: { ...V('p6'), caption: 'Projection A — 八秩華誕蘭花盛放' },
                    bottom: { ...V('b6'), caption: 'Projection B — 紗幕層：高懸喜慶燈籠' },
                },
            ],
        },

        // 03 主視覺延伸與動態提案
        { type: 'chapter', no: '03', en: 'Key Visual → Motion', zh: '主視覺延伸與動態設定' },
        {
            type: 'feature', flip: true,
            en: 'CHOU YI × Studio Nonxo',
            title: '從平面插畫到空間光影語彙',
            zh: '延續周依 CHOU YI 為展覽繪製的主視覺——張李德和彈琴閱讀的身影與「琳瑯山閣」蘭花、蝴蝶元素——我們拆解其中的金屬漸層光澤、圓潤幾何與黑色手繪線條，轉譯為六組對應詩意的主題動態，並整合 1 小時無縫循環檔交付展場播映。',
            list: [
                ['Exhibition Dates', '2025.09.09 — 11.02（週一休館）'],
                ['Main Venue', '嘉義文學館：東門町 1923'],
                ['Satellite Venue', '嘉義市政府文化局圖書館一樓入口處'],
                ['Delivery', '雙軌 1080p ProRes 422 HQ / 1 小時無縫循環檔'],
            ],
            media: [{ src: P('poster'), aspect: '132/200', caption: '展覽主視覺海報 — 插畫：CHOU YI 周依' }],
        },
        {
            type: 'gallery', cols: 3, aspect: '16/9',
            items: [
                cap(P('sf-1'), '01 / 恭和阿翁見示瑤韻 — 動態設定'),
                cap(P('sf-2'), '02 / 賦女狀元 — 動態設定'),
                cap(P('sf-3'), '03 / 臺展入選 — 動態設定'),
                cap(P('sf-4'), '04 / 空襲行 — 動態設定'),
                cap(P('sf-5'), '05 / 考察感想 — 動態設定'),
                cap(P('sf-6'), '06 / 八秩與喜壽 — 動態設定'),
            ],
        },
        {
            type: 'media', size: 'inset', src: P('site-6') + '?v=2', aspect: '3/2',
            caption: '展場側拍 — 觀者駐足於流動的洋紅光澤紗幕前',
        },

        {
            type: 'statement',
            zh: '在自己的房間裡，<br>與張李德和展開跨時代的<em>文學對話</em>。',
            en: 'Inside a room of her own — a literary dialogue across generations.',
        },
    ],

    credits: [
        {
            group: 'Exhibition',
            people: [
                ['指導單位', '嘉義市政府'],
                ['主辦單位', '嘉義市政府文化局'],
                ['策展單位', '平凡製作 studio ordinary'],
                ['主視覺插畫', 'CHOU YI 周依'],
            ],
        },
        {
            group: 'Projection — nonxo studio',
            people: [
                ['Script & Direction', '陳和謙'],
                ['Motion Design', 'Studio Nonxo'],
            ],
        },
    ],

    next: { title: 'Cycitrus Probiotics', href: './case.html?p=cycitrus', accent: '#1E9B6C' },
});
})();
