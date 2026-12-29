/* 編輯模式主程式：讀檔、記住修改、存檔、預覽框、區塊清單、Claude 對話 */
(function () {
    'use strict';
    const S = window.NXSource;
    const $ = (id) => document.getElementById(id);
    const TOKEN = document.body.dataset.token;
    const WORKS = 'js/works-data.js';

    const src = new Map();          // 檔案路徑 → { text（目前內容）, disk（硬碟上的內容）, hash }
    let page = null;                // { url, html, work }
    let entries = [];               // 所有可編輯文字：{ id, file, start, end, q, value }
    let undo = [], redo = [];
    let frame = null, nextFrame = null, seq = 0, viewing = false, phone = false;
    let selection = null, picked = null;

    // ---------- 小工具 ----------
    async function api(name, body) {
        let r;
        try { r = await fetch('/__nxe/api/' + name, { method: 'POST', headers: { 'X-NXE-Token': TOKEN }, body: JSON.stringify(body || {}) }); }
        catch (e) { throw new Error('編輯器已關閉，請重新打開「編輯網站.bat」'); }
        const j = await r.json();
        if (!r.ok && r.status !== 409) throw new Error(j.error || '發生錯誤');
        return Object.assign(j, { status: r.status });
    }
    let tt;
    function toast(s) { $('toast').textContent = s; $('toast').classList.add('on'); clearTimeout(tt); tt = setTimeout(() => $('toast').classList.remove('on'), 3600); }
    function dialog(text, buttons) {
        return new Promise(done => {
            $('dlg-t').textContent = text;
            $('dlg-b').replaceChildren(...buttons.map(([v, label, main]) => { const b = document.createElement('button'); b.value = v; b.textContent = label; if (main) { b.className = 'main'; b.autofocus = true; } return b; }));
            $('dlg').returnValue = '';
            $('dlg').onclose = () => done($('dlg').returnValue);
            $('dlg').showModal();
        });
    }
    const win = () => frame && frame.contentWindow && frame.contentWindow.NXF;
    const dirty = () => [...src].filter(([, f]) => f.text !== f.disk);

    // ---------- 頁面 ----------
    function files(p) { return [p.html, WORKS].concat(p.work ? [p.work] : []); }
    function parsePage(url) {
        const [path, query] = url.split('?');
        const html = path || 'index.html';
        const id = html === 'case.html' ? (new URLSearchParams(query).get('p') || 'npm').replace(/[^a-z0-9_-]/gi, '') : null;
        return { url: id ? 'case.html?p=' + id : html, html, work: id && `works/${id}.js` };
    }
    async function load(list, keepDirty) {
        const r = await api('open', { files: list });
        list.forEach(f => {
            const got = r.files[f], old = src.get(f);
            if (!got) { src.delete(f); return; }
            if (keepDirty && old && old.text !== old.disk) return;
            src.set(f, { text: got.text, disk: got.text, hash: got.hash });
        });
    }
    async function go(url) {
        const p = parsePage(url);
        if (!/^[\w-]+\.html$/.test(p.html)) return toast('這個連結不是網站頁面');
        if (win()) win().finish();
        if (dirty().length && page) {
            const a = await dialog('這一頁有還沒儲存的修改。', [['', '留在這頁'], ['drop', '不儲存'], ['save', '儲存後離開', true]]);
            if (!a) return fillPages();
            if (a === 'save' && !await save()) return fillPages();
        }
        src.clear(); undo = []; redo = [];
        await load(files(p));
        if (!src.get(p.html) || (p.work && !src.get(p.work))) { toast('找不到這一頁的檔案：' + (p.work || p.html)); if (page && page.url !== p.url) { const back = page.url; page = null; return go(back); } return; }
        page = p; selection = picked = null;
        history.replaceState(null, '', '#' + p.url);
        fillPages(); context();
        await render();
    }
    function worksList() {
        const f = src.get(WORKS), box = {};
        try { new Function('window', f.disk)(box); } catch (e) { }
        return box.NONXO_WORKS || [];
    }
    function fillPages() {
        const sel = $('page');
        const main = [['index.html', '首頁'], ['work.html', '作品列表'], ['studio.html', '關於 Studio'], ['little-mg.html', 'Little MG']];
        const cases = [];
        worksList().forEach(w => { const m = /case\.html\?p=([\w-]+)/.exec(w.link || ''); if (m && !cases.some(c => c[0].endsWith('=' + m[1]))) cases.push(['case.html?p=' + m[1], `${w.zhTitle || w.title}｜${w.title}`]); });
        if (page && ![...main, ...cases].some(x => x[0] === page.url)) cases.push([page.url, page.url]);
        const group = (label, list) => { const g = document.createElement('optgroup'); g.label = label; list.forEach(([v, t]) => g.append(new Option(t, v))); return g; };
        sel.replaceChildren(group('頁面', main), group('作品頁', cases));
        if (page) sel.value = page.url;
    }

    // ---------- 預覽 ----------
    function scanAll() {
        entries = [];
        for (const f of files(page)) {
            const s = src.get(f);
            if (!s) continue;
            let list;
            try { list = S.scan(f, s.text); } catch (e) { toast(`${f} 的程式碼有錯，暫時不能直接改字`); continue; }
            list.forEach(e => entries.push(Object.assign(e, { id: entries.length, file: f })));
        }
    }
    async function render(anchor, unit) {
        scanAll();
        const key = 'k' + (++seq) + Date.now().toString(36), drafts = {};
        for (const f of files(page)) drafts[f] = S.mark(src.get(f).text, entries.filter(e => e.file === f));
        drafts[page.html] = drafts[page.html].replace(/<head[^>]*>/i, (m) => m + '<script src="/__nxe/inject.js"></script>');
        await api('draft', { key, files: drafts });
        if (nextFrame) nextFrame.remove();
        const el = nextFrame = document.createElement('iframe');
        el.className = 'next'; el.title = '頁面預覽'; el.dataset.key = key;
        el.ready = () => {
            if (nextFrame !== el) return;
            const w = el.contentWindow.NXF;
            if (anchor) w.restore(anchor, unit);
            w.setOn(!viewing);
            setTimeout(() => {               // 新畫面準備好才換掉舊的，避免閃一下
                if (nextFrame !== el) return;
                if (frame) frame.remove();
                frame = el; nextFrame = null; el.classList.remove('next'); $('wait').hidden = true;
                if (unit) onSelect({ ...unit, text: w.label(unit.path, unit.i) }, true);
                outline(); status();
            }, frame ? 160 : 0);
        };
        $('stage').append(el); fit();
        const sep = page.url.includes('?') ? '&' : '?';
        el.src = '/' + page.url + sep + '__nxe=' + key;
    }
    function scaleOf() {
        const w = $('stage').clientWidth;
        return phone ? Math.min(1, ($('stage').clientHeight - 24) / 844) : Math.min(1, w / 1360);
    }
    function fit() {
        const w = $('stage').clientWidth, h = $('stage').clientHeight, k = scaleOf();
        [frame, nextFrame].forEach(f => {
            if (!f) return;
            const fw = phone ? 390 : w / k, fh = phone ? 844 : h / k;
            Object.assign(f.style, { width: fw + 'px', height: fh + 'px', transform: `scale(${k})`, left: (phone ? (w - fw * k) / 2 : 0) + 'px', top: (phone ? 12 : 0) + 'px' });
        });
    }
    new ResizeObserver(fit).observe($('stage'));

    // ---------- 修改 ----------
    const snap = () => new Map([...src].map(([k, f]) => [k, f.text]));
    function remember() { undo.push(snap()); if (undo.length > 200) undo.shift(); redo = []; }
    function commit(id, html) {
        const e = entries[id], old = e.value, err = replace(e, html, true);
        // 一般頁面裡同樣的字常有好幾份（跑馬燈的複本、手機版）
        const twins = err || !/\.html$/.test(e.file) ? [] : entries.filter(x => x !== e && x.file === e.file && x.value === old);
        if (twins.length) dialog(`這一頁還有 ${twins.length} 處一樣的「${old.replace(/<[^>]+>/g, '').slice(0, 20)}」，要一起改嗎？`, [['', '只改這裡'], ['all', '一起改', true]]).then(a => {
            if (a === 'all') twins.forEach(x => { if (!replace(x, html, false) && win()) win().sync(x.id, html); });
        });
        return err;
    }
    function replace(e, html, step) {
        const f = src.get(e.file), raw = S.esc(html, e.q);
        const text = f.text.slice(0, e.start) + raw + f.text.slice(e.end);
        if (/\.js$/.test(e.file)) try { S.parse(text); } catch (x) { return '這段文字存進去會讓程式出錯，已還原'; }
        if (step) remember();
        const d = raw.length - (e.end - e.start);
        entries.forEach(x => { if (x !== e && x.file === e.file && x.start >= e.end) { x.start += d; x.end += d; } });
        e.end += d; e.value = html; f.text = text;
        status(); outline();
        return '';
    }
    async function change(fn, unit) {
        if (win()) win().finish();
        const f = src.get(page.work);
        let text;
        try { text = fn(f.text); } catch (e) { return toast(e.message); }
        if (text === f.text) return;
        const a = win().anchor();
        remember(); f.text = text; status();
        await render(a, unit);
    }
    const move = (path, i, n, to) => change(t => S.move(t, path, i, n, to), { path, i: to > i ? to - n : to });
    const duplicate = (path, i) => change(t => S.duplicate(t, path, i), { path, i: i + 1 });
    async function remove(path, i, n = 1) {
        await change(t => S.remove(t, path, i, n), null);
        selection = null; context();
        toast('已刪除，按「復原」可以找回來');
    }
    async function travel(from, to) {
        if (win()) win().finish();
        if (!from.length) return;
        to.push(snap());
        from.pop().forEach((text, k) => { src.get(k).text = text; });
        status();
        await render(win() ? win().anchor() : null, selection);
    }

    const BLOCKS = [
        ['內文', "{ type: 'text', layout: 'split', title: '小標題', zh: '在這裡寫中文內文。', en: 'English text here.' }"],
        ['大字標語', "{ type: 'statement', zh: '一句最重要的話，<em>重點字</em>會變主色。', en: 'One line in English.' }"],
        ['章節標題', "{ type: 'chapter', no: '00', en: 'New Chapter', zh: '新章節' }"],
    ];
    async function addMenu(i) {
        const a = await dialog('要在下面新增什麼？\n圖片和影片請直接跟 Claude 說檔案在哪裡。', [['', '取消'], ...BLOCKS.map(([n], k) => [String(k), n])]);
        if (a !== '') change(t => S.insert(t, ['blocks'], i, BLOCKS[+a][1]), { path: ['blocks'], i });
    }

    // ---------- 存檔 ----------
    let saving = false;
    async function save() {
        if (win()) win().finish();
        const list = dirty();
        if (!list.length) return true;
        if (saving) return false;
        saving = true; status();
        try {
            const send = (force) => api('save', { force, files: list.map(([path, f]) => ({ path, text: f.text, base: f.hash })) });
            const sent = list.map(([, f]) => f.text);
            let r = await send(false);
            if (r.status === 409) {
                const a = await dialog(`${r.clash.join('、')} 在你編輯的時候，被別的地方改過了。\n\n用你的版本會蓋掉對方的修改（對方的版本會留在備份裡）。`, [['', '先不存'], ['theirs', '放棄我的，載入新的'], ['mine', '用我的版本', true]]);
                if (a === 'theirs') { await reload(); return false; }
                if (a !== 'mine') return false;
                r = await send(true);
            }
            list.forEach(([path, f], i) => { f.disk = sent[i]; f.hash = r.files[path]; });
            return true;
        } catch (e) { toast('沒有存成功：' + e.message); return false; }
        finally { saving = false; status(); }
    }
    async function reload() {
        src.clear(); undo = []; redo = [];
        await load(files(page));
        if (!src.get(page.html) || (page.work && !src.get(page.work))) { toast('這一頁的檔案不見了，可能剛改過檔名'); page = null; return go('index.html'); }
        fillPages();
        await render(win() ? win().anchor() : null, selection);
    }
    // 回到這個視窗時，看看檔案有沒有在別處被改過
    window.addEventListener('focus', async () => {
        if (!page || busy || saving || nextFrame || (win() && win().editing())) return;
        try {
            const r = await api('stat', { files: files(page) });
            const moved = [...src].filter(([k, f]) => r.files[k] !== f.hash);
            if (!moved.length || busy || saving) return;
            if (dirty().length) return toast('這頁的檔案剛在別處被改過，儲存時會再問你');
            await reload(); toast('檔案在別處更新了，已載入最新版');
        } catch (e) { status(e.message); }
    });
    function status(msg) {
        const n = dirty().length;
        $('state').textContent = msg || (saving ? '儲存中' : n ? '有修改還沒儲存' : page ? '已儲存' : '');
        $('save').disabled = !n || saving; $('undo').disabled = !undo.length; $('redo').disabled = !redo.length;
        document.title = (n ? '● ' : '') + 'nonxo 編輯模式';
    }
    window.addEventListener('beforeunload', (e) => { if (win()) win().finish(); if (dirty().length || busy) e.preventDefault(); });

    // ---------- 左邊的區塊清單 ----------
    const TYPES = { chapter: '章節', text: '內文', media: '圖片 / 影片', gallery: '圖片牆', statement: '標語', scenes: '分鏡', story: '捲動敘事', feature: '重點區塊', compare: '前後對照', hmerge: '雙投影', film: '正片', html: '特製區塊' };
    let items = [];
    function outline() {
        const box = $('olist');
        if (!page || !page.work) { box.replaceChildren(Object.assign(document.createElement('div'), { className: 'note', textContent: '這一頁可以點文字直接改。區塊的順序和版面，請在右邊跟 Claude 說。' })); return; }
        const f = src.get(page.work), info = S.info(f.text, ['blocks']), shown = win() ? win().blocks() : [];
        items = info.map((n, i) => {
            const code = f.text.slice(n.start, n.end), type = (/\btype:\s*['"](\w+)/.exec(code) || [])[1] || 'media';
            return { i, type, ...(shown[i] || { img: '', text: '' }) };
        });
        box.replaceChildren(...items.map(x => {
            const d = document.createElement('div');
            d.className = 'oi' + (x.type === 'chapter' ? ' chap' : '') + (selection && selection.path.join() === 'blocks' && selection.i === x.i ? ' on' : '');
            d.dataset.i = x.i; d.tabIndex = 0;
            const tx = document.createElement('div'); tx.className = 'tx';
            const b = document.createElement('b'), s = document.createElement('span');
            b.textContent = TYPES[x.type] || x.type; s.textContent = x.text || '（沒有文字）';
            if (x.type !== 'chapter') { const th = document.createElement('div'); th.className = 'th'; if (x.img) th.style.backgroundImage = `url("${x.img.replace(/"/g, '%22')}")`; else th.textContent = '文'; d.append(th); tx.append(b); }
            tx.append(s); d.append(tx);
            return d;
        }), Object.assign(document.createElement('div'), { id: 'oline' }));
    }
    // 拖章節時，整章一起走
    const span = (i) => { if (items[i].type !== 'chapter') return 1; let n = 1; while (items[i + n] && items[i + n].type !== 'chapter') n++; return n; };
    function pick(i) { win() && win().select(['blocks'], i, true); onSelect({ path: ['blocks'], i, text: items[i].text }); }
    $('olist').addEventListener('pointerdown', (e) => {
        const it = e.target.closest('.oi');
        if (!it || e.button) return;
        const i = +it.dataset.i, n = span(i), y0 = e.clientY, box = $('outline');
        let drag = false, to = null, y = y0, raf = 0;
        const rows = [...$('olist').querySelectorAll('.oi')];
        const step = () => {
            raf = requestAnimationFrame(step);
            const r = box.getBoundingClientRect();
            if (y < r.top + 40) box.scrollTop -= 8; else if (y > r.bottom - 40) box.scrollTop += 8;
            let best = 1e9;
            rows.forEach((el, k) => {
                const q = el.getBoundingClientRect();
                [[q.top, k], [q.bottom, k + 1]].forEach(([p, t]) => {
                    if (n > 1 && t < rows.length && items[t].type !== 'chapter') return;     // 章節只能放在章節之間
                    if (Math.abs(p - y) < best) { best = Math.abs(p - y); to = t; Object.assign($('oline').style, { display: 'block', top: p - r.top + box.scrollTop - 1 + 'px' }); }
                });
            });
        };
        const mv = (ev) => { y = ev.clientY; if (!drag && Math.abs(y - y0) > 5) { drag = true; rows.slice(i, i + n).forEach(x => x.classList.add('drag')); step(); } };
        const end = (ev) => {
            cancelAnimationFrame(raf);
            it.removeEventListener('pointermove', mv); it.removeEventListener('pointerup', end); it.removeEventListener('pointercancel', end);
            rows.forEach(x => x.classList.remove('drag'));
            if ($('oline')) $('oline').style.display = 'none';
            if (ev.type !== 'pointerup') return;
            if (!drag) return pick(i);
            if (to != null && (to < i || to > i + n)) move(['blocks'], i, n, to);
        };
        it.setPointerCapture(e.pointerId);
        it.addEventListener('pointermove', mv); it.addEventListener('pointerup', end); it.addEventListener('pointercancel', end);
    });
    $('olist').addEventListener('keydown', (e) => {
        const it = e.target.closest('.oi');
        if (!it) return;
        const i = +it.dataset.i;
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(i); }
        else if (e.altKey && e.key === 'ArrowUp' && i) { e.preventDefault(); move(['blocks'], i, 1, i - 1); }
        else if (e.altKey && e.key === 'ArrowDown' && i < items.length - 1) { e.preventDefault(); move(['blocks'], i, 1, i + 2); }
    });

    function onSelect(u, quiet) {
        selection = u; picked = null;
        document.querySelectorAll('.oi').forEach(x => x.classList.toggle('on', !!u && u.path[0] === 'blocks' && (u.path.length > 1 ? u.path[1] : u.i) === +x.dataset.i));
        const cur = document.querySelector('.oi.on');
        if (cur && !quiet) cur.scrollIntoView({ block: 'nearest' });
        context();
    }

    // ---------- Claude ----------
    let busy = false, session = null;
    const lineOf = (text, pos) => text.slice(0, pos).split('\n').length;
    function where() {
        if (selection && page.work) {
            const f = src.get(page.work), n = S.info(f.text, selection.path)[selection.i];
            if (n) return { label: (selection.text || '這一塊').slice(0, 40), file: page.work, from: lineOf(f.text, n.start), to: lineOf(f.text, n.end), code: f.text.slice(n.start, Math.min(n.end, n.start + 3000)) };
        }
        return picked ? { label: picked.text.slice(0, 40) || picked.sel, el: picked } : null;
    }
    function context() {
        const w = page && where();
        $('ctx').replaceChildren();
        if (!w) return;
        const s = document.createElement('span'), b = document.createElement('button');
        s.textContent = '指的是：' + w.label; b.type = 'button'; b.textContent = '✕'; b.setAttribute('aria-label', '不指定位置');
        b.onclick = () => { win() && win().clear(); onSelect(null); };
        $('ctx').append(s, b);
    }
    function prompt(text) {
        const w = where(), out = [`正在看的頁面：${page.url}` + (page.work ? `（內容檔 ${page.work}）` : `（檔案 ${page.html}）`) + (phone ? '，手機版寬度' : '')];
        if (w && w.file) out.push(`使用者選取的地方：${w.file} 第 ${w.from}–${w.to} 行\n\`\`\`js\n${w.code}\n\`\`\``);
        else if (w) out.push(`使用者選取的元素：${w.el.sel}${w.el.within ? `，在 ${w.el.within} 裡` : ''}，內容「${w.el.text}」`);
        return out.join('\n') + '\n\n使用者的要求：\n' + text;
    }
    function say(cls, text, small) {
        const d = document.createElement('div'); d.className = 'msg ' + cls;
        if (small) d.append(Object.assign(document.createElement('small'), { textContent: small }));
        d.append(document.createTextNode(text));
        $('log').append(d); $('log').scrollTop = 1e9;
        return d;
    }
    function actions(d, list) {
        const a = document.createElement('div'); a.className = 'act';
        list.forEach(([label, fn]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.onclick = () => fn(b); a.append(b); });
        d.append(a); $('log').scrollTop = 1e9;
    }
    function needClaude(kind) {
        if (kind === 'missing') {
            const d = say('sys', '這台電腦還沒有 Claude Code，所以這裡不能直接對話。安裝一次就好：打開 PowerShell，貼上這行並按 Enter，裝好後回來再送一次。\n');
            d.append(Object.assign(document.createElement('code'), { textContent: 'irm https://claude.ai/install.ps1 | iex' }));
            actions(d, [['複製這行', () => copy('irm https://claude.ai/install.ps1 | iex')], ['先複製我的要求', () => copy(lastPrompt)]]);
        } else {
            const d = say('sys', 'Claude Code 還沒登入。按「開啟登入」，在跳出來的黑色視窗照指示登入一次，完成後關掉它，再回來送一次。');
            actions(d, [['開啟登入', async () => { const r = await api('login'); if (!r.ok) toast('請在終端機執行 claude 並登入'); }], ['先複製我的要求', () => copy(lastPrompt)]]);
        }
    }
    let lastPrompt = '';
    async function copy(t) { try { await navigator.clipboard.writeText(t); toast('已複製'); } catch (e) { toast('瀏覽器不允許複製'); } }
    function setBusy(v) { busy = v; $('c-send').disabled = v; $('c-stop').hidden = !v; $('c-new').disabled = v; if (win()) win().setOn(!v && !viewing); }

    async function ask(text) {
        if (busy) return;
        if (win()) win().finish();
        if (dirty().length) { if (!await save()) return; say('sys', '先幫你存好目前的修改。'); }
        const w = where();
        lastPrompt = prompt(text);
        say('me', text, w && '指的是：' + w.label);
        $('cin').value = '';
        setBusy(true);
        const wait = say('sys', 'Claude 正在看');
        let cur = null, got = false, fail = null;
        const onEvent = async (m) => {
            if (m.t === 'para') cur = null;
            else if (m.t === 'text') { if (!cur) cur = say('', ''); cur.lastChild.data += m.d; got = true; $('log').append(wait); $('log').scrollTop = 1e9; }
            else if (m.t === 'tool') wait.textContent = (/Edit|Write/.test(m.name) ? '正在修改 ' : '正在看 ') + (m.file || '檔案');
            else if (m.t === 'missing' || m.login) fail = m.t === 'missing' ? 'missing' : 'login';
            else if (m.t === 'result') { if (m.session) session = m.session; if (!m.ok) say('sys', '沒有完成：' + m.text); else if (!got && m.text) say('', m.text); }
            else if (m.t === 'stopped') say('sys', '已停止。');
            else if (m.t === 'changed' && m.files.length) {
                const d = say('sys', '改了 ' + m.files.join('、'));
                if (m.undo) actions(d, [['還原這次修改', async (b) => {
                    if (busy) return;
                    if (dirty().length && await dialog('你還有沒儲存的修改，還原會一起放棄。', [['', '取消'], ['ok', '還原', true]]) !== 'ok') return;
                    try {
                        const r = await api('undo', { id: m.undo });
                        if (r.skipped.length) toast(`${r.skipped.join('、')} 之後又改過，沒有還原。舊版在 _editor/backups`); else { b.disabled = true; b.textContent = '已還原'; }
                        await reload();
                    } catch (e) { toast(e.message); }
                }]]);
            }
        };
        try {
            const r = await fetch('/__nxe/api/claude', { method: 'POST', headers: { 'X-NXE-Token': TOKEN }, body: JSON.stringify({ prompt: lastPrompt, session }) });
            if (!r.ok) throw new Error((await r.json()).error);
            const rd = r.body.getReader(), dec = new TextDecoder();
            let buf = '';
            for (;;) {
                const { value, done } = await rd.read();
                if (done) break;
                buf += dec.decode(value, { stream: true });
                const lines = buf.split('\n'); buf = lines.pop();
                for (const l of lines) if (l) await onEvent(JSON.parse(l));
            }
        } catch (e) { say('sys', '沒有完成：' + e.message); }
        wait.remove();
        if (fail) { needClaude(fail); $('cin').value = text; }
        setBusy(false);
        try { await reload(); } catch (e) { toast(e.message); }
    }
    $('cform').addEventListener('submit', (e) => { e.preventDefault(); const t = $('cin').value.trim(); if (t && page) ask(t); });
    $('cin').addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); $('cform').requestSubmit(); } });
    $('c-stop').onclick = () => api('stop').catch(e => toast(e.message));
    $('c-new').onclick = () => { session = null; $('log').replaceChildren(); hello(); };
    $('c-copy').onclick = () => { const t = $('cin').value.trim(); t ? copy(prompt(t)) : toast('先寫下要改什麼'); };
    const hello = () => say('sys', '點頁面上的一塊，再告訴我要怎麼改。我會直接改網站資料夾裡的檔案，每次都可以還原。');

    // ---------- 上方工具列 ----------
    const press = (on, off) => { $(on).setAttribute('aria-pressed', 'true'); $(off).setAttribute('aria-pressed', 'false'); };
    $('page').onchange = (e) => go(e.target.value).catch(x => toast(x.message));
    $('m-edit').onclick = () => { viewing = false; press('m-edit', 'm-view'); win() && win().setOn(!busy); };
    $('m-view').onclick = () => { viewing = true; press('m-view', 'm-edit'); win() && win().setOn(false); };
    const device = (p) => { phone = p; press(p ? 'd-phone' : 'd-desk', p ? 'd-desk' : 'd-phone'); if (win()) win().finish(); fit(); if (page) render({ y: 0, top: 120 }, selection); };
    $('d-desk').onclick = () => phone && device(false);
    $('d-phone').onclick = () => !phone && device(true);
    $('save').onclick = () => save();
    $('undo').onclick = () => travel(undo, redo);
    $('redo').onclick = () => travel(redo, undo);
    [['t-outline', 'no-outline'], ['t-claude', 'no-claude']].forEach(([b, c]) => { $(b).onclick = () => { $(b).setAttribute('aria-pressed', String(!document.body.classList.toggle(c))); }; });
    window.addEventListener('keydown', (e) => {
        if (!(e.ctrlKey || e.metaKey)) return;
        const k = e.key.toLowerCase(), typing = /TEXTAREA|INPUT/.test(e.target.tagName);
        if (k === 's') { e.preventDefault(); save(); }
        else if (typing) return;
        else if (k === 'z') { e.preventDefault(); e.shiftKey ? travel(redo, undo) : travel(undo, redo); }
        else if (k === 'y') { e.preventDefault(); travel(redo, undo); }
    });

    // ---------- 給預覽頁呼叫 ----------
    window.NXE = {
        entry: (id) => entries[id], total: () => entries.length, scale: scaleOf, toast, commit, move, duplicate, remove, addMenu, save,
        count: (path) => { try { return page.work ? S.count(src.get(page.work).text, path) : -1; } catch (e) { return -1; } },
        undo: () => travel(undo, redo), redo: () => travel(redo, undo), go: (u) => go(u).catch(x => toast(x.message)),
        onSelect, onPick: (p) => { picked = p; context(); },
        ask: () => { if (document.body.classList.contains('no-claude')) $('t-claude').click(); $('cin').focus(); },
        onReady: (key) => { if (nextFrame && nextFrame.dataset.key === key) nextFrame.ready(); },
        _src: src,
    };

    hello();
    (async () => {
        await load([WORKS]);
        await go(decodeURIComponent(location.hash.slice(1)) || 'index.html');
    })().catch(e => { $('wait').textContent = e.message; });
})();
