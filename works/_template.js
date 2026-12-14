/* =========================================================
   新案子範本
   1. 複製這個檔案，改名成英文小寫 id，例如 works/ase40.js
   2. 填下面的內容（不需要的欄位或版塊直接刪掉）
   3. 打開 case.html?p=ase40 就能看到
   圖片、gif、mp4 都可以直接填路徑，程式會自動判斷
   ========================================================= */
NONXO_CASE({
    id: 'my-case',                       // 跟檔名一樣
    pageTitle: 'Project Name',           // 瀏覽器分頁標題
    year: '2025',

    theme: {
        accent: '#ff3300',               // 亮色模式主色
        accentDark: '#ccff00',           // 暗色模式主色（可省略）
        heroBg: '#000',                  // 主視覺底色
        // mode: 'dark',                 // 這頁預設用暗色模式
    },

    hero: {
        style: 'full',                   // full 全幅影像｜split 左字右影像｜type 純大字
        media: './img/works/2025/xxx/hero.mp4',
        topLeft: '/// CASE_STUDY',
        topRight: 'Taipei — 2025',
        kicker: '/// Client Name',
        title: ['Big', 'Title <em>Here</em>'],   // 每個字串一行；<em> 會變主色
        sub: '中文副標',
    },

    meta: [
        ['Client', '客戶名稱<br>Client Name'],
        ['Services', 'Art Direction / Motion'],
        ['Year', '2025'],
        ['Behance', 'View full case', 'https://www.behance.net/...'],
    ],

    blocks: [
        // 大字引言
        { type: 'statement', zh: '一句最重要的話，<em>重點字</em>會變主色。', en: 'English line.' },

        // 章節標題
        { type: 'chapter', no: '01', en: 'Concept', zh: '概念' },

        // 文字：layout = split（中英左右）｜right（靠右）｜center（置中）
        { type: 'text', layout: 'split', title: '小標（可省略）', zh: '中文內文。', en: 'English text.' },

        // 單張圖 / 影片：size = full｜bleed（滿版到邊）｜inset（置中窄版）｜left｜right
        { type: 'media', size: 'bleed', src: './img/works/2025/xxx/01.mp4', caption: '說明文字（可省略）' },

        // 圖片牆：cols 欄數，aspect 統一比例（可省略）；單張想跨兩欄用 { src, span: 2 }
        { type: 'gallery', cols: 3, aspect: '4/5', items: ['./a.jpg', './b.jpg', './c.jpg'] },

        // 分鏡：圖文左右交錯
        { type: 'scenes', aspect: '16/9', items: [
            { label: 'SCENE 01', title: '標題', zh: '描述', en: 'Desc', media: ['./s1.jpg'] },
            { label: 'SCENE 02', title: '標題', zh: '描述', en: 'Desc', media: ['./s2a.jpg', './s2b.jpg'] },
        ] },

        // 捲動敘事：左邊畫面固定，右邊文字往上捲時畫面跟著換（手機版自動改成上下排列）
        { type: 'story', aspect: '16/9', steps: [
            { label: 'STEP 01', title: '標題', zh: '描述', media: './st1.jpg' },
            { label: 'STEP 02', title: '標題', zh: '描述', media: './st2.mp4' },
        ] },

        // 反白重點區塊：flip: true 圖片換到右邊；list 是對照清單
        { type: 'feature', en: 'Feature Title', title: '中文標題', zh: '說明。',
          list: [['項目', '說明']], media: ['./f1.jpg'] },

        // 加 tight: true 可以讓版塊跟上一個貼近
        // { type: 'gallery', tight: true, ... },

        // 完全自訂的 HTML
        // { type: 'html', html: '<div>...</div>' },
    ],

    credits: [
        { group: 'Client', people: [['', '客戶名稱']] },
        { group: 'Creative', people: [['Director', 'Name'], ['Motion Design', '@studio.nonxo']] },
    ],

    next: { title: 'Next Project', href: './case.html?p=another-id' },

    // 進階：這個案子專屬的 CSS / 特效（可省略）
    // css: `.case-my-case .case-title { letter-spacing: -.06em; }`,
    // script: (root) => { },
});
