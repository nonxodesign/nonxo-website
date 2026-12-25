/* 底色顆粒（噪點）：鋪在每個區塊的底色上、內容後面，不蓋到作品圖片與影片。
   概念：雜訊是過程，乾淨的畫面是結果。
   用法：在區塊加 data-grain；data-grain="over" 表示蓋在該區塊上面（只給首頁 Hero 的光暈用）。
   動態產生的區塊用 nxGrain.add(元素)。 */
(function () {
    const css = document.createElement('style');
    css.textContent = '.nx-grain{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:-1}'
        + '.nx-grain.is-over{z-index:60}'
        + '.nx-grain>i{position:absolute;inset:-60px;display:block;opacity:.05;background-repeat:repeat;background-size:200px 200px}';
    document.head.appendChild(css);

    let url = '';
    function noise() {
        if (url) return url;
        const c = document.createElement('canvas');
        c.width = c.height = 200;
        const ctx = c.getContext('2d');
        const d = ctx.createImageData(200, 200);
        const px = new Uint32Array(d.data.buffer);
        for (let i = 0; i < px.length; i++) if (Math.random() < 0.5) px[i] = 0xffffffff;
        ctx.putImageData(d, 0, 0);
        return (url = `url(${c.toDataURL()})`);
    }

    const layers = [];
    function add(el) {
        if (!el || el.querySelector(':scope > .nx-grain')) return;
        if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
        el.style.isolation = 'isolate';
        const wrap = document.createElement('div');
        wrap.className = 'nx-grain' + (el.dataset.grain === 'over' ? ' is-over' : '');
        wrap.setAttribute('aria-hidden', 'true');
        const i = document.createElement('i');
        i.style.backgroundImage = noise();
        wrap.appendChild(i);
        el.prepend(wrap);
        layers.push(i);
    }
    // 跟著滑鼠輕微漂移（首頁、Studio 每幀呼叫）
    function move(x, y) {
        const lim = (v) => Math.max(-58, Math.min(58, v)).toFixed(1);
        const t = `translate3d(${lim(x)}px, ${lim(y)}px, 0)`;
        layers.forEach(l => { if (l._t !== t) { l._t = t; l.style.transform = t; } });
    }
    window.nxGrain = { add, move };
    const init = () => document.querySelectorAll('[data-grain]').forEach(add);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
