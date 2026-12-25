/* =========================================================
   案例：日月光 40 週年紀念動畫（Moore's Law × ASE 40）
   網址：case.html?p=ase40
   圖片來源：E:\Case\BEHANCE(已傳NAS)\250110_日月光 原始檔 + Behance 匯出（217257741）
   圖板使用原圖（HC：不要負片）；影片片段取自 Director's Cut
   ========================================================= */
(function () {
const I = './img/works/2023/ASE40/';
const V = (n) => ({ src: I + `ase-${n}.mp4`, poster: I + `ase-${n}-poster.webp` });

NONXO_CASE({
    id: 'ase40',
    pageTitle: "Moore's Law × ASE 40",
    year: '2023',

    theme: {
        accent: '#0E9A94',          // 主色：片中晶圓／手的青綠色（淺灰底上加深）
        heroBg: '#05060a',
        page: { bg: '#ffffff', text: '#18181b', border: 'rgba(0,0,0,.12)', secondary: '#5c5f66' },   // HC：日月光用白底
    },

    hero: {
        style: 'full',
        media: V('hero'),
        topLeft: '/// CASE_STUDY — ASE',
        topRight: 'Taiwan — 2023',
        kicker: '/// ASE 40th Anniversary',
        title: ["Moore's", 'Law <em>× ASE 40</em>'],
        sub: '日月光 40 週年紀念動畫',
    },

    film: {
        vimeo: '1048633500',
        h: '2366aae496',
        label: "Director's Cut",
        meta: 'ASE 40th Anniversary — 2:50',
        poster: I + 'ase-film-poster.webp',
    },

    meta: [
        ['Client', '日月光<br>ASE Group'],
        ['Agency', '赤兔影像'],
        ['Services', 'Creative Direction / Art Direction<br>2D Animation / Compositing'],
        ['Year', '2023'],
        ['Behance', 'View on Behance', 'https://www.behance.net/gallery/217257741/ASE-40th-Anniversary-40-'],
    ],

    blocks: [
        { type: 'statement', zh: '集結台灣 10 位新銳藝術家，<br>以<em>無限擴大</em>致敬摩爾定律。', en: 'Ten emerging Taiwanese artists, one infinite zoom — a 40th-anniversary film for ASE.' },

        { type: 'media', size: 'full', ...V('zoom'), aspect: '1400/600', bg: '#000', caption: 'Moore’s Law — every artwork sits inside the previous one' },

        {
            type: 'text', layout: 'split',
            zh: [
                '我們集結了台灣 10 位新銳藝術家，攜手為日月光創作這部 40 週年紀念動畫。影片以「無限擴大」為核心概念，創新呈現科技與藝術的完美融合，並展現摩爾定律所帶來的無限可能與驚艷視覺。',
                '如同這 40 年來，日月光凝聚眾人的心血與創意，將無數智慧注入這片小小的晶片，推動科技創新，領航全球半導體封測技術的發展。',
            ],
            en: [
                'We brought together 10 of Taiwan’s emerging artists to create this 40th-anniversary animation for ASE. The film centres on the idea of “infinite expansion”, fusing technology and art and capturing the limitless possibilities of Moore’s Law.',
                'Just as ASE has done for 40 years, countless ideas are injected into one tiny chip, driving innovation in semiconductor packaging and testing.',
            ],
        },

        { type: 'film' },

        { type: 'media', size: 'full', src: I + 'ase-artists.webp', aspect: '2000/2482' },

        // 01 製作過程
        { type: 'chapter', no: '01', en: 'Making Of', zh: '達到摩爾效應的視覺效果' },
        {
            type: 'text', layout: 'split',
            zh: '為了讓每件作品都能無縫連接、達到無限放大的效果，我們設定每差距六倍繪製一張畫作，最後在 After Effects 中合成：把每張畫作縮成上一張的 1/6，再將串起來的所有圖像，一口氣從最大縮到最小。',
            en: 'To connect every artwork seamlessly into one infinite zoom, each painting was drawn at a sixfold difference in scale, then composited in After Effects — each one shrunk to 1/6 of the previous, and the whole chain zoomed from largest to smallest in one continuous move.',
        },
        { type: 'media', size: 'full', src: I + 'ase-6x.webp', aspect: '16/9', caption: '×6 — each painting is one sixth of the one before' },
        { type: 'media', size: 'full', src: I + 'ase-ae.webp', aspect: '1200/552', caption: 'After Effects — layer upon layer of parenting' },
        {
            type: 'text', layout: 'center',
            zh: '（理想很美好，但現實必然是骨感）<br>由於軟體算法上無法無限地放大，我們必須進行多層次的圖層父子關係疊加，一層一層不厭其煩地進行畫面的縮放，最後才得以呈現最終的成果。',
            en: 'Software can’t zoom infinitely, so we stacked layer upon layer of parent–child relationships and scaled them one by one until the final result held together.',
        },

        // 02 藝術家們的畫作
        { type: 'chapter', no: '02', en: "The Artists' Paintings", zh: '藝術家們的畫作與象徵意義' },
        {
            type: 'story', aspect: '16/9',
            steps: [
                { label: 'ERA 01 / 1980s', title: '手繪漫畫', media: V('clip-1'),
                  zh: '1980 年代，台灣漫畫產業正值蓬勃發展，與日月光草創時期同時成長壯大。以此風格來代表日月光與漫畫在台灣的時代意義。',
                  en: 'In the 1980s Taiwan’s comic industry boomed alongside ASE’s early years — hand-drawn comics mark that era.' },
                { label: 'ERA 02 / 1990s', title: '數位向量', media: V('clip-2'),
                  zh: '1990 年代，數位向量繪圖隨電腦設備普及而快速發展，透過這種風格描繪日月光日新月異的專業技術與科技。',
                  en: 'In the 1990s digital vector art spread with the personal computer — used here for ASE’s fast-moving technology.' },
                { label: 'ERA 03 / NOW & FUTURE', title: '繽紛未來', media: V('clip-3'),
                  zh: '現在以及未來。透過藝術家對美好未來的想像，視覺構圖色彩繽紛溫暖，傳達日月光環保、永續的經營方式與未來展望。',
                  en: 'Now and the future: warm, colourful worlds imagined by the artists, carrying ASE’s vision of sustainability.' },
            ],
        },
        { type: 'media', size: 'full', src: I + 'ase-era-1.webp', aspect: '2000/1873' },
        { type: 'media', size: 'full', src: I + 'ase-era-2.webp', aspect: '2000/3218' },
        { type: 'media', size: 'full', src: I + 'ase-era-3.webp', aspect: '2000/3388' },

        // 03 尾聲
        { type: 'chapter', no: '03', en: 'Ending', zh: '三隻手' },
        {
            type: 'feature', flip: true,
            en: 'Three Hands',
            title: '攜手共創璀璨未來',
            zh: '影片的尾聲以三隻象徵性的手揭示主題：代表手繪漫畫的創意、電腦繪畫的科技與溫暖自然的生命力，攜手共創日月光與人們的璀璨未來。',
            list: [['手繪漫畫', 'Creativity'], ['數位向量', 'Technology'], ['繽紛未來', 'Vitality']],
            media: [{ src: I + 'ase-ending.webp', aspect: '2400/1913' }],
        },
        { type: 'media', size: 'inset', src: I + 'ase-sketches.webp', aspect: '1421/1743', caption: 'The artists’ sketches' },

        { type: 'statement', zh: '將無數智慧注入<em>小小的晶片</em>，<br>成就永無止境的可能。', en: 'Endless ideas in one tiny chip — and endless possibilities ahead.' },
    ],

    credits: [
        { group: 'Client', people: [['', '日月光 ASE Group']] },
        { group: 'Production', people: [['Production Company', '赤兔影像製作有限公司'], ['Producer', '王威人'], ['Account Manager', '蔡佳彤'], ['Project Manager', '張凱婷'], ['Post Producer', '彭楚晴']] },
        { group: 'Animation — nonxo studio', people: [['Director', '王孔澂'], ['Art Director', '陳和謙'], ['Creative', '王孔澂、陳和謙']] },
        { group: 'Sound', people: [['Voice', '金士傑'], ['Music', '小蔡'], ['Studio', '風華錄音室'], ['Translation', 'Bibo']] },
        { group: 'Artists', people: [['手繪漫畫', 'Doz、GGDOG'], ['數位向量', '菇比特、Hsiany、李欣頻、陳芊涵'], ['繽紛未來', 'Yibo、Manting、57、croter']] },
    ],

    next: { title: 'Maritime Glow', href: './case.html?p=maritime', accent: '#5FD4F4' },
});
})();
