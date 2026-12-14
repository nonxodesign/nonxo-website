/* =========================================================
   案例：利加隆 Legalon《返肝》— 創意短影音（AI 影像）
   網址：case.html?p=legalon
   圖片來源：E:\Case\2026_case\1102_利加隆_AI
     成片截圖 = export\1125__利加隆單卡_ForTC\大檔（S02-1、S02-2 超過大小上限，用同資料夾的小檔）
     製作過程 = Footage\AiGEN（角色表、場景、返肝製作表）
   ========================================================= */
(function () {
const I = './img/works/2026/legalon/';
const P = (n) => I + `lg-${n}.webp`;
const V = (n) => ({ src: I + `lg-${n}.mp4`, poster: I + `lg-${n}-poster.webp` });

NONXO_CASE({
    id: 'legalon',
    pageTitle: 'Legalon《返肝》— AI Short Film',
    year: '2026',

    theme: {
        accent: '#E5262A',          // 主色：走廊盡頭那道紅光
        heroBg: '#000000',
        page: { bg: '#0b0f0e', text: '#e9ece8', border: 'rgba(255,255,255,.12)', secondary: '#8d9894' },   // 深夜辦公室的墨綠黑
    },

    hero: {
        style: 'full',
        media: V('hero'),
        topLeft: '/// CASE_STUDY — AI FILM',
        topRight: 'Taipei, TW — 2026',
        kicker: '/// Legalon Short-form Video',
        title: ['Legalon', '<em>返肝</em>'],
        sub: '德國利加隆 — 創意短影音《返肝》',
    },

    meta: [
        ['Client', '德國利加隆<br>Legalon'],
        ['Agency', 'HSIEHAD'],
        ['Services', 'AI Image &amp; Video<br>Character Design<br>Compositing'],
        ['Format', '30" / 15" Short-form'],
        ['Year', '2026'],
    ],

    blocks: [
        { type: 'statement', zh: '你是忘記了，<br>還是害怕想起你的<em>脂肪肝</em>？', en: 'Did you forget — or are you afraid to remember your fatty liver?' },
        {
            type: 'text', layout: 'split', title: '把傷肝的日常，拍成一部鬼片',
            zh: '熬夜加班、應酬喝酒、宵夜炸物和手搖飲——這些上班族習以為常的小事，日積月累，最後都堆在肝上。我們借用台灣校園恐怖片的氛圍與經典台詞，把這些傷肝行為化成一隻窮追不捨的「脂肪肝怪物」，在深夜的辦公室裡等著主角。<br><br>短影音只有幾秒鐘留住觀眾，所以整支片用驚悚片的節奏推進：雷聲、封條、滴落的油脂、一字一字跳出的「小心・你・的・肝」，最後在最恐怖的時刻，讓怪物遞出一盒利加隆，把緊張一口氣轉成記憶點。',
            en: 'Late nights, drinking with clients, fried snacks and bubble tea — small office habits that quietly pile up on the liver. Borrowing the mood of Taiwanese horror, we turned them into a fatty-liver monster that hunts our hero through an empty office at night. Built for short-form attention, the film runs on horror pacing, and at the scariest moment the monster hands over a box of Legalon.',
        },
        { type: 'media', size: 'full', ...V('v-hall'), aspect: '16/9' },

        // 01 深夜
        { type: 'chapter', no: '01', en: 'Midnight Office', zh: '深夜的辦公室' },
        { type: 'media', size: 'full', src: P('s01-2'), aspect: '4/3' },
        { type: 'gallery', cols: 2, aspect: '4/3', items: [P('s01-1'), P('s01-3')] },
        { type: 'media', size: 'inset', src: P('s01-4'), aspect: '4/3' },
        { type: 'media', size: 'full', ...V('v-seal'), aspect: '4/3', caption: '封條上寫著「油脂積聚」「日久成患」' },
        { type: 'statement', zh: '「油脂……<em>積聚</em>……」', en: 'Fat… building up…' },

        // 02 回憶
        { type: 'chapter', no: '02', en: 'Flashback', zh: '日久成患' },
        { type: 'text', layout: 'split', zh: '回憶段落改用偏暖的復古色調：熱炒店的乾杯、外送袋裡滿滿的炸物，還有加班時螢幕上突然浮現的超音波影像。', en: 'The flashback shifts to a warm, retro grade — beer at the stir-fry restaurant, a delivery bag of fried food, and an ultrasound scan that appears on every screen.' },
        { type: 'gallery', cols: 2, aspect: '4/3', items: [P('s02-1'), P('s02-2')] },
        { type: 'gallery', cols: 2, aspect: '4/3', items: [{ src: P('s02-3a'), caption: '加班' }, { src: P('s02-3b'), caption: '每一台螢幕都變成超音波' }] },
        { type: 'media', size: 'full', ...V('v-steps'), aspect: '4/3', caption: '油脂隨著腳步滴落' },
        { type: 'gallery', cols: 2, aspect: '4/3', items: [P('s02-5'), P('s02-6')] },
        { type: 'statement', zh: '小心・你・的・<em>肝</em>', en: 'Watch — your — liver.' },

        // 03 肝人
        { type: 'chapter', no: '03', en: 'The Liver Monster', zh: '肝人' },
        { type: 'gallery', cols: 2, aspect: '4/3', items: [P('s04-1'), P('s04-2')] },
        { type: 'media', size: 'full', ...V('v-chase'), aspect: '4/3' },
        { type: 'gallery', cols: 2, aspect: '4/3', items: [P('s04-4a'), P('s04-4b')] },
        { type: 'media', size: 'full', ...V('v-monster'), aspect: '4/3' },
        { type: 'media', size: 'inset', src: P('s04-7'), aspect: '4/3', caption: '「不要——！」' },
        { type: 'gallery', cols: 2, aspect: '4/3', items: [P('s04-8'), P('s04-9')] },
        { type: 'statement', zh: '德國利加隆，打擊<em>脂肪肝</em>。', en: 'Legalon — fight fatty liver.' },

        // 04 幕後
        { type: 'chapter', no: '04', en: 'Behind the Scene', zh: '實拍 × AI' },
        {
            type: 'text', layout: 'split', title: '真人表演，AI 造景',
            zh: '每一顆鏡頭都先在攝影棚實拍演員的表演，再用 AI 生成場景、燈光與怪物。實拍保住了表情和動作的真實感，AI 則負責棚內做不到的空間與氛圍。下面這顆辦公室鏡頭，三張畫面是同一格：桌子、檯燈、文件夾的位置都一樣，只有世界換掉了。',
            en: 'Every shot starts with a real performance on a studio stage; AI then builds the set, the light and the monster. In the office shot below, all three images are the same frame — desk, lamp and folders stay exactly in place; only the world around them changes.',
        },
        {
            type: 'story', aspect: '2400/1465',
            steps: [
                { label: 'STEP 01', title: '棚內實拍', media: P('ob-plate'), zh: '白棚裡只有一張桌子、幾樣道具和演員。這一格的構圖、走位和表演，就是 AI 生成的依據。', en: 'A white stage, one desk, a few props and the actor — the framing, blocking and performance drive the generation.' },
                { label: 'STEP 02', title: 'AI 生成', media: P('ob-ai'), zh: '保留實拍的構圖與動作，把白棚換成深夜空無一人的辦公室，窗外透進紅光。', en: 'Same framing and motion; the stage becomes an empty office at night, with red light leaking through the windows.' },
                { label: 'STEP 03', title: '調光完成', media: P('ob-grade'), zh: '最後統一全片的墨綠與紅光，壓暗環境，把視線留在主角身上。', en: 'The final grade brings in the film’s deep green and red, darkening the room and keeping the eye on our hero.' },
            ],
        },
        { type: 'gallery', cols: 2, aspect: '1600/976', items: [{ ...V('v-ob-plate'), caption: '實拍' }, { ...V('v-ob-grade'), caption: '完成畫面' }] },

        // 05 美術設定
        { type: 'chapter', no: '05', en: 'Look Development', zh: '角色與分鏡' },
        { type: 'text', layout: 'split', title: '肝人的誕生', zh: '怪物的造型經過六個版本：從一顆模糊的黃色腫塊，到看得出左右葉的肝臟形狀，最後加上脂肪顆粒與血管紋路，讓它既噁心又一眼認得出是「肝」。', en: 'The monster went through six versions — from a vague yellow lump to a readable two-lobed liver, finally covered in fat nodules and veins: gross, but unmistakably a liver.' },
        { type: 'gallery', cols: 4, aspect: '2/3', items: [{ src: P('c-v1'), caption: 'v1' }, { src: P('c-v3'), caption: 'v3' }, { src: P('c-v5'), caption: 'v5' }, { src: P('c-v6f'), caption: 'v6' }] },
        { type: 'media', size: 'full', src: P('c-final'), aspect: '2352/1760', caption: '最終角色表' },
        { type: 'text', layout: 'split', title: '分鏡', zh: '開拍前先用 AI 把每一顆鏡頭做成定格分鏡，跟客戶確認場景、光線和角色比例，現場再照著分鏡拍。', en: 'Before the shoot, every shot was built as an AI style frame to lock set, light and character scale with the client; the shoot then followed the frames.' },
        { type: 'gallery', cols: 2, aspect: '4/3', items: [P('sf-01'), P('sf-02'), P('sf-03'), P('sf-04'), P('sf-05'), P('sf-06'), P('sf-07'), P('sf-08')] },
        { type: 'gallery', cols: 2, items: [{ src: P('set-hall'), aspect: '3/2', caption: '走廊場景設定' }, { src: P('c-man'), aspect: '16/9', caption: '主角角色表' }] },

        // 最後：炸雞前後
        { type: 'statement', zh: '看完了，<br>你還<em>想吃</em>嗎？', en: 'Still hungry?' },
        { type: 'gallery', cols: 2, aspect: '4/3', items: [{ src: P('fc-plate'), caption: '實拍' }, { src: P('fc-ai'), caption: 'AI 生成' }] },
    ],

    credits: [
        { group: 'Client', people: [['', '德國利加隆 Legalon']] },
        { group: 'Agency', people: [['', 'HSIEHAD']] },
        { group: 'AI / VFX — nonxo studio', people: [['AI Film & VFX', 'Studio Nonxo']] },
    ],

    next: { title: 'YMS Wild Guests', href: './case.html?p=yms', accent: '#3E7D46' },
});
})();
