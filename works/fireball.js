/* =========================================================
   案例：火球祭 FireBall Fest 2023 — 宣傳片 2D 火焰特效
   網址：case.html?p=fireball
   素材來源：K:\01_Case\Case_2023\0816__火球祭
   ========================================================= */
(function () {
const I = './img/works/2023/fireball/';
const V = (n) => ({ src: I + `fb-${n}.mp4`, poster: I + `fb-${n}-poster.webp` });

NONXO_CASE({
    id: 'fireball',
    pageTitle: 'FireBall Fest 2023 — 火球祭宣傳片火焰特效',
    year: '2023',

    theme: {
        accent: '#FF4D00',          // 主色：熾熱火焰橘紅
        heroBg: '#000000',
        page: { bg: '#0b0909', text: '#f0ece9', border: 'rgba(255,255,255,.12)', secondary: '#968d89' },
    },

    hero: {
        style: 'full',
        media: V('hero'),
        topLeft: '/// CASE_STUDY — 2D VFX',
        topRight: 'Taiwan — 2023',
        kicker: '/// FireBall Fest 火球祭',
        title: ['FireBall', '<em>Fest</em>'],
        sub: '2023 火球祭宣傳片 — 2D 火焰視覺特效與合成',
    },

    meta: [
        ['Client', '火球祭<br>FireBall Fest'],
        ['Services', '2D FX Animation / VFX<br>Compositing'],
        ['Year', '2023'],
    ],

    blocks: [
        {
            type: 'statement',
            zh: '在實拍畫面裡點燃<em>失控的火焰</em>，<br>替搖滾音樂祭注入最直覺的熱度。',
            en: 'Igniting stylized 2D flame FX directly onto live action for Taiwan’s iconic rock festival.',
        },
        {
            type: 'text', layout: 'split', title: '設計理念',
            zh: [
                '由滅火器樂團發起的「火球祭 FireBall Fest」向來以直率、熱血與無畏的搖滾精神著稱。我們負責 2023 火球祭宣傳片中的關鍵 2D 火焰特效與後期合成——不走冰冷寫實的 3D 模擬，而是以充滿漫畫爆發力與手繪張力的風格化火焰，直接附著於演員動作、道具與鏡頭運動之上。',
                '每一顆特效鏡頭都依據實拍的運鏡追蹤與光線反射重新調校發光層次，讓熾熱的橘黃色火舌在銀幕上既像音樂祭現場的躁動能量，又帶著強烈幽默感，一秒點燃觀眾對火球祭的期待。',
            ],
            en: [
                'Founded by Fire EX., FireBall Fest is synonymous with raw punk energy. For the 2023 festival promo, we crafted stylized 2D flame VFX composited directly into live-action shots — choosing punchy, graphic heat over photorealistic CG.',
                'Each shot was motion-tracked and relit into the live plates so every burst of fire lands with comic timing and rock-show intensity.',
            ],
        },

        // 01 五組火焰特效鏡頭
        { type: 'chapter', no: '01', en: 'Flame VFX Shots', zh: '五組火焰特效鏡頭拆解' },
        {
            type: 'gallery', cols: 2, aspect: '16/9',
            items: [
                { ...V('f4'), caption: 'SHOT 04 — 火焰爆發合成' },
                { ...V('f5'), caption: 'SHOT 05 — 動態火舌追蹤' },
            ],
        },
        {
            type: 'gallery', cols: 3, aspect: '16/9',
            items: [
                { ...V('f1'), caption: 'SHOT 01 — 瞬間點燃' },
                { ...V('f2'), caption: 'SHOT 02 — 火焰延伸' },
                { ...V('f3'), caption: 'SHOT 03 — 熱度疊加' },
            ],
        },

        // 02 宣傳片節錄
        { type: 'chapter', no: '02', en: 'Promo Excerpt', zh: '宣傳片畫面節錄' },
        { type: 'media', size: 'full', ...V('promo'), aspect: '16/9', caption: 'FireBall Fest 2023 Promo — Live Action × 2D Flame VFX' },

        {
            type: 'statement',
            zh: '燃燒吧，<em>火球祭</em>。',
            en: 'Turn up the heat — see you in the pit.',
        },
    ],

    credits: [
        { group: 'Client', people: [['', '火球祭 FireBall Fest']] },
        { group: 'VFX — nonxo studio', people: [['2D FX & Compositing', 'Studio Nonxo']] },
    ],

    next: { title: 'ISLAND 133 — Norway', href: './case.html?p=island133', accent: '#2CE0B8' },
});
})();
