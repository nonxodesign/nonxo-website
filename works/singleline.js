/* =========================================================
   案例：城事之視 Single Line — 台灣設計展'23 新北衛星展區
   網址：case.html?p=singleline
   圖片來源：Behance 匯出（214103825），依 Behance 圖片順序編排
   ========================================================= */
(function () {
const I = './img/works/2024/singleline/';
const V = (n) => ({ src: I + `sl-${n}.mp4`, poster: I + `sl-${n}-poster.webp` });
const P = (n) => I + `sl-${n}.webp`;

NONXO_CASE({
    id: 'singleline',
    pageTitle: 'Single Line — 城事之視',
    year: '2024',

    theme: {
        accent: '#D6245A',          // 主色：「O 起來」主視覺的陶紅色
        heroBg: '#ffffff',
        heroText: '#18181b',
        page: { bg: '#ffffff', text: '#18181b', border: 'rgba(0,0,0,.12)', secondary: '#5f6168' },   // 純白底
    },
    // 淺色 hero：底部漸層改成純白，標題才讀得到
    css: '.case-singleline .case-hero-media::after{background:linear-gradient(to top, rgba(255,255,255,.88), rgba(255,255,255,0) 55%)}',

    hero: {
        style: 'full',
        media: V('hero'),
        topLeft: '/// CASE_STUDY — TAIWAN DESIGN EXPO',
        topRight: 'New Taipei, TW — 2023',
        kicker: '/// New Circle New City',
        title: ['Single', 'Line <em>城事之視</em>'],
        sub: '新北 O 起來 — 台灣設計展衛星展區主題動畫',
    },

    film: {
        vimeo: '1036397819',
        h: '2366aae496',
        label: 'Theme Film',
        meta: "Taiwan Design Expo '23 — 1:07",
        poster: I + 'sl-film-poster.webp',
    },

    meta: [
        ['Client', '台灣設計展 — 衛星展區<br>Taiwan Design Expo'],
        ['Agency', '宜東文化'],
        ['Services', 'Direction<br>Motion Graphics<br>Animation & VFX / Sound'],
        ['Year', '2024'],
        ['Behance', 'View on Behance', 'https://www.behance.net/gallery/214103825/-Single-Line-New-Taipei-Stories-in-Motion-23'],
    ],

    blocks: [
        { type: 'media', size: 'full', ...V('01'), aspect: '1400/250' },
        { type: 'statement', zh: '一筆流動的線條，<br>串起新北的<em>過去、現在與未來</em>。', en: 'One continuous line connecting the stations — and the past, present and future — of New Taipei.' },

        { type: 'film' },

        {
            type: 'text', layout: 'split', title: '城事之視 New Circle New City',
            zh: '我們為 2023 台灣設計展「O 起來」——衛星展區打造主題動畫，透過流暢的單線繪畫風格，串連各個站點，生動展現新北市環狀線如何連結城市的過去、現在與未來，詮釋出城市的文化活力與創新精神。',
            en: 'The theme animation for the satellite area of Taiwan Design Expo 2023, “Circle Up”. Fluid single-line drawings link the stations of the New Taipei Circular Line, showing how it connects the city’s past, present and future.',
        },
        { type: 'gallery', cols: 2, items: [{ ...V('02'), aspect: '1/1' }, { src: P('03'), aspect: '1400/788' }] },
        { type: 'text', layout: 'center', zh: '○ 六個圈圈如衛星訊號重疊擴散，呈現展區「衛星」' },

        { type: 'media', size: 'full', src: P('04'), aspect: '1400/788' },
        { type: 'text', layout: 'center', zh: '○ 單線繪畫呈現新北著名地景：安新橋、新店溪。' },
        { type: 'gallery', cols: 2, aspect: '600/336', items: [V('05'), V('06')] },
        { type: 'gallery', cols: 3, aspect: '600/336', tight: true, items: [V('07'), V('08'), V('09')] },
        { type: 'media', size: 'full', src: P('10'), aspect: '1200/654' },
        { type: 'text', layout: 'center', zh: '○ 單線繪畫呈現新北著名地景：新莊慈祐宮。' },
        { type: 'gallery', cols: 3, aspect: '600/336', items: [V('11'), V('12'), V('13')] },
        { type: 'media', size: 'full', src: P('14'), aspect: '1400/345' },
        { type: 'media', size: 'full', ...V('16'), aspect: '600/336' },
        { type: 'media', size: 'full', src: P('17'), aspect: '1400/787' },

        // 01 概念
        { type: 'chapter', no: '01', en: 'Concept', zh: '「新」城市的悸動' },
        { type: 'media', size: 'full', src: P('18'), aspect: '1400/773' },
        { type: 'media', size: 'full', src: P('19'), aspect: '1400/619' },
        {
            type: 'text', layout: 'split', title: 'The Pulse of a ‘New’ City',
            zh: [
                '概念呈現中共有五條線：十四張站代表自然的綠線；景安、頭前庄站代表多元、傳統生活的紫 / 藍線；板橋環狀線代表鐵路交通的黃線；新北產業園區站則代表城市未來的灰線。',
                '五線合一，最後成為「O 起來」主視覺陶紅色的城市線條。每一筆流動的線條都象徵著新北市的生命力，描繪出自然、人文、交通、未來還有我們之間的共鳴。',
            ],
            en: [
                'Five lines: green for nature at Shisizhang, purple / blue for diverse, traditional life at Jing’an and Touqianzhuang, yellow for the railway at Banqiao, and grey for the future at New Taipei Industrial Park.',
                'They converge into the terracotta city line of the “Circle Up” key visual — every stroke a sign of the city’s vitality.',
            ],
        },

        // 02 分鏡
        { type: 'chapter', no: '02', en: 'Storyboard', zh: '分鏡' },
        { type: 'media', size: 'full', src: P('20'), aspect: '1200/727' },
        { type: 'media', size: 'inset', ...V('21'), aspect: '1200/350' },
    ],

    credits: [
        { group: 'Exhibition', people: [['', "台灣設計展 — 衛星展區 Taiwan Design EXPO'23"], ['Dates', '2023/10/6 – 10/22'], ['Venue', '新北市政府一樓大廳、新北捷運環狀線'], ['Brand Manager', '邱嫄珺 Juno Chiu']] },
        { group: 'Agency', people: [['Chief Curator', '宜東文化'], ['Zone Design', '同心圓製作、創坊設計'], ['Fabrication', '木罐子設計製作']] },
        { group: 'Animation — nonxo studio', people: [['Production', '叉圈影畫 nonxo studio'], ['Director', 'Heqian Chen'], ['Animation & VFX', 'Studio Nonxo'], ['Mixing', 'nonxo studio']] },
    ],

    next: { title: 'The Chairs — DEDEDE', href: './case.html?p=thechairs', accent: '#FFD84D' },
});
})();
