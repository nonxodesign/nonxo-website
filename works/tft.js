/* =========================================================
   案例：聯盟戰棋〈蒼林祕境〉— Riot Games × 台灣大哥大 — AI VFX
   網址：case.html?p=tft
   素材來源：E:\Case\2026_case\0728_聯盟戰棋
     成片 = Render\Export\0813_TFT_Bcopy_01b.mp4（60 秒直式 1080×1920，無字幕）
     實拍與流程 = footage\AI_Shots\S6/S7/S8/S10_VFX（01_Source 實拍、03_PS 繪景）
     怪物 = footage\moster\before（遊戲模型）
     場景測試 = footage\test\c7\deliver
   ========================================================= */
(function () {
const I = './img/works/2026/tft/';
const P = (n) => I + `tf-${n}.webp`;
const V = (n) => ({ src: I + `tf-${n}.mp4`, poster: I + `tf-${n}-poster.webp` });
const cap = (src, caption) => ({ src, caption });

// 直式正片：做成 IG Reel 的樣子，右邊貼文與留言自動往上刷（HC：要有嵌在 IG 頁面的感覺）
// 留言取自官方帳號 playtfttw 的 Reel（2026-09-03）；一般網友帳號只露前幾個字
const IG_URL = 'https://www.instagram.com/reel/Dc0pd1Hj9aM/';
const comments = [
    ['stray_n•••', '我愛手錶123<br>為什麼不是1234<br>因為不要4層', 21],
    ['karsalol', '野王登場 🔥', 21, true],
    ['baoge•••', '最後兩句直接笑出來', 15],
    ['yuchi•••', '我愛手錶123'],
    ['vvei•••', '世誠也太帥', 4],
    ['lvka.d•••', '阿比好帥喔', 2],
    ['zhe_l•••', '我愛手錶123'],
    ['jin_y•••', '現在沒一張帥臉都不敢玩打野了 😳', 3],
    ['dory•••', '我愛手錶'],
    ['ineed•••', '不要四成'],
    ['lok._•••', '業餘第一野王（被 3:0', 3],
    ['tk_97•••', '我愛手錶123'],
    ['s2200•••', '😂😂🔥🔥'],
    ['_daij•••', '🙌🙌'],
    ['choyi•••', '<b>@karsalol</b> 我愛手錶123'],
];
const hue = (n) => [...n].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) % 360, 7);
const av = (n) => `<span class="ig-av" style="--h:${hue(n)}">${n.replace(/[^a-z0-9]/gi, '').charAt(0).toUpperCase()}</span>`;
const tick = '<svg class="ig-tick" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 1.5l2.6 2 3.2-.4 1.2 3 3 1.2-.4 3.2 2 2.6-2 2.6.4 3.2-3 1.2-1.2 3-3.2-.4-2.6 2-2.6-2-3.2.4-1.2-3-3-1.2.4-3.2-2-2.6 2-2.6-.4-3.2 3-1.2 1.2-3 3.2.4z"/><path fill="#000" d="M10.4 15.6l-3.2-3.2 1.3-1.3 1.9 1.9 5-5 1.3 1.3z"/></svg>';
const liHtml = ([n, t, likes, v]) => `<li>${av(n)}<div><p><b>${n}</b>${v ? tick : ''} ${t}</p><span class="ig-meta">14 週${likes ? `　${likes} 個讚` : ''}　回覆</span></div></li>`;
const cmtHtml = comments.slice(0, 8).map(liHtml).join('');
const filmHtml = `
<style>
.ig{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.82fr);border:1px solid var(--border-color);background:#0f1117;max-width:min(980px,88vh);margin:0 auto;overflow:hidden}
.ig-vid{position:relative;aspect-ratio:9/16;background:#000}
.ig-vid video{width:100%;height:100%;object-fit:cover;display:block}
.ig-snd{position:absolute;right:.9rem;bottom:.9rem;width:2.1rem;height:2.1rem;border-radius:50%;border:0;background:rgba(0,0,0,.6);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer}
.ig-snd svg{width:1rem;height:1rem}
.ig-side{display:flex;flex-direction:column;height:0;min-height:100%;border-left:1px solid var(--border-color);font-family:"ZevHeiTC-N Web",sans-serif;font-size:.86rem;color:#e8e9ee}
.ig-head{display:flex;align-items:center;gap:.7rem;padding:1rem 1.1rem;border-bottom:1px solid var(--border-color)}
.ig-head .ig-av{width:2.3rem;height:2.3rem}
.ig-head b{font-family:'Space Grotesk',sans-serif}
.ig-head small{display:block;opacity:.55;font-size:.72rem}
.ig-av{flex:none;width:2rem;height:2rem;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font:700 .75rem 'Space Grotesk',sans-serif;color:#fff;background:linear-gradient(135deg,hsl(var(--h) 55% 45%),hsl(calc(var(--h) + 40) 60% 30%))}
.ig-av.brand{background:conic-gradient(from 200deg,#F2B53A,#E5262A,#7a3cff,#2fb6ff,#F2B53A);padding:2px}
.ig-av.brand i{display:flex;width:100%;height:100%;border-radius:50%;background:#10131c;align-items:center;justify-content:center;font-style:normal;color:#F2B53A}
.ig-tick{display:inline-block;width:.9rem;height:.9rem;color:#3897f0;vertical-align:-2px;margin-left:.2rem}
.ig-cap{display:flex;gap:.7rem;padding:1rem 1.1rem;border-bottom:1px solid var(--border-color);line-height:1.65}
.ig-cap .tag{color:#8fb7ff}
.ig-list{position:relative;flex:1;min-height:0;overflow:hidden;-webkit-mask-image:linear-gradient(transparent,#000 12%,#000 88%,transparent);mask-image:linear-gradient(transparent,#000 12%,#000 88%,transparent)}
.ig-list ul{list-style:none;margin:0;padding:.5rem 1.1rem;position:absolute;left:0;right:0;bottom:0;display:flex;flex-direction:column}
.ig-list li.pop{animation:igin .7s cubic-bezier(.34,1.56,.64,1) both}
@keyframes igin{0%{opacity:0;transform:translateX(-48px) scale(.96);max-height:0;padding-top:0;padding-bottom:0}45%{max-height:7rem;padding-top:.65rem;padding-bottom:.65rem}100%{opacity:1;transform:none;max-height:7rem}}
.ig-list li{display:flex;gap:.7rem;padding:.65rem 0;line-height:1.6}
.ig-list li b{font-family:'Space Grotesk',sans-serif;margin-right:.35rem}
.ig-list p{margin:0}
.ig-meta{display:block;font-size:.7rem;opacity:.45;margin-top:.15rem}
.ig-foot{padding:.9rem 1.1rem;border-top:1px solid var(--border-color)}
.ig-icons{display:flex;gap:1rem;align-items:center;margin-bottom:.6rem}
.ig-icons svg{width:1.35rem;height:1.35rem}
.ig-icons .heart{color:#ff3040}
.ig-icons a{margin-left:auto;font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:.12em;color:var(--accent-color);text-decoration:none;display:flex;align-items:center;gap:.3rem}
.ig-foot small{display:block;opacity:.45;font-size:.7rem;margin-top:.15rem}
@media (prefers-reduced-motion:reduce){.ig-list li.pop{animation:none}}
@media (max-width:768px){.ig{grid-template-columns:1fr}.ig-side{height:auto;min-height:0;border-left:0;border-top:1px solid var(--border-color)}.ig-list{height:300px;flex:none}}
</style>
<section class="case-film">
  <div class="case-film-head rv"><span>/// Full Film — on Instagram</span><span>60" — 9:16</span></div>
  <div class="ig rv">
    <div class="ig-vid">
      <video data-src="${I}tf-film.mp4" poster="${I}tf-film-poster.webp" muted loop playsinline preload="none"></video>
      <button type="button" class="ig-snd" aria-label="開啟聲音"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9h4l5-4v14l-5-4H4z"/><path class="x" d="M17 9l5 6M22 9l-5 6"/><path class="w" d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12" style="display:none"/></svg></button>
    </div>
    <div class="ig-side">
      <div class="ig-head"><span class="ig-av brand"><i>T</i></span><div><b>playtfttw</b>${tick}<small>原始音訊</small></div></div>
      <div class="ig-cap"><span class="ig-av brand"><i>T</i></span><p><b>playtfttw</b>${tick} 野怪入侵！都看看是誰也來了！<br>前職業打野 V.S 業餘第一野王（？<br>這次換戰聯盟戰棋「蒼林祕境」🔥<br><span class="tag">@karsalol @shichenglian</span></p></div>
      <div class="ig-list"><ul>${cmtHtml}</ul></div>
      <div class="ig-foot">
        <div class="ig-icons">
          <svg class="heart" viewBox="0 0 24 24"><path fill="currentColor" d="M12 21s-7.5-4.6-9.5-9.2C1 8.3 3.2 4.5 7 4.5c2.1 0 3.6 1.1 5 2.9 1.4-1.8 2.9-2.9 5-2.9 3.8 0 6 3.8 4.5 7.3C19.5 16.4 12 21 12 21z"/></svg>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20.5 12a8.5 8.5 0 01-12.6 7.4L3.5 20.5l1.1-4.3A8.5 8.5 0 1120.5 12z"/></svg>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 3L9.2 10.1M22 3l-7 18-3.8-8.9L2 8.5z"/></svg>
          <a href="${IG_URL}" target="_blank" rel="noopener">VIEW ON INSTAGRAM <i class="nx-arrow nx-ur"></i></a>
        </div>
        <b>545 個讚</b><small>2026 年 9 月 3 日</small>
      </div>
    </div>
  </div>
</section>`;

// 風格演進：footage\test\c7（7/28 第一輪 + 交付）→ c7-v2（7/29 第二輪）→ 成片（8/13）
const evoRows = [
    ['01', '07.28', '初探：暗黑奇幻', 'Dark fantasy', '第一輪先用紅、藍兩種光源定義兩位玩家：紅方被熔岩般的紅光包圍，藍方走進冷冽發光的森林。', ['a1', 'b2']],
    ['02', '07.28', '交付：場景測試 01', 'Scene test 01', '收斂成兩位玩家各一張白天版本，確認服裝反光與膚色接得起來。', ['b1', 'b3']],
    ['03', '07.29', '第二輪：回到真實的野區', 'Back to a real jungle', '降低奇幻感，加入霧氣、蕨類與自然光，讓森林更像一個真的走得進去的地方。', ['c4', 'c5']],
    ['04', '08.13', '成片：晨光與紅光', 'Final', '藍方走進晨光，紅方走進泛紅的石徑——保留紅藍對比，但換成更明亮、更接近遊戲的世界。', ['09', '11', '12']],
];
const evoHtml = `
<style>
.evo{position:relative;margin-top:1rem}
.evo-row{position:relative;display:grid;grid-template-columns:13rem minmax(0,1fr);gap:1.5rem;padding:2rem 0;border-top:1px solid var(--border-color)}
.evo-k{position:relative;font-family:"ZevHeiTC-N Web",sans-serif}
.evo-k .no{font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:.15em;color:var(--accent-color)}
.evo-k h3{font-weight:900;font-size:1.05rem;letter-spacing:.06em;margin:.5rem 0 .2rem;color:var(--text-color)}
.evo-k .en{font-family:'Space Grotesk',sans-serif;font-size:.75rem;opacity:.45;font-style:italic}
.evo-k p{font-size:.8rem;line-height:1.85;opacity:.7;margin-top:.8rem}
.evo-im{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.5rem;align-content:start}
.evo-im figure{margin:0;aspect-ratio:9/16;overflow:hidden;background:#000}
.evo-im img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .6s}
.evo-im figure:hover img{transform:scale(1.04)}
.evo-row.final .evo-im{grid-template-columns:repeat(3,minmax(0,1fr));max-width:75%}
.evo-row.final .evo-im figure{outline:1px solid var(--accent-color);outline-offset:-1px}
@media (max-width:768px){
 .evo-row{grid-template-columns:1fr;gap:1rem;padding:1.5rem 0}
 .evo-im,.evo-row.final .evo-im{display:flex;max-width:none;overflow-x:auto;scroll-snap-type:x mandatory;margin-right:calc(var(--case-pad)*-1);padding-right:var(--case-pad)}
 .evo-im figure{flex:0 0 54vw;scroll-snap-align:start}
}
</style>
<div class="evo">${evoRows.map(([no, d, zh, en, p, ims], i) => `
  <div class="evo-row rv${i === evoRows.length - 1 ? ' final' : ''}">
    <div class="evo-k"><span class="no">${no} — ${d}</span><h3>${zh}</h3><span class="en">${en}</span><p>${p}</p></div>
    <div class="evo-im">${ims.map(k => `<figure><img src="${/^[0-9]/.test(k) ? P(k) : P('evo-' + k)}" alt="" loading="lazy" decoding="async"></figure>`).join('')}</div>
  </div>`).join('')}
</div>`;

NONXO_CASE({
    id: 'tft',
    pageTitle: 'Teamfight Tactics — Into the Jungle',
    year: '2026',

    theme: {
        accent: '#F2B53A',          // 主色：棋子升三星的金
        heroBg: '#000',
        page: { bg: '#080a10', text: '#e8e9ee', border: 'rgba(255,255,255,.12)', secondary: '#8b8f9c' },   // 雷雲夜色
    },

    hero: {
        style: 'full',
        media: V('hero'),            // 三聯直式：藍色野區／雷雲交手／紅色野區
        topLeft: '/// CASE_STUDY — AI VFX',
        topRight: 'Taipei, TW — 2026',
        kicker: '/// Teamfight Tactics × Taiwan Mobile',
        title: ['Into the', '<em>Jungle</em>'],
        sub: '聯盟戰棋〈蒼林祕境〉— Riot Games × 台灣大哥大',
    },

    meta: [
        ['Client', 'Riot Games<br>台灣大哥大 Taiwan Mobile'],
        ['Agency', '雙喜臨門'],
        ['Services', 'AI Video / VFX / Compositing'],
        ['Format', '60" / 30" Vertical'],
        ['Year', '2026'],
    ],

    blocks: [
        { type: 'statement', zh: '跟著最強打野，<br>一起征戰<em>野區</em>。', en: 'Follow the strongest junglers into the jungle.' },
        {
            type: 'text', layout: 'split', title: '從電競椅起身，走進野區',
            zh: '《聯盟戰棋》這一季以野區為主題，Riot Games 與台灣大哥大找來兩位打野玩家，一紅一藍，正好對上野區裡的紅 buff 與藍 buff。<br><br>影片從電競房裡的對峙開始：兩人起身、離開座位，一步踏進屬於自己顏色的森林；最後在雷雲中交手，把野區的怪物召喚上棋盤。我們負責片中所有 AI 生成與合成的鏡頭——演員的表演和臉全部保留實拍，森林、雷雲、怪物與光效交給 AI 長出來，再合回實拍的光線裡。',
            en: 'This Teamfight Tactics season is about the jungle. Riot Games and Taiwan Mobile cast two junglers — one red, one blue, mirroring the red and blue buffs. The film opens with a stand-off in the gaming room; the players rise, walk out, and step straight into a forest of their own colour, then clash in a storm and summon the jungle monsters onto the board. We created every AI-generated and composited shot: performances and faces stay live-action, while forests, storms, monsters and light are generated and blended back into the plate lighting.',
        },

        // 01 對峙
        { type: 'chapter', no: '01', en: 'The Stand-off', zh: '紅與藍的對峙' },
        { type: 'gallery', cols: 4, aspect: '9/16', items: [P('01'), P('02'), P('06'), P('05')] },
        { type: 'gallery', cols: 3, aspect: '9/16', items: [P('03'), P('07'), P('04')] },

        // 02 走進野區
        { type: 'chapter', no: '02', en: 'Into the Jungle', zh: '走進野區' },
        {
            type: 'text', layout: 'split', title: '同一個走位，兩座森林',
            zh: '兩位玩家分別在電競房與綠幕棚各拍一次走位。電競房的最後一格當作 AI 影片的起點，讓人物「從椅子上站起來」就接進森林；綠幕走位則提供身形與步伐，森林以首幀繪景定調後生成，再把人物合回去。藍方走進晨光裡的藍色野區，紅方走進泛著紅光的石徑。',
            en: 'Each player was shot twice: in the gaming room and walking on green screen. The last frame in the room seeds the AI shot, so standing up flows straight into the forest; the green-screen walk gives body and gait, while the forest is set by a painted first frame, generated, and the player composited back in.',
        },
        { type: 'gallery', cols: 3, aspect: '9/16', items: [cap(P('p-s6a'), 'SHOT 06 — 實拍起點'), cap(P('p-s6b'), '綠幕走位'), cap(P('09'), '完成：藍色野區')] },
        { type: 'gallery', cols: 3, aspect: '9/16', items: [cap(P('p-s7a'), 'SHOT 07 — 實拍起點'), cap(P('p-s7b'), '綠幕走位'), cap(P('11'), '完成：紅色野區')] },
        { type: 'gallery', cols: 2, aspect: '9/16', items: [V('v-blue'), V('v-red')] },

        // 03 回頭
        { type: 'chapter', no: '03', en: 'Look Back', zh: '一紅一藍的回頭' },
        { type: 'text', layout: 'split', title: '在森林中回頭', zh: '兩人在黑幕前分別拍下回頭，背景各自生成一座紅色與藍色的森林，再以斜切的分割畫面合進同一格。', en: 'Both turned their heads against black; a red and a blue forest were generated for each and joined in a diagonal split.' },
        { type: 'gallery', cols: 4, aspect: '9/16', items: [cap(P('p-s8a'), 'SHOT 08 — 實拍・紅'), cap(P('bg-red'), 'AI 生成背景・紅'), cap(P('p-s8b'), '實拍・藍'), cap(P('bg-blue'), 'AI 生成背景・藍')] },
        { type: 'gallery', cols: 3, aspect: '9/16', items: [cap(P('12'), '完成'), V('v-split'), P('13')] },

        // 04 召喚
        { type: 'chapter', no: '04', en: 'The Summon', zh: '雷雲與棋盤' },
        { type: 'statement', zh: '一聲雷，<br>棋子升上<em>三星</em>。', en: 'One strike of thunder — and the unit goes three-star.' },
        { type: 'gallery', cols: 3, aspect: '9/16', items: [V('v-clash'), P('15'), P('16')] },
        { type: 'text', layout: 'split', title: '把野怪召上棋盤', zh: '藍方張開雙手，腳下浮出法陣，野區的藍 buff、紅 buff 與遠古巨龍一一出現在棋盤上。怪物用遊戲原始模型去背合成，法陣由 AI 生成後疊上光效。拖拉中間的分割線，看實拍與完成畫面的差別。', en: 'Blue opens his hands, a sigil rises, and the Blue Sentinel, Red Brambleback and Elder Dragon appear on the board — game models keyed and composited, the sigil AI-generated with added light. Drag the divider to compare.' },
        { type: 'compare', size: 'portrait', aspect: '1080/1810', before: P('c-s10a'), after: P('c-s10b'), labels: ['實拍', 'VFX'], caption: 'SHOT 10 — 實拍 / 完成' },
        { type: 'gallery', cols: 4, aspect: '1/1', items: [cap(P('ring-a'), 'AI 法陣'), cap(P('m-blue_sentinel'), '藍 buff'), cap(P('m-red_brambleback'), '紅 buff'), cap(P('m-dragon'), '遠古巨龍')] },
        { type: 'gallery', cols: 3, aspect: '9/16', items: [V('v-summon'), P('18'), P('20')] },

        // 05 風格演進
        { type: 'chapter', no: '05', en: 'Look Development', zh: '風格演進' },
        {
            type: 'text', layout: 'split', title: '先決定森林長什麼樣子',
            zh: '正式生成前，我們花了兩輪做場景測試：從暗黑奇幻的紅藍森林開始，一路收斂到明亮、自然、像遊戲世界的野區，最後才用首幀繪景鎖定每個鏡頭的構圖與色調。',
            en: 'Before generating, two rounds of scene tests took the forest from dark-fantasy red and blue to a bright, natural, game-like jungle; painted first frames then locked each shot’s composition and palette.',
        },
        { type: 'html', html: evoHtml },

        // 正片
        { type: 'statement', zh: '野區見。', en: 'See you in the jungle.' },
        { type: 'html', html: filmHtml },
    ],

    credits: [
        { group: 'Client', people: [['', 'Riot Games'], ['', '台灣大哥大 Taiwan Mobile']] },
        { group: 'Agency', people: [['', '雙喜臨門']] },
        { group: 'VFX — nonxo studio', people: [['AI Video & VFX', 'Studio Nonxo']] },
    ],

    // IG 版正片：聲音開關
    script: (root) => {
        const btn = root.querySelector('.ig-snd'), v = root.querySelector('.ig-vid video');
        if (!btn || !v) return;
        btn.addEventListener('click', () => {
            v.muted = !v.muted;
            btn.querySelector('.x').style.display = v.muted ? '' : 'none';
            btn.querySelector('.w').style.display = v.muted ? 'none' : '';
            btn.setAttribute('aria-label', v.muted ? '開啟聲音' : '關閉聲音');
            if (!v.muted) v.play().catch(() => { });
        });

        // 留言不斷刷新：新留言從左邊彈進來、把舊的往上推（HC）；滑鼠移上去暫停、離開畫面也暫停
        const ul = root.querySelector('.ig-list ul'), list = root.querySelector('.ig-list');
        if (!ul) return;
        let i = 8 % comments.length, seen = false, hover = false;
        new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(list);
        list.addEventListener('mouseenter', () => hover = true);
        list.addEventListener('mouseleave', () => hover = false);
        setInterval(() => {
            if (!seen || hover || document.hidden) return;
            ul.insertAdjacentHTML('beforeend', liHtml(comments[i]).replace('<li>', '<li class="pop">'));
            i = (i + 1) % comments.length;
            while (ul.children.length > 14) ul.firstElementChild.remove();
        }, 1700);
    },

    next: { title: 'An Unfinished Map', href: './case.html?p=theplace', accent: '#7F58A8' },
});
})();
