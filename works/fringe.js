/* =========================================================
   案例：2019 台北藝穗節 Taipei Fringe Festival 形象影片
   網址：case.html?p=fringe
   圖片來源：舊網站 taipei_fringefestival.html（依舊站圖片順序編排）
   ========================================================= */
(function () {
const I = './img/works/2019/fringe/';
const V = (n) => ({ src: I + `ff-${n}.mp4`, poster: I + `ff-${n}-poster.webp` });
const P = (n) => I + `ff-${n}.webp`;

NONXO_CASE({
    id: 'fringe',
    pageTitle: '台北藝穗節 — Taipei Fringe Festival 2019',
    year: '2019',

    theme: {
        accent: '#3FE0C0',          // 主色：藝穗之花標誌動態的青綠光
        heroBg: '#050807',
        page: { bg: '#0c1110', text: '#ecefe9', border: 'rgba(255,255,255,.12)', secondary: '#9aa39d' },   // 劇場熄燈後的暗
    },

    hero: {
        style: 'full',
        media: P('11'),
        topLeft: '/// CASE_STUDY — BRAND FILM',
        topRight: 'Taipei, TW — 2019',
        kicker: '/// Department of Cultural Affairs, Taipei City Government',
        title: ['Taipei', '<em>Fringe</em>'],
        sub: '2019 台北藝穗節 形象影片',
    },

    film: {
        vimeo: '390917478',
        label: 'Brand Film',
        meta: '台北藝穗節 Taipei Fringe Festival 2019',
        poster: P('04'),
    },

    meta: [
        ['Client', '臺北市政府文化局<br>台北藝穗節'],
        ['Agency', 'INTO FLOW'],
        ['Services', '3D Art<br>Typography Motion<br>VFX'],
        ['Year', '2019'],
    ],

    blocks: [
        { type: 'statement', zh: '我最美好的時光，<br><em>已經結束。</em>', en: '——— 秋水仙花語' },

        { type: 'film' },

        { type: 'text', layout: 'center', zh: '忙碌　熙攘　跌撞　受傷<br>世界在妳奔跑時仍不停擺盪。<br><br>然而時光荏苒　儘管時光荏苒<br>妳依舊是我　我依舊是妳<br>許妳　我最美好的時光……' },
        { type: 'media', size: 'full', src: P('01'), aspect: '1920/816' },
        { type: 'chapter', no: '01', en: 'Logo Animation', zh: '標誌動態' },
        { type: 'media', size: 'inset', ...V('logo'), aspect: '1/1', bg: '#000' },

        {
            type: 'story', aspect: '1920/816',
            steps: [
                { label: '01', title: '然而美好時光已經結束', media: P('06') },
                { label: '02', title: '儘管已經結束', media: P('07') },
                { label: '03', title: '妳依舊美麗', media: P('08') },
                { label: '04', title: '而我也依舊　懷念妳。', media: P('10') },
            ],
        },

        { type: 'film', film: { vimeo: '391011612', label: 'Film 02', meta: '台北藝穗節 Taipei Fringe Festival 2019', poster: P('12') } },
    ],

    credits: [
        { group: 'Production', people: [['Production Company', 'INTO FLOW'], ['Director', '林宏叡'], ['Assistant Director', '郭鈞涵'], ['Producer', '林慈心'], ['Production Assistant', '黃炳瑞']] },
        { group: 'Camera & Light', people: [['Cinematography', '謝宗諭'], ['1st AC', '張育甄'], ['2nd AC', '蘇品豪'], ['Lighting', '蘇志博（安東尼）'], ['Lighting Assistant', '李承軒、黃怡婷']] },
        { group: 'Art & Cast', people: [['Wardrobe', '吳威威'], ['Hair & Make-up', '陳芃諭'], ['Grip', '輝哥'], ['Cast', '周力行、劉郁川、張祐昕']] },
        { group: 'Post', people: [['Graphic Design', '徐毅驊'], ['Editing & Color', 'Reago'], ['Music', '美秀集團 狗柏'], ['3D Art / Typography Motion / VFX', '叉圈 Nonxo® Workshop']] },
    ],

    next: { title: 'Tainan Sweet 台南甜不甜', href: './case.html?p=tainansweet', accent: '#3E7BD9' },
});
})();
