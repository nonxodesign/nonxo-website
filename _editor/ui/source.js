/* 原始碼處理：找出檔案裡「看得到的文字」、做記號、寫回原位；以及搬動 / 刪除 / 新增陣列裡的項目。
   只動使用者改到的那幾個字，其餘程式碼、註解、縮排一律保持原樣。 */
(function (g, f) { typeof module === 'object' ? module.exports = f(require('./acorn.js')) : g.NXSource = f(g.acorn); })(this, function (acorn) {
    'use strict';
    // 記號用零寬字元，畫面上看不到：⟨SEP 位元… SEP⟩ 文字 ⟨END⟩
    const B0 = '\u2061', B1 = '\u2062', SEP = '\u2063', END = '\u2064';
    const open = (id) => SEP + id.toString(2).replace(/0/g, B0).replace(/1/g, B1) + SEP;
    const wrap = (id, s) => open(id) + s + END;

    const TEXT_KEYS = new Set(['zh', 'en', 'title', 'caption', 'label', 'labels', 'sub', 'kicker', 'topLeft', 'topRight', 'no', 'meta', 'list', 'people', 'group', 'ticker', 'zhTitle', 'subtitle']);
    const SKIP_KEYS = new Set(['css', 'script', 'theme', 'id', 'src', 'poster', 'href', 'link', 'media', 'type', 'layout', 'size', 'aspect', 'accent', 'style', 'fit', 'bg', 'color', 'pageTitle', 'year', 'category', 'alt', 'vimeo', 'youtube', 'h', 'mobileAspect', 'before', 'after', 'dir']);
    const CJK = /[\u3040-\u30ff\u3400-\u9fff\uff01-\uff5e]/;
    const LETTER = /[\p{L}\p{N}]/u;
    const PATHLIKE = /^(\.{0,2}\/[^\/\s]|https?:|mailto:|tel:|data:|#[0-9a-f]{3,8}$|#[\w-]+$)/i;
    const INLINE = /^(br|em|strong|b|i|span|small|sup|sub|a|u|wbr|mark)$/i;

    const parse = (text) => acorn.parse(text, { ecmaVersion: 'latest', sourceType: 'script', allowReturnOutsideFunction: true });
    const keyOf = (p) => p.key && (p.key.name || String(p.key.value));

    const inlineOnly = (s) => (s.match(/<\/?([a-z][\w-]*)/gi) || []).every(t => INLINE.test(t.replace(/^<\/?/, '')));

    // 掃過一段 HTML，回傳標籤外的文字範圍。state 可跨樣板字串片段沿用
    function htmlRuns(s, state, base) {
        const out = [];
        let i = 0;
        const n = s.length;
        while (i < n) {
            if (state.comment) { const e = s.indexOf('-->', i); if (e < 0) return out; i = e + 3; state.comment = false; continue; }
            if (state.inTag) {
                while (i < n) {
                    const c = s[i];
                    if (state.q) { if (c === state.q) state.q = ''; }
                    else if (c === '"' || c === "'") state.q = c;
                    else if (c === '>') break;
                    i++;
                }
                if (i >= n) return out;
                i++; state.inTag = false;
                if (state.tag) { state.skip = state.tag; state.tag = ''; }
                continue;
            }
            if (state.skip) {
                const m = new RegExp('</' + state.skip + '\\s*>', 'i').exec(s.slice(i));
                if (!m) return out;
                i += m.index + m[0].length; state.skip = ''; continue;
            }
            const rest = s.slice(i, i + 40);
            if (rest.startsWith('<!--')) { state.comment = true; i += 4; continue; }
            const t = /^<(\/?)([a-z!][\w-]*)/i.exec(rest);
            if (t) {
                state.inTag = true; state.q = '';
                state.tag = !t[1] && /^(script|style|title|textarea|noscript|select)$/i.test(t[2]) ? t[2] : '';
                i += t[0].length; continue;
            }
            let e = i + 1;
            while (e < n && !(s[e] === '<' && /[a-z!\/]/i.test(s[e + 1] || ''))) e++;
            const run = s.slice(i, e), lead = run.match(/^\s*/)[0].length, body = run.trim();
            if (LETTER.test(body.replace(/&[a-z#0-9]+;/gi, ''))) out.push({ start: base + i + lead, end: base + i + lead + body.length });
            i = e;
        }
        return out;
    }

    const unesc = (raw, q) => { if (!q) return raw; try { return (0, eval)(q + raw + q); } catch (e) { return raw; } };
    function esc(s, q) {
        if (!q) return s;
        s = s.replace(/\\/g, '\\\\');
        if (q === '`') return s.replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
        return s.replace(/\r?\n/g, '\\n').split(q).join('\\' + q);
    }

    // JS 檔：找出可編輯的字串
    function scanJs(text) {
        const ast = parse(text), out = [];
        const add = (start, end, q) => out.push({ start, end, q, value: unesc(text.slice(start, end), q) });
        const template = (node, inKey) => {
            const raws = node.quasis.map(x => text.slice(x.start, x.end)), all = raws.join('');
            if (!node.expressions.length && inlineOnly(all)) {
                if (LETTER.test(all) && !PATHLIKE.test(all) && (inKey || CJK.test(all))) add(node.start + 1, node.end - 1, '`');
                return;
            }
            if (!/<[a-z\/!]/i.test(all) && !inKey && !CJK.test(all)) return;
            const st = {};
            node.quasis.forEach((x, i) => htmlRuns(raws[i], st, x.start).forEach(r => {
                const v = text.slice(r.start, r.end);
                if (/<[a-z\/!]/i.test(all) || CJK.test(v)) add(r.start, r.end, '`');
            }));
        };
        const literal = (node, inKey, arg) => {
            const v = node.value;
            if (typeof v !== 'string' || !LETTER.test(v) || PATHLIKE.test(v)) return;
            if (!(inKey || CJK.test(v) || (arg && /[a-z]/i.test(v) && !/\.(webp|mp4|jpe?g|png|svg|gif)/i.test(v)))) return;
            const q = text[node.start];
            if (inlineOnly(v)) add(node.start + 1, node.end - 1, q);
            else htmlRuns(text.slice(node.start + 1, node.end - 1), {}, node.start + 1).forEach(r => add(r.start, r.end, q));
        };
        // inKey：目前在「文字欄位」底下；inCase：在 NONXO_CASE(...) 的資料裡
        (function walk(node, inKey, inCase, arg) {
            if (!node || typeof node.type !== 'string') return;
            switch (node.type) {
                case 'Literal': literal(node, inKey, arg && inCase); return;
                case 'TemplateLiteral': template(node, inKey); node.expressions.forEach(e => walk(e, false, inCase)); return;
                case 'TaggedTemplateExpression': return;
                case 'Property': {
                    const k = keyOf(node);
                    if (node.method || (k === 'script' && /Function/.test(node.value.type))) return;
                    if (SKIP_KEYS.has(k) && !(k === 'media' && /Array|Object|Call/.test(node.value.type))) return;
                    walk(node.value, TEXT_KEYS.has(k), inCase); return;
                }
                case 'ArrayExpression': node.elements.forEach(e => walk(e, inKey, inCase)); return;
                case 'ObjectExpression': node.properties.forEach(p => walk(p.type === 'SpreadElement' ? p.argument : p, false, inCase)); return;
                case 'CallExpression': {
                    const isCase = node.callee.name === 'NONXO_CASE';
                    if (node.callee.type !== 'Identifier') walk(node.callee, false, inCase);   // 含 (function(){…})()
                    if (/^(querySelector(All)?|replace|split|match|setAttribute|addEventListener|warn|error|log|getElementById)$/.test((node.callee.property || {}).name || '')) {
                        node.arguments.filter(a => /Function/.test(a.type)).forEach(a => walk(a, false, inCase)); return;
                    }
                    node.arguments.forEach((a, i) => walk(a, false, inCase || isCase, i > 0)); return;
                }
                case 'BinaryExpression':
                    if (/^[=!]==?$/.test(node.operator)) return;
                    walk(node.left, inKey, inCase); walk(node.right, inKey, inCase); return;
                case 'ConditionalExpression': walk(node.consequent, inKey, inCase); walk(node.alternate, inKey, inCase); return;
                case 'MemberExpression': walk(node.object, false, inCase); return;
                default:
                    for (const k in node) {
                        const v = node[k];
                        if (k === 'type' || k === 'start' || k === 'end') continue;
                        if (Array.isArray(v)) v.forEach(x => walk(x, false, inCase)); else if (v && typeof v === 'object') walk(v, false, inCase);
                    }
            }
        })(ast, false, false);
        return out.sort((a, b) => a.start - b.start);
    }

    function scanHtml(text) {
        const b = text.search(/<body[\s>]/i), from = b < 0 ? 0 : b;
        return htmlRuns(text.slice(from), {}, from).map(r => ({ ...r, q: '', value: text.slice(r.start, r.end) }));
    }

    const scan = (path, text) => (/\.html$/i.test(path) ? scanHtml(text) : scanJs(text));

    // 把記號加進原始碼（只給預覽用，不會存檔）
    function mark(text, entries) {
        let out = '', at = 0;
        entries.forEach(e => { out += text.slice(at, e.start) + wrap(e.id, text.slice(e.start, e.end)); at = e.end; });
        return out + text.slice(at);
    }

    // ---------- 陣列操作 ----------
    // path 例：['blocks'] 或 ['blocks', 3, 'items']
    function findArray(text, path) {
        const ast = parse(text);
        let obj = null;
        (function walk(n) {
            if (!n || typeof n !== 'object' || obj) return;
            if (n.type === 'CallExpression' && n.callee.name === 'NONXO_CASE') { obj = n.arguments[0]; return; }
            for (const k in n) { const v = n[k]; if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v.type === 'string') walk(v); }
        })(ast);
        let cur = obj;
        for (const p of path) {
            if (!cur) return null;
            if (typeof p === 'number') cur = cur.type === 'ArrayExpression' ? cur.elements[p] : null;
            else {
                const hit = cur.type === 'ObjectExpression' && cur.properties.find(x => x.type === 'Property' && keyOf(x) === p);
                cur = hit ? hit.value : null;
            }
        }
        if (!cur || cur.type !== 'ArrayExpression' || cur.elements.some(e => !e || e.type === 'SpreadElement')) return null;
        return cur;
    }

    // 從 pos 起略過空白與註解，回傳第一個有意義字元的位置
    function skipTrivia(text, pos, end) {
        while (pos < end) {
            if (/\s/.test(text[pos])) pos++;
            else if (text.startsWith('//', pos)) { const e = text.indexOf('\n', pos); pos = e < 0 ? end : e; }
            else if (text.startsWith('/*', pos)) pos = text.indexOf('*/', pos) + 2;
            else break;
        }
        return pos;
    }

    // 拆成 [前導註解與縮排 | 內容 | 同一行的尾註解]
    function split(text, arr) {
        const parts = [], close = arr.end - 1;
        let at = arr.start + 1, comma = false;
        arr.elements.forEach((el) => {
            const lead = text.slice(at, el.start);
            let p = skipTrivia(text, el.end, close);
            const before = text.slice(el.end, p);          // 逗號前的註解（少見）
            comma = text[p] === ',';
            let tail = '';
            if (comma) {
                p++;
                const m = /^[ \t]*(\/\/[^\n]*|\/\*[^\n]*?\*\/(?=[ \t]*\n))/.exec(text.slice(p, close));
                if (m) { tail = m[0]; p += m[0].length; }
            } else p = el.end;
            parts.push({ lead, body: text.slice(el.start, el.end), tail: (comma ? before.trimEnd() : '') + tail });
            at = p;
        });
        return { parts, end: text.slice(at, close), comma };
    }

    function join(text, arr, s) {
        const multi = s.parts.some(p => p.lead.includes('\n'));
        const ind = (s.parts.find(p => p.lead.includes('\n')) || { lead: '' }).lead.match(/\n[ \t]*$/);
        const body = s.parts.map((p, i) => {
            let lead = p.lead;
            if (!multi) lead = i ? (lead || ' ') : lead.trim() ? lead : '';
            else if (i === 0 && !lead.includes('\n')) lead = (ind ? ind[0] : '\n') + lead.trimStart();
            const last = i === s.parts.length - 1;
            return lead + p.body + (last && !s.comma ? '' : ',') + p.tail;
        }).join('');
        return text.slice(0, arr.start + 1) + body + s.end + text.slice(arr.end - 1);
    }

    function edit(text, path, fn) {
        const arr = findArray(text, path);
        if (!arr) throw new Error('這一塊是用程式產生的，不能直接搬動');
        const s = split(text, arr);
        fn(s.parts, s);
        const out = join(text, arr, s);
        parse(out);      // 確認結果仍是正確的程式，否則丟錯、不採用
        return out;
    }

    return {
        B0, B1, SEP, END, scan, mark, esc, unesc, parse,
        count: (text, path) => { const a = findArray(text, path); return a ? a.elements.length : -1; },
        info: (text, path) => { const a = findArray(text, path); return a ? a.elements.map(e => ({ start: e.start, end: e.end })) : []; },
        // 把 [from, from+n) 搬到「原本第 to 個之前」
        move: (text, path, from, n, to) => edit(text, path, (p) => {
            if (to > from && to < from + n) return;
            const cut = p.splice(from, n);
            p.splice(to > from ? to - n : to, 0, ...cut);
        }),
        remove: (text, path, i, n) => edit(text, path, (p) => {
            if (p.length <= n) throw new Error('至少要留一個');
            p.splice(i, n);
        }),
        duplicate: (text, path, i) => edit(text, path, (p) => {
            const lead = p[i].lead.includes('\n') ? p[i].lead.match(/\n[ \t]*$/)[0] : ' ';
            p.splice(i + 1, 0, { lead, body: p[i].body, tail: '' });
        }),
        insert: (text, path, i, code) => edit(text, path, (p) => {
            const ref = p.find(x => x.lead.includes('\n'));
            p.splice(i, 0, { lead: ref ? ref.lead.match(/\n[ \t]*$/)[0] : ' ', body: code, tail: '' });
        }),
    };
});
