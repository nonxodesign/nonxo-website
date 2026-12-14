/* =========================================================
   案例：椅子樂團 The Chairs — DEDEDE（Official Music Video）
   網址：case.html?p=thechairs
   圖片來源：Behance 匯出（131049189），依 Behance 圖片順序編排
   ========================================================= */
(function () {
const I = './img/works/2018/thechairs/';
const V = (n) => ({ src: I + `ch-${n}.mp4`, poster: I + `ch-${n}-poster.webp` });
const P = (n) => I + `ch-${n}.webp`;

NONXO_CASE({
    id: 'thechairs',
    pageTitle: 'The Chairs — DEDEDE',
    year: '2018',

    theme: {
        accent: '#FFD84D',          // 主色：MV 裡的鵝黃
        heroBg: '#5577f2',
        page: { bg: '#5577f2', text: '#ffffff', border: 'rgba(255,255,255,.28)', secondary: '#dfe6ff' },   // MV 的藍色天空
    },

    hero: {
        style: 'full',
        media: V('hero'),
        topLeft: '/// CASE_STUDY — MUSIC VIDEO',
        topRight: 'Taipei, TW — 2018',
        kicker: '/// The Chairs 椅子樂團',
        title: ['DEDEDE', '<em>MV</em>'],
        sub: '椅子樂團《DEDEDE》官方 MV',
    },

    film: {
        vimeo: '294564774',
        h: '5c338fafc3',
        label: 'Official Music Video',
        meta: 'The Chairs — DEDEDE — 2:39',
        poster: I + 'ch-film-poster.webp',
    },

    meta: [
        ['Client', '椅子樂團 The Chairs<br>明天的歌有限公司'],
        ['Agency', 'INTO FLOW'],
        ['Services', 'Direction<br>Art Direction<br>Motion Design'],
        ['Year', '2018'],
        ['Behance', 'View on Behance', 'https://www.behance.net/gallery/131049189/-The-Chairs-DEDEDE-Official-Music-Video'],
    ],

    blocks: [
        { type: 'statement', zh: '溫煦的午後，我們騎著一隻<em>藍藍的</em>，<br>奔馳在有點奇怪的草原。', en: 'A blue fantasy full of strange creatures, for The Chairs.' },

        { type: 'film' },

        { type: 'text', layout: 'center', zh: '對於生活的未來的，<br>充滿想像甚至無以復加的，<br><br>即便在那些思的想的夢的，<br>逃避的追尋的之後，<br>仍然遙不可及的，<br><br>我想我們會看見自己。' },
        { type: 'media', size: 'full', src: P('01'), aspect: '1597/888' },
        { type: 'media', size: 'full', src: P('02'), aspect: '1597/893' },
        { type: 'gallery', cols: 2, aspect: '600/338', items: [V('03'), V('04')] },

        { type: 'text', layout: 'center', zh: '溫煦的午後我們騎著一隻藍藍的<br>，<br>奔馳在　有點奇怪的草原<br>大樹在　我們的指尖搖曳<br><br>Dedede' },
        { type: 'media', size: 'full', src: P('05'), aspect: '1200/666' },
        { type: 'media', size: 'full', src: P('06'), aspect: '1200/669' },
        { type: 'gallery', cols: 2, aspect: '600/338', items: [V('07'), V('08')] },
        { type: 'media', size: 'full', src: P('09'), aspect: '1200/671' },

        { type: 'text', layout: 'center', zh: '﹌<br><br>粉紅色的太陽不停旋轉，這是現實還是夢境呢<br>只想追尋著粉紅色的大象，隨著他<br><br>呼吸著<br>無盡靛藍的天空。' },
        { type: 'media', size: 'full', src: P('10'), aspect: '1200/671' },

        {
            type: 'text', layout: 'split', title: 'A Blue Fantasy',
            zh: '與 INTO FLOW 共同製作了這首歌曲《DEDEDE》，也第一次與椅子樂團合作。椅子樂團真的是個非常有才華的音樂家，以慵懶的歌聲和曲風，一瞬間就帶領我們逃離了現實，讓我們得以創造了這個充滿奇異生物的藍色幻想。',
            en: 'Co-produced with INTO FLOW — our first collaboration with The Chairs. Their lazy vocals carried us out of reality in an instant, into a blue fantasy full of strange creatures.',
        },
    ],

    credits: [
        { group: 'Production', people: [['Production', 'INTO FLOW、叉圈 Nonxo®'], ['Music Production', '明天的歌有限公司'], ['Artist', '椅子樂團 The Chairs'], ['Producer', '黃榮毅'], ['Words & Music', '裘詠靖']] },
        { group: 'Direction', people: [['Directors', '林宏叡、陳和謙'], ['Assistant Director', 'Johnny Kuo 強尼'], ['Producer', 'Jonathan Cheng'], ['Line Producer', 'Pig Lin'], ['Production Assistant', '洪靖安']] },
        { group: 'Camera & Light', people: [['DOP', '謝宗諭'], ['1st AC', '黃偉根'], ['2nd AC', '蘇品豪'], ['Gaffer', 'Lin Hong Yang'], ['Best Boy', '許原毓、鄭智遠']] },
        { group: 'Art & Motion', people: [['Make-up', '楊君怡'], ['Wardrobe', '吳威威、何信玲'], ['Grip', '輝哥'], ['Visual Design', '趙子翔'], ['Art Director & Motion', '叉圈 Nonxo® Workshop']] },
    ],

    next: { title: 'Zero Waste Fashion', href: './case.html?p=zerowaste', accent: '#B7A6FF' },
});
})();
