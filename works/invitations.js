/* =========================================================
   案例：Invitations（2021 解封派對邀請卡）
   網址：case.html?p=invitations
   排版順序參考 HC 的 Behance（131531273），圖片來自原始檔，已轉成網頁用檔案放在 img/works/2021/invitations/
   ========================================================= */
(function () {
const I = './img/works/2021/invitations/';
const V = (n) => ({ src: I + `inv-${n}.mp4`, poster: I + `inv-${n}-poster.webp` });   // GIF 已轉成 mp4

NONXO_CASE({
    id: 'invitations',
    pageTitle: 'Invitations',
    year: '2021',

    // 這個案子的專屬配色：取自邀請卡上的橘色標籤
    theme: {
        accent: '#F39C4B',
        heroBg: '#000',
    },

    hero: {
        style: 'split',             // 左字右圖（整個主視覺固定 16:9）
        media: V('03'),              // 封面：塑膠袋邀請卡動圖（03reflection.gif 轉成 mp4）
        below: { ticker: '<b>Y.</b><i class="tk-arrow"></i><span class="tk-light">2021</span>', bg: '#000', speed: 14 },   // 主視覺正下方、間距 0：Y. → 2021 跑馬燈（用文字做，放大也清楚）
        topLeft: '/// CASE_STUDY — INVITATIONS',
        topRight: 'Taipei, TW — 2021',
        kicker: '/// Studio NONXO :Party',
        title: ['Invi—', 'tations<em>.</em>'],
        sub: '解封派對邀請卡',
    },

    // 案件資訊：[標題, 內容, (連結)]
    meta: [
        ['Client', 'Studio NONXO<br>自主企劃'],
        ['Services', '3D / Motion<br>Graphic Design'],
        ['Year', '2021'],
        ['Behance', 'View on Behance', 'https://www.behance.net/gallery/131531273/Invitations-Nonxo'],
    ],

    // 以下順序照 Behance
    blocks: [
        { type: 'media', size: 'full', src: I + 'inv-02.webp', aspect: '1400/2458' },   // HC：第一張超長圖寬度 100%

        { type: 'statement', zh: '疫情逐漸解封，我們辦了一場派對，<br>為久未見面的朋友們設計了一組<em>邀請卡</em>。', en: 'As restrictions eased, we threw a party for old friends we hadn’t seen in a long time — and designed a set of invitation cards for them.' },

        { type: 'media', size: 'full', src: I + 'inv-party.webp', aspect: '2800/756', bg: '#17171a' },   // 派對照片拼貼
        { type: 'media', size: 'inset', src: I + 'inv-04.webp', aspect: '1/1', bg: '#000' },   // 袋裝 :PARTY 高解析圖（動圖用在主視覺）

        { type: 'text', layout: 'center',
          zh: '是虛擬的、不可觸碰的；<br>是有機的、或許是塑料製的；<br>是漂浮的、也或許是靜止態的。',
          en: ['The cards are virtual, untouchable.', 'They are organic, or perhaps made of plastic.', 'They are floating, or they might be stationary.'] },

        { type: 'gallery', cols: 2, aspect: '16/9', items: [I + 'inv-05.webp', I + 'inv-06.webp'] },
        { type: 'gallery', cols: 2, aspect: '16/9', tight: true, items: [I + 'inv-07.webp', I + 'inv-08.webp'] },
        { type: 'media', size: 'full', src: I + 'inv-09.webp', aspect: '1921/1349', tight: true },

        { type: 'text', layout: 'split',
          title: 'Revealing / Concealing<br>Exposing / Protecting',
          zh: '揭露／隱藏　暴露／保護<br><br>這些面罩、手套還有惱人的壓克力罩，我們仍然無法觸及彼此。如同這份只是虛擬的卡片，仍然需要包裹著塑膠套。',
          en: ['The masks, the gloves, and the annoying acrylic covers — still, we can’t touch each other.', 'Just as this virtual card still needs to be wrapped in a plastic sleeve.'] },

        { type: 'gallery', cols: 2, aspect: '1/1', items: [I + 'inv-10.webp', I + 'inv-11.webp'] },

        { type: 'statement', zh: '我們能回到<em>正常的生活</em>嗎？', en: 'Could we resume our normal lives?' },
    ],

    credits: [
        { group: 'Studio', people: [['', 'Studio NONXO'], ['Design & Animation', '@studio.nonxo']] },
    ],

    next: { title:"Moore's Law × ASE 40", href:'./case.html?p=ase40', accent:'#0E9A94' },   // accent = 下一個案子的標準色
});
})();
