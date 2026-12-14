/* =========================================================
   案例：台南甜不甜 Tainan Sweet — 臺南市觀光旅遊局
   網址：case.html?p=tainansweet
   圖片來源：舊網站 tainansweet.html（依舊站圖片順序編排）
   ========================================================= */
(function () {
const I = './img/works/2019/tainansweet/';
const P = (n) => I + `ts-${n}.webp`;

NONXO_CASE({
    id: 'tainansweet',
    pageTitle: '台南甜不甜 — Tainan Sweet',
    year: '2019',

    theme: {
        accent: '#3E7BD9',          // 主色：女主角的藍髮
        heroBg: '#2a2230',
        page: { bg: '#F8E4E1', text: '#231c22', border: 'rgba(0,0,0,.12)', secondary: '#7a6670' },   // 糖果粉
    },

    hero: {
        style: 'full',
        media: P('11'),
        topLeft: '/// CASE_STUDY — BRAND FILM',
        topRight: 'Tainan, TW — 2019',
        kicker: '/// Tainan City Government Tourism Bureau',
        title: ['Tainan', '<em>Sweet</em>'],
        sub: '台南甜不甜 — 臺南觀光形象影片',
    },

    film: {
        vimeo: '381873213',
        label: 'Brand Film',
        meta: '台南甜不甜 Tainan Sweet',
        poster: P('12'),
    },

    meta: [
        ['Client', '臺南市觀光旅遊局'],
        ['Agency', '赤兔影像'],
        ['Services', '3D Art<br>Motion Design<br>VFX<br>Title Design'],
        ['Year', '2019'],
    ],

    blocks: [
        { type: 'statement', zh: '山明水秀、<em>甜在心頭</em>、<br>告白都成功。', en: 'A sugar-level guide to Tainan.' },

        { type: 'film' },

        { type: 'chapter', no: '01', en: 'Sugar Levels', zh: '台南的甜度' },
        {
            type: 'story', aspect: '16/9',
            steps: [
                { label: '三分糖', title: '台南青', zh: '清爽香甜', media: P('03') },
                { label: '五分糖', title: '台南美', zh: '細細回甘', media: P('09') },
                { label: '七分糖', title: '台南食', zh: '甜而不膩', media: P('06') },
                { label: '十分糖', title: '台南人', zh: '甜進心裡', media: P('10') },
            ],
        },

        { type: 'gallery', cols: 2, aspect: '16/9', items: [P('02'), P('04')] },
        { type: 'gallery', cols: 2, aspect: '16/9', items: [P('05'), P('07')] },
        { type: 'gallery', cols: 2, aspect: '16/9', items: [P('01'), P('08')] },
        { type: 'media', size: 'full', src: P('13'), aspect: '16/9' },
    ],

    credits: [
        { group: 'Production', people: [['Client', '臺南市觀光旅遊局'], ['Production', '赤兔影像製作有限公司'], ['Band', '甜約翰 SweetJohn'], ['Executive Producers', '王威人、詹前俊'], ['Director & Script', '李邱熙'], ['Producer', '朱芸廷'], ['Line Producer', '楊維芳'], ['Production Assistant', '游士弘']] },
        { group: 'Camera & Light', people: [['Cinematography', '高興萱'], ['1st AC', '陳奕麟'], ['Camera Assistant', '董士宇'], ['Lighting', '楊奇澔'], ['Aerial', '林育為、張凱捷']] },
        { group: 'Art', people: [['Art', '陳品融'], ['Styling', '王禎旎'], ['Hair & Make-up', '王禎旎、彭虹禎']] },
        { group: 'Post', people: [['Editing', '吳霽千'], ['Color', '阿鞭'], ['Marketing', 'Tino'], ['3D, Motion, VFX & Titles', '叉圈 Nonxo® Workshop']] },
    ],

    next: { title: 'Singularity 數位奇點獎', href: './case.html?p=singularity', accent: '#A9D8F0' },
});
})();
