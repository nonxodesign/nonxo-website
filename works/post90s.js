/* =========================================================
   案例：後難題短片輯 The Post‧90s Generation — 高雄電影節標準字
   網址：case.html?p=post90s
   圖片來源：Behance 匯出（214650551），依 Behance 圖片順序編排
   ========================================================= */
(function () {
const I = './img/works/2023/post90s/';
const V = (n) => ({ src: I + `p90-${n}.mp4`, poster: I + `p90-${n}-poster.webp` });
const P = (n) => I + `p90-${n}.webp`;

NONXO_CASE({
    id: 'post90s',
    pageTitle: '後難題短片輯 — The Post‧90s Generation',
    year: '2023',

    theme: {
        accent: '#FD6714',          // 主色：標準字「90」的橙
        heroBg: '#000000',
        page: { bg: '#f7f7f7', text: '#141414', border: 'rgba(0,0,0,.12)', secondary: '#5d5f64' },   // 跟設計稿一樣的紙白
    },

    hero: {
        style: 'split',
        media: V('02'),
        topLeft: '/// CASE_STUDY — LOGOTYPE DESIGN',
        topRight: 'Kaohsiung, TW — 2023',
        kicker: '/// Kaohsiung Film Festival × PTS',
        title: ['Post‧', '<em>90s</em>'],
        sub: 'The Post‧90s Generation — 後難題短片輯',
    },

    meta: [
        ['Client', '高雄市電影館<br>Kaohsiung Film Archive'],
        ['Services', 'Logotype Design<br>Graphic Design'],
        ['Year', '2023'],
        ['Behance', 'View on Behance', 'https://www.behance.net/gallery/214650551/-The-Post-90s-Generation'],
    ],

    blocks: [
        { type: 'media', size: 'full', src: P('01'), aspect: '1920/222', tight: true },
        { type: 'chapter', no: '01', en: 'Logotype Design', zh: '標準字設計' },
        { type: 'media', size: 'full', ...V('02'), aspect: '1400/594' },
        {
            type: 'text', layout: 'split', title: '後難題短片輯',
            zh: '很榮幸為高雄電影節設計標準字。2023 年，高雄電影館與公視合作系列主題：「後難題短片輯 The Post-90s Generation」，由三位台灣新銳導演推出三部全新創作短片，瞄準 90 世代的生存難題。',
            en: 'We designed the logotype for the Kaohsiung Film Festival. In 2023 the Kaohsiung Film Archive and Taiwan Public Television Service released The Post-90s Generation — three new short films by three young Taiwanese directors about the survival challenges of the post-90s generation.',
        },
        { type: 'media', size: 'full', src: P('03'), aspect: '1920/887' },

        { type: 'statement', zh: '源自於他者，<br>與<em>自我</em>的難題。', en: 'Derived from the dilemmas of the other — and the self.' },
        {
            type: 'text', layout: 'split',
            zh: '標準字創作靈感來自 90 世代的精神，以沾水筆塗鴉的藝術形式，詮釋年輕世代在面對難以解答的問題時的獨特思維與心境；這群人在壓力與混亂中摸索，但始終童心未泯，懷抱理想與創意，試圖以自己的方式解構與改變現狀。<br><br>設計中，以鮮明的橙色數字「90」為核心，表現出生命力與鬥志、筆畫中透露著厚實卻帶有趣味性的線條，象徵這個世代的創意與張力，並在數字上加上「雙眼」，展現這一代人對於外界壓力的觀察、反叛與抗爭，以及 90 世代面對挑戰的自我詮釋。',
            en: 'Dip-pen graffiti captures how a generation thinks and feels when facing questions without answers — feeling their way through pressure and chaos, yet still playful, idealistic and set on changing things their own way. At the centre is a vivid orange “90”, bold yet playful, with a pair of “eyes” that observe, rebel and push back against the pressure around them.',
        },
        { type: 'media', size: 'full', src: P('04'), aspect: '1400/849' },
        { type: 'media', size: 'full', src: P('05'), aspect: '1400/994' },
        { type: 'media', size: 'inset', src: P('06'), aspect: '1400/1815' },
        { type: 'media', size: 'full', ...V('07'), aspect: '1400/182' },
    ],

    credits: [
        { group: 'Client', people: [['', '高雄市電影館 Kaohsiung Film Archive']] },
        { group: 'nonxo studio', people: [['Production', '叉圈影畫 nonxo studio'], ['Creative Director', 'Heqian Chen'], ['Graphic Design', 'nonxo studio']] },
    ],

    next: { title: 'Liminal South', href: './case.html?p=liminal', accent: '#F2A7C6' },
});
})();
