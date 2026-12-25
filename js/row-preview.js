/* 作品列 hover 預覽的定位（首頁與 Work 共用）
   - 左緣不蓋住當列與上下鄰列的標題、副標
   - 右緣不蓋住年份、不超出畫面
   - 只剩分類欄會被擋到，所以預覽出現時分類欄整欄淡出（.is-previewing） */
window.nxRowPreview = (function () {
    const GAP = 32, MARGIN = 24;
    let probe = null, cache = new WeakMap(), cachedW = 0, x = null;

    function textWidth(el, text) {
        if (!probe) {
            probe = document.createElement('span');
            probe.setAttribute('aria-hidden', 'true');
            probe.style.cssText = 'position:fixed;left:0;top:0;visibility:hidden;pointer-events:none;white-space:nowrap';
            document.body.appendChild(probe);
        }
        const s = getComputedStyle(el);
        probe.style.font = s.font;
        probe.style.letterSpacing = s.letterSpacing;
        probe.textContent = text;
        return probe.getBoundingClientRect().width;
    }
    // 這一列文字的右緣（標題中英文取較寬的，但不超過欄寬）
    function textRight(row) {
        if (!row) return 0;
        if (cachedW !== innerWidth) { cache = new WeakMap(); cachedW = innerWidth; }
        if (cache.has(row)) return cache.get(row);
        const title = row.querySelector('.project-title');
        const sub = row.querySelector('.project-subtitle, .project-subtitle-m');
        let right = 0;
        if (title) {
            const col = title.parentElement.parentElement.getBoundingClientRect();
            const left = title.getBoundingClientRect().left;
            const arrow = title.parentElement.querySelector('.project-arrow');
            const extra = arrow ? arrow.offsetWidth + 16 : 0;
            const w = Math.max(textWidth(title, title.dataset.en || title.textContent), textWidth(title, title.dataset.zh || ''));
            right = Math.min(left + w + extra, col.right);
            if (sub) right = Math.max(right, Math.min(left + textWidth(sub, sub.textContent), col.right));
        }
        cache.set(row, right);
        return right;
    }
    const near = (row, dir) => {
        let r = row[dir];
        while (r && (!r.classList.contains('project-list-item') || r.classList.contains('is-hidden'))) r = r[dir];
        return r;
    };

    // 回傳預覽框左上角座標；row = 目前那一列
    function place(row, mx, my, pw, ph) {
        const last = row.querySelector('.project-list-content').lastElementChild.getBoundingClientRect();
        const yearLeft = last.right - 48;
        const maxX = Math.min(innerWidth - pw - MARGIN, yearLeft - pw - MARGIN);
        const minX = Math.max(textRight(row), textRight(near(row, 'previousElementSibling')), textRight(near(row, 'nextElementSibling'))) + GAP;
        const target = Math.max(MARGIN, Math.min(maxX, Math.max(minX, mx + 36)));
        x = x === null ? target : x + (target - x) * 0.14;
        const head = document.querySelector('.glass-header');
        const top = (head ? head.offsetHeight : 88) + 8;
        const y = Math.max(top, Math.min(innerHeight - ph - MARGIN, my - ph / 2));
        return { x, y };
    }
    return { place, reset() { x = null; }, clearCache() { cache = new WeakMap(); } };
})();
