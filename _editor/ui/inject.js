/* 在預覽頁裡執行：把零寬記號換成可點的文字、畫出區塊外框與工具列、處理拖曳。原始碼的部分都交給外層 app.js。 */
(function () {
    'use strict';
    const KEY = new URLSearchParams(location.search).get('__nxe');
    const app = parent.NXE;
    if (!KEY || !app) return;
    const S = parent.NXSource;
    const hosts = new Map();            // id → [可編輯的元素]
    const byEl = new WeakMap();         // 元素 → { id, kind }
    let editing = null, selected = null, hovered = null, on = true, ready = false, dragging = false;

    // ---------- 版塊邊界：在每個 block 前後放註解，之後就知道哪些元素屬於哪一塊 ----------
    let realRender;
    Object.defineProperty(window, 'NONXO_RENDER_CASE', {
        configurable: true,
        get: () => realRender && ((c) => {
            if (Array.isArray(c.blocks)) {
                const n = c.blocks.length, m = (i) => ({ type: 'html', html: `<!--nxb:${i}-->` });
                c = { ...c, blocks: c.blocks.flatMap((b, i) => [m(i), b]).concat(m(n)) };
            }
            realRender(c);
            settle();
        }),
        set: (f) => { realRender = f; },
    });

    // ---------- 記號 → 可編輯文字 ----------
    const RE_ID = new RegExp(`${S.SEP}([${S.B0}${S.B1}]+)${S.SEP}`);
    const RE_ANY = /[\u2061-\u2064]/g;
    const idOf = (bits) => parseInt(bits.split(S.B0).join('0').split(S.B1).join('1'), 2);

    const keepAmp = (s, orig) => (/&(?![a-z#0-9]+;)/i.test(orig) && !/&amp;/.test(orig) ? s.replace(/&amp;/g, '&') : s);
    function serial(node, orig) {
        let out = '';
        node.childNodes.forEach(n => {
            if (n.nodeType === 3) out += n.data.replace(RE_ANY, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/[ \t\r\n]+/g, ' ');
            else if (n.nodeType === 1) {
                const t = n.tagName.toLowerCase();
                if (t === 'br') { out += '<br>'; return; }
                const inner = serial(n, orig);
                // 模板或瀏覽器自己加的外層不寫回原始碼
                if (n.classList.contains('cjk') || n.hasAttribute('data-nxe') || t === 'font' || (t === 'span' && !/<span/i.test(orig))) out += inner;
                else if (t === 'div' || t === 'p') out += (out ? '<br>' : '') + inner;
                else out += `<${t}${[...n.attributes].filter(a => !/^(data-nxe|contenteditable|spellcheck)/.test(a.name) && !(a.name === 'style' && !/style=/.test(orig))).map(a => ` ${a.name}="${a.value.replace(/&/g, '&amp;').replace(/"/g, '&quot;')}"`).join('')}>${inner}</${t}>`;
            }
        });
        return out;
    }
    const tidy = (s) => s.replace(/\s*<br>\s*/g, '<br>').replace(/[ \n\t]+/g, ' ').replace(/^(\s|<br>)+|(\s|<br>)+$/g, '');
    const canon = (html) => { const t = document.createElement('template'); t.innerHTML = html; return tidy(serial(t.content, html)); };

    // 規格表的值會被模板拆成一行一個 <span>，寫回時要用原本的分隔符號接起來
    const SEPS = [/<br\s*\/?>/i, /<br\s*\/?>|\s+\/\s+/i];
    function readMeta(el, orig) {
        const parts = [...el.children].map(x => tidy(serial(x, orig)));
        const n = parts.length;
        const re = SEPS.find(r => orig.split(r).length === n) || SEPS[0];
        const seps = orig.match(new RegExp(re.source, 'gi')) || [];
        return parts.map((p, i) => (i ? (seps[i - 1] || '<br>') : '') + p).join('');
    }
    const read = (el, kind, orig) => keepAmp(kind === 'meta' ? tidy(readMeta(el, orig)).replace(/<br>(?=$)/, '') : tidy(serial(el, orig)), orig);

    function attach(id, el, kind) {
        const e = app.entry(id);
        if (!e || byEl.has(el)) return;
        // 內容若被頁面程式拆開或改過，就不開放直接編輯（避免寫回錯的東西）
        if (canon(read(el, kind, e.value)) !== canon(e.value)) return;
        el.setAttribute('data-nxe', '');
        byEl.set(el, { id, kind });
        if (!hosts.has(id)) hosts.set(id, []);
        hosts.get(id).push(el);
    }

    function settle() {
        if (!document.body) return;
        const pairs = [], texts = [];
        const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        while (w.nextNode()) if (/[\u2061-\u2064]/.test(w.currentNode.data)) texts.push(w.currentNode);
        texts.forEach(first => {
            let t = first, m;
            while (t && (m = RE_ID.exec(t.data))) {
                const id = idOf(m[1]);
                const start = t.splitText(m.index);
                start.data = start.data.slice(m[0].length);
                // 往後找結束記號
                const f = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
                f.currentNode = start;
                let n = start, at;
                while (n && (at = n.data.indexOf(S.END)) < 0) n = f.nextNode();
                if (!n) break;
                const tail = n.splitText(at);
                tail.data = tail.data.slice(1);
                pairs.push([id, start, n]);
                t = tail;
            }
        });
        pairs.forEach(([id, a, b]) => {
            if (!a.isConnected || !b.isConnected) return;
            const r = document.createRange();
            r.setStart(a, 0); r.setEnd(b, b.length);
            let box = a === b ? a.parentElement : r.commonAncestorContainer;
            if (box.nodeType === 3) box = box.parentElement;
            const full = box.textContent.replace(RE_ANY, '').trim() === r.toString().replace(RE_ANY, '').trim() && !box.querySelector('img,video,svg,button')
                && ![...box.querySelectorAll('*')].some(x => !r.intersectsNode(x));      // 旁邊還有箭頭圖示之類的，就只包文字本身
            if (full) return attach(id, box, box.classList.contains('cs-v') ? 'meta' : box.parentElement && box.parentElement.classList.contains('cs-v') ? (box.parentElement.children.length === 1 ? 'text' : 'part') : 'text');
            if (a.parentNode === b.parentNode && !a.parentElement.closest('svg')) {
                const s = document.createElement('span');
                r.surroundContents(s);
                attach(id, s, 'text');
            }
        });
        // 屬性裡的記號一律清掉（alt、aria-label、data-*）
        document.querySelectorAll('*').forEach(el => { for (const a of el.attributes) if (/[\u2061-\u2064]/.test(a.value)) el.setAttribute(a.name, a.value.replace(RE_ANY, '')); });
        document.title = document.title.replace(RE_ANY, '');
    }
    let timer = 0;
    new MutationObserver((list) => {
        if (editing || timer || !list.some(m => [...m.addedNodes].some(n => /[\u2061-\u2064]/.test(n.textContent || '')))) return;
        timer = setTimeout(() => { timer = 0; settle(); }, 120);
    }).observe(document, { childList: true, subtree: true });

    // ---------- 單位（區塊、圖片牆裡的一格、一段分鏡…）----------
    const SUBS = [
        ['.b-gallery', 'figure', 'items', true], ['.b-scenes', '.b-scene', 'items'], ['.b-story .steps', '.step', 'steps'],
        ['.b-feature > .med', 'figure', 'media', true],
    ];
    let units = [];
    function collect() {
        units = [];
        const it = document.createNodeIterator(document.body, NodeFilter.SHOW_COMMENT);
        const marks = [];
        let c;
        while ((c = it.nextNode())) { const m = /^nxb:(\d+)$/.exec(c.data); if (m) marks[+m[1]] = c; }
        for (let i = 0; i + 1 < marks.length; i++) {
            const els = [];
            for (let n = marks[i].nextSibling; n && n !== marks[i + 1]; n = n.nextSibling) if (n.nodeType === 1 && !/^(STYLE|SCRIPT)$/.test(n.tagName)) els.push(n);
            const u = { path: ['blocks'], i, els, parent: null };
            units.push(u);
            if (!els[0]) continue;
            SUBS.forEach(([box, item, key, row]) => els.forEach(e => {
                const b = e.matches(box) ? e : e.querySelector(box);
                if (!b) return;
                const kids = [...b.children].filter(k => k.matches(item)), path = ['blocks', i, key];
                if (kids.length > 1 && app.count(path) === kids.length) kids.forEach((k, j) => units.push({ path, i: j, els: [k], parent: u, row }));
            }));
        }
        const groups = [...document.querySelectorAll('.b-credits .cr-group')];
        if (groups.length > 1 && app.count(['credits']) === groups.length) groups.forEach((g, i) => units.push({ path: ['credits'], i, els: [g], parent: null }));
        const rows = [...document.querySelectorAll('.case-side .cs-row')];
        if (rows.length > 1 && app.count(['meta']) === rows.length) rows.forEach((g, i) => units.push({ path: ['meta'], i, els: [g], parent: null }));
    }
    const rectOf = (u) => {
        const rs = u.els.map(e => e.getBoundingClientRect()).filter(r => r.width || r.height);
        if (!rs.length) return { left: 0, top: 0, right: 0, bottom: 0, width: 0, height: 0 };
        const left = Math.min(...rs.map(r => r.left)), top = Math.min(...rs.map(r => r.top)), right = Math.max(...rs.map(r => r.right)), bottom = Math.max(...rs.map(r => r.bottom));
        return { left, top, right, bottom, width: right - left, height: bottom - top };
    };
    const unitAt = (el) => {
        let best = null;
        for (const u of units) if (u.els.some(e => e.contains(el)) && (!best || u.parent === best)) best = u;
        return best;
    };
    const same = (a, b) => a && b && a.i === b.i && a.path.join() === b.path.join();

    // ---------- 介面（放在 shadow DOM，不受網站樣式影響）----------
    const ui = document.createElement('nxe-ui');
    const sh = ui.attachShadow({ mode: 'open' });
    sh.innerHTML = `<style>
        :host{all:initial;position:fixed;inset:0;z-index:2147483000;pointer-events:none;font:13px/1 "Noto Sans TC","Microsoft JhengHei",sans-serif}
        .box{position:fixed;box-sizing:border-box;display:none;pointer-events:none}
        .hov{border:1px dashed rgba(204,255,0,.55)} .sel{border:2px solid #CCFF00}
        .txt{border:1px solid #CCFF00;background:rgba(204,255,0,.08)}
        .line{position:fixed;background:#CCFF00;display:none;box-shadow:0 0 0 2px rgba(0,0,0,.35)}
        .bar{position:fixed;display:none;pointer-events:auto;background:#1f1f23;color:#ececea;border:1px solid rgba(255,255,255,.18);box-shadow:0 6px 24px rgba(0,0,0,.45);transform-origin:0 0;user-select:none}
        .bar button{all:unset;cursor:pointer;padding:9px 10px;white-space:nowrap;font:inherit} .bar button:hover{background:#CCFF00;color:#17171a}
        .bar button:focus-visible{outline:2px solid #CCFF00;outline-offset:-2px}
        .bar button[disabled]{opacity:.3;pointer-events:none}
        .bar .grip{cursor:grab;padding:9px 12px;background:#CCFF00;color:#17171a;font-weight:700} .bar .grip:hover{background:#e0ff5c}
        .tag{position:fixed;display:none;background:#CCFF00;color:#17171a;padding:7px 10px;font-weight:700;transform-origin:0 0}
    </style>
    <div class="box hov"></div><div class="box txt"></div><div class="box sel"></div><div class="line"></div><div class="tag"></div>
    <div class="bar unit" role="toolbar" aria-label="區塊工具">
        <button class="grip" data-a="grip" title="按住拖曳來搬動">⠿ 拖曳</button><button data-a="prev" title="往前移"></button><button data-a="next" title="往後移"></button>
        <button data-a="parent" title="改選整個區塊">選整塊</button><button data-a="dup">複製</button><button data-a="del">刪除</button><button data-a="add">＋ 新增</button><button data-a="ask">跟 Claude 說</button>
    </div>
    <div class="bar text" role="toolbar" aria-label="文字工具"><button data-a="em" title="選取文字後按，變成主色強調">強調色</button><button data-a="ok">完成</button><button data-a="esc">取消</button><button data-a="unit" title="改選這整塊，可以拖曳、複製、刪除">選整塊</button><button data-a="asktext">跟 Claude 說</button></div>`;
    const $ = (s) => sh.querySelector(s);
    const hov = $('.hov'), sel = $('.sel'), txt = $('.txt'), line = $('.line'), tag = $('.tag'), bar = $('.bar.unit'), tbar = $('.bar.text');
    const put = (el, r) => { if (!r || !r.width) { el.style.display = 'none'; return; } Object.assign(el.style, { display: 'block', left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' }); };
    const scale = () => app.scale() || 1;
    function putBar(el, r, below) {
        el.style.display = 'flex';
        const k = 1 / scale();
        el.style.transform = `scale(${k})`;
        const w = el.offsetWidth * k, h = el.offsetHeight * k, head = 6;
        let y = below && r.bottom + h + 10 < innerHeight ? r.bottom + 8 : r.top - h - 6;
        if (y < head) y = Math.min(Math.max(r.top + 6, head), innerHeight - h - 6);
        el.style.left = Math.max(6, Math.min(innerWidth - w - 6, r.left)) + 'px';
        el.style.top = y + 'px';
    }
    let hoverText = null;
    function paint() {
        requestAnimationFrame(paint);
        if (!ui.isConnected) return;
        if (!on) { [hov, sel, txt, line, tag, bar, tbar].forEach(e => { e.style.display = 'none'; }); return; }
        document.documentElement.classList.toggle('nxe-hold', !!(editing || hoverText));   // 跑馬燈停下來才點得到
        const act = editing ? editing.el : hoverText && hoverText.isConnected ? hoverText : null;
        const grow = (r) => ({ left: r.left - 4, top: r.top - 3, width: r.width + 8, height: r.height + 6 });
        put(txt, act && !dragging ? grow(act.getBoundingClientRect()) : null);
        put(hov, hovered && !same(hovered, selected) && !dragging && !editing ? rectOf(hovered) : null);
        const r = selected && !editing ? rectOf(selected) : null;
        put(sel, r);
        if (r && r.width && r.bottom > 0 && r.top < innerHeight && !dragging) putBar(bar, r); else bar.style.display = 'none';
        if (editing) putBar(tbar, editing.el.getBoundingClientRect(), true); else tbar.style.display = 'none';
    }

    function select(u, quiet) {
        selected = u;
        if (u) {
            const n = app.count(u.path);
            const a = u.row ? ['←', '→'] : ['↑', '↓'];
            const p = $('[data-a=prev]'), q = $('[data-a=next]');
            p.textContent = a[0]; q.textContent = a[1];
            p.disabled = u.i === 0; q.disabled = u.i >= n - 1;
            $('[data-a=parent]').style.display = u.parent ? '' : 'none';
            $('[data-a=add]').style.display = u.path.length === 1 && u.path[0] === 'blocks' ? '' : 'none';
            $('[data-a=del]').disabled = n < 2;
        }
        if (!quiet) app.onSelect(u && { path: u.path, i: u.i, text: textOf(u) });
    }
    const textOf = (u) => u.els.map(e => e.innerText || '').join(' ').replace(/\s+/g, ' ').trim().slice(0, 80);

    // ---------- 改字 ----------
    function startEdit(el, x, y) {
        if (editing && editing.el === el) return;
        finish(true);
        const m = byEl.get(el), e = app.entry(m.id);
        editing = { el, ...m, html: el.innerHTML, orig: e.value, was: canon(read(el, m.kind, e.value)) };
        select(unitAt(el));
        const fold = el.closest('.b-text');
        if (fold) fold.classList.add('open');           // 手機版收合的長文先展開
        el.contentEditable = 'true'; el.spellcheck = false;
        el.focus({ preventScroll: true });
        const r = x != null && document.caretRangeFromPoint ? document.caretRangeFromPoint(x, y) : null;
        const s = getSelection();
        if (r && el.contains(r.startContainer)) { s.removeAllRanges(); s.addRange(r); }
        else { s.selectAllChildren(el); s.collapseToEnd(); }
    }
    function finish(keep) {
        if (!editing) return;
        const ed = editing; editing = null;
        ed.el.removeAttribute('contenteditable'); ed.el.removeAttribute('spellcheck');
        ed.el.blur(); getSelection().removeAllRanges();
        const html = read(ed.el, ed.kind, ed.orig);
        if (!keep || canon(html) === ed.was) { ed.el.innerHTML = ed.html; return; }
        if (!html.replace(/<[^>]+>/g, '').trim()) { ed.el.innerHTML = ed.html; app.toast('文字不能全部清空。要拿掉整塊，請選取區塊後按「刪除」'); return; }
        const err = app.commit(ed.id, html);
        if (err) { ed.el.innerHTML = ed.html; app.toast(err); return; }
        // 同一段文字在頁面上出現多次時（例如手機版另有一份），一起更新
        (hosts.get(ed.id) || []).forEach(h => { if (h !== ed.el) h.innerHTML = ed.el.innerHTML; });
        if (ed.el.closest('#site-footer')) app.toast('只改了這一頁的頁尾。其他頁要一起改，可以跟 Claude 說');
    }
    function emphasize() {
        const s = getSelection();
        if (!editing || !s.rangeCount || s.isCollapsed) return app.toast('先選取要強調的字');
        const r = s.getRangeAt(0);
        const inside = (n) => { const p = (n.nodeType === 1 ? n : n.parentElement).closest('em'); return p && editing.el.contains(p) && p !== editing.el ? p : null; };
        const em = inside(r.commonAncestorContainer);
        if (em) { em.replaceWith(...em.childNodes); return; }
        const box = document.createElement('em');
        box.append(r.extractContents());
        box.querySelectorAll('em').forEach(x => x.replaceWith(...x.childNodes));
        r.insertNode(box);
        editing.el.querySelectorAll('em:empty').forEach(x => x.remove());
        s.selectAllChildren(box);
    }

    // ---------- 拖曳 ----------
    function startDrag(ev) {
        const u = selected;
        ev.preventDefault();
        dragging = true;
        const sibs = units.filter(x => x.path.join() === u.path.join());
        let to = null, y = ev.clientY, x = ev.clientX, raf;
        tag.textContent = textOf(u).slice(0, 18) || '這一塊';
        u.els.forEach(e => { e.style.opacity = '.35'; });
        const step = () => {
            raf = requestAnimationFrame(step);
            const edge = innerHeight * .14, v = y < edge ? y - edge : y > innerHeight - edge ? y - innerHeight + edge : 0;
            if (v) scrollBy({ top: v * .22, behavior: 'instant' });
            const k = 1 / scale();
            Object.assign(tag.style, { display: 'block', left: x + 14 + 'px', top: y + 10 + 'px', transform: `scale(${k})` });
            let best = null;
            sibs.forEach(s => {
                const r = rectOf(s);
                if (!r.width) return;
                if (u.row) {
                    const d = Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom));
                    if (!best || d < best.d) { const after = x > r.left + r.width / 2; best = { d, to: s.i + (after ? 1 : 0), line: { left: (after ? r.right : r.left) - 2 * k, top: r.top, width: 4 * k, height: r.height } }; }
                } else [[r.top, 0], [r.bottom, 1]].forEach(([e, a]) => {
                    const d = Math.abs(e - y);
                    if (!best || d < best.d) best = { d, to: s.i + a, line: { left: r.left, top: e - 2 * k, width: r.width, height: 4 * k } };
                });
            });
            to = best && best.to;
            put(line, best && best.line);
        };
        const move = (e) => { e.stopImmediatePropagation(); x = e.clientX; y = e.clientY; };
        const end = (e) => {
            cancelAnimationFrame(raf);
            ['pointermove', 'pointerup', 'pointercancel', 'keydown'].forEach((t, i) => window.removeEventListener(t, [move, end, end, key][i], true));
            u.els.forEach(el => { el.style.opacity = ''; });
            line.style.display = tag.style.display = 'none';
            dragging = false;
            if (e.type === 'pointerup' && to != null && to !== u.i && to !== u.i + 1) app.move(u.path, u.i, 1, to);
        };
        const key = (e) => { if (e.key === 'Escape') { e.stopImmediatePropagation(); end(e); } };
        window.addEventListener('pointermove', move, true); window.addEventListener('pointerup', end, true);
        window.addEventListener('pointercancel', end, true); window.addEventListener('keydown', key, true);
        try { $('.grip').setPointerCapture(ev.pointerId); } catch (e) { }
        step();
    }

    sh.addEventListener('pointerdown', (e) => {
        const b = e.target.closest('button');
        if (!b) return;
        e.preventDefault();              // 不要搶走正在編輯的文字選取
        if (b.dataset.a === 'grip') startDrag(e);
    });
    sh.addEventListener('click', (e) => {
        const b = e.target.closest('button'), u = selected;
        if (!b) return;
        ({
            prev: () => app.move(u.path, u.i, 1, u.i - 1), next: () => app.move(u.path, u.i, 1, u.i + 2),
            parent: () => select(units.find(x => same(x, u.parent))), dup: () => app.duplicate(u.path, u.i), del: () => app.remove(u.path, u.i),
            add: () => app.addMenu(u.i + 1), ask: () => app.ask(), asktext: () => { finish(true); app.ask(); },
            em: emphasize, ok: () => finish(true), esc: () => finish(false), unit: () => finish(true), grip: () => { },
        })[b.dataset.a]();
    });

    // ---------- 事件：編輯時先攔下來，頁面本身的連結、hover 特效都不會觸發 ----------
    const mine = (e) => e.composedPath().includes(ui);
    const textAt = (x, y) => {
        for (const el of document.elementsFromPoint(x, y)) {
            const h = el.closest('[data-nxe]');
            if (h && byEl.has(h) && getComputedStyle(h).visibility !== 'hidden') return h;
            if (el.matches('img,video')) return null;
        }
        return null;
    };
    const elAt = (x, y) => document.elementsFromPoint(x, y).find(e => e !== ui && unitAt(e));
    ['click', 'dblclick', 'auxclick', 'mousedown', 'mouseup', 'mouseover', 'mouseout', 'mouseenter', 'mouseleave', 'mousemove', 'pointerdown', 'pointerup', 'pointerover', 'pointerenter', 'pointerleave', 'pointermove', 'touchstart', 'touchend', 'submit', 'dragstart'].forEach(t =>
        window.addEventListener(t, (e) => {
            if (!on) { if (t === 'click') browse(e); return; }
            if (mine(e)) return;
            e.stopImmediatePropagation();
            const inEdit = editing && editing.el.contains(e.target);
            if (t === 'pointermove' && !dragging) { hoverText = textAt(e.clientX, e.clientY); const el = elAt(e.clientX, e.clientY); hovered = el ? unitAt(el) : null; return; }
            if (t === 'pointerleave' && e.target === document.documentElement) hovered = hoverText = null;
            if (/^(mousedown|touchstart|dragstart|submit|auxclick)$/.test(t) && !inEdit) e.preventDefault();
            if (t !== 'click') return;
            e.preventDefault();
            if (inEdit) return;
            const h = textAt(e.clientX, e.clientY);
            if (h) return startEdit(h, e.clientX, e.clientY);
            finish(true);
            const el = elAt(e.clientX, e.clientY);
            select(el ? unitAt(el) : null);
            if (!el) app.onPick(describe(document.elementsFromPoint(e.clientX, e.clientY).find(x => x !== ui)));
        }, { capture: true, passive: false }));
    // 編輯時用瀏覽器原本的捲動，不讓平滑捲動跟拖曳、定位搶位置
    window.addEventListener('wheel', (e) => { if (on) e.stopImmediatePropagation(); }, { capture: true, passive: true });
    // 不能直接點改的東西（首頁的動態區等）仍可指給 Claude 看
    const describe = (el) => {
        if (!el || /^(HTML|BODY|MAIN)$/.test(el.tagName)) return null;
        const sec = el.closest('section[id],footer[id],header,[id]');
        return { sel: el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + [...el.classList].slice(0, 3).map(c => '.' + c).join(''), within: sec && sec.id ? '#' + sec.id : '', text: (el.innerText || el.alt || el.getAttribute('src') || '').replace(/\s+/g, ' ').trim().slice(0, 80) };
    };
    // 瀏覽模式：連結照常可點，但留在編輯器裡換頁
    function browse(e) {
        const a = e.target.closest && e.target.closest('a[href]');
        if (!a || a.getAttribute('href').startsWith('#')) return;
        const u = new URL(a.href, location.href);
        if (u.origin !== location.origin) return;
        e.preventDefault(); e.stopImmediatePropagation();
        app.go(u.pathname.replace(/^\//, '') + u.search);
    }

    window.addEventListener('keydown', (e) => {
        const cmd = e.ctrlKey || e.metaKey, k = e.key.toLowerCase();
        if (cmd && k === 's') { e.preventDefault(); e.stopImmediatePropagation(); finish(true); app.save(); return; }
        if (!on) return;
        if (editing) {
            e.stopImmediatePropagation();
            if (e.isComposing || e.keyCode === 229) return;      // 注音 / 拼音選字中
            if (e.key === 'Escape') { e.preventDefault(); finish(false); }
            else if (e.key === 'Enter') { e.preventDefault(); if (cmd) finish(true); else document.execCommand('insertLineBreak'); }
            else if (cmd && (k === 'b' || k === 'i' || k === 'u')) { e.preventDefault(); if (k !== 'u') emphasize(); }
            return;
        }
        if (cmd && k === 'z') { e.preventDefault(); e.shiftKey ? app.redo() : app.undo(); }
        else if (cmd && k === 'y') { e.preventDefault(); app.redo(); }
        else if (selected && e.key === 'Escape') select(null);
        else if (selected && e.altKey && /^Arrow(Up|Left|Down|Right)$/.test(e.key)) {
            e.preventDefault();
            const back = /Up|Left/.test(e.key);
            if (back ? selected.i > 0 : selected.i < app.count(selected.path) - 1) app.move(selected.path, selected.i, 1, selected.i + (back ? -1 : 2));
        } else if (selected && e.key === 'Delete') { e.preventDefault(); app.remove(selected.path, selected.i); }
    }, true);
    window.addEventListener('paste', (e) => {
        if (!editing) return;
        e.preventDefault(); e.stopImmediatePropagation();
        const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        document.execCommand('insertHTML', false, e.clipboardData.getData('text/plain').trim().split(/\r?\n/).map(esc).join('<br>'));
    }, true);

    // ---------- 給外層用 ----------
    const css = document.createElement('style');
    css.textContent = `#loader,#cursor,#cursor-dot,#next-preview{display:none!important}
        html.nxe-on,html.nxe-on *{cursor:default!important} html.nxe-on [data-nxe],html.nxe-on [data-nxe] *{cursor:text!important;user-select:text!important;-webkit-user-select:text!important}
        html:not(.nxe-on),html:not(.nxe-on) *{cursor:auto!important} html:not(.nxe-on) a,html:not(.nxe-on) button{cursor:pointer!important}
        .rv{opacity:1!important;transform:none!important;filter:none!important;transition:none!important}
        html.nxe-hold *,html.nxe-hold *::before,html.nxe-hold *::after{animation-play-state:paused!important}
        [contenteditable]{outline:none!important} nxe-ui{cursor:auto!important}`;
    document.head.append(css);
    document.documentElement.classList.add('nxe-on');

    window.NXF = {
        setOn(v) { if (!v) finish(true); on = v; document.documentElement.classList.toggle('nxe-on', v); },
        finish: () => finish(true),
        editing: () => !!editing,
        select(path, i, scroll) {
            const u = units.find(x => same(x, { path, i }));
            if (!u) return;
            select(u, true);
            if (scroll) { const r = rectOf(u); scrollTo({ top: scrollY + r.top - Math.max(90, (innerHeight - r.height) / 2), behavior: 'instant' }); }
        },
        sync: (id, html) => (hosts.get(id) || []).forEach(h => { h.innerHTML = html; }),
        clear: () => select(null, true),
        label: (path, i) => { const u = units.find(x => same(x, { path, i })); return u ? textOf(u) : ''; },
        anchor() { const u = selected && rectOf(selected).width ? selected : null; return { y: scrollY, top: u ? rectOf(u).top : null }; },
        restore(a, unit) {
            const u = unit && units.find(x => same(x, unit));
            if (u) select(u, true);
            const go = () => {
                if (u && a.top != null) { const t = Math.max(-rectOf(u).height * .5, Math.min(innerHeight * .7, a.top)); scrollBy({ top: rectOf(u).top - t, behavior: 'instant' }); }
                else scrollTo({ top: a.y, behavior: 'instant' });
            };
            go();
            const timers = [80, 250, 500].map(ms => setTimeout(go, ms));     // 圖片陸續載入會推動版面，再校正幾次；使用者一動就停
            ['wheel', 'pointerdown', 'keydown', 'touchstart'].forEach(t => window.addEventListener(t, () => timers.forEach(clearTimeout), { capture: true, once: true, passive: true }));
        },
        blocks: () => units.filter(u => u.path.length === 1 && u.path[0] === 'blocks').map(u => {
            let img = '';
            for (const e of u.els) { const m = e.matches('img,video') ? e : e.querySelector('img,video'); if (m) { img = m.tagName === 'IMG' ? m.src : m.poster; break; } }
            return { i: u.i, img, text: textOf(u) };
        }),
        stats: () => ({ marked: app.total(), hosts: hosts.size, ids: [...hosts.keys()], units: units.length }),
        hosts, units: () => units,
    };

    function boot() {
        if (ready) return;
        const need = document.getElementById('case-root');
        if (need && !need.childElementCount) return setTimeout(boot, 30);
        ready = true;
        settle(); collect();
        document.body.append(ui);
        requestAnimationFrame(paint);
        app.onReady(KEY);
    }
    document.addEventListener('DOMContentLoaded', () => { settle(); setTimeout(boot, 30); });
    window.addEventListener('load', () => { settle(); if (ready) collect(); });
})();
