/* =========================================================
   案例：臺中設計力 The Power of Design in TAICHUNG
   網址：case.html?p=taichung
   圖片來源：Behance 匯出（160718495），依 Behance 圖片順序編排
   ========================================================= */
(function () {
const I = './img/works/2023/taichung/';
const V = (n) => ({ src: I + `tc-${n}.mp4`, poster: I + `tc-${n}-poster.webp` });
const P = (n) => I + `tc-${n}.webp`;

NONXO_CASE({
    id: 'taichung',
    pageTitle: '臺中設計力 — The Power of Design in TAICHUNG',
    year: '2023',

    theme: {
        accent: '#2B6CB0',          // 主色：片尾「紙」的靛藍
        heroBg: '#f2f2f0',
        heroText: '#18181b',
        page: { bg: '#d8d6d1', text: '#18181b', border: 'rgba(0,0,0,.14)', secondary: '#55565a' },   // 清水模的灰
    },
    // 淺色 hero：底部漸層改成淺色，標題才讀得到
    css: '.case-taichung .case-hero-media::after{background:linear-gradient(to top, rgba(242,242,240,.88), rgba(242,242,240,0) 55%)}',

    hero: {
        style: 'full',
        media: V('hero-cut'),
        topLeft: '/// CASE_STUDY — CITY IMAGE FILM',
        topRight: 'Taichung, TW — 2023',
        kicker: '/// Cultural Affairs Bureau, Taichung City Government',
        title: ['The Power', 'of <em>Design</em>'],
        sub: '臺中設計力 — 城市形象短片',
    },

    film: {
        vimeo: '787170954',
        h: '252dcb3e29',
        label: 'City Image Film',
        meta: '臺中設計力 The Power of Design in TAICHUNG',
        poster: P('03'),
    },

    meta: [
        ['Client', '臺中市政府文化局'],
        ['Agency', '台灣設計研究院<br>赤兔影像'],
        ['Services', '3D Animation<br>Animation Direction'],
        ['Year', '2023'],
        ['Behance', 'View on Behance', 'https://www.behance.net/gallery/160718495/-The-Power-of-Design-in-TAICHUNG'],
    ],

    blocks: [
        { type: 'film' },
        {
            type: 'text', layout: 'split', title: 'Live Action × 3D',
            zh: '我們為台中市文化局製作的城市形象影片，介紹台中市的傳統文化、文化創意、地方特色以及建築等台中市特有的設計，以實拍結合動畫方式呈現，讓觀者能透過實拍影片直看見台中美的事物，並且以富有質感與想像力的 3D 動畫，強調台中的設計與文化特色。',
            en: 'A city image film for the Cultural Affairs Bureau, Taichung City Government — introducing the traditional culture, cultural creativity, local character, architecture and unique designs of the city through live action and 3D animation.',
        },
        { type: 'gallery', cols: 2, aspect: '600/250', items: [V('01'), V('02')] },
        { type: 'media', size: 'full', src: P('03'), aspect: '1920/1080' },
        { type: 'media', size: 'inset', src: P('04'), aspect: '1/1' },

        // 01 設計的殿堂
        { type: 'chapter', no: '01', en: 'Concrete Art Gallery Hall', zh: '設 計 的 殿 堂' },
        {
            type: 'text', layout: 'split',
            zh: '我們以台中特色建築「菩薩寺」為概念，創造了一處清水模的高雅建築，穿梭過其如台中萌發的設計力一般正在不斷蔓延生長的長廊，迎面而來是台中在地家具設計公司路力家器具的「L1 桌」，其精緻舒適的手工、滑行弧面的設計，傳達極簡主義與手工匠人的精神。',
            en: 'An elegant virtual hall of raw concrete, based on Taichung’s International Bodhisattva Sangha. Through a corridor that keeps growing like the city’s design power, we meet the “L1 Table” by local studio Lo Lat Furniture & Objects — handcrafted, gliding curves, the spirit of minimalism and craft.',
        },
        { type: 'media', size: 'full', src: P('05'), aspect: '2400/999' },
        { type: 'media', size: 'full', ...V('06'), aspect: '600/255', tight: true },
        { type: 'media', size: 'full', src: P('07'), aspect: '1200/900' },

        // 02 廣納設計之都
        { type: 'chapter', no: '02', en: 'Get Inside the Design', zh: '廣 納 設 計 之 都' },
        {
            type: 'text', layout: 'split',
            zh: '✲ 路力家器具｜特色木製家具皆是純手工實木打造，造型優雅質感豐沛。<br>✲ 路思義教堂｜在 1962 年為著名台灣建築師陳其寬與美國華裔建築師貝聿銘之作，其外觀設計以合掌的姿態象徵華人的信仰與西方宗教合一之虔誠。',
            en: 'Lo Lat Furniture & Objects — handcrafted solid-wood furniture with elegant, rich texture. The Luce Chapel — built in 1962 by Chih-Kuan Chen and I.M. Pei; its form of clasped hands joins Chinese faith and Western devotion.',
        },
        { type: 'media', size: 'full', src: P('08'), aspect: '1400/1050' },
        { type: 'gallery', cols: 2, aspect: '952/798', items: [P('09'), P('10')] },
        {
            type: 'text', layout: 'right',
            zh: '✲ 台中歌劇院｜全世界最難蓋的建築之一，為伊東豊雄先生所建，其設計概念為「壺中居」，不論是玻璃牆面、或水泥牆面，都有著酒瓶的形狀。',
            en: 'National Taichung Theater — one of the most difficult buildings in the world, by Toyo Ito. Its concept, “residence in a bottle”, shapes both the glass and the concrete walls.',
        },
        { type: 'media', size: 'full', src: P('11'), aspect: '1400/1050' },
        { type: 'media', size: 'full', src: P('12'), aspect: '2400/1027' },
        { type: 'gallery', cols: 2, aspect: '2400/1027', tight: true, items: [P('13'), P('14')] },
        { type: 'media', size: 'full', src: P('15'), aspect: '1400/583', tight: true },
        { type: 'media', size: 'full', ...V('hero'), aspect: '1920/800' },
        { type: 'media', size: 'full', src: P('16'), aspect: '1400/650' },
        {
            type: 'text', layout: 'split',
            zh: '✲ 菩薩寺｜半畝塘建築設計公司所建，以水、木、石結合清水模的建築風格讓寺廟更貼近人文與自然，踏進木門後即開始修行之路，象徵求道過程面對的考驗和抉擇。<br>✲ 審計新村｜將臺灣省政府之老宿舍蛻變成年輕人文創與活力的來源。',
            en: 'International Bodhisattva Sangha — by EASE International; water, wood and stone with raw concrete bring the temple closer to people and nature. Shen Ji New Village — old government dormitories turned into a source of youthful creativity.',
        },
        { type: 'media', size: 'full', src: P('17'), aspect: '1400/1050' },
        { type: 'gallery', cols: 2, aspect: '2400/1027', items: [P('18'), P('19')] },
        { type: 'media', size: 'full', ...V('colors'), aspect: '1920/600' },
        {
            type: 'text', layout: 'right',
            zh: '✲ 第二市場｜象徵台中文創優雅的另一面：本土生猛、傳統、文化的設計力。',
            en: 'Taichung Second Market — the other side of Taichung’s creative elegance: local vividness, tradition and cultural design power.',
        },

        // 03 文化的設計力
        { type: 'chapter', no: '03', en: 'The Design Power of Culture', zh: '文 化 的 設 計 力' },
        {
            type: 'text', layout: 'split',
            zh: '以台中在地設計文化為核心發想，延伸出片尾材質元素為主題的動畫設計 —— 紙、鐵、稻、膠。',
            en: 'Taichung’s local design culture becomes the end sequence: four materials — paper, iron, rice and rubber.',
        },
        {
            type: 'story', aspect: '12/5',
            steps: [
                { label: 'MATERIAL 01', title: '紙 Paper', media: V('20'),
                  zh: '代表台中豐富且精緻的文創、平面設計。',
                  en: 'The rich, exquisite creative culture and graphic design of Taichung.' },
                { label: 'MATERIAL 02', title: '鐵 Iron', media: V('21'),
                  zh: '台中在地本土產業保有長久以來的硬實力，再加上產業轉型結合設計力融入在捷安特腳踏車中，晉身全球知名品牌。',
                  en: 'Long-standing industrial strength, transformed by design into Giant bicycles — a global brand.' },
                { label: 'MATERIAL 03', title: '稻 Rice', media: V('23'),
                  zh: '台中地廣氣候極佳，非常適合作物生長，再加上富有文化的包裝，用設計力提升傳統農產經濟價值。',
                  en: 'Vast land and a fine climate — and cultural packaging that lifts the value of traditional crops.' },
                { label: 'MATERIAL 04', title: '膠 Rubber', media: V('22'),
                  zh: '台中的橡膠產業聞名世界，透過獨特設計力製作的橡膠軟墊，成為國際知名球鞋公司指定合作廠商。',
                  en: 'A world-renowned rubber industry whose cushioning now partners with international sneaker brands.' },
            ],
        },
        { type: 'media', size: 'full', src: P('24'), aspect: '1400/584' },
        { type: 'gallery', cols: 2, aspect: '1400/583', items: [P('25'), P('26')] },
        { type: 'media', size: 'full', src: P('27'), aspect: '1400/584' },
        { type: 'gallery', cols: 3, aspect: '1400/583', items: [P('28'), P('29'), P('30'), P('31'), P('32'), P('33')] },
        { type: 'media', size: 'full', src: P('34'), aspect: '1400/584' },

        { type: 'statement', zh: '讓設計，成為一座城市的<em>語言</em>。', en: 'Design as the language of a city.' },
    ],

    credits: [
        { group: 'Client', people: [['', '臺中市政府文化局']] },
        { group: 'Agency / Production', people: [['Agency', '台灣設計研究院'], ['Production', '赤兔影像'], ['Producer', '王威人 詹前俊'], ['Project', '蔡佳彤'], ['Line Producer', '何宜城'], ['Executive Producer', '魏俊傑']] },
        { group: 'Film', people: [['Director', '林宏叡 陳和謙'], ['Creative', '陳和謙 林宏叡 曾弘凱 李邱熙'], ['DOP', '黃柏瑋 高興萱'], ['Gaffer', '游凱翔'], ['Art', '官佳昌'], ['Casting', '陳世宏'], ['Styling', '郭芳慈 鍾貞'], ['Hair & Make-up', '謝睿玄 林瑀萱'], ['Aerial', '林育為'], ['Editor', '張慧萍'], ['Colorist', '詹謹嘉'], ['Music', '林星曄']] },
        { group: 'Animation — nonxo studio', people: [['Animation Director', '陳和謙'], ['3D Animation', 'Studio Nonxo']] },
    ],

    next: { title: 'The New Digital Era', href: './case.html?p=hahow', accent: '#6366FF' },
});
})();
