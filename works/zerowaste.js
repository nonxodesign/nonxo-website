/* =========================================================
   案例：Zero Waste Fashion — Wear The Ocean Story
   網址：case.html?p=zerowaste
   圖片來源：Behance 匯出（130368109），依 Behance 圖片順序編排
   ========================================================= */
(function () {
const I = './img/works/2021/zerowaste/';
const V = (n) => ({ src: I + `zw-${n}.mp4`, poster: I + `zw-${n}-poster.webp` });
const P = (n) => I + `zw-${n}.webp`;

NONXO_CASE({
    id: 'zerowaste',
    pageTitle: 'Zero Waste Fashion — Wear The Ocean Story',
    year: '2021',

    theme: {
        accent: '#B7A6FF',          // 主色：星塵的藍紫光
        heroBg: '#0b0f2e',
        page: { bg: '#111c3d', text: '#eef0ff', border: 'rgba(255,255,255,.16)', secondary: '#b9c0ea' },   // 回收丹寧的靛藍
    },

    hero: {
        style: 'full',
        media: V('10'),
        topLeft: '/// CASE_STUDY — FASHION FILM',
        topRight: 'Taipei / London — 2021',
        kicker: '/// Story Wear × Chi Po-lin Foundation',
        title: ['Zero Waste', '<em>Fashion</em>'],
        sub: '看見齊柏林基金會 × 零廢棄時尚 Story Wear',
    },

    meta: [
        ['Client', '看見齊柏林基金會<br>Story Wear'],
        ['Production', 'Seven Box'],
        ['Services', 'Animation & VFX<br>Compositing'],
        ['Year', '2021'],
        ['Behance', 'View on Behance', 'https://www.behance.net/gallery/130368109/Zero-Waste-Fashion-Wear-The-Ocean-Story'],
    ],

    blocks: [
        { type: 'media', size: 'full', src: P('01'), aspect: '1920/1081' },
        { type: 'media', size: 'full', src: P('02'), aspect: '1920/475', tight: true },
        {
            type: 'text', layout: 'split', title: 'Wear The Ocean Story',
            zh: '我們受邀為看見齊柏林基金會 × 零廢棄時尚 Story Wear 進行動畫與實體拍攝合成設計。以回收布料的丹寧色系結合服裝設計師的理念，點滴匯流而成的星塵宇宙微光，開拓永續時尚的先驅。',
            en: 'A series of visual films for the Chi Po-lin Foundation × Zero Waste Fashion — Story Wear. The denim of recycled fabrics and the designers’ ideas become shimmering stardust, pioneering sustainable fashion.',
        },
        { type: 'media', size: 'full', ...V('03'), aspect: '1400/400' },

        { type: 'statement', zh: '在無盡的<em>宇宙和海洋</em>之下', en: 'Under the infinite universe and ocean' },
        {
            type: 'text', layout: 'split',
            zh: '在 Story Wear 服裝設計師的巧手下，廢棄的布料回收再製成了一件件富有意義的時裝，被深深影響的我們延伸了這樣的概念創作了藍紫色的星塵，遍布的星光象徵每一個人、每一件衣服、每一個故事，無限地循環再次編織了我們珍貴的海洋和宇宙。',
            en: 'Discarded fabrics become meaningful fashion in the hands of Story Wear’s designers. From that idea came blue-purple stardust — every star a person, a garment, a story — weaving our ocean and universe again in an endless cycle.',
        },
        { type: 'gallery', cols: 2, aspect: '600/338', items: [V('04'), V('05')] },
        { type: 'text', layout: 'center', zh: '永續的時尚將使我們能夠自信地踏在反射無限星光的鏡面舞台，<br>徜徉在無盡的遼闊之下。', en: 'Perpetual fashion lets us step onto a mirrored stage of starlight and wander under the endless expanse.' },
        { type: 'gallery', cols: 2, tight: false, items: [{ ...V('06'), aspect: '600/429' }, { ...V('07'), aspect: '600/343' }] },
        { type: 'gallery', cols: 2, tight: true, items: [{ ...V('08'), aspect: '600/343' }, { ...V('09'), aspect: '500/357' }] },
        { type: 'media', size: 'full', ...V('10'), aspect: '1400/788' },

        // 01 幕後
        { type: 'chapter', no: '01', en: 'Behind The Scene', zh: '幕後' },
        { type: 'gallery', cols: 3, aspect: '300/533', items: [V('11'), V('12'), V('13')] },
        { type: 'media', size: 'full', ...V('14'), aspect: '1400/750', caption: 'Thanks to EmberGen for speeding up the simulation work.' },
        { type: 'media', size: 'full', ...V('15'), aspect: '1400/788' },

        // 02 走秀
        { type: 'chapter', no: '02', en: 'Fashion Show', zh: '走秀演出' },
        { type: 'text', layout: 'split', zh: '@ London Fashion Week 2022<br>@ TPEFW SS22', en: 'Shown on the runway at London Fashion Week 2022 and Taipei Fashion Week SS22.' },
        { type: 'media', size: 'full', ...V('16'), aspect: '1400/500' },
    ],

    credits: [
        { group: 'Client', people: [['', '看見齊柏林基金會'], ['Fashion Design', 'Story Wear']] },
        { group: 'Production', people: [['Director', 'Kevin Yang'], ['DOP', 'Polo Huang'], ['Post', 'Seven Box']] },
        { group: 'Animation — nonxo studio', people: [['Animation & VFX', 'Studio Nonxo']] },
    ],

    next: { title: 'The Power of Design in TAICHUNG', href: './case.html?p=taichung', accent: '#2B6CB0' },
});
})();
