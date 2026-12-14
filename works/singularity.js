/* =========================================================
   案例：數位奇點獎 Digital Singularity Awards
   網址：case.html?p=singularity
   圖片來源：img/works/2021/singularity（高解析）＋舊網站 dsa-singularity.html 的概念圖
   ========================================================= */
(function () {
const I = './img/works/2021/singularity/';
const V = (n) => ({ src: I + `sg-${n}.mp4`, poster: I + `sg-${n}-poster.webp` });
const P = (n) => I + `sg-${n}.webp`;

NONXO_CASE({
    id: 'singularity',
    pageTitle: '數位奇點獎 — Digital Singularity Awards',
    year: '2021',

    theme: {
        accent: '#A9D8F0',          // 主色：玻璃球體的冷光
        heroBg: '#0b0c0e',
        page: { bg: '#111316', text: '#e8ecef', border: 'rgba(255,255,255,.12)', secondary: '#949aa2' },   // 石墨灰
    },

    hero: {
        style: 'full',
        media: P('02'),
        topLeft: '/// CASE_STUDY — AWARD TITLE FILM',
        topRight: 'Taipei, TW — 2021',
        kicker: '/// Digital Media and Marketing Association',
        title: ['Digital', '<em>Singularity</em>'],
        sub: '數位奇點獎 — 主視覺動畫',
    },

    film: {
        vimeo: '340476937',
        label: 'Title Film',
        meta: '數位奇點獎 Digital Singularity Awards',
        poster: P('c1-3'),
    },

    meta: [
        ['Client', '台灣數位媒體應用暨行銷協會<br>DMA'],
        ['Services', 'Direction<br>3D Art<br>Motion Design'],
        ['Year', '2021'],
    ],

    blocks: [
        { type: 'statement', zh: '萬物始於純粹——<em>「點」</em>', en: '相互延伸連接彼此而為「線」，終至匯聚成「面」。' },

        { type: 'film' },

        {
            type: 'text', layout: 'split', title: '點・線・面・奇點',
            zh: '萬物始於純粹——「點」，相互延伸連接彼此而為「線」，終至匯聚成「面」。「面」，乃至萬千婆娑最終幻化成玄黑奧秘的「奇點」。<br><br>然而，即便廣大恢弘如以億萬數點而構成的奇點，在大千世界中依然僅是構成萬物的點。',
            en: 'Everything begins with a point. Points connect into lines, lines gather into surfaces, and surfaces finally become a dark, mysterious singularity — which, however vast, is still only a point in the wider world.',
        },
        { type: 'gallery', cols: 2, aspect: '8/5', items: [{ src: P('concept'), bg: '#e9e9e9', fit: 'contain' }, { ...V('wire'), bg: '#ffffff', fit: 'contain' }] },

        { type: 'chapter', no: '01', en: 'From a Point to a Singularity', zh: '從點到奇點' },
        {
            type: 'story', aspect: '1/1',
            steps: [
                { label: 'Point', title: '點', zh: '出生自純粹之地，構成萬物的基礎單位點，', media: P('1-1-1') },
                { label: 'Line', title: '線', zh: '彼此相接，', media: P('4-3') },
                { label: 'Surface', title: '面', zh: '最終連成一顆巨大玄黑的球體，', media: P('2-3') },
                { label: 'Singularity', title: '奇點', zh: '然而這顆巨大球體亦是構成其他物體的基本單位。', media: P('2-2') },
            ],
        },
        {
            type: 'text', layout: 'split',
            zh: '所以無論是小光點或是巨大球體，都是我們所要傳達的「奇點」，而這些「奇點」使我們得以用更達觀的視野來看待這個世界，並且我們就更不能忽視個人的微小力量；當眾人的力量聚集起來的同時，這世界必會迎接引領未來的巨大轉捩點。',
            en: 'A tiny point of light and a giant sphere are both singularities. They let us see the world with a broader view — and remind us never to overlook the power of one person: when many come together, the world meets a turning point that leads the future.',
        },

        { type: 'gallery', cols: 2, aspect: '1/1', items: [P('4-1'), P('4-2')] },
        { type: 'media', size: 'full', src: P('4-5'), aspect: '2/1' },
        { type: 'media', size: 'full', src: P('4-6'), aspect: '2/1' },
        { type: 'gallery', cols: 2, aspect: '1/1', items: [P('01'), P('03')] },
        { type: 'gallery', cols: 2, aspect: '1/1', items: [P('4-4'), P('4-8')] },
        { type: 'media', size: 'full', src: P('4-7'), aspect: '2000/600' },
        { type: 'media', size: 'inset', src: P('board'), aspect: '1181/557', caption: 'Storyboard' },

        { type: 'statement', zh: '奇點是創新，<br>奇點是<em>轉變</em>。', en: '奇點代表極大的進步，也是擴大影響力的起點。——奇點獎精神' },
    ],

    next: { title: 'K Series', href: './case.html?p=kseries', accent: '#E1251B' },
});
})();
