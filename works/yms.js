/* =========================================================
   案例：初衣食午 YMS 形象廣告 — AI VFX
   網址：case.html?p=yms
   素材來源：E:\Case\2026_case\1024_YMS
     成片 = Render\export\YMS_HD_1028\final 4k（4K 特效鏡頭）
     實拍原始畫格 = Footage\Screenshot
     定剪全片 = Render\export\1027_初衣食午_YMS形象廣告_vfx3.mp4（只截情境畫面）
   ========================================================= */
(function () {
const I = './img/works/2026/yms/';
const P = (n) => I + `ym-${n}.webp`;
const V = (n) => ({ src: I + `ym-${n}.mp4`, poster: I + `ym-${n}-poster.webp` });
// 前後對照：拖拉分割線看實拍與完成（HC：要 before / after 拖拉效果）
const pair = (k, cap) => ({ type: 'compare', style: 'mist', aspect: '16/9', before: P('p-' + k), after: P('f-' + k), labels: ['實拍', 'VFX'], caption: cap });

NONXO_CASE({
    id: 'yms',
    pageTitle: 'YMS — Brand Film VFX',
    year: '2026',

    theme: {
        accent: '#3E7D46',          // 主色：陽明山的苔綠
        page: { bg: '#eeebe4', text: '#1d211c', border: 'rgba(0,0,0,.12)', secondary: '#6b6f68' },   // 白色建築與晨光的米白
    },

    hero: {
        style: 'full',
        media: V('hero'),
        topLeft: '/// CASE_STUDY — AI VFX',
        topRight: 'Yangmingshan, TW — 2026',
        kicker: '/// YMS Brand Film',
        title: ['YMS', '<em>Wild Guests</em>'],
        sub: '初衣食午 YMS 形象廣告 — 視覺特效',
    },

    meta: [
        ['Client', '初衣食午 YMS'],
        ['Agency', 'HSIEHAD'],
        ['Services', 'AI VFX<br>Compositing<br>Clean-up'],
        ['Year', '2026'],
    ],

    blocks: [
        {
            type: 'text', layout: 'split', title: '讓山裡的居民走進畫面',
            zh: 'YMS 座落在陽明山的森林裡，形象片想說的是：在這裡，人與自然住得很近。我們負責片中的視覺特效——讓陽明山的原生動物麝香貓、台灣紫嘯鶇和赤腹松鼠，自然地出現在建築、窗邊與庭院裡，也讓室內空間在幾秒之間化成一片森林。<br><br>所有動物與環境都由 AI 生成特效層，再摳出來疊回原始素材；畫質、顆粒和演員的臉全部保留實拍，觀眾看到的仍是一部真實拍攝的影片。',
            en: 'Set in the forests of Yangmingshan, the YMS film is about living close to nature. We handled the VFX — bringing native wildlife (the small Indian civet, the Taiwan whistling thrush and the red-bellied squirrel) into the architecture, windows and garden, and turning interiors into forest. Every animal and environment was generated as an AI layer and composited back onto the original plates, keeping the footage, grain and faces fully live-action.',
        },
        // 一句話介紹 YMS（HC）：YMS by onefifteen，初衣食午在陽明山以美軍宿舍改建的園區
        { type: 'text', layout: 'center', zh: '<strong>YMS by onefifteen</strong> 是初衣食午在陽明山上，以舊美軍宿舍群改建而成的生活園區，結合住宿、餐飲與藝廊。', en: 'YMS by onefifteen is a lifestyle compound on Yangmingshan — former US military housing reborn as a place to stay, eat and see art.' },
        { type: 'statement', zh: '在這裡，<br>自然才是<em>常客</em>。', en: 'Here, nature is the regular guest.' },
        { type: 'gallery', cols: 3, aspect: '16/9', tight: true, items: [P('film-7'), P('film-12'), P('film-37'), P('film-plate'), P('film-dine'), P('film-102')] },

        // 01 森林
        { type: 'chapter', no: '01', en: 'Into the Forest', zh: '空間化作森林' },
        { type: 'text', layout: 'split', title: '化作森林', zh: '女旅客坐在客廳的壁爐前，抬頭望向窗外。保留演員與手上的酒杯，把整個客廳換成晨光穿過樹梢的森林。', en: 'The guest by the fireplace, looking up. The actor and her glass stay; the living room becomes a forest with morning light through the trees.' },
        pair('woman', '客廳化作森林'),
        { type: 'media', size: 'full', ...V('v-woman'), aspect: '16/9' },
        pair('mist', '晨霧包覆'),
        { type: 'media', size: 'inset', ...V('v-mist'), aspect: '16/9' },

        // 02 麝香貓
        { type: 'chapter', no: '02', en: 'The Civet', zh: '麝香貓' },
        { type: 'text', layout: 'split', zh: '麝香貓在片中出現五次，是串起整支片的角色。從森林的倒木、門口的車道，一路走到藝廊和窗邊，像是被這裡的氣味吸引而來。', en: 'The civet appears five times and threads the film together — from a fallen log in the forest to the driveway, the gallery and the window, as if drawn in by the place.' },
        pair('log', '麝香貓從暗處走上倒木'),
        pair('drive', '走進車道'),
        { type: 'media', size: 'full', ...V('v-road'), aspect: '16/9' },
        pair('gallery', '在藝廊外駐足'),
        { type: 'media', size: 'inset', ...V('v-gallery'), aspect: '16/9' },
        pair('window', '從窗外跑過'),
        { type: 'media', size: 'inset', ...V('v-window'), aspect: '16/9' },

        // 03 鳥與松鼠
        { type: 'chapter', no: '03', en: 'Neighbours', zh: '鄰居們' },
        pair('bird', '紫嘯鶇停在窗邊'),
        { type: 'media', size: 'inset', ...V('v-bird'), aspect: '16/9' },
        pair('squirrel', '赤腹松鼠在雅座駐足'),

        // 04 修片
        { type: 'chapter', no: '04', en: 'Clean-up', zh: '修建築' },
        { type: 'text', layout: 'split', title: '修掉背景建築', zh: '建築後方露出一棟高樓，打斷了「被森林包圍」的感覺。移除高樓並補上樹冠與天空，讓 YMS 只被綠意圍繞。', en: 'A tower block behind the building breaks the feeling of being surrounded by forest. The tower is removed and replaced with canopy and sky.' },
        pair('house', '移除背景高樓'),

        // 05 幕後
        { type: 'chapter', no: '05', en: 'Behind the Scene', zh: '物種要對' },
        { type: 'gallery', cols: 2, aspect: '3/2', items: [{ src: P('cs-civet'), caption: '麝香貓定裝表' }, { src: P('cs-squirrel'), caption: '赤腹松鼠六視角定裝表' }] },
    ],

    credits: [
        { group: 'Client', people: [['', '初衣食午 YMS']] },
        { group: 'Agency', people: [['', 'HSIEHAD']] },
        { group: 'VFX — nonxo studio', people: [['AI VFX & Compositing', 'Studio Nonxo']] },
    ],

    next: { title: 'Into the Jungle', href: './case.html?p=tft', accent: '#F2B53A' },
});
})();
