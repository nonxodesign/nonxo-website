/* =========================================================
   案例：船愛 Maritime Glow — 衛武營建築投影光雕
   網址：case.html?p=maritime
   圖片來源：Behance 匯出（160743265），依 Behance 圖片順序編排
   3840×640 投影片段（Vimeo）已轉成網頁用 mp4（前 20 秒循環）
   ========================================================= */
(function () {
const I = './img/works/2023/maritime/';
const V = (n) => ({ src: I + `mg-${n}.mp4`, poster: I + `mg-${n}-poster.webp` });
const P = (n) => I + `mg-${n}.webp`;

NONXO_CASE({
    id: 'maritime',
    pageTitle: 'Maritime Glow — 船愛',
    year: '2023',

    theme: {
        accent: '#5FD4F4',          // 主色：鯨魚的冰藍光
        heroBg: '#05080d',
        page: { bg: '#0a1018', text: '#e4ecf2', border: 'rgba(255,255,255,.12)', secondary: '#8b97a6' },   // 深海藍底
    },

    hero: {
        style: 'full',
        media: V('hero'),
        topLeft: '/// CASE_STUDY — WEIWUYING',
        topRight: 'Kaohsiung, TW — 2023',
        kicker: '/// Projection Mapping',
        title: ['Maritime', 'Glow <em>船愛</em>'],
        sub: '虛實光影戲劇《船愛》— 衛武營建築投影',
    },

    film: {
        vimeo: '789137667',
        h: '08ce4e6b14',
        label: 'Showreel',
        meta: 'Projection Mapping — 1:09',
        poster: I + 'mg-film-poster.webp',
    },

    meta: [
        ['Venue', '衛武營國家藝術中心<br>Weiwuying, Kaohsiung'],
        ['Agency', 'Hexagon Creative'],
        ['Services', '2D & 3D Design<br>Animation<br>Projection Mapping'],
        ['Year', '2023'],
        ['Behance', 'View on Behance', 'https://www.behance.net/gallery/160743265/Maritime-Glow-Projection-Mapping'],
    ],

    blocks: [
        { type: 'statement', zh: '高雄的歷史與神話，<br>投映在<em>衛武營</em>的雙翼之上。', en: 'A Taiwanese opera musical, projected across the wings of Weiwuying.' },
        { type: 'media', size: 'full', src: P('01'), aspect: '1914/316', caption: 'MUSE Design Awards — Gold Winner, Exhibition & Events' },

        { type: 'film' },

        {
            type: 'text', layout: 'split', title: 'A Musical of Taiwanese Opera',
            zh: '船愛以高雄在地歷史著筆，融合臺灣本土胡撇仔戲、台客搖滾以及原住民古調吟唱的現代虛實整合戲劇，仰望這片土地的傳說與神話。這場表演集合臺灣豫劇團、明華園劇團等知名劇團與戲曲學校，十一團二校共同聯演，結合巨大建築投影光雕技術，帶給觀眾視覺與聽覺的饗宴。',
            en: 'Maritime Glow blends the history of Kaohsiung with Taiwanese opera, T.K. rock and aboriginal chanting. Eleven companies and two opera schools — including the Taiwan Bangzi Opera Company and Ming Hwa Yuan — perform together, framed by large-scale architectural projection mapping.',
        },
        { type: 'gallery', cols: 2, aspect: '4/3', items: [P('02'), P('03')] },

        // 01 投影動畫（3840 × 640）
        { type: 'chapter', no: '01', en: 'Projection', zh: '3840 × 640 投影動畫' },
        { type: 'media', size: 'full', ...V('s6-kid'), aspect: '1920/274' },
        { type: 'media', size: 'full', ...V('s1-whale'), aspect: '1920/316', tight: true, caption: 'Song I : To You of The Future 給未來的你 | 3840×640' },
        { type: 'media', size: 'full', ...V('s2-transition'), aspect: '1920/312', caption: 'Song II, Day & The Neon Nights @ Da-Guo-Ding | 3840×640' },
        { type: 'media', size: 'full', ...V('s4-transition'), aspect: '1920/300' },
        { type: 'media', size: 'full', ...V('s4-boat'), aspect: '1920/282', tight: true, caption: 'Song IV : Spring Mud 春泥 | 3840×640' },
        { type: 'media', size: 'full', ...V('s5-boat'), aspect: '1920/316', caption: 'Song V : The Pirates Pioneered Taiwan 海盜開台 | 3840×640' },
        { type: 'media', size: 'full', ...V('s6-swim'), aspect: '1920/276' },
        { type: 'media', size: 'full', ...V('s6-whale'), aspect: '1920/278', tight: true, caption: 'Song VI : Maritime Glow 船愛 | 3840×640' },

        // 02 動畫畫面
        { type: 'chapter', no: '02', en: 'Key Frames', zh: '動畫畫面' },
        { type: 'media', size: 'full', ...V('04'), aspect: '2/1' },
        { type: 'gallery', cols: 2, aspect: '16/9', tight: true, items: [P('05'), P('06')] },
        { type: 'media', size: 'full', src: P('07'), aspect: '1400/570' },
        { type: 'gallery', cols: 2, tight: true, items: [{ src: P('08'), aspect: '16/9' }, { src: P('09'), aspect: '1400/512' }] },
        { type: 'gallery', cols: 2, tight: true, items: [{ src: P('10'), aspect: '1400/512' }, { src: P('11'), aspect: '16/9' }] },
        { type: 'media', size: 'full', src: P('12'), aspect: '1400/467' },
        { type: 'gallery', cols: 3, aspect: '16/9', tight: true, items: [P('13'), P('14'), P('15')] },
        { type: 'gallery', cols: 2, aspect: '16/9', tight: true, items: [P('16'), P('17')] },
        { type: 'media', size: 'full', src: P('18'), aspect: '1400/467' },
        { type: 'media', size: 'full', src: P('19'), aspect: '2001/597', tight: true },
        { type: 'gallery', cols: 2, tight: true, items: [{ src: P('20'), aspect: '1400/472' }, { src: P('21'), aspect: '16/9' }] },
        { type: 'gallery', cols: 3, aspect: '16/9', tight: true, items: [P('22'), P('23'), P('24')] },
        { type: 'media', size: 'full', src: P('25'), aspect: '1400/418', tight: true },

        // 03 故事
        { type: 'chapter', no: '03', en: 'The Story', zh: '故事' },
        {
            type: 'text', layout: 'split',
            zh: [
                '船愛故事講述在 1960 年代，台灣政府因在越戰中支持美國，提供高雄港作為美軍戰艦暫時停靠的地方。船隻帶來的大量進口商品不僅讓大溝頂的百貨行商機繁盛、人聲鼎沸，服飾店也得以跟上世界時尚流行，歌曲中唱著「來喔！來喔！進口貨攏佇遮！」的歌詞就是當時的高雄繁榮的寫照。',
                '而高雄也因此成為美國軍人的絕佳度假勝地，間接帶動了七賢三路酒吧林立，劇中的酒女小紅對英挺帥氣的美國少校麥克就是在這樣一段美妙的背景下譜出一首首動人情曲。',
            ],
            en: 'In the 1960s Kaohsiung harbour hosted US warships during the Vietnam War. Imported goods filled the Da-Guo-Ding market and the bars of Qixian 3rd Road — the backdrop for the love songs between the bar girl Xiao Hong and Major Mike.',
        },

        {
            type: 'text', layout: 'split', title: '序曲　給未來的你',
            zh: '第一首歌，呈現古說書人講述台灣故事，以剪紙風格呈現抽象與奇幻的視覺。',
            en: 'To You of The Future — an ancient storyteller tells the story of Taiwan, in an abstract, paper-cut style.',
        },
        { type: 'media', size: 'full', ...V('26'), aspect: '600/123' },
        { type: 'media', size: 'full', ...V('27'), aspect: '1200/441', tight: true },

        {
            type: 'text', layout: 'split', title: '大溝頂、朋友、老戲院',
            zh: '台上演員進行演出的同時，背景以建築物及招牌營造氛圍，重現當時繁榮的高雄街道。',
            en: 'Da-Guo-Ding, Amigo & Old Theater — buildings and shop signs recreate the busy streets of old Kaohsiung behind the actors.',
        },
        { type: 'media', size: 'full', ...V('28'), aspect: '1400/393' },
        { type: 'media', size: 'full', ...V('29'), aspect: '1200/188', tight: true },
        { type: 'gallery', cols: 3, aspect: '16/9', tight: true, items: [P('30'), P('31'), P('32')] },

        {
            type: 'text', layout: 'split', title: '春泥',
            zh: '顏氏海盜船船身設計符合衛武營建築物的整體外觀，藉由鏡頭的運動，讓觀眾體會超大型海盜船停靠在岸的壯闊。',
            en: 'Spring Mud — the hull of Ngan’s pirate ship follows the shape of the building, so the camera move makes a giant ship dock on shore.',
        },
        { type: 'gallery', cols: 2, items: [{ ...V('33'), aspect: '600/338' }, { ...V('34'), aspect: '600/234' }] },

        {
            type: 'text', layout: 'split', title: '海盜開台',
            zh: '中間擺放巨型羅盤，引導當時來往台灣進行貿易的船隻，船隻受指引從建築物左右兩側緩慢駛進，呈現當時海上貿易的繁華。',
            en: 'The Pirates Pioneered Taiwan — a giant compass guides trading ships in from both wings of the building.',
        },
        { type: 'media', size: 'full', ...V('35'), aspect: '600/228' },
        { type: 'media', size: 'full', ...V('36'), aspect: '600/123', tight: true },
        { type: 'media', size: 'full', src: P('37'), aspect: '1400/232', tight: true },

        {
            type: 'text', layout: 'split', title: '船愛',
            zh: '緩緩游過這一片海洋的巨鯨，縱身躍起，揚起的水花成了斑斕的極光彩虹，牠的背脊成為台灣島嶼的山脈，乘載著海上波光的一切。',
            en: 'Maritime Glow — a giant whale leaps, its spray becomes an aurora, and its back becomes the mountains of Taiwan.',
        },
        { type: 'media', size: 'full', ...V('38'), aspect: '600/234' },
        { type: 'gallery', cols: 2, tight: true, items: [{ ...V('39'), aspect: '600/234' }, { src: P('40'), aspect: '16/9' }] },

        // 04 過程
        { type: 'chapter', no: '04', en: 'Process', zh: '過程' },
        { type: 'gallery', cols: 2, aspect: '1400/263', items: [P('41'), P('42')] },
        {
            type: 'text', layout: 'split', title: '衛武營國家藝術中心 — 3D 建築示意圖',
            zh: '投影難度在於總建物深度跨度達 200 公尺，建物形狀差異極大，且建物頂峰距離最前方相當遙遠，觀眾視角無法預測。故我們設定主要投影目標在建物最前的「雙翼」以及「月亮」部位，讓視覺體驗最完整地呈現。',
            en: 'The building is 200 m deep and its shape varies widely, so the audience’s angle is unpredictable. We set the main projection targets on the front “wings” and the “moon” to keep the experience complete.',
        },
        { type: 'media', size: 'full', src: P('43'), aspect: '1400/532' },

        // 05 分鏡與概念
        { type: 'chapter', no: '05', en: 'Storyboard & Concept', zh: '分鏡與概念' },
        { type: 'media', size: 'full', src: P('44'), aspect: '2400/1193' },
        { type: 'gallery', cols: 2, items: [{ ...V('45'), aspect: '500/471' }, { ...V('46'), aspect: '1/1' }] },
        { type: 'media', size: 'full', src: P('47'), aspect: '1400/547' },
        { type: 'media', size: 'full', src: P('48'), aspect: '1400/1023' },
        { type: 'media', size: 'full', src: P('49'), aspect: '1400/940' },
        { type: 'media', size: 'full', ...V('whale-loop'), aspect: '16/9', caption: 'Whale swim loop' },
        { type: 'gallery', cols: 2, aspect: '1/1', tight: true, items: [V('50'), V('51')] },
        { type: 'gallery', cols: 2, items: [{ src: P('52'), aspect: '958/1449' }, { src: P('53'), aspect: '1400/1044' }] },
        { type: 'media', size: 'full', src: P('54'), aspect: '1400/1089' },
        { type: 'media', size: 'full', src: P('55'), aspect: '1400/896' },
    ],

    credits: [
        { group: 'Agency', people: [['Design', 'Hexagon Creative']] },
        { group: 'Animation — nonxo studio', people: [['2D / 3D Design & Animation', '@studio.nonxo'], ['Animator', 'Heqian Chen, XinYu Xu, Pei Xuan Lin']] },
        { group: '3D & Type', people: [['3D Model', 'Heqian Chen, Pei Xuan Lin'], ['Cover Logotype', 'Heqian Chen']] },
    ],

    next: { title: 'Single Line', href: './case.html?p=singleline', accent: '#D6245A' },
});
})();
