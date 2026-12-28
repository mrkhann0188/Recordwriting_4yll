import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

function createRuledDiagramTexture(maxAnisotropy: number, side: 'left' | 'right' | 'sheet'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 680;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    const fallback = new THREE.CanvasTexture(canvas);
    fallback.colorSpace = THREE.SRGBColorSpace;
    return fallback;
  }

  // Warm ivory academic paper base
  ctx.fillStyle = side === 'sheet' ? '#F8FAFC' : '#FBF8F1';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle paper vignette
  const edgeGrad = ctx.createRadialGradient(256, 340, 120, 256, 340, 420);
  edgeGrad.addColorStop(0, 'rgba(255,255,255,0)');
  edgeGrad.addColorStop(1, 'rgba(11,27,52,0.06)');
  ctx.fillStyle = edgeGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (side === 'left') {
    // Practical record unruled diagram sheet with double border (matches real record books)
    ctx.strokeStyle = '#1E3A5F';
    ctx.lineWidth = 3;
    ctx.strokeRect(30, 34, 452, 612);
    ctx.lineWidth = 1.2;
    ctx.strokeRect(36, 40, 440, 600);

    // Date & header
    ctx.fillStyle = '#0B1B34';
    ctx.font = '600 18px Georgia, serif';
    ctx.fillText('FIG. 04 — LAB RECORD DIAGRAM', 56, 76);
    ctx.strokeStyle = '#0D9488';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(56, 86);
    ctx.lineTo(310, 86);
    ctx.stroke();

    // Stylized botanical/cellular practical pencil diagram
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(256, 300, 92, 120, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(256, 300, 74, 96, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Inner cellular rings
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      const rx = 256 + Math.cos(a) * 56;
      const ry = 300 + Math.sin(a) * 72;
      ctx.beginPath();
      ctx.arc(rx, ry, 13, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 === 0 ? 'rgba(13,148,136,0.12)' : 'rgba(29,78,216,0.1)';
      ctx.fill();
      ctx.stroke();
    }

    // Core structure
    ctx.fillStyle = 'rgba(212,175,55,0.28)';
    ctx.beginPath();
    ctx.arc(256, 300, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#0B1B34';
    ctx.stroke();

    // Callout labels
    const labels: Array<[number, number, number, number, string]> = [
      [330, 240, 396, 200, 'Epidermis'],
      [322, 300, 396, 286, 'Nucleus'],
      [318, 368, 392, 378, 'Cortex'],
      [188, 250, 70, 224, 'Membrane'],
      [194, 355, 72, 392, 'Vacuole'],
    ];
    ctx.font = 'italic 15px Georgia, serif';
    ctx.fillStyle = '#0F172A';
    labels.forEach(([x1, y1, x2, y2, text]) => {
      ctx.strokeStyle = '#0D9488';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.fillText(text, x2 > 256 ? x2 - 42 : x2 - 10, y2 - 6);
    });

    // Bottom caption + signature line
    ctx.font = '700 18px Georgia, serif';
    ctx.fillStyle = '#0B1B34';
    ctx.fillText('NEAT LABELED DIAGRAM', 132, 520);
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(350, 610);
    ctx.lineTo(454, 610);
    ctx.stroke();
    ctx.font = '500 12px sans-serif';
    ctx.fillStyle = '#475569';
    ctx.fillText('Signature', 376, 628);
  } else {
    // Ruled handwritten record / assignment sheet
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 1.3;
    for (let y = 92; y < 630; y += 28) {
      ctx.beginPath();
      ctx.moveTo(28, y);
      ctx.lineTo(484, y);
      ctx.stroke();
    }

    // Double margin line (teal/royal blue)
    ctx.strokeStyle = side === 'sheet' ? 'rgba(29,78,216,0.45)' : 'rgba(13,148,136,0.5)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(76, 20);
    ctx.lineTo(76, 660);
    ctx.stroke();
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(81, 20);
    ctx.lineTo(81, 660);
    ctx.stroke();

    // Header bar
    ctx.fillStyle = side === 'sheet' ? '#1D4ED8' : '#0B1B34';
    ctx.font = '700 17px Georgia, serif';
    ctx.fillText(
      side === 'sheet' ? 'ASSIGNMENT SHEET' : 'EXP NO. 07 — OBSERVATION',
      98,
      62,
    );
    ctx.fillStyle = '#0D9488';
    ctx.fillRect(98, 70, 150, 3);

    // Handwritten blue ink simulated cursive strokes
    const inkColors = ['#1E3A8A', '#1D4ED8', '#0F172A'];
    for (let row = 0; row < 16; row++) {
      const y = 114 + row * 28;
      if (row === 5 || row === 11) continue; // paragraph gap
      ctx.strokeStyle = row === 0 || row === 6 || row === 12 ? inkColors[2] : inkColors[0];
      ctx.lineWidth = row === 0 || row === 6 || row === 12 ? 2.5 : 1.7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      let x = 98;
      const lineLen = row === 4 || row === 10 || row === 15 ? 245 : 340 - ((row * 19) % 52);
      ctx.moveTo(x, y);
      while (x < 98 + lineLen) {
        const seg = 9 + ((row * 13 + x) % 15);
        const wave = Math.sin(x * 0.17 + row) * 3.2;
        ctx.quadraticCurveTo(x + seg * 0.5, y - 4 + wave, x + seg, y + wave * 0.5);
        x += seg + (Math.sin(x * 0.05) > 0.72 ? 8 : 1);
      }
      ctx.stroke();
    }

    // Gold/Teal neat check badge
    ctx.fillStyle = 'rgba(212,175,55,0.22)';
    ctx.strokeStyle = '#D4AF37';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(356, 560, 114, 48, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#0B1B34';
    ctx.font = '700 13px sans-serif';
    ctx.fillText('VERIFIED A+', 372, 589);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(4, maxAnisotropy);
  tex.needsUpdate = true;
  return tex;
}

function createCoverTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 680;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    const fallback = new THREE.CanvasTexture(canvas);
    fallback.colorSpace = THREE.SRGBColorSpace;
    return fallback;
  }

  const grad = ctx.createLinearGradient(0, 0, 512, 680);
  grad.addColorStop(0, '#0B1B34');
  grad.addColorStop(0.55, '#112647');
  grad.addColorStop(1, '#0F2E47');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 680);

  // Subtle gold embossed border
  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = 4;
  ctx.strokeRect(32, 32, 448, 616);
  ctx.lineWidth = 1.5;
  ctx.strokeRect(46, 46, 420, 588);

  // Subtle teal accent stripe
  ctx.fillStyle = '#14B8A6';
  ctx.fillRect(92, 232, 328, 4);

  ctx.fillStyle = '#F8FAFC';
  ctx.textAlign = 'center';
  ctx.font = '700 32px Georgia, serif';
  ctx.fillText('RECORD WRITING', 256, 190);
  ctx.fillStyle = '#D4AF37';
  ctx.font = '700 44px Georgia, serif';
  ctx.fillText('4YLL', 256, 288);
  ctx.fillStyle = '#CBD5E1';
  ctx.font = '500 18px sans-serif';
  ctx.fillText('ACADEMIC PRACTICAL EDITION', 256, 336);
  ctx.fillText('HYDERABAD', 256, 560);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(4, maxAnisotropy);
  tex.needsUpdate = true;
  return tex;
}

export function HeroAcademicScene3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [fallbackActive, setFallbackActive] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      const testCanvas = document.createElement('canvas');
      const gl = (testCanvas.getContext('webgl2') ||
        testCanvas.getContext('webgl') ||
        testCanvas.getContext('experimental-webgl')) as
        | WebGL2RenderingContext
        | WebGLRenderingContext
        | null;
      if (!gl) {
        setFallbackActive(true);
        return;
      }

      // Detect software WebGL strictly for scaling rendering cost
      let isSoftwareGl = false;
      const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
      if (debugInfo) {
        const rendererStr = String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || '').toLowerCase();
        if (/swiftshader|llvmpipe|software|angle.*swift/.test(rendererStr)) {
          isSoftwareGl = true;
        }
      }

      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(container.clientWidth || 520, container.clientHeight || 460);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;
      renderer.shadowMap.enabled = !isSoftwareGl;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.domElement.style.display = 'block';
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const maxAniso = renderer.capabilities.getMaxAnisotropy();

      // Scene & Camera
      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2('#0B1B34', 0.032);

      const width = container.clientWidth || 520;
      const height = container.clientHeight || 460;
      const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 60);
      camera.position.set(0.15, 2.75, 7.6);
      camera.lookAt(0, 0.25, 0);

      // PMREM Studio Environment for realistic metallic gold & pen nib reflections
      const pmrem = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      const envRT = pmrem.fromScene(roomEnv, 0.04);
      scene.environment = envRT.texture;
      roomEnv.dispose();
      pmrem.dispose();

      // Studio 3-point lighting (Warm key + cool sky hemisphere + teal rim)
      const hemiLight = new THREE.HemisphereLight('#DCEBFF', '#0F172A', 1.15);
      scene.add(hemiLight);

      const keyLight = new THREE.DirectionalLight('#FFF3DC', 2.4);
      keyLight.position.set(4.5, 7.2, 5.2);
      if (!isSoftwareGl) {
        keyLight.castShadow = true;
        keyLight.shadow.mapSize.set(1024, 1024);
        keyLight.shadow.camera.near = 1;
        keyLight.shadow.camera.far = 20;
        keyLight.shadow.bias = -0.0005;
        keyLight.shadow.normalBias = 0.03;
      }
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight('#2DD4BF', 1.45);
      rimLight.position.set(-5.2, 3.6, -4.0);
      scene.add(rimLight);

      const fillLight = new THREE.DirectionalLight('#60A5FA', 0.85);
      fillLight.position.set(-3.5, 1.5, 4.5);
      scene.add(fillLight);

      // Track disposables cleanly
      const geometries: THREE.BufferGeometry[] = [];
      const materials: THREE.Material[] = [];
      const textures: THREE.Texture[] = [];

      const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
        geometries.push(g);
        return g;
      };
      const trackMat = <T extends THREE.Material>(m: T): T => {
        materials.push(m);
        return m;
      };
      const trackTex = <T extends THREE.Texture>(t: T): T => {
        textures.push(t);
        return t;
      };

      const leftPageTex = trackTex(createRuledDiagramTexture(maxAniso, 'left'));
      const rightPageTex = trackTex(createRuledDiagramTexture(maxAniso, 'right'));
      const sheetTex = trackTex(createRuledDiagramTexture(maxAniso, 'sheet'));
      const coverTex = trackTex(createCoverTexture(maxAniso));

      // Shared PBR Materials
      const navyCoverMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: '#0D2140',
          roughness: 0.62,
          metalness: 0.14,
        }),
      );
      const embossedCoverMat = trackMat(
        new THREE.MeshStandardMaterial({
          map: coverTex,
          roughness: 0.56,
          metalness: 0.18,
        }),
      );
      const royalCoverMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: '#1D4ED8',
          roughness: 0.58,
          metalness: 0.12,
        }),
      );
      const tealMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: '#0D9488',
          roughness: 0.42,
          metalness: 0.25,
        }),
      );
      const goldMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: '#D4AF37',
          roughness: 0.26,
          metalness: 0.88,
        }),
      );
      const paperEdgeMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: '#F3EFE6',
          roughness: 0.9,
          metalness: 0.0,
        }),
      );
      const leftPageMat = trackMat(
        new THREE.MeshStandardMaterial({
          map: leftPageTex,
          roughness: 0.86,
          metalness: 0.0,
          side: THREE.DoubleSide,
        }),
      );
      const rightPageMat = trackMat(
        new THREE.MeshStandardMaterial({
          map: rightPageTex,
          roughness: 0.86,
          metalness: 0.0,
          side: THREE.DoubleSide,
        }),
      );
      const sheetMat = trackMat(
        new THREE.MeshStandardMaterial({
          map: sheetTex,
          roughness: 0.88,
          metalness: 0.0,
          side: THREE.DoubleSide,
        }),
      );

      // Root Stage Group
      const stage = new THREE.Group();
      scene.add(stage);

      // Soft studio pedestal disc beneath books (subtle grounding)
      const pedestal = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(3.2, 3.35, 0.12, 48)),
        trackMat(
          new THREE.MeshStandardMaterial({
            color: '#0F2544',
            roughness: 0.72,
            metalness: 0.22,
          }),
        ),
      );
      pedestal.position.set(0, -1.08, 0);
      pedestal.receiveShadow = true;
      stage.add(pedestal);

      const pedestalRing = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(3.22, 0.018, 12, 80)),
        goldMat,
      );
      pedestalRing.rotation.x = Math.PI / 2;
      pedestalRing.position.set(0, -1.02, 0);
      stage.add(pedestalRing);

      // ── 1. OPEN HANDWRITTEN PRACTICAL RECORD BOOK (CENTERPIECE) ──
      const openBook = new THREE.Group();
      openBook.position.set(-0.15, 0.12, 0.35);
      openBook.rotation.set(0.36, -0.18, -0.05);
      stage.add(openBook);

      // Left & Right hardcovers
      const coverBoardGeo = trackGeo(new THREE.BoxGeometry(2.1, 0.08, 2.75));
      const leftCover = new THREE.Mesh(coverBoardGeo, navyCoverMat);
      leftCover.position.set(-1.08, -0.1, 0);
      leftCover.castShadow = true;
      leftCover.receiveShadow = true;
      openBook.add(leftCover);

      const rightCover = new THREE.Mesh(coverBoardGeo, navyCoverMat);
      rightCover.position.set(1.08, -0.1, 0);
      rightCover.castShadow = true;
      rightCover.receiveShadow = true;
      openBook.add(rightCover);

      // Gold spine bridge
      const spineMesh = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.14, 0.14, 2.76, 16, 1, false, Math.PI, Math.PI)),
        goldMat,
      );
      spineMesh.rotation.x = Math.PI / 2;
      spineMesh.position.set(0, -0.08, 0);
      openBook.add(spineMesh);

      // Gold corner protectors (4 outer corners)
      const cornerGeo = trackGeo(new THREE.BoxGeometry(0.18, 0.105, 0.18));
      const cornerPositions: Array<[number, number]> = [
        [-2.06, -1.3],
        [-2.06, 1.3],
        [2.06, -1.3],
        [2.06, 1.3],
      ];
      cornerPositions.forEach(([cx, cz]) => {
        const c = new THREE.Mesh(cornerGeo, goldMat);
        c.position.set(cx, -0.095, cz);
        openBook.add(c);
      });

      // Left & Right thick page blocks
      const blockGeo = trackGeo(new THREE.BoxGeometry(1.94, 0.16, 2.56));
      const leftBlock = new THREE.Mesh(blockGeo, paperEdgeMat);
      leftBlock.position.set(-1.01, 0.02, 0);
      leftBlock.castShadow = true;
      leftBlock.receiveShadow = true;
      openBook.add(leftBlock);

      const rightBlock = new THREE.Mesh(blockGeo, paperEdgeMat);
      rightBlock.position.set(1.01, 0.02, 0);
      rightBlock.castShadow = true;
      rightBlock.receiveShadow = true;
      openBook.add(rightBlock);

      // Slightly arched printed/handwritten top pages
      const leftPageGeo = trackGeo(new THREE.PlaneGeometry(1.9, 2.52, 16, 1));
      const lpPos = leftPageGeo.attributes.position;
      for (let i = 0; i < lpPos.count; i++) {
        const x = lpPos.getX(i); // -0.95 to 0.95 (inner spine edge at +0.95)
        const t = (0.95 - x) / 1.9;
        lpPos.setZ(i, Math.sin(t * Math.PI) * 0.075);
      }
      leftPageGeo.computeVertexNormals();
      const leftPage = new THREE.Mesh(leftPageGeo, leftPageMat);
      leftPage.rotation.x = -Math.PI / 2;
      leftPage.position.set(-1.01, 0.105, 0);
      openBook.add(leftPage);

      const rightPageGeo = trackGeo(new THREE.PlaneGeometry(1.9, 2.52, 16, 1));
      const rpPos = rightPageGeo.attributes.position;
      for (let i = 0; i < rpPos.count; i++) {
        const x = rpPos.getX(i); // inner spine edge at -0.95
        const t = (x + 0.95) / 1.9;
        rpPos.setZ(i, Math.sin(t * Math.PI) * 0.075);
      }
      rightPageGeo.computeVertexNormals();
      const rightPage = new THREE.Mesh(rightPageGeo, rightPageMat);
      rightPage.rotation.x = -Math.PI / 2;
      rightPage.position.set(1.01, 0.105, 0);
      openBook.add(rightPage);

      // Teal silk ribbon bookmark draping over front edge
      const ribbon = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.11, 0.015, 3.05)),
        tealMat,
      );
      ribbon.position.set(0.08, 0.125, 0.25);
      ribbon.rotation.y = 0.04;
      openBook.add(ribbon);

      // ── Animated Turning Page (pivots along book spine) ──
      const turningPagePivot = new THREE.Group();
      turningPagePivot.position.set(0, 0.115, 0);
      openBook.add(turningPagePivot);

      const turningGeo = trackGeo(new THREE.PlaneGeometry(1.88, 2.48, 18, 1));
      turningGeo.translate(0.94, 0, 0); // pivot from spine edge x=0
      const baseTurningX = new Float32Array(turningGeo.attributes.position.count);
      const tPos = turningGeo.attributes.position;
      for (let i = 0; i < tPos.count; i++) {
        baseTurningX[i] = tPos.getX(i);
      }
      const turningPage = new THREE.Mesh(turningGeo, rightPageMat);
      turningPage.rotation.x = -Math.PI / 2;
      turningPagePivot.add(turningPage);

      // ── 2. REALISTIC 3D FOUNTAIN PEN WRITING ON RIGHT PAGE ──
      const penGroup = new THREE.Group();
      openBook.add(penGroup);

      // Align tip at local origin (0,0,0) so it traces accurately across paper
      const penBody = new THREE.Group();
      penBody.rotation.set(0.28, 0.18, -0.52);
      penGroup.add(penBody);

      const nib = new THREE.Mesh(
        trackGeo(new THREE.ConeGeometry(0.045, 0.24, 16)),
        goldMat,
      );
      nib.rotation.x = Math.PI;
      nib.position.y = 0.12;
      penBody.add(nib);

      const grip = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.072, 0.046, 0.36, 20)),
        tealMat,
      );
      grip.position.y = 0.42;
      penBody.add(grip);

      const goldBand = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.082, 0.082, 0.06, 20)),
        goldMat,
      );
      goldBand.position.y = 0.61;
      penBody.add(goldBand);

      const barrel = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.085, 0.078, 1.35, 20)),
        royalCoverMat,
      );
      barrel.position.y = 1.31;
      barrel.castShadow = true;
      penBody.add(barrel);

      const capFinial = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.055, 0.084, 0.18, 20)),
        goldMat,
      );
      capFinial.position.y = 2.06;
      penBody.add(capFinial);

      const penClip = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.025, 0.62, 0.045)),
        goldMat,
      );
      penClip.position.set(0, 1.62, 0.095);
      penBody.add(penClip);

      // ── 3. ROTATING 3D STACK OF HARDCOVER ACADEMIC VOLUMES (RIGHT REAR) ──
      const bookStack = new THREE.Group();
      bookStack.position.set(2.15, -0.58, -1.25);
      bookStack.rotation.y = -0.35;
      stage.add(bookStack);

      const makeClosedBook = (w: number, h: number, d: number, coverM: THREE.Material, y: number, rotY: number) => {
        const g = new THREE.Group();
        g.position.set(0, y, 0);
        g.rotation.y = rotY;
        const body = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(w, h, d)), coverM);
        body.castShadow = true;
        body.receiveShadow = true;
        g.add(body);
        const pages = new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(w - 0.1, h - 0.07, d - 0.08)),
          paperEdgeMat,
        );
        pages.position.x = 0.06;
        g.add(pages);
        const band1 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.04, h + 0.01, 0.12)), goldMat);
        band1.position.set(-w / 2 + 0.01, 0, -d * 0.25);
        g.add(band1);
        const band2 = band1.clone();
        band2.position.z = d * 0.25;
        g.add(band2);
        return g;
      };

      bookStack.add(makeClosedBook(1.55, 0.34, 2.05, embossedCoverMat, -0.25, 0.05));
      bookStack.add(makeClosedBook(1.42, 0.3, 1.9, royalCoverMat, 0.08, -0.18));
      bookStack.add(makeClosedBook(1.28, 0.26, 1.72, tealMat, 0.36, 0.12));

      // ── 4. FLOATING CURVED 3D ASSIGNMENT SHEETS ──
      const floatingSheets: Array<{ mesh: THREE.Mesh; baseY: number; baseZ: number; phase: number }> = [];
      const sheetConfigs: Array<{ x: number; y: number; z: number; rx: number; ry: number; rz: number; scale: number }> = [
        { x: -2.45, y: 1.05, z: -0.9, rx: 0.22, ry: 0.45, rz: -0.14, scale: 0.72 },
        { x: 2.35, y: 1.38, z: 0.2, rx: -0.12, ry: -0.52, rz: 0.16, scale: 0.62 },
        { x: -1.65, y: 1.85, z: -1.8, rx: 0.35, ry: 0.2, rz: 0.08, scale: 0.56 },
      ];

      sheetConfigs.forEach((cfg, idx) => {
        const sGeo = trackGeo(new THREE.PlaneGeometry(1.35, 1.75, 10, 1));
        const pos = sGeo.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          const sx = pos.getX(i);
          pos.setZ(i, Math.sin(sx * 2.2) * 0.06);
        }
        sGeo.computeVertexNormals();
        const mesh = new THREE.Mesh(sGeo, sheetMat);
        mesh.position.set(cfg.x, cfg.y, cfg.z);
        mesh.rotation.set(cfg.rx, cfg.ry, cfg.rz);
        mesh.scale.setScalar(cfg.scale);
        mesh.castShadow = true;
        stage.add(mesh);
        floatingSheets.push({ mesh, baseY: cfg.y, baseZ: cfg.z, phase: idx * 1.9 });
      });

      // ── 5. FLOATING 3D ACADEMIC ICONS (Gold Protractor Ring & Teal Prism) ──
      const goldRing = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(0.42, 0.055, 16, 42, Math.PI * 1.25)),
        goldMat,
      );
      goldRing.position.set(-2.5, -0.1, 0.85);
      goldRing.rotation.set(0.5, 0.6, 0.3);
      stage.add(goldRing);

      const tealPrism = new THREE.Mesh(
        trackGeo(new THREE.OctahedronGeometry(0.28, 0)),
        tealMat,
      );
      tealPrism.position.set(1.65, 1.95, -1.35);
      stage.add(tealPrism);

      // ── 6. AMBIENT GOLD MOTES (InstancedMesh, zero allocations per frame) ──
      const moteCount = isSoftwareGl ? 18 : 34;
      const moteGeo = trackGeo(new THREE.OctahedronGeometry(0.036, 0));
      const moteMat = trackMat(
        new THREE.MeshBasicMaterial({
          color: '#FDE68A',
          transparent: true,
          opacity: 0.72,
        }),
      );
      const motes = new THREE.InstancedMesh(moteGeo, moteMat, moteCount);
      const moteData = Array.from({ length: moteCount }, (_, i) => ({
        x: Math.sin(i * 2.39) * 3.8,
        y: -0.6 + ((i * 0.43) % 3.2),
        z: Math.cos(i * 1.71) * 2.2 - 0.5,
        speed: 0.25 + (i % 5) * 0.08,
        phase: i * 0.85,
      }));
      const dummy = new THREE.Object3D();
      stage.add(motes);

      // Pointer parallax state
      const pointer = { x: 0, y: 0 };
      const handlePointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      };
      window.addEventListener('pointermove', handlePointerMove, { passive: true });

      // Responsive ResizeObserver
      const resizeObserver = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const w = Math.max(240, Math.floor(entry.contentRect.width));
          const h = Math.max(240, Math.floor(entry.contentRect.height));
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      });
      resizeObserver.observe(container);

      // Frame rendering helper
      let disposed = false;
      let rafId = 0;
      const clock = new THREE.Clock();

      const updateScene = (t: number, dt: number) => {
        // Gentle pointer parallax damped smoothly
        stage.rotation.y = THREE.MathUtils.damp(stage.rotation.y, pointer.x * 0.16, 3.2, dt);
        stage.rotation.x = THREE.MathUtils.damp(stage.rotation.x, pointer.y * 0.08, 3.2, dt);

        // Open book subtle levitation
        openBook.position.y = 0.12 + Math.sin(t * 1.05) * 0.075;

        // Animated page-turning loop (smooth arc + gentle paper flex)
        const cycle = (t * 0.24) % 1;
        const turnProgress =
          cycle < 0.65 ? 0 : Math.min(1, (cycle - 0.65) / 0.35);
        const easedTurn = turnProgress * turnProgress * (3 - 2 * turnProgress);
        turningPagePivot.rotation.z = easedTurn * Math.PI;
        turningPagePivot.visible = turnProgress > 0.005 && turnProgress < 0.995;

        const archAmp = Math.sin(easedTurn * Math.PI) * 0.28;
        const pos = turningGeo.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          const px = baseTurningX[i];
          const u = px / 1.88;
          pos.setZ(i, Math.sin(u * Math.PI) * archAmp);
        }
        pos.needsUpdate = true;

        // Fountain pen gently writing on right page
        const writeU = (t * 0.55) % 1;
        const penX = 0.38 + writeU * 1.15;
        const penZ = -0.58 + Math.floor((t * 0.55) % 4) * 0.24 + Math.sin(t * 14) * 0.032;
        const pageLift = turnProgress > 0.05 && turnProgress < 0.9 ? 0.36 : 0;
        penGroup.position.set(penX, 0.16 + Math.abs(Math.sin(t * 9)) * 0.02 + pageLift, penZ);
        penBody.rotation.z = -0.52 + Math.sin(t * 10) * 0.04;

        // Rotating 3D hardcover book stack
        bookStack.rotation.y = -0.35 + Math.sin(t * 0.55) * 0.24;
        bookStack.position.y = -0.58 + Math.sin(t * 0.8 + 1) * 0.06;

        // Floating curved assignment sheets
        floatingSheets.forEach((s) => {
          s.mesh.position.y = s.baseY + Math.sin(t * 0.95 + s.phase) * 0.13;
          s.mesh.rotation.z += Math.sin(t * 0.4 + s.phase) * 0.0008;
        });

        // Academic icons floating
        goldRing.rotation.z = 0.3 + t * 0.42;
        goldRing.position.y = -0.1 + Math.sin(t * 1.2 + 0.6) * 0.11;
        tealPrism.rotation.y = t * 0.72;
        tealPrism.rotation.x = t * 0.35;
        tealPrism.position.y = 1.95 + Math.cos(t * 1.1) * 0.12;

        // Gold ambient dust motes
        for (let i = 0; i < moteCount; i++) {
          const m = moteData[i];
          const my = -0.8 + (((m.y + t * m.speed) % 3.4) + 3.4) % 3.4;
          dummy.position.set(m.x + Math.sin(t * 0.6 + m.phase) * 0.18, my, m.z);
          dummy.rotation.set(t * 0.8 + m.phase, t * 0.5, 0);
          const pulse = 0.65 + 0.35 * Math.sin(t * 2.2 + m.phase);
          dummy.scale.setScalar(pulse);
          dummy.updateMatrix();
          motes.setMatrixAt(i, dummy.matrix);
        }
        motes.instanceMatrix.needsUpdate = true;
      };

      // Draw initial frame immediately
      updateScene(0.8, 0.016);
      renderer.render(scene, camera);

      const glCtx = renderer.getContext() as WebGL2RenderingContext;
      const canFence = isSoftwareGl && typeof glCtx.fenceSync === 'function';

      const scheduleAfterFence = (cb: () => void) => {
        if (!canFence) {
          rafId = requestAnimationFrame(cb);
          return;
        }
        const sync = glCtx.fenceSync(glCtx.SYNC_GPU_COMMANDS_COMPLETE, 0);
        glCtx.flush();
        const poll = () => {
          if (disposed) {
            if (sync) glCtx.deleteSync(sync);
            return;
          }
          if (!sync) {
            rafId = requestAnimationFrame(cb);
            return;
          }
          const status = glCtx.clientWaitSync(sync, 0, 0);
          if (status === glCtx.TIMEOUT_EXPIRED) {
            rafId = requestAnimationFrame(poll);
          } else {
            glCtx.deleteSync(sync);
            rafId = requestAnimationFrame(cb);
          }
        };
        rafId = requestAnimationFrame(poll);
      };

      const animate = () => {
        if (disposed) return;
        const dt = Math.min(clock.getDelta(), 0.05);
        const t = clock.getElapsedTime();
        updateScene(t, dt);
        renderer.render(scene, camera);
        scheduleAfterFence(animate);
      };

      if (!prefersReducedMotion) {
        scheduleAfterFence(animate);
      }

      // Context loss handler
      const onContextLost = (e: Event) => {
        e.preventDefault();
        setFallbackActive(true);
      };
      renderer.domElement.addEventListener('webglcontextlost', onContextLost);

      return () => {
        disposed = true;
        cancelAnimationFrame(rafId);
        resizeObserver.disconnect();
        window.removeEventListener('pointermove', handlePointerMove);
        renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
        envRT.dispose();
        geometries.forEach((g) => g.dispose());
        materials.forEach((m) => m.dispose());
        textures.forEach((t) => t.dispose());
        renderer.dispose();
      };
    } catch {
      setFallbackActive(true);
      return;
    }
  }, []);

  if (fallbackActive) {
    return (
      <div className="relative w-full h-[360px] sm:h-[430px] lg:h-[480px] flex items-center justify-center perspective-1200">
        <div className="relative w-72 h-80 sm:w-80 sm:h-96 preserve-3d animate-float-slow">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#112647] via-[#0B1B34] to-[#0D9488]/40 border border-[#D4AF37]/50 shadow-2xl p-6 flex flex-col justify-between">
            <div className="h-1.5 w-20 rounded-full bg-gradient-to-r from-[#2DD4BF] to-[#D4AF37]" />
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#2DD4BF]">
                Handwritten Edition
              </p>
              <h3 className="font-display text-2xl font-bold text-white mt-2">
                Practical Records &amp; Academic Files
              </h3>
              <p className="text-sm text-[#CBD5E1] mt-2">
                Neat handwriting, labeled diagrams, and fast 24-hour Hyderabad delivery.
              </p>
            </div>
            <div className="flex items-center justify-between text-xs font-semibold text-[#D4AF37] border-t border-white/15 pt-4">
              <span>From ₹400 / Record</span>
              <span>From ₹50 / Assignment</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="relative w-full h-[360px] sm:h-[440px] lg:h-[500px] select-none cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D academic scene showing an open handwritten practical record book, writing fountain pen, rotating book stack, and floating assignment sheets"
      role="img"
    />
  );
}
