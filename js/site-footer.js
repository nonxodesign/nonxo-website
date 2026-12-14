/* =========================================================
   Contact / Footer 互動（從首頁 index.html 移植，個案頁共用）
   - 點大字 Email 複製信箱、提示跟著游標
   - Email 字級依寬度自動縮放
   - 進到畫面時各區塊依序浮現（[data-layer]）
   - Worked With 跑馬燈是純 CSS（site-footer.css）
   ========================================================= */
(function () {
    'use strict';
    const footer = document.getElementById('site-footer');
    if (!footer) return;

    const emailEl = document.getElementById('footer-email-link');
    const FOOTER_EMAIL_HTML = emailEl ? emailEl.innerHTML : '';

    function fallbackCopy(text) {
        const ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); } catch (e) { }
        document.body.removeChild(ta);
    }
    function copyTextSafe(text) {
        if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
        return Promise.resolve(fallbackCopy(text));
    }

    function fitFooterEmail() {
        const box = document.getElementById('footer-email-box');
        const el = document.getElementById('footer-email-link');
        if (!box || !el) return;
        el.style.fontSize = '';
        const max = parseFloat(getComputedStyle(el).fontSize);
        const avail = box.clientWidth, need = el.scrollWidth;
        if (need > avail && need > 0) el.style.fontSize = Math.floor(max * avail / need * 0.98) + 'px';
        // 桌機：滿版 Contact 剛好一個螢幕高，放不下時把 Email 字級再縮
        if (innerWidth >= 768 && !el.classList.contains('is-copying')) {
            for (let i = 0; i < 3; i++) {
                const over = footer.scrollHeight - innerHeight;
                if (over <= 1) break;
                const size = parseFloat(getComputedStyle(el).fontSize);
                el.style.fontSize = Math.max(56, Math.floor(size - over / 1.5 - 2)) + 'px';
            }
        }
    }
    window.fitFooterEmail = fitFooterEmail;

    window.handleEmailClick = function (e) {
        e.preventDefault();
        const link = (e.currentTarget && e.currentTarget.querySelector && e.currentTarget.querySelector('h2')) || emailEl;
        if (!link || link.classList.contains('is-copying')) return;
        copyTextSafe('info@nonxo.studio').then(() => {
            link.classList.add('is-copying');
            link.innerHTML = 'Email<br/>Copied!';
            const hint = document.getElementById('copy-hint');
            if (hint) hint.textContent = 'Copied ✓';
            fitFooterEmail();
            setTimeout(() => {
                link.innerHTML = FOOTER_EMAIL_HTML;
                const h = document.getElementById('copy-hint');
                if (h) h.textContent = 'Copy Email';
                link.classList.remove('is-copying');
                fitFooterEmail();
            }, 2000);
        });
    };

    // COPY EMAIL 提示跟著游標
    (function () {
        const area = document.getElementById('footer-anchor');
        const hint = document.getElementById('copy-hint');
        if (!area || !hint || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
        const move = (e) => { hint.style.transform = `translate(${e.clientX + 22}px, ${e.clientY - hint.offsetHeight / 2}px)`; };
        area.addEventListener('mouseenter', (e) => { move(e); hint.classList.add('show'); });
        area.addEventListener('mousemove', move, { passive: true });
        area.addEventListener('mouseleave', () => hint.classList.remove('show'));
    })();

    // 進到畫面時各區塊依序浮現；Lazy 動畫（lazy-*）也一併觸發
    const io = new IntersectionObserver((es) => es.forEach(e => {
        if (e.isIntersecting) { footer.classList.add('is-in'); io.disconnect(); }
    }), { threshold: 0.2 });
    io.observe(footer);
    const lazyIO = new IntersectionObserver((es, obs) => es.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in-view'); obs.unobserve(e.target); }
    }), { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
    footer.querySelectorAll('.lazy-group, .lazy-trigger').forEach(el => lazyIO.observe(el));

    addEventListener('resize', () => requestAnimationFrame(fitFooterEmail), { passive: true });
    addEventListener('load', fitFooterEmail);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitFooterEmail);
    fitFooterEmail();
})();
