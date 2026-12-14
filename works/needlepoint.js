/* =========================================================
   案例：實踐大學 歐式納紗刺繡課程 — 識別設計
   網址：case.html?p=needlepoint
   圖片來源：舊網站 usc-needlepoint.html + 兩冊課程手冊 Three.js 3D 曲面翻書互動
   ========================================================= */
(function () {
const I = './img/works/2017/needlepoint/';
const P = (n) => I + `np-${n}.webp`;
const B = (dir, n) => I + `${dir}/p${String(n).padStart(2, '0')}.webp?v=3`;

const BOOKS = {
    book3: {
        id: 'book3',
        dir: 'book',
        pageCount: 18,
        kicker: '/// EDITORIAL_PREVIEW — BOOK THREE',
        initLabel: 'COVER — 中階納紗 BOOK THREE',
        leaves: [
            { front: 0,  back: 1,  start: 0.04, dur: 0.17, curl: 0.95 }, // Cover -> Endpaper
            { front: 2,  back: 3,  start: 0.26, dur: 0.16, curl: 1.05 }, // Title -> History L
            { front: 4,  back: 5,  start: 0.46, dur: 0.15, curl: 1.42 }, // Riffle 1
            { front: 6,  back: 7,  start: 0.50, dur: 0.15, curl: 1.48 }, // Riffle 2
            { front: 8,  back: 9,  start: 0.54, dur: 0.15, curl: 1.52 }, // Riffle 3
            { front: 10, back: 11, start: 0.58, dur: 0.15, curl: 1.52 }, // Riffle 4
            { front: 12, back: 13, start: 0.62, dur: 0.15, curl: 1.48 }, // Riffle 5
            { front: 14, back: 15, start: 0.66, dur: 0.15, curl: 1.38 }, // Riffle 6 -> TOC | USCN Logo
            { front: 16, back: 17, start: 0.85, dur: 0.14, curl: 0.95 }, // USCN Logo -> Back Cover
        ],
        stops: [
            ['COVER', 0.02],
            ['01', 0.24],
            ['02', 0.44],
            ['RIFFLE', 0.62],
            ['ID', 0.83],
            ['BACK', 0.99],
        ],
        camKeys: [
            { p: 0.00, rx: -0.44, ry: -0.26, rz:  0.13, zoom: 0.90 },
            { p: 0.24, rx: -0.34, ry:  0.10, rz: -0.04, zoom: 1.02 },
            { p: 0.44, rx: -0.38, ry: -0.08, rz:  0.03, zoom: 1.00 },
            { p: 0.62, rx: -0.58, ry: -0.30, rz:  0.09, zoom: 0.94 },
            { p: 0.83, rx: -0.30, ry:  0.14, rz: -0.05, zoom: 0.97 },
            { p: 1.00, rx: -0.46, ry:  0.24, rz: -0.11, zoom: 0.92 },
        ],
        stageInfo(norm) {
            if (norm < 0.14) return { dot: 0, label: 'COVER — BOOK THREE' };
            if (norm < 0.36) return { dot: 1, label: 'SPREAD 01 — ENDPAPER & TITLE' };
            if (norm < 0.49) return { dot: 2, label: 'SPREAD 02 — EDITORIAL TYPOGRAPHY' };
            if (norm < 0.78) return { dot: 3, label: 'RIFFLING — INTERIOR SPREADS' };
            if (norm < 0.92) return { dot: 4, label: 'SPREAD 08 — USCN IDENTITY SYSTEM' };
            return { dot: 5, label: 'BACK COVER — SHIH CHIEN UNIV.' };
        },
    },
    book1: {
        id: 'book1',
        dir: 'book01',
        pageCount: 16,
        kicker: '/// EDITORIAL_PREVIEW — BOOK ONE',
        initLabel: 'COVER — 初階納紗 BOOK ONE',
        leaves: [
            { front: 0,  back: 1,  start: 0.04, dur: 0.17, curl: 0.95 }, // Cover -> USCN Endpaper
            { front: 2,  back: 3,  start: 0.26, dur: 0.16, curl: 1.05 }, // Title -> TOC
            { front: 4,  back: 5,  start: 0.46, dur: 0.15, curl: 1.42 }, // Riffle 1 (History L/R)
            { front: 6,  back: 7,  start: 0.50, dur: 0.15, curl: 1.48 }, // Riffle 2 (Tools L/R)
            { front: 8,  back: 9,  start: 0.54, dur: 0.15, curl: 1.52 }, // Riffle 3 (Fabrics -> DMC)
            { front: 10, back: 11, start: 0.58, dur: 0.15, curl: 1.50 }, // Riffle 4 (Prep -> Stitch)
            { front: 12, back: 13, start: 0.63, dur: 0.16, curl: 1.38 }, // Riffle 5 (Map -> Grid Sheet)
            { front: 14, back: 15, start: 0.84, dur: 0.14, curl: 0.95 }, // USCN Colophon -> Back Cover
        ],
        stops: [
            ['COVER', 0.02],
            ['01', 0.24],
            ['02', 0.44],
            ['RIFFLE', 0.60],
            ['ID', 0.81],
            ['BACK', 0.99],
        ],
        camKeys: [
            { p: 0.00, rx: -0.46, ry:  0.24, rz: -0.11, zoom: 0.90 },
            { p: 0.24, rx: -0.34, ry: -0.10, rz:  0.04, zoom: 1.02 },
            { p: 0.44, rx: -0.38, ry:  0.08, rz: -0.03, zoom: 1.00 },
            { p: 0.60, rx: -0.58, ry:  0.28, rz: -0.09, zoom: 0.94 },
            { p: 0.81, rx: -0.32, ry: -0.12, rz:  0.04, zoom: 0.97 },
            { p: 1.00, rx: -0.44, ry: -0.24, rz:  0.11, zoom: 0.92 },
        ],
        stageInfo(norm) {
            if (norm < 0.14) return { dot: 0, label: 'COVER — BOOK ONE' };
            if (norm < 0.36) return { dot: 1, label: 'SPREAD 01 — ENDPAPER & TITLE' };
            if (norm < 0.49) return { dot: 2, label: 'SPREAD 02 — TOC & HISTORY' };
            if (norm < 0.77) return { dot: 3, label: 'RIFFLING — TOOLS & MATERIALS' };
            if (norm < 0.91) return { dot: 4, label: 'SPREAD 07 — USCN COLOPHON' };
            return { dot: 5, label: 'BACK COVER — SHIH CHIEN UNIV.' };
        },
    },
};

function buildBookHTML(cfg) {
    const N = cfg.leaves.length;
    return `
<section class="np-book-sec" data-book="${cfg.id}" aria-label="${cfg.initLabel} interactive 3D preview">
  <div class="np-book-sticky">
    <div class="np-book-head">
      <div class="np-book-kicker">${cfg.kicker}</div>
      <div class="np-book-stat">
        <span class="np-book-label">${cfg.initLabel}</span>
        <span class="np-book-idx">00 / 0${N}</span>
      </div>
    </div>

    <div class="np-book-stage">
      <canvas class="np-book-canvas" aria-hidden="true"></canvas>
      <div class="np-book-loading">LOADING 3D MANUAL...</div>
    </div>

    <div class="np-book-foot">
      <div class="np-book-note">INTERIOR CONTENT SOFTENED TO PROTECT COURSE IP</div>
      <div class="np-book-nav" role="tablist" aria-label="Book sections">
        ${cfg.stops.map(([lbl, p], idx) =>
            `<button type="button" class="np-dot${idx === 0 ? ' on' : ''}" data-p="${p}" aria-label="Jump to ${lbl}"><span>${lbl}</span></button>`
        ).join('')}
      </div>
      <div class="np-book-hint">SCROLL TO FLIP · MOVE CURSOR TO TILT</div>
    </div>
  </div>
</section>
`;
}

const BOOK_CSS = `
.case-needlepoint .case-title{font-size:clamp(3rem,7.5vw,10rem)}
.np-book-sec{position:relative;height:420vh;margin:clamp(2rem,5vw,4rem) 0;border-top:1px solid var(--border-color);border-bottom:1px solid var(--border-color)}
.np-book-sec[data-book="book1"]{height:380vh}
.np-book-sticky{position:sticky;top:0;height:100vh;display:flex;flex-direction:column;justify-content:space-between;padding:clamp(5.2rem,8.5vh,6.6rem) 0 clamp(1.5rem,3vh,2.5rem);user-select:none;-webkit-user-select:none}
.np-book-head,.np-book-foot{position:relative;z-index:2;display:flex;align-items:center;justify-content:space-between;gap:1rem;font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--secondary-text)}
.np-book-kicker{color:var(--case-ink)}
.np-book-stat{display:flex;align-items:center;gap:1.25rem}
.np-book-idx{color:var(--text-color);font-weight:600;min-width:4.5em;text-align:right}

.np-book-stage{position:relative;flex:1;min-height:0;width:100%;display:flex;align-items:center;justify-content:center}
.np-book-canvas{position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity .65s ease}
.np-book-stage.ready .np-book-canvas{opacity:1}
.np-book-loading{font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:.18em;color:var(--secondary-text);opacity:.7;transition:opacity .4s}
.np-book-stage.ready .np-book-loading{opacity:0;pointer-events:none}

.np-book-nav{display:flex;align-items:center;gap:.35rem}
.np-dot{appearance:none;border:1px solid var(--border-color);background:transparent;color:var(--secondary-text);font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:.12em;padding:.35rem .6rem;cursor:pointer;transition:background .25s,color .25s,border-color .25s}
.np-dot:hover{border-color:var(--text-color);color:var(--text-color)}
.np-dot.on{background:var(--accent-color);border-color:var(--accent-color);color:#fff}
.np-book-note{font-size:10px;opacity:.75}
.np-book-hint{font-size:10px;opacity:.75}

@media (max-width:960px){
  .np-book-foot{flex-wrap:wrap;justify-content:center;row-gap:.75rem}
  .np-book-note,.np-book-hint{width:100%;text-align:center}
  .np-book-hint{display:none}
}
@media (max-width:768px){
  .np-book-sec{height:340vh}
  .np-book-sec[data-book="book1"]{height:320vh}
  .np-book-head{flex-direction:column;align-items:flex-start;gap:.35rem;font-size:10px}
  .np-book-stat{width:100%;justify-content:space-between}
  .np-dot{padding:.28rem .45rem;font-size:9px}
}
`;

function loadScript(src) {
    return new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = src;
        s.async = true;
        s.onload = resolve;
        s.onerror = reject;
        document.head.appendChild(s);
    });
}

function ensureThree() {
    if (window.THREE) return Promise.resolve(window.THREE);
    return loadScript('https://cdn.jsdelivr.net/npm/three@0.147.0/build/three.min.js')
        .catch(() => loadScript('https://unpkg.com/three@0.147.0/build/three.min.js'))
        .then(() => window.THREE);
}

function ensureTexBundle() {
    if (location.protocol !== 'file:') return Promise.resolve(null);
    if (window.NONXO_NP_BOOK_TEX) return Promise.resolve(window.NONXO_NP_BOOK_TEX);
    return loadScript('./works/needlepoint-book-tex.js?v=3')
        .then(() => window.NONXO_NP_BOOK_TEX || null)
        .catch(() => null);
}

function mountFlipbook(sec, cfg, THREE, texUrls, reduced, finePointer) {
    const stage = sec.querySelector('.np-book-stage');
    const canvas = sec.querySelector('.np-book-canvas');
    const idxEl = sec.querySelector('.np-book-idx');
    const lblEl = sec.querySelector('.np-book-label');
    const dots = Array.from(sec.querySelectorAll('.np-dot'));

    // Click stepper to smoothly scroll to exact stop
    dots.forEach((btn) => {
        btn.addEventListener('click', () => {
            const secTop = sec.getBoundingClientRect().top + window.scrollY;
            const total = Math.max(1, sec.offsetHeight - window.innerHeight);
            const targetP = parseFloat(btn.dataset.p) || 0;
            const dest = secTop + total * targetP;
            if (window.lenis && typeof window.lenis.scrollTo === 'function' && !reduced) {
                window.lenis.scrollTo(dest, { duration: 1.1 });
            } else {
                window.scrollTo({ top: dest, behavior: reduced ? 'auto' : 'smooth' });
            }
        });
    });

    const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 40);

    // Studio window lighting
    const hemi = new THREE.HemisphereLight(0xfffdf8, 0xd4cec2, 0.88);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff9f0, 0.72);
    keyLight.position.set(-2.8, 3.6, 4.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -2.8;
    keyLight.shadow.camera.right = 2.8;
    keyLight.shadow.camera.top = 2.4;
    keyLight.shadow.camera.bottom = -2.4;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 14;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.018;
    keyLight.shadow.radius = 4.5;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xeef5f4, 0.26);
    rimLight.position.set(3.4, 1.2, 2.4);
    scene.add(rimLight);

    const worldGroup = new THREE.Group();
    const bookRig = new THREE.Group();
    worldGroup.add(bookRig);
    scene.add(worldGroup);

    const PAGE_H = 2.0;
    const PAGE_W = PAGE_H * 0.7048;
    const SEG_X = 36;
    const SEG_Y = 20;

    // Tabletop real-time shadow receiver
    const tableMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(16, 12),
        new THREE.ShadowMaterial({ color: 0x1a1916, opacity: 0.24 })
    );
    tableMesh.position.set(0, 0, -0.03);
    tableMesh.receiveShadow = true;
    worldGroup.add(tableMesh);

    // Grounded ambient-occlusion contact shadow
    const shCanvas = document.createElement('canvas');
    shCanvas.width = 256; shCanvas.height = 256;
    const sctx = shCanvas.getContext('2d');
    const grad = sctx.createRadialGradient(128, 128, 22, 128, 128, 122);
    grad.addColorStop(0, 'rgba(26, 25, 22, 0.28)');
    grad.addColorStop(0.55, 'rgba(26, 25, 22, 0.09)');
    grad.addColorStop(1, 'rgba(26, 25, 22, 0)');
    sctx.fillStyle = grad;
    sctx.fillRect(0, 0, 256, 256);
    const shadowTex = new THREE.CanvasTexture(shCanvas);
    const shadowMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(PAGE_W * 2.35, PAGE_H * 1.24),
        new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.55 })
    );
    shadowMesh.position.set(0.06, -0.06, -0.022);
    bookRig.add(shadowMesh);

    // Load textures
    const loader = new THREE.TextureLoader();
    const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    let loadedCount = 0;
    const textures = texUrls.map((url) => {
        const tex = loader.load(url, () => {
            loadedCount++;
            if (loadedCount >= 4) stage.classList.add('ready');
        });
        tex.encoding = THREE.sRGBEncoding;
        tex.anisotropy = maxAniso;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        return tex;
    });

    function addGutterColors(geo) {
        const count = geo.attributes.position.count;
        const colors = new Float32Array(count * 3);
        const uv = geo.attributes.uv;
        for (let i = 0; i < count; i++) {
            const u = uv.getX(i);
            const gutter = u < 0.16 ? (0.81 + 0.19 * Math.pow(u / 0.16, 0.65)) : 1.0;
            colors[i * 3] = gutter;
            colors[i * 3 + 1] = gutter;
            colors[i * 3 + 2] = gutter;
        }
        geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    }

    const N = cfg.leaves.length;
    const leaves = cfg.leaves.map((lcfg) => {
        const fGeo = new THREE.PlaneGeometry(PAGE_W, PAGE_H, SEG_X, SEG_Y);
        addGutterColors(fGeo);

        const bGeo = new THREE.PlaneGeometry(PAGE_W, PAGE_H, SEG_X, SEG_Y);
        addGutterColors(bGeo);
        const buv = bGeo.attributes.uv;
        for (let i = 0; i < buv.count; i++) buv.setX(i, 1 - buv.getX(i));
        buv.needsUpdate = true;

        const fMat = new THREE.MeshStandardMaterial({
            map: textures[lcfg.front],
            vertexColors: true,
            roughness: 0.84,
            metalness: 0.02,
            side: THREE.FrontSide,
            shadowSide: THREE.DoubleSide,
        });
        const bMat = new THREE.MeshStandardMaterial({
            map: textures[lcfg.back],
            vertexColors: true,
            roughness: 0.84,
            metalness: 0.02,
            side: THREE.BackSide,
            polygonOffset: true,
            polygonOffsetFactor: 1,
            polygonOffsetUnits: 1,
        });

        const group = new THREE.Group();
        const fMesh = new THREE.Mesh(fGeo, fMat);
        const bMesh = new THREE.Mesh(bGeo, bMat);
        fMesh.castShadow = true;
        fMesh.receiveShadow = true;
        bMesh.receiveShadow = true;
        group.add(fMesh, bMesh);
        bookRig.add(group);

        return { cfg: lcfg, fGeo, bGeo, lastT: -1, lastArch: -1 };
    });

    const du = PAGE_W / SEG_X;
    const cols = SEG_X + 1;
    const rows = SEG_Y + 1;
    const THICK = 0.0018;

    function deformLeaf(leaf, idx, t, openAmt) {
        if (Math.abs(t - leaf.lastT) < 0.0002 && Math.abs(openAmt - leaf.lastArch) < 0.0005) return;
        leaf.lastT = t;
        leaf.lastArch = openAmt;

        const fPos = leaf.fGeo.attributes.position.array;
        const bPos = leaf.bGeo.attributes.position.array;

        const baseTheta = -Math.PI * t;
        const flex = Math.sin(t * Math.PI);
        const sideSign = 1 - 2 * t;
        const arch = openAmt * (1 - flex * 0.65);
        const curlStrength = leaf.cfg.curl;

        const zBase = (1 - t) * (N - 1 - idx) * 0.009 + t * idx * 0.009;
        const zLift = flex * 0.055;

        for (let iy = 0; iy < rows; iy++) {
            const vNorm = iy / SEG_Y;
            const y = (0.5 - vNorm) * PAGE_H;
            const cornerLead = (vNorm - 0.5) * 0.24 * flex * curlStrength;

            let px = 0;
            let pz = zBase + zLift;

            for (let ix = 0; ix < cols; ix++) {
                const u = ix / SEG_X;
                const archSlope = arch * sideSign * (-0.28 * Math.cos(u * Math.PI * 0.92) * (1 - u * 0.45));
                const dragLag = flex * curlStrength * (0.72 * Math.pow(u, 1.45) + 0.22 * vNorm * Math.pow(u, 1.9));
                const ang = baseTheta + archSlope + dragLag + cornerLead * Math.pow(u, 1.2);

                const vIdx = (iy * cols + ix) * 3;
                fPos[vIdx] = px;
                fPos[vIdx + 1] = y;
                fPos[vIdx + 2] = pz;

                const nx = Math.sin(ang);
                const nz = Math.cos(ang);
                bPos[vIdx] = px - nx * THICK;
                bPos[vIdx + 1] = y;
                bPos[vIdx + 2] = pz - nz * THICK;

                if (ix < SEG_X) {
                    px += Math.cos(ang) * du;
                    pz += -Math.sin(ang) * du;
                }
            }
        }

        leaf.fGeo.attributes.position.needsUpdate = true;
        leaf.bGeo.attributes.position.needsUpdate = true;
        leaf.fGeo.computeVertexNormals();
        leaf.bGeo.computeVertexNormals();
    }

    let baseCamZ = 4.6;
    function resize() {
        const w = stage.clientWidth || window.innerWidth;
        const h = stage.clientHeight || window.innerHeight * 0.72;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();

        const vFov = (camera.fov * Math.PI) / 180;
        const fitH = 2.68 / (2 * Math.tan(vFov / 2));
        const fitW = 3.55 / (2 * Math.tan(vFov / 2) * camera.aspect);
        baseCamZ = Math.max(fitH, fitW);
        camera.position.set(0, 0.04, baseCamZ);
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const smooth = (t) => {
        t = Math.max(0, Math.min(1, t));
        return t * t * (3 - 2 * t);
    };
    const pageEase = (t) => {
        t = Math.max(0, Math.min(1, t));
        return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    };

    const keys = cfg.camKeys;
    function sampleCamera(norm) {
        for (let i = 0; i < keys.length - 1; i++) {
            const a = keys[i], b = keys[i + 1];
            if (norm <= b.p || i === keys.length - 2) {
                const k = smooth((norm - a.p) / Math.max(0.0001, b.p - a.p));
                return {
                    rx: a.rx + (b.rx - a.rx) * k,
                    ry: a.ry + (b.ry - a.ry) * k,
                    rz: a.rz + (b.rz - a.rz) * k,
                    zoom: a.zoom + (b.zoom - a.zoom) * k,
                };
            }
        }
        return keys[0];
    }

    let targetProg = 0, curProg = 0;
    let targetMx = 0, targetMy = 0, curMx = 0, curMy = 0;
    let inView = false, raf = 0, lastStageKey = '';

    function computeScrollProgress() {
        const rect = sec.getBoundingClientRect();
        const total = Math.max(1, sec.offsetHeight - window.innerHeight);
        targetProg = Math.max(0, Math.min(1, -rect.top / total));
    }

    function renderFrame(p, mx, my) {
        const norm = Math.max(0, Math.min(1, p));
        const lastLeaf = cfg.leaves[N - 1];
        const openIn = smooth((norm - cfg.leaves[0].start) / 0.15);
        const closeOut = smooth((norm - lastLeaf.start) / 0.13);
        const openAmt = openIn * (1 - closeOut);
        const shiftX = -PAGE_W * 0.5 * (1 - openIn) + PAGE_W * 0.5 * closeOut;
        bookRig.position.x = shiftX;

        shadowMesh.scale.set(0.56 + openAmt * 0.44, 1, 1);
        shadowMesh.position.x = -shiftX + 0.08;
        shadowMesh.position.y = -0.06;
        shadowMesh.material.opacity = 0.42 + openAmt * 0.18;

        const camPose = sampleCamera(norm);
        const mRx = (finePointer && !reduced) ? (-my * 0.15) : 0;
        const mRy = (finePointer && !reduced) ? (mx * 0.22) : 0;
        worldGroup.rotation.x = camPose.rx + mRx;
        worldGroup.rotation.y = camPose.ry + mRy;
        worldGroup.rotation.z = camPose.rz;
        camera.position.z = baseCamZ * camPose.zoom;

        keyLight.position.x = -2.8 + mx * 1.4;
        keyLight.position.y = 3.6 - my * 0.9;

        let turnedCount = 0;
        for (let i = 0; i < N; i++) {
            const lcfg = cfg.leaves[i];
            const rawT = (norm - lcfg.start) / lcfg.dur;
            const t = pageEase(rawT);
            if (t > 0.5) turnedCount = i + 1;
            deformLeaf(leaves[i], i, t, openAmt);
        }

        renderer.render(scene, camera);

        const info = cfg.stageInfo(norm);
        const key = `${turnedCount}-${info.dot}`;
        if (key !== lastStageKey) {
            lastStageKey = key;
            if (idxEl) idxEl.textContent = `${String(turnedCount).padStart(2, '0')} / 0${N}`;
            if (lblEl) lblEl.textContent = info.label;
            dots.forEach((d, idx) => d.classList.toggle('on', idx === info.dot));
        }
    }

    function tick() {
        computeScrollProgress();
        if (reduced) {
            curProg = targetProg;
            curMx = 0; curMy = 0;
        } else {
            curProg += (targetProg - curProg) * 0.13;
            curMx += (targetMx - curMx) * 0.075;
            curMy += (targetMy - curMy) * 0.075;
        }
        renderFrame(curProg, curMx, curMy);
        raf = inView ? requestAnimationFrame(tick) : 0;
    }

    if (finePointer) {
        window.addEventListener('mousemove', (e) => {
            if (!inView) return;
            targetMx = (e.clientX / window.innerWidth - 0.5) * 2;
            targetMy = (e.clientY / window.innerHeight - 0.5) * 2;
        }, { passive: true });
    }

    const io = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        if (inView && !raf) tick();
    }, { rootMargin: '250px 0px' });
    io.observe(sec);

    computeScrollProgress();
    curProg = targetProg;
    renderFrame(curProg, 0, 0);
    setTimeout(() => stage.classList.add('ready'), 250);
}

NONXO_CASE({
    id: 'needlepoint',
    pageTitle: 'Needle Work — 實踐大學歐式納紗刺繡課程 識別設計',
    year: '2017',

    theme: {
        accent: '#6E9C98',          // 主色：標誌的灰綠
        heroBg: '#e9e6e1',
        heroText: '#1d1d1b',
        page: { bg: '#e9e6e1', text: '#1d1d1b', border: 'rgba(0,0,0,.12)', secondary: '#6a6761' },   // 亞麻布色
    },
    css: BOOK_CSS,

    hero: {
        style: 'split',
        media: P('m1'),
        topLeft: '/// CASE_STUDY — IDENTITY',
        topRight: 'Taipei, TW — 2017',
        kicker: '/// Shih Chien University',
        title: ['Needle', '<em>Work</em>'],
        sub: '實踐大學 歐式納紗刺繡課程 — 識別設計',
    },

    meta: [
        ['Client', '實踐大學<br>Shih Chien University'],
        ['Services', 'Visual Identity<br>Print Design'],
        ['Year', '2017'],
    ],

    blocks: [
        { type: 'statement', zh: '一針一線，<em>u · s · c · n</em>', en: 'Needle Work & Design Class' },
        { type: 'media', size: 'full', src: P('emboss'), aspect: '1280/800' },
        { type: 'gallery', cols: 2, aspect: '1300/821', items: [P('logo'), P('system')] },
        { type: 'html', html: buildBookHTML(BOOKS.book3) },
        { type: 'media', size: 'full', src: P('m4'), aspect: '16/9' },
        { type: 'html', html: buildBookHTML(BOOKS.book1) },
        { type: 'gallery', cols: 2, aspect: '16/9', items: [P('m2'), P('m3')] },
    ],

    script: function (root) {
        const sections = Array.from(root.querySelectorAll('.np-book-sec[data-book]'));
        if (!sections.length) return;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

        Promise.all([ensureThree(), ensureTexBundle()]).then(([THREE, bundle]) => {
            if (!THREE) return;
            sections.forEach((sec) => {
                const id = sec.dataset.book;
                const cfg = BOOKS[id];
                if (!cfg) return;
                const texUrls = (bundle && bundle[id])
                    ? bundle[id]
                    : Array.from({ length: cfg.pageCount }, (_, i) => B(cfg.dir, i + 1));
                mountFlipbook(sec, cfg, THREE, texUrls, reduced, finePointer);
            });
        }).catch((err) => {
            console.error('[needlepoint-book]', err);
            sections.forEach((sec) => {
                const l = sec.querySelector('.np-book-loading');
                if (l) l.textContent = '3D PREVIEW UNAVAILABLE';
            });
        });
    },

    next: { title: 'Travels in Paris', href: './case.html?p=shengnan', accent: '#2E9BD6' },
});
})();
