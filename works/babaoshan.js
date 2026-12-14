/* =========================================================
   案例：美秀集團《八宝山》演唱會 Opening Film
   網址：case.html?p=babaoshan
   圖片來源：舊網站 amazingshow-babaoshan.html（依舊站圖片順序編排）
   ========================================================= */
(function () {
const I = './img/works/2020/babaoshan/';
const V = (n) => ({ src: I + `bb-${n}.mp4`, poster: I + `bb-${n}-poster.webp` });
const P = (n) => I + `bb-${n}.webp`;

NONXO_CASE({
    id: 'babaoshan',
    pageTitle: '美秀集團 八宝山 Opening — Babaoshan',
    year: '2020',

    theme: {
        accent: '#FF2E4D',          // 主色：炫炮的霓虹紅
        heroBg: '#07070b',
        page: { bg: '#0b0b12', text: '#eeeef2', border: 'rgba(255,255,255,.12)', secondary: '#9d9cab' },   // 夜裡的實驗室
    },

    hero: {
        style: 'full',
        media: P('00'),
        topLeft: '/// CASE_STUDY — CONCERT OPENING FILM',
        topRight: 'Taipei, TW — 2020',
        kicker: '/// 美秀集團 Amazing Show',
        title: ['八宝山', '<em>Opening</em>'],
        sub: '美秀集團《八宝山》演唱會開場影片',
    },

    film: {
        vimeo: '388804639',
        label: 'Opening Film',
        meta: '美秀集團 八宝山 OPENING — Full Movie',
        poster: P('02'),
    },

    meta: [
        ['Client', '美秀集團 Amazing Show'],
        ['Agency', 'INTO FLOW'],
        ['Services', '3D Art<br>Motion Design<br>VFX'],
        ['Year', '2020'],
    ],

    blocks: [
        { type: 'statement', zh: '低科技發明家電火王<br>最新覺醒科技——<em>炫炮 3.0</em>', en: '究竟這帶領人類橫跨兩個維度的偉大發明，會為這個世界帶來什麼劇烈的改變呢？' },

        { type: 'film' },

        { type: 'media', size: 'full', src: P('01'), aspect: '16/9' },
        { type: 'gallery', cols: 2, aspect: '16/9', items: [V('g1'), V('g2')] },
        { type: 'media', size: 'full', src: P('04'), aspect: '16/9' },

        { type: 'chapter', no: '01', en: 'Evolution of Xuan Pao', zh: '炫炮進化史' },
        {
            type: 'story', aspect: '16/9',
            steps: [
                { label: 'Ver. 1.0', title: '炫炮 1.0', media: P('05') },
                { label: 'Ver. 1.5', title: '炫炮 1.5', media: P('06') },
                { label: 'Ver. 2.1', title: '炫炮 2.1', media: P('07') },
                { label: 'Ver. 3.0', title: '炫炮 3.0', media: P('08') },
            ],
        },

        {
            type: 'text', layout: 'split', title: '八宝山 OPENING',
            zh: '與 INTO FLOW 一起為美秀集團《八宝山》演唱會打造開場影片。叉圈負責片中的 3D 美術、動態設計與視覺特效。',
            en: 'An opening film for Amazing Show’s Babaoshan concert, made with INTO FLOW. Nonxo handled the 3D art, motion design and VFX.',
        },
    ],

    credits: [
        { group: 'Production', people: [['Concert Director', '劉柏君'], ['Production Company', 'INTO FLOW'], ['Director', '林宏叡 Reago Lin'], ['Producer', '謝焜宏'], ['Screenwriter', '劉修齊、林宏叡'], ['Script Supervisor', '洪資盛'], ['Line Producer', '賴亭妤']] },
        { group: 'Camera & Light', people: [['Director of Photography', '高興萱'], ['1st AC', '鍾庭勛'], ['2nd AC', '王奕儒'], ['Gaffer', '楊奇澔'], ['1st Best Boy', '呂正平'], ['Assistant Best Boy', '賴怡安、鄭嘉']] },
        { group: 'Art & Sound', people: [['Art Director', '賴儀恬'], ['Stylist', '廖貽暄'], ['Hair & Make-up', '芃諭'], ['Sound', '游寓紳'], ['Boom Operator', '何芳儀'], ['Music', 'Lagama Macy 李奕箴'], ['Sound Mixer', 'Dennis Chang'], ['Grip', '熊浩澤']] },
        { group: 'Post', people: [['Colorist', '高興萱 Reago'], ['Narrator', '官靖剛、陳季英'], ['Clothing Sponsor', 'Kaykenchen, Plateau Studio'], ['3D Art, Motion & VFX', '叉圈 Nonxo® Workshop']] },
    ],

    next: { title: 'King of Light 電火王', href: './case.html?p=kingoflight', accent: '#E2231A' },
});
})();
