document.addEventListener("DOMContentLoaded", function() {
    
    const canvas = document.getElementById('particleCanvas');
    const container = document.getElementById('hero-container'); 
    
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true }); // 優化讀取效能
    let particlesArray = [];
    
    // --- 1. 顏色變數 ---
    let currentAccentRgb = { r: 255, g: 51, b: 0 }; 
    let baseColorRgb = { r: 240, g: 240, b: 240 }; 

    let isMobile = window.innerWidth < 768;

    let mouse = {
        x: null,
        y: null,
        radius: isMobile ? 60 : 300
    };

    let lastMouseMoveTime = 0;
    const RETURN_DELAY = 2000; 

    // --- 2. FPS 監控變數 (斷路器) ---
    let lastFrameTime = 0;
    let lowFpsStrikes = 0; // 累積卡頓次數
    const LOW_FPS_THRESHOLD = 25; // 低於 25 FPS 視為卡頓
    const MAX_STRIKES = 15; // 連續卡頓 15 次就關閉特效
    let isShutdown = false; // 是否已關閉

    // --- 工具函式 ---
    function hexToRgb(hex) {
        if (!hex) return { r: 0, g: 0, b: 0 };
        hex = hex.trim().replace('#', '');
        if (hex.length === 3) hex = hex.split('').map(char => char + char).join('');
        var bigint = parseInt(hex, 16);
        if (isNaN(bigint)) return { r: 0, g: 0, b: 0 };
        return { r: (bigint >> 16) & 255, g: (bigint >> 8) & 255, b: bigint & 255 };
    }

    function updateColors() {
        const style = getComputedStyle(document.body);
        const accentHex = style.getPropertyValue('--accent-color').trim();
        if(accentHex) currentAccentRgb = hexToRgb(accentHex);
        const bgHex = style.getPropertyValue('--bg-color').trim();
        if(bgHex) baseColorRgb = hexToRgb(bgHex);
    }

    // --- 3. 自動關閉特效函式 ---
    function shutdownEffect() {
        if (isShutdown) return;
        isShutdown = true;
        
        console.warn("High load detected. Disabling particle effects for performance.");
        
        // 停止動畫迴圈
        cancelAnimationFrame(animationFrameId);
        
        // 移除 Canvas 元素
        canvas.remove();
        
        // 選擇性：你可以在這裡顯示一個 Console Log 或是改變某個 CSS
        // 因為 Canvas 被移除了，原本被遮住的文字自然就會顯示出來，達成 Fallback
    }

    // --- 事件監聽 ---
    container.addEventListener('mousemove', function(event){
        if (isShutdown) return;
        const rect = container.getBoundingClientRect();
        mouse.x = event.clientX - rect.left;
        mouse.y = event.clientY - rect.top;
        lastMouseMoveTime = Date.now();
    });

    container.addEventListener('touchmove', function(event){
        if (isShutdown) return;
        event.preventDefault();
        const rect = container.getBoundingClientRect();
        mouse.x = event.touches[0].clientX - rect.left;
        mouse.y = event.touches[0].clientY - rect.top;
        lastMouseMoveTime = Date.now();
    }, { passive: false });

    const resetMouse = () => { mouse.x = null; mouse.y = null; };
    container.addEventListener('mouseleave', resetMouse);
    container.addEventListener('touchend', resetMouse);

    class Particle {
        constructor(x, y) {
            this.x = x; this.y = y;
            this.baseX = x; this.baseY = y;
            
            // 根據裝置調整大小
            if (isMobile) {
                this.size = (Math.random() * 3) + 2; 
            } else {
                this.size = (Math.random() * 8) + 4; 
            }
            this.density = (Math.random() * 30) + 5; 
            this.angle = Math.random() * 360; 
            this.angleSpeed = Math.random() * 0.02 + 0.005; 
            this.floatRange = Math.random() * 15 + 5;
            this.intensity = 0;
        }

        draw() {
            if (this.intensity > 0.01) {
                let r = baseColorRgb.r + (currentAccentRgb.r - baseColorRgb.r) * this.intensity;
                let g = baseColorRgb.g + (currentAccentRgb.g - baseColorRgb.g) * this.intensity;
                let b = baseColorRgb.b + (currentAccentRgb.b - baseColorRgb.b) * this.intensity;
                ctx.fillStyle = `rgb(${r | 0}, ${g | 0}, ${b | 0})`;
                this.intensity -= 0.01; 
            } else {
                ctx.fillStyle = `rgb(${baseColorRgb.r}, ${baseColorRgb.g}, ${baseColorRgb.b})`;
                this.intensity = 0;
            }
            ctx.fillRect(this.x - this.size/2, this.y - this.size/2, this.size, this.size);
        }

        update() {
            this.angle += this.angleSpeed;
            let floatX = Math.cos(this.angle) * this.floatRange;
            let floatY = Math.sin(this.angle) * this.floatRange;

            let dx = mouse.x - this.x;
            let dy = mouse.y - this.y;
            let distance = Math.sqrt(dx * dx + dy * dy);
            
            let forceDirectionX = dx / distance;
            let forceDirectionY = dy / distance;
            let force = (mouse.radius - distance) / mouse.radius;
            let directionX = forceDirectionX * force * this.density;
            let directionY = forceDirectionY * force * this.density;

            if (distance < mouse.radius && mouse.x !== null) {
                this.x -= directionX;
                this.y -= directionY;
                let targetIntensity = 1 - (distance / mouse.radius);
                if (targetIntensity > this.intensity) this.intensity = targetIntensity;
            } else {
                const timeSinceMove = Date.now() - lastMouseMoveTime;
                if (mouse.x === null || distance >= mouse.radius) {
                    if (timeSinceMove > RETURN_DELAY) {
                        let currentTargetX = this.baseX + floatX;
                        let currentTargetY = this.baseY + floatY;
                        if (this.x !== currentTargetX) this.x -= (this.x - currentTargetX) / 20;
                        if (this.y !== currentTargetY) this.y -= (this.y - currentTargetY) / 20;
                    } else {
                        this.x += Math.cos(this.angle) * 0.5;
                        this.y += Math.sin(this.angle) * 0.5;
                    }
                }
            }
        }
    }

    function init() {
        particlesArray = [];
        updateColors(); 
        canvas.width = container.offsetWidth;
        canvas.height = container.offsetHeight;
        
        // 根據螢幕像素密度 (Retina) 決定粒子密度，避免高解析度螢幕卡死
        const divider = isMobile ? 4 : 8; 
        
        for (let y = 0; y < canvas.height; y += divider) {
            for (let x = 0; x < canvas.width; x += divider) {
                let noiseX = x + (Math.random() * 5 - 2.5);
                let noiseY = y + (Math.random() * 5 - 2.5);
                particlesArray.push(new Particle(noiseX, noiseY));
            }
        }
    }

    let animationFrameId; // 用來儲存動畫 ID

    function animate(currentTime) {
        if (isShutdown) return;

        // --- 4. FPS 監控邏輯 ---
        if (lastFrameTime > 0) {
            const delta = currentTime - lastFrameTime;
            // 換算 FPS (1000ms / 間隔時間)
            const fps = 1000 / delta;

            // 忽略切換分頁時造成的延遲 (delta 會超大)
            if (delta < 1000) {
                if (fps < LOW_FPS_THRESHOLD) {
                    lowFpsStrikes++;
                } else {
                    // 如果恢復順暢，慢慢扣除累積的警告
                    lowFpsStrikes = Math.max(0, lowFpsStrikes - 1);
                }

                // 如果連續卡頓超過次數，觸發關閉
                if (lowFpsStrikes > MAX_STRIKES) {
                    shutdownEffect();
                    return; // 結束動畫迴圈
                }
            }
        }
        lastFrameTime = currentTime;

        // 正常渲染
        updateColors();
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].draw();
            particlesArray[i].update();
        }
        animationFrameId = requestAnimationFrame(animate);
    }

    let resizeTimeout;
    window.addEventListener('resize', () => {
        if (isShutdown) return; // 如果已經關閉了，resize 就不要重啟了
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            isMobile = window.innerWidth < 768;
            mouse.radius = isMobile ? 60 : 100;
            init();
        }, 100);
    });

    init();
    animationFrameId = requestAnimationFrame(animate);
});