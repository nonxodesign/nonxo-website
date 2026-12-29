/* =========================================================
   nonxo 作品資料（首頁 Selected Works 與 work.html 共用）
   ---------------------------------------------------------
   新增作品：在 NONXO_WORKS 裡加一筆就好，兩頁會自動更新。
   - featured: true  → 會出現在首頁精選（最多顯示前 6 個，依這裡的順序）
   - 編號 NO. 會依順序自動產生，不用手動填
   - category 可以是單一字串，或多個：['motion', 'cgi']
   - link 是 http 開頭會在新分頁開啟
   - poster：影片載入前先顯示的圖（建議一定要有，手機才不會黑一下）
   - 影片請放壓縮過的小檔（img/thumbs/ 裡約 0.1–1.5MB、寬 720px、faststart）
   ========================================================= */
window.NONXO_CATEGORIES = [
    { id: 'all', label: 'All', zh: '全部', short: 'ALL' },
    { id: 'direction', label: 'Direction', zh: '導演指導', short: 'DIR' },
    { id: 'branding', label: 'Branding', zh: '品牌', short: 'BRD' },
    { id: 'motion', label: 'Motion', zh: '動態', short: 'MG' },
    { id: 'cgi', label: 'CGI / VFX', zh: '特效', short: 'VFX' },
    { id: 'graphics', label: 'Graphics', zh: '平面設計', short: 'GRP' }
];

window.NONXO_FEATURED_MAX = 6;

window.NONXO_WORKS = [
    {
        title: "Moore's Law",
        zhTitle: "摩爾定律",
        subtitle: "摩爾定律 - 日月光 40 週年",
        category: ['direction', 'branding', 'motion'],
        year: "2023",
        media: "./img/thumbs/ase40.mp4",
        poster: "./img/thumbs/ase40.webp?v=2",
        link: "./case.html?p=ase40",
        featured: true,
        selected: true
    },
    {
        title: "National Day × NPM",
        zhTitle: "故宮國焰‧精彩南院",
        subtitle: "故宮國焰‧精彩南院",
        category: ['direction', 'branding', 'motion'],
        year: "2022",
        media: "./img/thumbs/npm.mp4",
        poster: "./img/thumbs/npm.webp",
        link: "./case.html?p=npm",
        featured: true,
        selected: true
    },
    {
        title: "Maritime Glow",
        zhTitle: "虛實光影戲劇《船愛》",
        subtitle: "虛實光影戲劇《船愛》 - 衛武營",
        category: ['motion', 'cgi'],
        year: "2023",
        media: "./img/thumbs/maritime-glow.mp4?v=2",
        poster: "./img/thumbs/maritime-glow.webp?v=2",
        link: "./case.html?p=maritime",
        featured: true,
        selected: true
    },
    {
        title: "Single Line",
        zhTitle: "城事之視",
        subtitle: "新北O起來：城事之視 - 台灣設計展",
        category: ['direction', 'branding', 'motion'],
        year: "2024",
        media: "./img/thumbs/single-line.mp4",
        poster: "./img/thumbs/single-line.webp?v=2",
        link: "./case.html?p=singleline",
        featured: true,
        selected: true
    },
    {
        title: "Singularity",
        zhTitle: "數位奇點獎",
        subtitle: "數位奇點獎",
        category: ['direction', 'motion', 'cgi'],
        year: "2021",
        media: "./img/thumbs/singularity.webp",
        poster: "./img/thumbs/singularity.webp",
        link: "./case.html?p=singularity",
        featured: false
    },
    {
        title: "K Series",
        zhTitle: "高雄電影館創作計畫",
        subtitle: "高雄電影館創作計畫",
        category: ['branding', 'motion'],
        year: "2021",
        media: "./img/thumbs/k-series.mp4",
        poster: "./img/thumbs/k-series.webp?v=2",
        link: "./case.html?p=kseries",
        featured: false
    },
    {
        title: "Invitations",
        zhTitle: "解封派對邀請卡",
        subtitle: "解封派對邀請卡 - 自主企劃",
        category: ['branding', 'motion'],
        year: "2021",
        media: "./img/thumbs/invitations.webp",
        poster: "./img/thumbs/invitations.webp",
        link: "./case.html?p=invitations",
        featured: false
    },
    {
        title: "The Chairs — DEDEDE",
        zhTitle: "椅子樂團《DEDEDE》",
        subtitle: "椅子樂團《DEDEDE》MV",
        category: ['direction', 'motion'],
        year: "2018",
        media: "./img/thumbs/the-chairs.mp4",
        poster: "./img/thumbs/the-chairs.webp",
        link: "./case.html?p=thechairs",
        featured: false
    },
    {
        title: "Zero Waste Fashion",
        zhTitle: "零廢棄時尚",
        subtitle: "Wear The Ocean Story - 看見齊柏林基金會",
        category: ['motion', 'cgi'],
        year: "2021",
        media: "./img/thumbs/zero-waste.mp4",
        poster: "./img/thumbs/zero-waste.webp",
        link: "./case.html?p=zerowaste",
        featured: false
    },
    {
        title: "The Power of Design",
        zhTitle: "臺中設計力",
        subtitle: "臺中設計力 - 城市形象短片",
        category: ['direction', 'branding', 'motion', 'cgi'],
        year: "2023",
        media: "./img/thumbs/taichung.mp4",
        poster: "./img/thumbs/taichung.webp",
        link: "./case.html?p=taichung",
        featured: false,
        selected: true
    },
    {
        title: "The New Digital Era",
        zhTitle: "洞察行銷世代",
        subtitle: "洞察行銷世代 - HAHOW 好學校",
        category: ['direction', 'motion'],
        year: "2023",
        media: "./img/thumbs/hahow.mp4",
        poster: "./img/thumbs/hahow.webp",
        link: "./case.html?p=hahow",
        featured: false
    },
    {
        title: "The Post‧90s Generation",
        zhTitle: "後難題短片輯",
        subtitle: "後難題短片輯 - 高雄電影節標準字",
        category: ['motion', 'graphics'],
        year: "2023",
        media: "./img/thumbs/post90s.mp4",
        poster: "./img/thumbs/post90s.webp",
        link: "./case.html?p=post90s",
        featured: false
    },
    {
        title: "Liminal South",
        zhTitle: "南國幻夢短片輯",
        subtitle: "南國幻夢短片輯 - 高雄電影節標準字",
        category: ['motion', 'graphics'],
        year: "2024",
        media: "./img/thumbs/liminal.mp4",
        poster: "./img/thumbs/liminal.webp?v=2",
        link: "./case.html?p=liminal",
        featured: false
    },
    {
        title: "Liminal Southern Love",
        zhTitle: "南國幻愛短片輯",
        subtitle: "南國幻愛短片輯 - 高雄電影節標準字與動態",
        category: ['motion', 'graphics'],
        year: "2026",
        media: "./img/thumbs/southernlove.mp4",
        poster: "./img/thumbs/southernlove.webp",
        link: "./case.html?p=southernlove",
        featured: false,
        selected: true
    },
    {
        title: "Strike Back",
        zhTitle: "奪還",
        subtitle: "《奪還》中信兄弟 2026 形象短片 - AI 視覺特效",
        category: ['motion', 'cgi'],
        year: "2026",
        media: "./img/thumbs/strikeback.mp4",
        poster: "./img/thumbs/strikeback.webp",
        link: "./case.html?p=strikeback",
        featured: false,
        selected: true
    },
    {
        title: "Legalon",
        zhTitle: "返肝",
        subtitle: "德國利加隆《返肝》創意短影音 - AI 視覺特效",
        category: ['direction', 'cgi'],
        year: "2026",
        media: "./img/thumbs/legalon.mp4",
        poster: "./img/thumbs/legalon.webp",
        link: "./case.html?p=legalon",
        featured: true,
        selected: true
    },
    {
        title: "YMS Wild Guests",
        zhTitle: "山裡的訪客",
        subtitle: "初衣食午 YMS 形象廣告 - AI 視覺特效",
        category: ['cgi'],
        year: "2026",
        media: "./img/thumbs/yms.mp4",
        poster: "./img/thumbs/yms.webp",
        link: "./case.html?p=yms",
        featured: true,
        selected: true
    },
    {
        title: "Into the Jungle",
        zhTitle: "蒼林祕境",
        subtitle: "聯盟戰棋〈蒼林祕境〉Riot Games × 台灣大哥大 - AI 視覺特效",
        category: ['motion', 'cgi'],
        year: "2026",
        media: "./img/thumbs/tft.mp4",
        poster: "./img/thumbs/tft.webp",
        link: "./case.html?p=tft",
        featured: false,
        selected: true
    },
    {
        title: "An Unfinished Map",
        zhTitle: "一張未完的地圖",
        subtitle: "老爺行旅 the place〈旅人影像展〉- 拼貼動態影像",
        category: ['direction', 'motion'],
        year: "2026",
        media: "./img/thumbs/theplace.mp4",
        poster: "./img/thumbs/theplace.webp",
        link: "./case.html?p=theplace",
        featured: false,
        selected: true
    },
    {
        title: "Ten Years, One Butterfly",
        zhTitle: "華泰名品城十週年",
        subtitle: "華泰名品城十週年形象影片 - 視覺特效",
        category: ['motion', 'cgi'],
        year: "2025",
        media: "./img/thumbs/gloria10.mp4",
        poster: "./img/thumbs/gloria10.webp",
        link: "./case.html?p=gloria10",
        featured: false,
        selected: true
    },
    {
        title: "GLORIDAY",
        zhTitle: "華泰名品城聖誕村",
        subtitle: "華泰名品城聖誕村 Christmas Wonderland - 視覺特效",
        category: ['motion', 'cgi'],
        year: "2026",
        media: "./img/thumbs/gloriday.mp4",
        poster: "./img/thumbs/gloriday.webp",
        link: "./case.html?p=gloriday",
        featured: false,
        selected: true
    },
    {
        title: "TLW Anti-Smog Screen",
        zhTitle: "特力屋 特優絲防霾紗網",
        subtitle: "特力屋《特優絲防霾紗網》住家異味 × 空污過敏 - AI 創意廣告",
        category: ['direction', 'cgi'],
        year: "2026",
        media: "./img/thumbs/tlw.mp4",
        poster: "./img/thumbs/tlw.webp",
        link: "./case.html?p=tlw",
        featured: false,
        selected: true
    },
    {
        title: "Clove Oripa",
        zhTitle: "Clove 日本元祖一番賞",
        subtitle: "Clove 2026 代言人形象廣告 - AI 造景與 3D 字卡特效",
        category: ['motion', 'cgi'],
        year: "2026",
        media: "./img/thumbs/clove.mp4",
        poster: "./img/thumbs/clove.webp",
        link: "./case.html?p=clove",
        featured: false,
        selected: true
    },
    {
        title: "A Room of Her Own",
        zhTitle: "嘉義文學館 張李德和特展",
        subtitle: "《自己的房間，時代的風景》嘉義文學館 - 沉浸式投影動畫",
        category: ['direction', 'motion'],
        year: "2025",
        media: "./img/thumbs/chiayi.mp4?v=2",
        poster: "./img/thumbs/chiayi.webp?v=2",
        link: "./case.html?p=chiayi",
        featured: false,
        selected: true
    },
    {
        title: "Lukang Peace Walk",
        zhTitle: "彰化鹿港《平安行》",
        subtitle: "彰化鹿港《平安行》特展 - L 牆與五片布幔沉浸投影",
        category: ['motion', 'cgi'],
        year: "2025",
        media: "./img/thumbs/lukang.mp4",
        poster: "./img/thumbs/lukang.webp",
        link: "./case.html?p=lukang",
        featured: false,
        selected: true
    },
    {
        title: "The Clamour",
        zhTitle: "國樂團戲劇投影《喧囂》",
        subtitle: "國樂團戲劇音樂會《喧囂》- 傳統彩繪神獸舞台投影",
        category: ['motion'],
        year: "2025",
        media: "./img/thumbs/xuanxiao.mp4",
        poster: "./img/thumbs/xuanxiao.webp",
        link: "./case.html?p=xuanxiao",
        featured: false
    },
    {
        title: "Cycitrus Probiotics",
        zhTitle: "甘藍保寶益生菌",
        subtitle: "杉與橙《甘藍保寶益生菌》- 品牌形象動畫",
        category: ['motion'],
        year: "2025",
        media: "./img/thumbs/eycitrus.mp4",
        poster: "./img/thumbs/eycitrus.webp",
        link: "./case.html?p=cycitrus",
        featured: false,
        selected: true
    },
    {
        title: "Chiayi Youth Festival",
        zhTitle: "嘉義有事青年節",
        subtitle: "第三屆嘉義有事青年節《實驗新嘉義》- 動態識別與特效",
        category: ['branding', 'motion'],
        year: "2023",
        media: "./img/thumbs/chiayiyouth.mp4",
        poster: "./img/thumbs/chiayiyouth.webp",
        link: "./case.html?p=chiayiyouth",
        featured: false,
        selected: true
    },
    {
        title: "Little MG",
        zhTitle: "零散動態",
        subtitle: "字體、廣告、特效與 3D 的零散動態選集",
        category: ['motion', 'cgi'],
        year: "2026",
        media: "./img/thumbs/little-mg.mp4",
        poster: "./img/thumbs/little-mg.webp",
        link: "./little-mg.html",
        featured: false,
        selected: true
    },
    {
        title: "FireBall Fest",
        zhTitle: "火球祭 2023",
        subtitle: "2023 火球祭宣傳片 - 2D 火焰視覺特效",
        category: ['motion', 'cgi'],
        year: "2023",
        media: "./img/thumbs/fireball.mp4",
        poster: "./img/thumbs/fireball.webp",
        link: "./case.html?p=fireball",
        featured: false
    },
    {
        title: "ISLAND 133 — Norway",
        zhTitle: "無目的地找目的地",
        subtitle: "ISLAND 133 挪威攝影展 - 極光峽灣沉浸投影",
        category: ['motion', 'cgi'],
        year: "2023",
        media: "./img/thumbs/island133.mp4",
        poster: "./img/thumbs/island133.webp",
        link: "./case.html?p=island133",
        featured: false
    },
    {
        title: "Babaoshan Opening",
        zhTitle: "美秀集團 八宝山",
        subtitle: "美秀集團《八宝山》演唱會開場影片",
        category: ['motion', 'cgi'],
        year: "2020",
        media: "./img/thumbs/babaoshan.mp4",
        poster: "./img/thumbs/babaoshan.webp?v=2",
        link: "./case.html?p=babaoshan",
        featured: false
    },
    {
        title: "King of Light",
        zhTitle: "電火王",
        subtitle: "美秀集團《電火王》MV",
        category: ['motion'],
        year: "2019",
        media: "./img/thumbs/king-of-light.mp4",
        poster: "./img/thumbs/king-of-light.webp",
        link: "./case.html?p=kingoflight",
        featured: false
    },
    {
        title: "Taipei Fringe Festival",
        zhTitle: "台北藝穗節",
        subtitle: "2019 台北藝穗節 形象影片",
        category: ['motion', 'cgi'],
        year: "2019",
        media: "./img/thumbs/fringe-festival.webp?v=2",
        poster: "./img/thumbs/fringe-festival.webp?v=2",
        link: "./case.html?p=fringe",
        featured: false
    },
    {
        title: "Tainan Sweet",
        zhTitle: "台南甜不甜",
        subtitle: "台南甜不甜 - 臺南觀光形象影片",
        category: ['motion', 'cgi'],
        year: "2019",
        media: "./img/thumbs/tainan-sweet.webp?v=2",
        poster: "./img/thumbs/tainan-sweet.webp?v=2",
        link: "./case.html?p=tainansweet",
        featured: false
    },
    {
        title: "Shark Week",
        zhTitle: "週六鯊魚夜",
        subtitle: "Discovery 週六鯊魚夜",
        category: ['motion'],
        year: "2018",
        media: "./img/thumbs/shark-week.mp4",
        poster: "./img/thumbs/shark-week.webp",
        link: "./case.html?p=sharkweek",
        featured: false
    },
    {
        title: "Latin America Uncovered",
        zhTitle: "拉丁美洲 動物面對面",
        subtitle: "動物星球頻道《拉丁美洲 動物面對面》",
        category: ['motion'],
        year: "2018",
        media: "./img/thumbs/latin-america.mp4",
        poster: "./img/thumbs/latin-america.webp",
        link: "./case.html?p=latin",
        featured: false
    },
    {
        title: "Caddy Maxi",
        zhTitle: "福斯商旅 Caddy Maxi",
        subtitle: "Volkswagen Caddy Maxi 動態字卡",
        category: ['motion'],
        year: "2018",
        media: "./img/thumbs/caddy-maxi.webp",
        poster: "./img/thumbs/caddy-maxi.webp",
        link: "./case.html?p=caddymaxi",
        featured: false
    },
    {
        title: "TAFCAA",
        zhTitle: "台灣心房顫動暨心律不整病友會",
        subtitle: "TAFCAA 病友會 - 識別設計",
        category: ['branding', 'graphics'],
        year: "2015",
        media: "./img/thumbs/tafcaa.webp",
        poster: "./img/thumbs/tafcaa.webp",
        link: "./case.html?p=tafcaa",
        featured: false
    },
    {
        title: "APEC",
        zhTitle: "亞太創新社會企業大會",
        subtitle: "亞太創新社會企業大會 - 活動識別",
        category: ['branding', 'graphics'],
        year: "2015",
        media: "./img/thumbs/apsec.webp?v=2",
        poster: "./img/thumbs/apsec.webp?v=2",
        link: "./case.html?p=apsec",
        featured: false
    },
    {
        title: "The 45° Respect",
        zhTitle: "45°の敬意",
        subtitle: "45°の敬意 - 實踐大學教育推廣部",
        category: ['branding', 'graphics'],
        year: "2016",
        media: "./img/thumbs/manner-45.webp",
        poster: "./img/thumbs/manner-45.webp",
        link: "./case.html?p=manner",
        featured: false
    },
    {
        title: "Needle Work",
        zhTitle: "歐式納紗刺繡課程",
        subtitle: "實踐大學 歐式納紗刺繡課程 - 識別設計",
        category: ['branding', 'graphics'],
        year: "2017",
        media: "./img/thumbs/needle-work.webp",
        poster: "./img/thumbs/needle-work.webp",
        link: "./case.html?p=needlepoint",
        featured: false
    },
    {
        title: "Travels in Paris",
        zhTitle: "巴黎漫遊",
        subtitle: "Sheng-Nan Chang 個人識別與巴黎漫遊系列",
        category: ['branding', 'graphics'],
        year: "2016",
        media: "./img/thumbs/travels-in-paris.webp",
        poster: "./img/thumbs/travels-in-paris.webp",
        link: "./case.html?p=shengnan",
        featured: false
    },
    {
        title: "Outstanding College Youth",
        zhTitle: "台大優秀青年代表",
        subtitle: "國立台灣大學 優秀青年代表 - 提案",
        category: ['branding', 'graphics'],
        year: "2015",
        media: "./img/thumbs/ntu-youth.webp",
        poster: "./img/thumbs/ntu-youth.webp",
        link: "./case.html?p=ntuyouth",
        featured: false
    },
    {
        title: "Visual Psychology",
        zhTitle: "視覺心理學",
        subtitle: "視覺心理學 - 字體實驗",
        category: ['graphics'],
        year: "2016",
        media: "./img/thumbs/visual-psychology.webp",
        poster: "./img/thumbs/visual-psychology.webp",
        link: "./case.html?p=visualpsy",
        featured: false
    },
    {
        title: "Taipei Film Award",
        zhTitle: "台北電影獎",
        subtitle: "台北電影獎 動畫類 - 視覺設計創作",
        category: ['graphics'],
        year: "2015",
        media: "./img/thumbs/taipei-film.webp",
        poster: "./img/thumbs/taipei-film.webp",
        link: "./case.html?p=taipeifilm",
        featured: false
    },
    {
        title: "Poster Collection",
        zhTitle: "海報選集",
        subtitle: "海報與傳單設計選集 2014 - 2016",
        category: ['graphics'],
        year: "2016",
        media: "./img/thumbs/poster-collection.webp",
        poster: "./img/thumbs/poster-collection.webp",
        link: "./case.html?p=posters",
        featured: false
    },
    {
        title: "Logo Collection",
        zhTitle: "標誌選集",
        subtitle: "標誌、商標與圖騰設計選集",
        category: ['graphics'],
        year: "2017",
        media: "./img/thumbs/logo-collection.webp",
        poster: "./img/thumbs/logo-collection.webp",
        link: "./case.html?p=logos",
        featured: false
    }
];
