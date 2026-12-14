/* =========================================================
   案例：故宮國焰‧精彩南院（National Day × NPM）
   網址：case.html?p=npm
   新增案子：複製 works/_template.js 改名（例如 works/ase40.js），填內容即可
   圖片來源：Behance 匯出（160739463），已轉成網頁用檔案放在 img/works/2022/npm/case/
   ========================================================= */
(function () {
const I = './img/works/2022/npm/case/';
const V = (n) => ({ src: I + `npm-${n}.mp4`, poster: I + `npm-${n}-poster.webp` });   // GIF 已轉成 mp4（小很多）

NONXO_CASE({
    id: 'npm',
    pageTitle: 'National Day × NPM',
    year: '2022',

    // 這個案子的專屬配色（不寫就用全站預設的螢光綠）
    theme: {
        accent: '#B30505',          // 主色：故宮 LOGO 紅（標題、標籤、線條、影片播放器）
        heroBg: '#05060a',
    },

    hero: {
        style: 'full',              // full = 全幅影片｜split = 左字右影像｜type = 純大字
        media: './img/works/2022/npm/npm-ig-2.mp4',
        topLeft: '/// CASE_STUDY — NPM',
        topRight: 'Chiayi, TW — 2022',
        kicker: '/// National Palace Museum',
        title: ['National', 'Day <em>× NPM</em>'],
        sub: '故宮國焰‧精彩南院',
    },

    // 正片（位置由下面 blocks 裡的 { type: 'film' } 決定）
    film: {
        vimeo: '781058101',
        h: '2366aae496',
        label: 'Full Film',
        meta: '2022 故宮國慶焰火 形象影片',
        poster: I + 'npm-film-poster.webp?v=2',   // 點擊播放前的封面（影片 0:05）
    },

    // 案件資訊：[標題, 內容, (連結)]
    meta: [
        ['Client', '國立故宮博物院<br>National Palace Museum'],
        ['Agency', '赤兔影像'],
        ['Services', 'Art Direction / 3D Animation<br>Visual Identity / Sound'],
        ['Year', '2022'],
        ['Behance', 'View on Behance', 'https://www.behance.net/gallery/160739463/The-Palace-Museum-Pyrotechnics-'],
    ],

    // 內容版塊：由上到下排列，可以任意增減、換順序
    blocks: [
        { type: 'statement', zh: '以文物為起點，<br>化作一場屬於南院的<em>國慶盛焰</em>。', en: 'A national-day firework show that brings a museum artefact to life.' },

        { type: 'film' },

        // 01 起源
        { type: 'chapter', no: '01', en: 'Origins', zh: '起源' },
        {
            type: 'text', layout: 'split',
            zh: '2022 雙十國慶煙火在嘉義故宮。為了慶祝同在十月十日的中華民國國慶與國立故宮博物院院慶，一年一度的國慶焰火表演結合五光十色的無人機燈光秀與水舞光雕展演，讓以往靜止擺放文物的院所綻放出截然不同、富含生命的花火。為了傳達這樣的概念，我們與院方閉門討論數月，精心企劃一場絕無僅有的文物盛「焰」。',
            en: ['2022 Double Ten National Day Fireworks at the National Palace Museum Southern Branch, celebrating both the National Day and the museum’s anniversary on October 10th.', 'We worked with the museum for months behind closed doors to plan a one-of-a-kind “firework” display of heritage.'],
        },

        // 02 雙龍盤
        { type: 'chapter', no: '02', en: 'Concept', zh: '雙龍盤' },
        {
            type: 'feature', flip: true,
            en: 'Double Dragon Plate',
            title: '明 萬曆 掐絲琺瑯 雙龍盤',
            zh: '經過長時間討論，導演選擇故宮典藏【明 萬曆 掐絲琺瑯 雙龍盤】作為創意核心。盤身中央雙龍拱衛著團壽圖騰，象徵祥龍成雙為國慶祝壽，並透過這兩條從盤身躍出的蛟龍在各個場域中穿梭，帶領觀眾徜徉在故宮南院之中。',
            media: [{ src: I + 'npm-05.webp', aspect: '16/9' }],
        },
        { type: 'gallery', cols: 2, aspect: '16/9', tight: true, items: [I + 'npm-06.webp', I + 'npm-07.webp'] },
        { type: 'media', size: 'bleed', ...V('08'), bg: '#000', caption: 'Cloisonné detail / particles' },

        // 03 分鏡
        { type: 'chapter', no: '03', en: 'Storyboard', zh: '分鏡' },
        {
            type: 'story', aspect: '16/9',
            steps: [
                { label: 'SCENE 01 / ACT 1', title: '有生命力的文物', media: I + 'npm-10.webp',
                  zh: '質感的場域上擺放了許多文物，隨著鏡頭緩緩推進，雙龍盤中的團壽圖騰漸漸發亮，盤身的雙龍竟緩緩飄動並活了起來！',
                  en: 'The camera pushes in, the longevity totem lights up, and the dragons on the plate begin to float and come to life.' },
                { label: 'SCENE 02 / ACT 2', title: '故宮文化與特色之美', media: I + 'npm-19.webp',
                  zh: '雙龍跟隨光點穿越畫面，呈現「平安如意、太平有象」的字帖，並來到人氣國寶展、VR 沉浸式劇場、水舞及無人機表演夜景等故宮經典場域。隨後雙龍交遇，化為故宮南院的建築體。',
                  en: 'Following the dots, the dragons pass through the calligraphy of “Peace & Prosperity” and arrive at the treasure exhibition, VR theatre, water show and drone show.' },
                { label: 'SCENE 03 / FINALE', title: '南焰之美', media: I + 'npm-17.webp',
                  zh: '最後光點不斷往上飛，在至高點於南院的天空瞬間綻放成美麗的焰火，帶出標題與訊息，與民眾一同共襄盛舉。',
                  en: 'The dots fly upward and bloom into fireworks over the Southern Branch, revealing the title.' },
            ],
        },
        { type: 'gallery', cols: 2, aspect: '16/9', tight: true, items: [I + 'npm-11.webp', I + 'npm-18.webp'] },

        // 平安如意 太平有象
        {
            type: 'feature',
            en: 'Blessing Message',
            title: '平安如意 太平有象',
            zh: '《平安如意 太平有象》是 2022 年故宮南院為台灣人民祈福的祝詞，字帖取自王羲之手筆，象徵平安度過疫情、吉祥如意與國泰民安。這段祝詞由三樣文物構成：',
            list: [['平安', '王羲之《平安何如奉橘三帖》，雙鉤摹本'], ['如意', '清 金鑲寶石萬壽如意'], ['太平有象', '清 掐絲琺瑯太平有象']],
            media: [{ src: I + 'npm-14.webp', aspect: '16/9' }],
        },
        { type: 'gallery', cols: 2, aspect: '16/9', tight: true, items: [I + 'npm-15.webp', I + 'npm-16.webp'] },

        // 04 動畫設計
        { type: 'chapter', no: '04', en: 'Animation Design', zh: '動畫設計' },
        {
            type: 'text', layout: 'right',
            zh: '在動畫設計中，我們讓兩隻蛟龍在故宮南院的院所中恣意遨遊：至善湖、至美橋、水舞及 3D 雷雕水幕秀、無人機燈光展演。呈現出故宮南院不僅是文物的住所，更是承載民眾闔家歡樂記憶的寶庫。最後雙龍在至善湖面上交會盤捲，成為廣納這一切的故宮南院建築主體。',
            en: 'Two dragons roam freely through the Southern Branch — Zhishan Lake, Zhimei Bridge, the water show and the drone show — before meeting on the lake and becoming the museum’s architecture.',
        },
        { type: 'media', size: 'full', ...V('28'), aspect: '600/350', bg: '#000' },
        { type: 'gallery', cols: 3, aspect: '16/9', items: [I + 'npm-22.webp', I + 'npm-23.webp', I + 'npm-24.webp'] },
        { type: 'gallery', cols: 2, aspect: '16/9', tight: true, items: [I + 'npm-20.webp', I + 'npm-21.webp'] },

        // 05 標準字
        { type: 'chapter', no: '05', en: 'Logotype', zh: '標準字' },
        {
            type: 'text', layout: 'split',
            zh: '「故宮國焰 精彩南院」是這次的標語，其中國「焰」也同時意味著一場盛大的視覺饗「宴」。我們將焰火與蛟龍的軌跡融入標語的筆劃之中，設計了這次的標準字，作為整部國慶短片的結尾。',
            en: 'The “flame” in the slogan also reads as a grand visual “feast”. Fireworks and the trajectory of the dragons are woven into the strokes, closing the film.',
        },
        { type: 'media', size: 'full', src: I + 'npm-logotype.mp4', aspect: '2048/388', bg: '#000' },
        { type: 'gallery', cols: 3, aspect: '16/9', items: [I + 'npm-25-dark.webp', I + 'npm-26-dark.webp', I + 'npm-27-dark.webp'] },
        { type: 'media', size: 'inset', ...V('29'), aspect: '2/1', bg: '#000' },

        // 06 製作過程
        { type: 'chapter', no: '06', en: 'Process', zh: '製作過程' },
        { type: 'gallery', cols: 2, aspect: '16/9', items: [I + 'npm-31.webp', I + 'npm-32.webp'] },
        { type: 'gallery', cols: 3, aspect: '16/9', tight: true, items: [V('33'), V('34'), V('35')] },
    ],

    // Credits：每組一欄
    credits: [
        { group: 'Client', people: [['', '國立故宮博物院 National Palace Museum'], ['Supervisor', 'Uilin Wang']] },
        { group: 'Agency', people: [['', '赤兔影像'], ['Account Manager', 'Julia Chua'], ['Project Manager', 'KT Chang']] },
        { group: 'Creative Direction', people: [['Creative Director', 'Heqian Chen'], ['Director', 'Heqian Chen']] },
        { group: 'Design & Animation', people: [['Design & Animation', '@studio.nonxo'], ['VI Design', '@studio.nonxo'], ['3D Model & Texture', '@studio.nonxo']] },
        { group: 'Assets & Sound', people: [['3D-Scan Models', 'National Palace Museum'], ['Mixing', 'HF.']] },
    ],

    // 下一個案子（可省略）
    next: { title: 'Invitations', href: './case.html?p=invitations', accent: '#F39C4B' },   // accent = 下一個案子的標準色
});
})();
