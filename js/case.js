/* =========================================================
   NONXO 案例頁模板（case.html 共用）
   內容寫在 works/<id>.js；這個檔案一般不用改。
   ========================================================= */
(function () {
    'use strict';

    const isVideo = (src) => /\.(mp4|webm|mov)(\?|$)/i.test(src);
    const asArr = (x) => (x == null ? [] : Array.isArray(x) ? x : [x]);
    const norm = (m) => (typeof m === 'string' ? { src: m } : m || {});

    // 單一媒體（圖片 / gif / 影片）
    function media(m, extraClass = '') {
        m = norm(m);
        if (!m.src) return '';
        const ratio = m.aspect ? `style="aspect-ratio:${m.aspect}"` : '';
        const cls = `cm ${m.aspect ? '' : 'auto'} ${extraClass} ${m.span === 2 ? 'span2' : ''}`;
        const fit = m.fit ? `data-fit="${m.fit}"` : '';
        const bg = m.bg ? `style="background:${m.bg};${m.aspect ? 'aspect-ratio:' + m.aspect : ''}"` : ratio;
        const inner = isVideo(m.src)
            ? `<video data-src="${m.src}" muted loop playsinline preload="none" ${m.poster ? `poster="${m.poster}"` : ''}></video>`
            : `<img src="${m.src}" alt="${m.alt || ''}" loading="lazy" decoding="async">`;
        const cap = m.caption ? `<div class="cm-cap">${m.caption}</div>` : '';
        return `<figure class="rv"><div class="${cls}" ${fit} ${bg}>${inner}</div>${cap}</figure>`;
    }

    // ---------- 版塊 ----------
    const BLOCKS = {
        chapter: (b) => `
            <header class="b-chapter rv">
                ${b.no ? `<span class="no">${b.no}</span>` : '<span></span>'}
                ${b.zh ? `<span class="zh">${b.zh}</span>` : ''}
                <h2>${b.en || ''}</h2>
            </header>`,

        // 內文超過約 150 字（英文 380 字元），手機上先收合，按「閱讀全文」展開；桌機照常全部顯示
        text: (b) => {
            const len = (x) => asArr(x).join('').replace(/<[^>]+>/g, '').length;
            const long = (len(b.zh) > 150 ? ' long-zh' : '') + (len(b.en) > 380 ? ' long-en' : '');
            return `
            <div class="b-text${long}" data-layout="${b.layout || 'split'}">
                <div class="zh rv">${b.title ? `<h3>${b.title}</h3>` : ''}${asArr(b.zh).map(p => `<p>${p}</p>`).join('')}</div>
                ${b.en ? `<div class="en rv rv-d1">${asArr(b.en).map(p => `<p>${p}</p>`).join('<br>')}</div>` : ''}
                ${long ? '<button type="button" class="tx-more" aria-expanded="false"><span class="l-zh">閱讀全文</span><span class="l-en">Read more</span></button>' : ''}
            </div>`;
        },

        media: (b) => `<div class="b-media" data-size="${b.size || 'full'}">${media(b)}</div>`,

        gallery: (b) => `
            <div class="b-gallery" style="--cols:${b.cols || 2}">
                ${asArr(b.items).map(m => media({ aspect: b.aspect, ...norm(m) })).join('')}
            </div>`,

        // 橫向捲動的雙投影：整段釘在畫面上，往下捲時作品往右一組一組切換，文字固定在原位只換內容
        // 每一組：上下兩個畫面往中間靠攏交疊 → 停一下 → 滑到下一組
        // { type:'hmerge', aspect, scale:[上, 下], blur:px, step:每組捲動距離(vh), items:[{ label, title, zh, en, top, bottom }] }
        hmerge: (b) => {
            const items = asArr(b.items), [a, z] = b.scale || [1.2, 1.5];
            const side = (m, cls) => `<div class="hm-item ${cls}">${media({ aspect: b.aspect || '16/9', ...norm(m) }).replace('<figure class="rv">', '<figure>')}</div>`;
            return `<div class="b-hmerge" style="--n:${items.length};--step:${b.step || 105};--sa:${a};--sb:${z};--blur:${b.blur != null ? b.blur : 5}px"><div class="hm-pin">
                <div class="hm-texts">${items.map((t, i) => `
                    <div class="hm-text${i === 0 ? ' on' : ''}">
                        <div class="zh">${t.label ? `<div class="lbl">${t.label}</div>` : ''}<h3>${t.title}</h3>${t.zh ? `<p>${t.zh}</p>` : ''}</div>
                        ${t.en ? `<p class="en">${t.en}</p>` : ''}
                    </div>`).join('')}
                </div>
                <div class="hm-window"><div class="hm-track">${items.map(t => `<div class="hm-panel">${side(t.top, 'hm-a')}${side(t.bottom, 'hm-b')}</div>`).join('')}</div></div>
            </div></div>`;
        },

        scenes: (b) => `
            <div class="b-scenes">
                ${asArr(b.items).map(s => `
                <div class="b-scene">
                    <div class="txt rv">
                        ${s.label ? `<span class="lbl">${s.label}</span>` : ''}
                        ${s.title ? `<h3>${s.title}</h3>` : ''}
                        ${s.zh ? `<p>${s.zh}</p>` : ''}
                        ${s.en ? `<p class="en">${s.en}</p>` : ''}
                    </div>
                    <div class="med" style="--n:${asArr(s.media).length}">
                        ${asArr(s.media).map(m => media({ aspect: s.aspect, ...norm(m) })).join('')}
                    </div>
                </div>`).join('')}
            </div>`,

        feature: (b) => `
            <section class="b-feature" ${b.flip ? 'data-flip' : ''}>
                <div class="med">${asArr(b.media).map(m => media(m)).join('')}</div>
                <div class="txt rv">
                    ${b.en ? `<div class="ttl">${b.en}</div>` : ''}
                    ${b.title ? `<h3>${b.title}</h3>` : ''}
                    ${asArr(b.zh).map(p => `<p>${p}</p>`).join('')}
                    ${b.list ? `<ul>${b.list.map(([k, v]) => `<li><span>${k}</span><span>${v}</span></li>`).join('')}</ul>` : ''}
                </div>
            </section>`,

        statement: (b) => `
            <div class="b-statement rv">
                <div class="q">${b.zh || ''}</div>
                ${b.en ? `<div class="en">${b.en}</div>` : ''}
            </div>`,

        story: (b) => `
            <div class="b-story">
                <div class="pin"><div class="frame" ${b.aspect ? `style="--story-ratio:${b.aspect}"` : ''}>${asArr(b.steps).map((s, i) => media(s.media).replace('class="cm', `data-i="${i}" class="cm${i === 0 ? ' on' : ''}`)).join('')}</div></div>
                <div class="steps">
                    ${asArr(b.steps).map((s, i) => `
                    <div class="step${i === 0 ? ' on' : ''}" data-i="${i}"><div class="step-in">
                        ${media(s.media)}
                        ${s.label ? `<div class="lbl">${s.label}</div>` : ''}
                        ${s.title ? `<h3>${s.title}</h3>` : ''}
                        ${s.zh ? `<p>${s.zh}</p>` : ''}
                        ${s.en ? `<p class="en">${s.en}</p>` : ''}
                    </div></div>`).join('')}
                </div>
            </div>`,

        html: (b) => b.html || '',

        // 前後對照（可拖拉）：{ type:'compare', before, after, aspect, size:'full'|'inset'|'portrait', style:'glow'|'mist', labels:['實拍','完成'], caption, start:50 }
        // style：glow = 主色發光分割線（預設）；mist = 柔邊 + 霧化模糊帶，適合自然系的案子
        compare: (b) => {
            const [lb, la] = b.labels || ['Before', 'After'];
            const st = b.start != null ? b.start : 50;
            return `<div class="b-media b-compare" data-size="${b.size || 'full'}"><figure class="rv">
                <div class="cmp" data-style="${b.style || 'glow'}" style="aspect-ratio:${b.aspect || '16/9'};--p:${st}%" role="slider" tabindex="0" aria-label="${lb} / ${la}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${st}">
                    <img class="cmp-a" src="${norm(b.after).src}" alt="${la}" loading="lazy" decoding="async" draggable="false">
                    <div class="cmp-b"><img src="${norm(b.before).src}" alt="${lb}" loading="lazy" decoding="async" draggable="false"></div>
                    <span class="cmp-l cmp-lb">${lb}</span><span class="cmp-l cmp-la">${la}</span>
                    <div class="cmp-h" aria-hidden="true"><span class="cmp-beam"></span><span class="cmp-k"><span class="cmp-kr"></span><span class="cmp-ka"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 6.5v11L7 12z" fill="currentColor" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></svg><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 6.5v11L17 12z" fill="currentColor" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></svg></span></span></div>
                </div>${b.caption ? `<div class="cm-cap">${b.caption}</div>` : ''}</figure></div>`;
        },

        // 正片：在 blocks 裡放 { type: 'film' } 就會出現在那個位置（影片設定寫在 film）
        film: (b, c) => renderFilm(b.film ? { ...c, film: b.film } : c, true),   // b.film：同一頁第二支影片
    };

    function renderHero(c) {
        const h = c.hero || {};
        const wrapCjk = (s) => String(s).replace(/(<[^>]+>)|([\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]+)/g, (m, tag, cjk) => tag ? tag : `<span class="cjk">${cjk}</span>`);
        const lines = asArr(h.title || c.title).map(l => `<span class="ln"><span>${wrapCjk(l)}</span></span>`).join('');
        const bg = h.style === 'type' ? '' : (h.media ? `<div class="case-hero-media">${isVideo(norm(h.media).src)
            ? `<video src="${norm(h.media).src}" ${norm(h.media).poster ? `poster="${norm(h.media).poster}"` : ''} autoplay muted loop playsinline></video>`
            : `<img src="${norm(h.media).src}" alt="">`}</div>` : '');
        return `
        <section class="case-hero" data-style="${h.style || 'full'}"${h.mobileAspect ? ` style="--hero-m:${h.mobileAspect}"` : ''}>
            ${bg}
            <div class="case-hero-inner">
                <div class="case-hero-top"><span>${h.topLeft || ''}</span><span>${h.topRight || c.year || ''}</span></div>
                <div>
                    ${h.kicker ? `<div class="case-kicker">${h.kicker}</div>` : ''}
                    <h1 class="case-title">${lines}</h1>
                    ${h.sub ? `<div class="case-sub">${h.sub}</div>` : ''}
                </div>
            </div>
        </section>`;
    }

    // 開頭資訊區：左邊案名，右邊規格表（Client / Services / Year / 連結）
    // 案件資訊：左側固定欄（HC：移到左邊 fixed 住，內容在右邊捲動）
    function renderMeta(c) {
        const items = asArr(c.meta);
        if (!items.length) return '';
        const rows = items.map(([k, v, href], i) => {
            if (href) return `<div class="cs-row cs-link rv" style="transition-delay:${(i * 0.06).toFixed(2)}s"><span class="cs-rule" aria-hidden="true"></span>
                <a href="${href}" target="_blank" rel="noopener">${String(v)}<i class="nx-arrow nx-ur"></i></a></div>`;
            let parts = String(v).split(/<br\s*\/?>/i);
            if (/service/i.test(k)) parts = parts.flatMap(x => x.split(/\s+\/\s+/));
            const strong = /client|agency/i.test(k);
            return `<div class="cs-row rv" style="transition-delay:${(i * 0.06).toFixed(2)}s">
                <div class="cs-k">${k}</div>
                <div class="cs-v${strong ? ' is-strong' : ''}">${parts.map(x => `<span>${x}</span>`).join('')}</div>
            </div>`;
        }).join('');
        return `<aside class="case-side" aria-label="Project info">${rows}</aside>`;
    }

    // 主視覺正下方、間距 0 的橫條（例如跑馬燈）：hero.below = { src, aspect, ... }
    // below.ticker = 一段 HTML，會用文字做成無限跑馬燈（向量字，任何螢幕都清楚；取代放大會糊的 GIF）
    function renderHeroBelow(c) {
        const b = c.hero && c.hero.below;
        if (!b) return '';
        if (b.ticker) {
            const one = `<span class="tk-item">${b.ticker}</span>`.repeat(b.repeat || 6);
            return `<div class="case-hero-below"><div class="case-ticker${b.reverse ? ' is-reverse' : ''}" style="${b.bg ? `background:${b.bg};` : ''}${b.speed ? `--tk-speed:${b.speed}s;` : ''}" aria-hidden="true"><div class="tk-track"><div class="tk-half">${one}</div><div class="tk-half">${one}</div></div></div></div>`;
        }
        return `<div class="case-hero-below">${media(b)}</div>`;
    }

    // 正片：放在大標題後面（第二格）。film: { vimeo: 'id', h: 'hash' } 或 { src: 'xxx.mp4' }
    function renderFilm(c, inBody) {
        const f = c.film;
        if (!f) return '';
        let player = '';
        const ttl = f.title || c.pageTitle || 'Film';
        let embed = '';
        if (f.vimeo) {
            const color = String(f.color || (c.theme && c.theme.accent) || 'ffffff').replace('#', '');
            const q = [f.h ? `h=${f.h}` : '', `color=${color}`, 'title=0', 'byline=0', 'portrait=0', 'dnt=1', 'autoplay=1'].filter(Boolean).join('&');
            embed = `https://player.vimeo.com/video/${f.vimeo}?${q}`;
        } else if (f.youtube) {
            embed = `https://www.youtube-nocookie.com/embed/${f.youtube}?rel=0&autoplay=1`;
        } else if (f.src) {
            player = `<video src="${f.src}" ${f.poster ? `poster="${f.poster}"` : ''} controls playsinline preload="metadata"></video>`;
        }
        // Vimeo / YouTube 先放封面，點了才載入播放器：避免捲動經過影片時被 iframe 吃掉滾輪而卡住，也讓頁面更快
        if (embed) {
            player = `<button type="button" class="case-film-cover" data-embed="${embed}" data-title="${ttl}" aria-label="Play film">
                ${f.poster ? `<img src="${f.poster}" alt="" loading="lazy" decoding="async">` : ''}
                <span class="case-film-play"><span class="tri" aria-hidden="true"></span><span class="txt">Play Film</span></span>
            </button>`;
        }
        const inner = `<div class="case-film-head rv"><span>/// ${f.label || 'Full Film'}</span><span>${f.meta || ''}</span></div>
            <div class="case-film-frame rv" style="aspect-ratio:${f.aspect || '16/9'}">${player}</div>`;
        return inBody ? `<section class="case-film">${inner}</section>` : `<section class="case-film"><div class="case-wrap">${inner}</div></section>`;
    }

    function renderCredits(c) {
        const groups = asArr(c.credits);
        if (!groups.length) return '';
        return `<section class="b-credits"><div class="case-wrap"><div class="cr-grid">
            <div class="cr-head rv"><div class="lbl">/// Credits</div><h2>Credits</h2></div>
            <div class="cr-groups">${groups.map(g => `
                <div class="cr-group rv">
                    <h4>${g.group}</h4>
                    <ul>${asArr(g.people).map(([r, n]) => `
                        <li${r ? '' : ' class="solo"'}>${r ? `<span class="r">${r}</span><span class="dots" aria-hidden="true"></span>` : ''}<span class="n">${n}</span></li>`).join('')}
                    </ul>
                </div>`).join('')}
            </div>
        </div></div></section>`;
    }

    function renderNext(c) {
        if (!c.next) return '';
        // next.accent：下一個案子的標準色，標題字用它的顏色；中文標題取 next.zh，沒寫就用 works-data 的 zhTitle
        // hover 縮圖：next.media 沒寫就從 js/works-data.js 找同一個連結的作品縮圖（跟 work 頁一樣）
        const w = (window.NONXO_WORKS || []).find(x => x.link === c.next.href) || {};
        const thumb = c.next.media || w.media || '';
        // 右邊固定一個「回到專案列表」（HC）
        // 下一案的顏色在這頁底色上看不清楚（對比低於 3）時，這一列改成炭灰底，顏色照舊
        const lum = (h) => { const v = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(x => x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
        const bg = (c.theme && c.theme.page && c.theme.page.bg) || '#17171a';
        const hex = /^#[0-9a-f]{6}$/i;
        let onDark = false;
        if (hex.test(c.next.accent || '') && hex.test(bg)) {
            const a = lum(c.next.accent), b = lum(bg);
            onDark = (Math.max(a, b) + .05) / (Math.min(a, b) + .05) < 3;
        }
        return `<nav class="b-nav${onDark ? ' on-dark' : ''}"${onDark ? ' data-grain' : ''}><a class="b-next" href="${c.next.href}"${c.next.accent ? ` style="--next-accent:${c.next.accent}"` : ''}${thumb ? ` data-media="${thumb}"` : ''}><div class="k">Next Case <i class="nx-arrow nx-dr"></i></div><div class="t"><span class="en">${c.next.title}</span>${(c.next.zh || w.zhTitle) ? `<span class="zh">${c.next.zh || w.zhTitle}</span>` : ''}</div></a><a class="b-back" href="./work.html"><div class="k">All Works <i class="nx-arrow nx-ur"></i></div><div class="t">回到專案列表</div></a></nav>`;
    }

    function applyTheme(c) {
        const t = c.theme || {};
        const root = document.documentElement;
        if (t.mode === 'dark') document.body.setAttribute('data-theme', 'dark');
        // 主色等可以分亮 / 暗模式設定，也可以只給一個
        const css = [];
        const vars = (o) => Object.entries(o || {}).map(([k, v]) => `--${k}:${v};`).join('');
        if (t.light || t.accent) css.push(`:root{${t.accent ? `--accent-color:${t.accent};` : ''}${vars(t.light)}}`);
        if (t.dark || t.accent) css.push(`[data-theme="dark"]{${t.accentDark || t.accent ? `--accent-color:${t.accentDark || t.accent};` : ''}${vars(t.dark)}}`);
        // 案子的深色面板與「可讀的主色字」：不寫就由主色自動混出來（見 case.css）
        if (t.surface) css.push(`.case-root{--case-surface:${t.surface}}`);
        if (t.ink) css.push(`.case-root{--case-ink:${t.ink}}`);
        if (t.heroBg) css.push(`.case-hero{--case-hero-bg:${t.heroBg}}`);
        if (t.heroText) css.push(`.case-hero{--case-hero-text:${t.heroText}}`);
        // 每個案子自己的頁面底色（HC：可依案子設計不同背景色）。只換內容區，header / footer 維持全站深色
        // page: { bg, text, border, secondary }
        if (t.page) {
            const p = t.page;
            css.push(`#case-root{${p.bg ? `--bg-color:${p.bg};` : ''}${p.text ? `--text-color:${p.text};--hi-bg-color:${p.text};` : ''}${p.border ? `--border-color:${p.border};` : ''}${p.secondary ? `--secondary-text:${p.secondary};` : ''}background:var(--bg-color);color:var(--text-color)}`);
            if (p.bg) css.push(`body{background-color:${p.bg}}`);
            // header 跟頁面同底色（半透明），模糊效果才看得出來（HC）；淺底時 header 字與 logo 轉深色
            const m = /^#?([0-9a-f]{6})$/i.exec(p.bg || '');
            if (m) {
                const n = parseInt(m[1], 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
                const light = (0.299 * r + 0.587 * g + 0.114 * b) > 150;
                css.push(`[data-theme="dark"] .glass-header{background:rgba(${r},${g},${b},.72)${light ? `;--text-color:${p.text || '#18181b'};--logo-filter:invert(0);--border-color:${p.border || 'rgba(0,0,0,.12)'}` : ''}}`);
            }
        }
        if (c.css) css.push(c.css);  // 單一案子的客製 CSS
        const style = document.createElement('style');
        style.textContent = css.join('\n');
        document.head.appendChild(style);
        root.classList.add('case-' + (c.id || 'x'));
    }

    // ---------- 互動 ----------
    function wire(root) {
        // reveal
        const rvObs = new IntersectionObserver((es) => es.forEach(e => {
            if (e.isIntersecting) { e.target.classList.add('in'); rvObs.unobserve(e.target); }
        }), { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
        root.querySelectorAll('.rv').forEach(el => rvObs.observe(el));

        // 手機：中文 / English 切換（一次只顯示一種語言），選擇會記住
        const body = root.querySelector('.case-body');
        if (body && body.querySelector('.b-text .en, p.en')) {
            const bar = document.createElement('div');
            bar.className = 'lang-bar';
            bar.innerHTML = '<button type="button" data-l="zh">中文</button><span aria-hidden="true">/</span><button type="button" data-l="en">English</button>';
            const setLang = (l) => {
                body.dataset.lang = l;
                bar.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x.dataset.l === l));
            };
            let saved = 'zh';
            try { saved = localStorage.getItem('nonxo-lang') === 'en' ? 'en' : 'zh'; } catch (e) { }
            bar.addEventListener('click', (e) => {
                const l = e.target.dataset.l;
                if (!l) return;
                setLang(l);
                try { localStorage.setItem('nonxo-lang', l); } catch (err) { }
            });
            setLang(saved);
            body.prepend(bar);
        }
        root.querySelectorAll('.tx-more').forEach(btn => btn.addEventListener('click', () => {
            btn.parentElement.classList.add('open');
            btn.setAttribute('aria-expanded', 'true');
        }));

        // 圖片載入後淡入
        root.querySelectorAll('.cm > img').forEach(img => {
            const done = () => img.parentElement.classList.add('loaded');
            if (img.complete && img.naturalWidth) done(); else { img.addEventListener('load', done); img.addEventListener('error', done); }
        });

        // 影片：進到畫面附近才載入，離開就暫停（省流量也省 CPU）
        const vObs = new IntersectionObserver((es) => es.forEach(e => {
            const v = e.target;
            if (e.isIntersecting) {
                if (!v.src && v.dataset.src) { v.src = v.dataset.src; }
                const p = v.play(); if (p) p.catch(() => { });
            } else v.pause();
        }), { rootMargin: '200px 0px' });
        root.querySelectorAll('video[data-src]').forEach(v => vObs.observe(v));

        // hero 標題進場、hero 影片離開畫面暫停
        const hero = root.querySelector('.case-hero');
        if (hero) {
            requestAnimationFrame(() => setTimeout(() => hero.classList.add('in'), 150));
            const hv = hero.querySelector('video');
            if (hv) new IntersectionObserver(([e]) => { e.isIntersecting ? hv.play().catch(() => { }) : hv.pause(); }).observe(hero);
        }

        // sticky story：哪一段文字在畫面中央，就顯示哪張圖
        root.querySelectorAll('.b-story').forEach(story => {
            const pics = story.querySelectorAll('.frame .cm');
            const steps = story.querySelectorAll('.step');
            const sObs = new IntersectionObserver((es) => es.forEach(e => {
                if (!e.isIntersecting) return;
                const i = e.target.dataset.i;
                steps.forEach(s => s.classList.toggle('on', s.dataset.i === i));
                pics.forEach(p => p.classList.toggle('on', p.dataset.i === i));
            }), { rootMargin: '-45% 0px -45% 0px' });
            steps.forEach(s => sObs.observe(s));
        });

        // 橫向捲動的雙投影：依捲動進度算出「第幾組、靠攏多少、滑動多少」
        root.querySelectorAll('.b-hmerge').forEach(el => {
            const pin = el.querySelector('.hm-pin'), texts = [...el.querySelectorAll('.hm-text')], head = el.querySelector('.hm-texts');
            const win = el.querySelector('.hm-window'), track = el.querySelector('.hm-track'), panels = [...el.querySelectorAll('.hm-panel')];
            const n = panels.length, HOLD = .33, SLIDE = .48;   // 每組：0–.33 上下靠攏、.33–.48 停留、.48–1 慢慢滑到下一組（改 SLIDE 時 case.css 的 .52 要一起改）
            const ease = (t) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
            const easeInOut = (t) => { t = Math.min(1, Math.max(0, t)); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };   // 上下靠攏用，中段較快
            const load = (i) => panels[i] && panels[i].querySelectorAll('video[data-src]').forEach(v => { if (!v.src) { v.preload = 'auto'; v.src = v.dataset.src; } });
            let queued = false, current = 0;
            const update = () => {
                queued = false;
                const r = el.getBoundingClientRect(), len = el.offsetHeight - pin.offsetHeight;
                const s = Math.min(1, Math.max(0, -r.top / (len || 1))) * (n - 1 + SLIDE);
                const i = Math.min(n - 1, Math.floor(s)), t = s - i;
                const slide = i < n - 1 ? ease((t - SLIDE) / (1 - SLIDE)) : 0;
                track.style.transform = `translate3d(${-(i + slide) * 100}%,0,0)`;
                panels.forEach((p, k) => p.style.setProperty('--p', k < i ? 1 : k > i ? 0 : easeInOut(t / HOLD).toFixed(4)));
                const on = slide > .5 ? i + 1 : i;
                if (on !== current) { current = on; texts.forEach((x, k) => x.classList.toggle('on', k === on)); }
                if (r.top < innerHeight * 1.5 && r.bottom > 0) { load(i); load(i + 1); }
            };
            const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
            // 畫面大小：上下兩張加起來要放得進螢幕；桌機疊完（下層放大後）剛好等於欄寬，手機可到滿版
            const layout = () => {
                const cs = getComputedStyle(pin), beside = cs.flexDirection === 'row';
                const free = pin.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - (beside ? 0 : head.offsetHeight + parseFloat(cs.rowGap || 0));
                const cm = panels[0].querySelector('.cm'), ratio = cm.offsetWidth / (cm.offsetHeight || 1) || 16 / 9;
                const max = innerWidth > 768 ? win.clientWidth / parseFloat(getComputedStyle(el).getPropertyValue('--sb')) : win.clientWidth;
                el.style.setProperty('--w', Math.max(120, Math.min(max, (free - 66) / 2 * ratio)) + 'px');
                queue();
            };
            addEventListener('scroll', queue, { passive: true });
            const ro = new ResizeObserver(layout); ro.observe(pin); ro.observe(head);
            // 滑鼠視差：前層紗幕移動多、後層主牆移動少（幅度在 case.css 的 --mx / --my），帶一點延遲感
            if (matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
                let tx = 0, ty = 0, x = 0, y = 0, running = false;
                const tick = () => {
                    x += (tx - x) * .07; y += (ty - y) * .07;
                    if (Math.abs(tx - x) + Math.abs(ty - y) < .002) { x = tx; y = ty; running = false; }
                    track.style.setProperty('--mx', x.toFixed(4)); track.style.setProperty('--my', y.toFixed(4));
                    if (running) requestAnimationFrame(tick);
                };
                addEventListener('mousemove', (e) => {
                    const r = el.getBoundingClientRect();
                    if (r.top > innerHeight || r.bottom < 0) return;
                    tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1;
                    if (!running) { running = true; requestAnimationFrame(tick); }
                }, { passive: true });
            }
        });

        // 前後對照：拖拉（或點一下、鍵盤左右鍵）移動分割線；手機上下滑仍可捲動頁面
        const cmps = root.querySelectorAll('.cmp');
        if (cmps.length && !document.getElementById('cmp-style')) {
            const st = document.createElement('style'); st.id = 'cmp-style';
            st.textContent = `.cmp{position:relative;overflow:hidden;cursor:ew-resize;touch-action:pan-y;user-select:none;-webkit-user-select:none;background:#000;outline:none;--glow:var(--accent-color)}
.cmp img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;pointer-events:none;transition:filter .5s}
.cmp-b{position:absolute;inset:0;clip-path:inset(0 calc(100% - var(--p)) 0 0)}
.cmp:hover .cmp-a{filter:brightness(1.06) saturate(1.08)}.cmp:hover .cmp-b img{filter:brightness(.92) saturate(.85)}
.cmp-h{position:absolute;top:0;bottom:0;left:var(--p);width:2px;margin-left:-1px;background:linear-gradient(transparent,rgba(255,255,255,.95) 12%,rgba(255,255,255,.95) 88%,transparent);box-shadow:0 0 14px 1px var(--glow),0 0 48px 4px color-mix(in srgb,var(--glow) 40%,transparent);transition:width .3s,margin .3s,box-shadow .3s}
.cmp:hover .cmp-h,.cmp.drag .cmp-h{width:3px;margin-left:-1.5px;box-shadow:0 0 18px 2px var(--glow),0 0 80px 10px color-mix(in srgb,var(--glow) 55%,transparent)}
.cmp-beam{position:absolute;left:50%;width:4px;height:28%;margin-left:-2px;top:-30%;background:linear-gradient(transparent,var(--glow),#fff,var(--glow),transparent);filter:blur(.5px);animation:cmpbeam 2.6s cubic-bezier(.6,0,.4,1) infinite}
.cmp:hover .cmp-beam{animation-duration:1.3s}
@keyframes cmpbeam{to{top:102%}}
.cmp-k{position:absolute;top:50%;left:50%;width:3.4rem;height:3.4rem;transform:translate(-50%,-50%);display:flex;align-items:center;justify-content:center;transition:transform .45s cubic-bezier(.34,1.56,.64,1)}
.cmp-kr{position:absolute;inset:.35rem;border:1.5px solid #fff;background:rgba(10,10,14,.45);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);transform:rotate(45deg);transition:background .35s,border-color .35s,transform .45s cubic-bezier(.34,1.56,.64,1);box-shadow:0 6px 24px rgba(0,0,0,.35)}
.cmp-kr::after{content:'';position:absolute;inset:-7px;border:1px solid var(--glow);opacity:0;animation:cmpping 2.2s ease-out infinite}
@keyframes cmpping{0%{opacity:.9;transform:scale(.8)}100%{opacity:0;transform:scale(1.5)}}
.cmp-ka{position:relative;display:flex;align-items:center;gap:.55rem;color:#fff;transition:gap .35s,color .35s}
.cmp-ka svg{width:.72rem;height:.72rem;display:block;overflow:visible}
.cmp:hover .cmp-k,.cmp.drag .cmp-k{transform:translate(-50%,-50%) scale(1.12)}
.cmp:hover .cmp-kr,.cmp.drag .cmp-kr{background:var(--glow);border-color:var(--glow);transform:rotate(225deg)}
.cmp:hover .cmp-ka,.cmp.drag .cmp-ka{color:#000;gap:.2rem}
.cmp:focus-visible .cmp-kr{outline:2px solid #fff;outline-offset:4px}
.cmp-l{position:absolute;top:1rem;font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:.15em;text-transform:uppercase;color:#fff;background:rgba(0,0,0,.45);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);padding:.4rem .7rem;pointer-events:none;transition:opacity .3s,transform .45s cubic-bezier(.34,1.56,.64,1),background .3s,color .3s}
.cmp-lb{left:1rem}.cmp-la{right:1rem}
.cmp:hover .cmp-lb{transform:translateX(.35rem)}.cmp:hover .cmp-la{transform:translateX(-.35rem);background:var(--glow);color:#000}
.b-compare[data-size="portrait"]{width:min(100%,520px);margin-left:auto;margin-right:auto}
/* mist：柔邊霧化分割（自然系） */
.cmp[data-style="mist"] .cmp-b{clip-path:none;-webkit-mask-image:linear-gradient(90deg,#000 calc(var(--p) - 6%),transparent calc(var(--p) + 6%));mask-image:linear-gradient(90deg,#000 calc(var(--p) - 6%),transparent calc(var(--p) + 6%))}
.cmp[data-style="mist"] .cmp-h{width:18%;margin-left:-9%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.16),transparent);box-shadow:none;-webkit-backdrop-filter:blur(9px) saturate(1.05);backdrop-filter:blur(9px) saturate(1.05);-webkit-mask-image:linear-gradient(90deg,transparent,#000 50%,transparent);mask-image:linear-gradient(90deg,transparent,#000 50%,transparent);animation:cmpmist 5s ease-in-out infinite;transition:width .6s,margin .6s}
.cmp[data-style="mist"]:hover .cmp-h,.cmp[data-style="mist"].drag .cmp-h{width:24%;margin-left:-12%;box-shadow:none}
@keyframes cmpmist{50%{opacity:.75}}
.cmp[data-style="mist"] .cmp-beam,.cmp[data-style="mist"] .cmp-kr::after{display:none}
.cmp[data-style="mist"] .cmp-kr{border-radius:50%;inset:.5rem;transform:none;border:0;background:none;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none}
.cmp[data-style="mist"]:hover .cmp-kr,.cmp[data-style="mist"].drag .cmp-kr{transform:none;background:none}
.cmp[data-style="mist"] .cmp-ka{filter:drop-shadow(0 1px 6px rgba(0,0,0,.35))}
.cmp[data-style="mist"]:hover .cmp-ka,.cmp[data-style="mist"].drag .cmp-ka{color:#fff;gap:.95rem}
.cmp[data-style="mist"] .cmp-h::before{content:'';position:absolute;top:0;bottom:0;left:50%;width:1px;margin-left:-.5px;background:linear-gradient(transparent,rgba(255,255,255,.9) 10%,rgba(255,255,255,.9) calc(50% - 1.3rem),transparent calc(50% - 1.3rem),transparent calc(50% + 1.3rem),rgba(255,255,255,.9) calc(50% + 1.3rem),rgba(255,255,255,.9) 90%,transparent)}
.cmp[data-style="mist"]:hover .cmp-k,.cmp[data-style="mist"].drag .cmp-k{transform:translate(-50%,-50%) scale(1.06)}
.cmp[data-style="mist"]:hover .cmp-a,.cmp[data-style="mist"]:hover .cmp-b img{filter:none}
.cmp[data-style="mist"]:hover .cmp-la{background:rgba(0,0,0,.45);color:#fff}
.cmp[data-style="mist"] .cmp-l{font-family:'Space Grotesk',sans-serif;letter-spacing:.08em;border-radius:99px;padding:.35rem .8rem}
@media (prefers-reduced-motion:reduce){.cmp-beam,.cmp-kr::after{animation:none;display:none}.cmp-h{animation:none!important}}
@media (max-width:768px){.cmp-k{width:2.7rem;height:2.7rem}.cmp-ka{gap:.4rem}.cmp-ka svg{width:.5rem;height:.5rem}.cmp-l{top:.6rem;font-size:9px}.cmp-lb{left:.6rem}.cmp-la{right:.6rem}}`;
            document.head.appendChild(st);
        }
        cmps.forEach(el => {
            // 分割線位置用 rAF 緩動：拖拉、滑鼠 hover 跟隨、進場時左右掃一次
            let cur = parseFloat(el.style.getPropertyValue('--p')) || 50, target = cur, raf = 0, down = false, sx = 0, sy = 0, lock = '';
            const lb = el.querySelector('.cmp-lb'), la = el.querySelector('.cmp-la');
            const paint = (pct) => {
                el.style.setProperty('--p', pct.toFixed(2) + '%');
                el.setAttribute('aria-valuenow', Math.round(pct));
                lb.style.opacity = pct < 12 ? 0 : 1; la.style.opacity = pct > 88 ? 0 : 1;
            };
            const tick = () => {
                cur += (target - cur) * (down ? 0.35 : 0.14);
                if (Math.abs(target - cur) < 0.05) { cur = target; raf = 0; } else raf = requestAnimationFrame(tick);
                paint(cur);
            };
            const go = (pct) => { target = Math.max(0, Math.min(100, pct)); if (!raf) raf = requestAnimationFrame(tick); };
            const at = (x) => { const r = el.getBoundingClientRect(); go((x - r.left) / r.width * 100); };
            const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

            // 進場：分割線左右掃一下，提示可以拖
            let swept = false;
            new IntersectionObserver(([e], o) => {
                if (!e.isIntersecting || swept) return; swept = true; o.disconnect();
                if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
                const base = target;
                [[350, base - 18], [1000, base + 14], [1600, base]].forEach(([t, p]) => setTimeout(() => { if (!down && !el.matches(':hover')) go(p); }, t));
            }, { threshold: 0.6 }).observe(el);

            el.addEventListener('pointerdown', e => {
                down = true; sx = e.clientX; sy = e.clientY; lock = e.pointerType === 'mouse' ? 'x' : '';
                if (lock) { el.setPointerCapture(e.pointerId); el.classList.add('drag'); at(e.clientX); }
            });
            el.addEventListener('pointermove', e => {
                if (!down) { if (fine && e.pointerType === 'mouse') at(e.clientX); return; }   // 桌機 hover：分割線跟著滑鼠
                if (!lock) {   // 觸控：先判斷是橫拉還是上下捲動
                    const dx = Math.abs(e.clientX - sx), dy = Math.abs(e.clientY - sy);
                    if (dx < 6 && dy < 6) return;
                    lock = dx > dy ? 'x' : 'y';
                    if (lock === 'x') { try { el.setPointerCapture(e.pointerId); } catch (_) { } el.classList.add('drag'); }
                }
                if (lock === 'x') at(e.clientX);
            });
            const up = (e) => {
                if (down && !lock && e && e.type === 'pointerup') at(e.clientX);   // 輕點一下也能移動
                down = false; lock = ''; el.classList.remove('drag');
            };
            el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('lostpointercapture', () => { down = false; el.classList.remove('drag'); });
            el.addEventListener('keydown', e => {
                if (e.key === 'ArrowLeft') { go(target - 5); e.preventDefault(); }
                if (e.key === 'ArrowRight') { go(target + 5); e.preventDefault(); }
            });
        });
    }

    // ---------- 進入點 ----------
    window.NONXO_RENDER_CASE = function (c) {
        const root = document.getElementById('case-root');
        if (!root || !c) return;
        document.title = `${c.pageTitle || c.id} | STUDIO NONXO`;
        applyTheme(c);
        const body = asArr(c.blocks).map(b => {
            const fn = BLOCKS[b.type];
            if (!fn) { console.warn('[case] 不認得的版塊類型：', b.type); return ''; }
            const html = fn(b, c);
            return b.tight ? html.replace(/^\s*<(\w+)/, '<$1 data-tight') : html;
        }).join('');
        const filmInBlocks = asArr(c.blocks).some(b => b.type === 'film');
        const side = renderMeta(c);
        root.innerHTML = renderHero(c) + renderHeroBelow(c) + (filmInBlocks ? '' : renderFilm(c))
            + `<div class="case-wrap"><div class="case-layout${side ? '' : ' no-side'}">${side}<div class="case-body">${body}</div></div></div>`
            + renderCredits(c) + renderNext(c);
        if (window.nxGrain) { window.nxGrain.add(root); root.querySelectorAll('[data-grain]').forEach(window.nxGrain.add); }
        wire(root);
        if (typeof c.script === 'function') { try { c.script(root); } catch (e) { console.error(e); } } // 單一案子的客製特效
    };
})();

/* 影片封面：點擊後才換成播放器 */
document.addEventListener('click', function (e) {
    const btn = e.target.closest && e.target.closest('.case-film-cover');
    if (!btn) return;
    const ifr = document.createElement('iframe');
    ifr.src = btn.dataset.embed;
    ifr.title = btn.dataset.title || 'Film';
    ifr.allow = 'autoplay; fullscreen; picture-in-picture';
    ifr.allowFullscreen = true;
    btn.replaceWith(ifr);
});

/* Next Case hover 縮圖：浮在游標旁邊（照 work 頁 480×270、會微微傾斜），只在桌機 */
(function () {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const box = document.createElement('div');
    box.id = 'next-preview'; box.setAttribute('aria-hidden', 'true');
    box.innerHTML = '<img alt=""><video muted loop playsinline preload="none"></video>';
    document.body.appendChild(box);
    const img = box.querySelector('img'), vid = box.querySelector('video');
    let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my, on = false, raf = 0;
    addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
    function loop() {
        cx += (mx - cx) * 0.12; cy += (my - cy) * 0.12;
        const pw = box.offsetWidth || 480, ph = box.offsetHeight || 270, m = 24, off = 36;
        let px = cx + off; if (px + pw + m > innerWidth) px = cx - pw - off;
        px = Math.max(m, Math.min(innerWidth - pw - m, px));
        const py = Math.max(m + 64, Math.min(innerHeight - ph - m, cy - ph / 2));
        box.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) rotate(${((cx - innerWidth / 2) / 140).toFixed(2)}deg)`;
        raf = on ? requestAnimationFrame(loop) : 0;
    }
    document.addEventListener('mouseover', e => {
        const a = e.target.closest && e.target.closest('.b-next[data-media]');
        if (!a || on) return;
        const src = a.dataset.media;
        if (/\.(mp4|webm|mov)(\?|$)/i.test(src)) {
            img.classList.remove('show');
            if (vid.getAttribute('src') !== src) vid.src = src;
            vid.classList.add('show'); const p = vid.play(); if (p) p.catch(() => {});
        } else { vid.classList.remove('show'); vid.pause(); img.src = src; img.classList.add('show'); }
        on = true; cx = mx; cy = my; box.classList.add('active'); if (!raf) loop();
    });
    document.addEventListener('mouseout', e => {
        const a = e.target.closest && e.target.closest('.b-next[data-media]');
        if (!a || (e.relatedTarget && a.contains(e.relatedTarget))) return;
        on = false; box.classList.remove('active'); setTimeout(() => { if (!on) vid.pause(); }, 300);
    });
})();
