import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RotateCw, RotateCcw, Eye, EyeOff, BookOpen } from 'lucide-react';
import type { HeritageItem } from '../data/heritageData';

type CameraPresetId = 'front' | 'spine' | 'back' | 'edge';

interface Book3DViewerProps {
  item: HeritageItem;
  compact?: boolean;
}

const CAMERA_PRESETS: Record<
  CameraPresetId,
  { label: string; pos: [number, number, number]; target: [number, number, number] }
> = {
  front: {
    label: 'Bìa trước',
    pos: [0, 0, 3.65],
    target: [0, 0, 0],
  },
  spine: {
    label: 'Gáy sách',
    pos: [-3.15, 0, 0.02],
    target: [-0.35, 0, 0],
  },
  back: {
    label: 'Bìa sau & ISBN',
    pos: [0, 0, -3.65],
    target: [0, 0, 0],
  },
  edge: {
    label: 'Gấp sách & Ruy-băng',
    pos: [2.95, -0.32, 0.42],
    target: [0.25, -0.22, 0],
  },
};

const _targetCamPos = new THREE.Vector3();
const _targetControlsLook = new THREE.Vector3();

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  startY: number,
  maxWidth: number,
  lineHeight: number
) {
  const words = text.split(/\s+/);
  let line = '';
  let y = startY;
  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, y);
      line = words[i];
      y += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, y);
  }
}

function createProceduralCoverTexture(
  item: HeritageItem,
  side: 'front' | 'spine' | 'back' | 'foreEdge' | 'endpaper'
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');

  if (side === 'spine' || side === 'foreEdge') {
    canvas.width = 256;
    canvas.height = 1536;
  } else {
    canvas.width = 1024;
    canvas.height = 1480;
  }

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    const fallback = new THREE.CanvasTexture(canvas);
    fallback.colorSpace = THREE.SRGBColorSpace;
    return fallback;
  }

  const w = canvas.width;
  const h = canvas.height;

  if (side === 'foreEdge') {
    ctx.fillStyle = '#f8f2e4';
    ctx.fillRect(0, 0, w, h);
    for (let x = 4; x < w; x += 5) {
      const shade = 236 + Math.floor(Math.sin(x * 0.7) * 8);
      ctx.fillStyle = `rgb(${shade}, ${shade - 7}, ${shade - 22})`;
      ctx.fillRect(x, 0, 2, h);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  if (side === 'endpaper') {
    ctx.fillStyle = '#f6efe0';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(130, 102, 62, 0.08)';
    ctx.lineWidth = 2;
    for (let y = 32; y < h; y += 36) {
      ctx.beginPath();
      ctx.moveTo(40, y);
      ctx.lineTo(w - 40, y);
      ctx.stroke();
    }
    ctx.strokeStyle = '#8d2315';
    ctx.lineWidth = 5;
    ctx.strokeRect(180, 420, w - 360, 560);
    ctx.lineWidth = 2;
    ctx.strokeRect(200, 440, w - 400, 520);

    ctx.fillStyle = '#8d2315';
    ctx.textAlign = 'center';
    ctx.font = 'bold 34px Georgia, serif';
    ctx.fillText('THƯ VIỆN MỞ THPT NGUYỄN TRƯỜNG TỘ', w / 2, 540);
    ctx.fillStyle = '#142b36';
    ctx.font = 'bold 46px Georgia, serif';
    wrapCanvasText(ctx, item.bookTitle, w / 2, 655, w - 460, 58);
    ctx.fillStyle = '#5c4b3b';
    ctx.font = '28px Georgia, serif';
    ctx.fillText(`Mã lưu chiểu: ${item.libCode}`, w / 2, 845);
    ctx.fillText(item.shelfLocation, w / 2, 895);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  if (side === 'spine') {
    ctx.fillStyle = item.coverTone || '#233f47';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(213, 183, 127, 0.25)';
    ctx.fillRect(16, 0, 4, h);
    ctx.fillRect(w - 20, 0, 4, h);

    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.rotate(Math.PI / 2);
    ctx.fillStyle = '#f8f1df';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 42px Georgia, serif';
    const spineLabel =
      item.bookTitle.length > 38 ? `${item.bookTitle.slice(0, 36)}…` : item.bookTitle;
    ctx.fillText(spineLabel, -30, 0);
    ctx.restore();

    ctx.fillStyle = '#e3c485';
    ctx.textAlign = 'center';
    ctx.font = 'bold 24px monospace';
    ctx.fillText(item.libCode, w / 2, h - 105);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  ctx.fillStyle = item.coverTone || '#233f47';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(227, 196, 133, 0.65)';
  ctx.lineWidth = 6;
  ctx.strokeRect(58, 58, w - 116, h - 116);
  ctx.lineWidth = 2;
  ctx.strokeRect(74, 74, w - 148, h - 148);

  if (side === 'front') {
    ctx.fillStyle = '#e3c485';
    ctx.textAlign = 'center';
    ctx.font = 'bold 28px monospace';
    ctx.fillText(`THƯ VIỆN MỞ NTT · ${item.libCode}`, w / 2, 165);

    ctx.fillStyle = '#faf5e8';
    ctx.font = 'bold 68px Georgia, serif';
    wrapCanvasText(ctx, item.bookTitle, w / 2, 470, w - 220, 86);

    ctx.fillStyle = '#e3c485';
    ctx.font = 'italic 34px Georgia, serif';
    ctx.fillText(item.author, w / 2, 880);

    ctx.fillStyle = 'rgba(250, 245, 232, 0.85)';
    ctx.font = '28px sans-serif';
    ctx.fillText(item.publisher, w / 2, h - 140);
  } else {
    ctx.fillStyle = '#e3c485';
    ctx.textAlign = 'center';
    ctx.font = 'bold 30px Georgia, serif';
    ctx.fillText(item.categoryLabel.toUpperCase(), w / 2, 210);

    ctx.fillStyle = '#faf5e8';
    ctx.font = '34px Georgia, serif';
    wrapCanvasText(ctx, item.shortDesc, w / 2, 420, w - 220, 52);

    ctx.fillStyle = 'rgba(244, 235, 212, 0.9)';
    ctx.font = 'italic 30px Georgia, serif';
    wrapCanvasText(ctx, `“${item.criticalPrompt}”`, w / 2, 760, w - 230, 46);

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(w / 2 - 170, h - 290, 340, 120);
    ctx.fillStyle = '#142b36';
    ctx.font = 'bold 28px monospace';
    ctx.fillText(item.libCode, w / 2, h - 222);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 124);
    grad.addColorStop(0, 'rgba(32, 22, 14, 0.34)');
    grad.addColorStop(0.55, 'rgba(32, 22, 14, 0.12)');
    grad.addColorStop(1, 'rgba(32, 22, 14, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function Book3DViewer({ item, compact = false }: Book3DViewerProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglError, setWebglError] = useState(false);
  const [activePreset, setActivePreset] = useState<CameraPresetId>('front');
  const [autoRotate, setAutoRotate] = useState<boolean>(false);
  const [openAngleDeg, setOpenAngleDeg] = useState<number>(0);
  const [hudExpanded, setHudExpanded] = useState<boolean>(true);

  const presetCmdRef = useRef<{
    active: boolean;
    pos: THREE.Vector3;
    target: THREE.Vector3;
  }>({
    active: false,
    pos: new THREE.Vector3(...CAMERA_PRESETS.front.pos),
    target: new THREE.Vector3(...CAMERA_PRESETS.front.target),
  });
  const autoRotateRef = useRef<boolean>(autoRotate);
  const openAngleRadRef = useRef<number>(0);
  const resetBookRotRef = useRef<boolean>(false);
  const requestRenderRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
    requestRenderRef.current?.();
  }, [autoRotate]);

  useEffect(() => {
    openAngleRadRef.current = THREE.MathUtils.degToRad(openAngleDeg);
    requestRenderRef.current?.();
  }, [openAngleDeg]);

  const handleSelectPreset = (presetId: CameraPresetId) => {
    const preset = CAMERA_PRESETS[presetId];
    setActivePreset(presetId);
    setAutoRotate(false);
    resetBookRotRef.current = true;
    presetCmdRef.current = {
      active: true,
      pos: new THREE.Vector3(...preset.pos),
      target: new THREE.Vector3(...preset.target),
    };
    requestRenderRef.current?.();
  };

  const handleReset = () => {
    setOpenAngleDeg(0);
    setActivePreset('front');
    setAutoRotate(false);
    resetBookRotRef.current = true;
    presetCmdRef.current = {
      active: true,
      pos: new THREE.Vector3(...CAMERA_PRESETS.front.pos),
      target: new THREE.Vector3(...CAMERA_PRESETS.front.target),
    };
    requestRenderRef.current?.();
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    const initW = Math.max(container.clientWidth, 320);
    const initH = Math.max(container.clientHeight, 340);

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(initW, initH);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const domEl = renderer.domElement;
    domEl.style.width = '100%';
    domEl.style.height = '100%';
    domEl.style.display = 'block';
    container.innerHTML = '';
    container.appendChild(domEl);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    const onContextRestored = () => {
      setWebglError(false);
    };
    domEl.addEventListener('webglcontextlost', onContextLost);
    domEl.addEventListener('webglcontextrestored', onContextRestored);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#f7f2e7');

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(36, initW / initH, 0.1, 40);
    camera.position.set(...CAMERA_PRESETS.front.pos);

    const controls = new OrbitControls(camera, domEl);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.minDistance = 2.2;
    controls.maxDistance = 6.2;
    controls.target.set(...CAMERA_PRESETS.front.target);
    controls.update();

    // Clean, neutral white studio lighting so book colors stay vivid & faithful
    const hemiLight = new THREE.HemisphereLight('#ffffff', '#e6ded0', 1.15);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#ffffff', 1.35);
    keyLight.position.set(1.6, 2.1, 5.4);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.left = -2.2;
      keyLight.shadow.camera.right = 2.2;
      keyLight.shadow.camera.top = 2.2;
      keyLight.shadow.camera.bottom = -2.2;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#f8fafc', 0.72);
    rimLight.position.set(-2.4, 1.4, -4.5);
    scene.add(rimLight);

    const geometriesToDispose: THREE.BufferGeometry[] = [];
    const materialsToDispose: THREE.Material[] = [];
    const texturesToDispose: THREE.Texture[] = [];

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const loader = new THREE.TextureLoader();

    const configureColorTex = (tex: THREE.Texture) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAniso;
      tex.needsUpdate = true;
      texturesToDispose.push(tex);
      return tex;
    };

    const frontTex = item.book3d?.front
      ? configureColorTex(loader.load(item.book3d.front, () => requestRender()))
      : configureColorTex(createProceduralCoverTexture(item, 'front'));
    const spineTex = item.book3d?.spine
      ? configureColorTex(loader.load(item.book3d.spine, () => requestRender()))
      : configureColorTex(createProceduralCoverTexture(item, 'spine'));
    const backTex = item.book3d?.back
      ? configureColorTex(loader.load(item.book3d.back, () => requestRender()))
      : configureColorTex(createProceduralCoverTexture(item, 'back'));
    const edgeTex = item.book3d?.foreEdge
      ? configureColorTex(loader.load(item.book3d.foreEdge, () => requestRender()))
      : configureColorTex(createProceduralCoverTexture(item, 'foreEdge'));
    const endpaperTex = configureColorTex(createProceduralCoverTexture(item, 'endpaper'));

    // Composite 3D Hardcover Book Group (7 coordinated parts, upright & centered)
    const bookGroup = new THREE.Group();
    const W = 1.66;
    const H = 2.38;
    const boardThick = 0.026;
    const blockDepth = 0.285;
    const halfTotalD = blockDepth / 2 + boardThick / 2;

    const boardEdgeMat = new THREE.MeshStandardMaterial({
      color: item.book3d?.boardColor ?? (item.book3d ? '#cfb888' : item.coverTone),
      roughness: 0.65,
      metalness: 0.02,
      envMapIntensity: 0.35,
    });
    const endpaperMat = new THREE.MeshStandardMaterial({
      map: endpaperTex,
      roughness: 0.88,
      metalness: 0.0,
      envMapIntensity: 0.2,
    });
    const frontFaceMat = new THREE.MeshStandardMaterial({
      map: frontTex,
      roughness: 0.62,
      metalness: 0.0,
      envMapIntensity: 0.32,
    });
    const backFaceMat = new THREE.MeshStandardMaterial({
      map: backTex,
      roughness: 0.64,
      metalness: 0.0,
      envMapIntensity: 0.32,
    });
    const spineFaceMat = new THREE.MeshStandardMaterial({
      map: spineTex,
      roughness: 0.62,
      metalness: 0.0,
      envMapIntensity: 0.32,
    });
    const paperMat = new THREE.MeshStandardMaterial({
      map: edgeTex,
      roughness: 0.94,
      metalness: 0.0,
      envMapIntensity: 0.15,
    });
    const innerPageMat = new THREE.MeshStandardMaterial({
      map: endpaperTex,
      roughness: 0.92,
      metalness: 0.0,
      envMapIntensity: 0.15,
    });
    const ribbonMat = new THREE.MeshPhysicalMaterial({
      color: '#d92118',
      roughness: 0.36,
      metalness: 0.03,
      sheen: 0.85,
      sheenRoughness: 0.4,
      sheenColor: new THREE.Color('#ff8a80'),
    });
    const headbandMat = new THREE.MeshStandardMaterial({
      color: '#8f2419',
      roughness: 0.78,
      metalness: 0.04,
    });
    materialsToDispose.push(
      boardEdgeMat,
      endpaperMat,
      frontFaceMat,
      backFaceMat,
      spineFaceMat,
      paperMat,
      innerPageMat,
      ribbonMat,
      headbandMat
    );

    // Part 1: Hinged Front Cover Board
    const frontHinge = new THREE.Group();
    frontHinge.position.set(-W / 2, 0, halfTotalD);
    const frontGeo = new THREE.BoxGeometry(W, H, boardThick);
    geometriesToDispose.push(frontGeo);
    const frontMesh = new THREE.Mesh(frontGeo, [
      boardEdgeMat,
      boardEdgeMat,
      boardEdgeMat,
      boardEdgeMat,
      frontFaceMat,
      endpaperMat,
    ]);
    frontMesh.position.set(W / 2, 0, 0);
    frontMesh.castShadow = !isSoftwareGl;
    frontMesh.receiveShadow = !isSoftwareGl;
    frontHinge.add(frontMesh);
    bookGroup.add(frontHinge);

    // Part 2: Back Cover Board
    const backGeo = new THREE.BoxGeometry(W, H, boardThick);
    geometriesToDispose.push(backGeo);
    const backMesh = new THREE.Mesh(backGeo, [
      boardEdgeMat,
      boardEdgeMat,
      boardEdgeMat,
      boardEdgeMat,
      endpaperMat,
      backFaceMat,
    ]);
    backMesh.position.set(0, 0, -halfTotalD);
    backMesh.castShadow = !isSoftwareGl;
    backMesh.receiveShadow = !isSoftwareGl;
    bookGroup.add(backMesh);

    // Part 3: Curved Spine
    const spineRadius = halfTotalD + boardThick * 0.5;
    const spineGeo = new THREE.CylinderGeometry(
      spineRadius,
      spineRadius,
      H,
      28,
      1,
      true,
      Math.PI,
      Math.PI
    );
    geometriesToDispose.push(spineGeo);
    const spineMesh = new THREE.Mesh(spineGeo, spineFaceMat);
    spineMesh.position.set(-W / 2 + 0.012, 0, 0);
    spineMesh.castShadow = !isSoftwareGl;
    spineMesh.receiveShadow = !isSoftwareGl;
    bookGroup.add(spineMesh);

    // Part 4: Inner Spine Backing Plate
    const spineInnerGeo = new THREE.BoxGeometry(0.025, H - 0.02, blockDepth + 0.01);
    geometriesToDispose.push(spineInnerGeo);
    const spineInnerMesh = new THREE.Mesh(spineInnerGeo, boardEdgeMat);
    spineInnerMesh.position.set(-W / 2 + 0.005, 0, 0);
    bookGroup.add(spineInnerMesh);

    // Part 5: Cream Paper Page Block
    const blockW = W - 0.055;
    const blockH = H - 0.075;
    const blockGeo = new THREE.BoxGeometry(blockW, blockH, blockDepth);
    geometriesToDispose.push(blockGeo);
    const blockMesh = new THREE.Mesh(blockGeo, [
      paperMat,
      boardEdgeMat,
      paperMat,
      paperMat,
      innerPageMat,
      paperMat,
    ]);
    blockMesh.position.set(-0.008, 0, 0);
    blockMesh.castShadow = !isSoftwareGl;
    blockMesh.receiveShadow = !isSoftwareGl;
    bookGroup.add(blockMesh);

    // Part 6: Top & Bottom Woven Headbands
    const bandGeo = new THREE.CylinderGeometry(0.032, 0.032, blockDepth - 0.01, 14);
    bandGeo.rotateX(Math.PI / 2);
    geometriesToDispose.push(bandGeo);
    const topBand = new THREE.Mesh(bandGeo, headbandMat);
    topBand.position.set(-W / 2 + 0.03, blockH / 2 - 0.01, 0);
    const bottomBand = new THREE.Mesh(bandGeo, headbandMat);
    bottomBand.position.set(-W / 2 + 0.03, -blockH / 2 + 0.01, 0);
    bookGroup.add(topBand, bottomBand);

    // Part 7: Physical 3D Red Satin Ribbon Bookmark
    const ribbonCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.42, -blockH / 2 + 0.12, 0.02),
      new THREE.Vector3(0.56, -blockH / 2 - 0.02, 0.045),
      new THREE.Vector3(0.65, -blockH / 2 - 0.14, 0.085),
      new THREE.Vector3(0.69, -blockH / 2 - 0.23, 0.12),
    ]);
    const ribbonGeo = new THREE.TubeGeometry(ribbonCurve, 20, 0.018, 8, false);
    ribbonGeo.scale(1.0, 1.0, 0.35);
    geometriesToDispose.push(ribbonGeo);
    const ribbonMesh = new THREE.Mesh(ribbonGeo, ribbonMat);
    ribbonMesh.castShadow = !isSoftwareGl;
    bookGroup.add(ribbonMesh);

    scene.add(bookGroup);

    // Grounded Contact Shadow Plane
    const shadowTex = createContactShadowTexture();
    texturesToDispose.push(shadowTex);
    const shadowGeo = new THREE.PlaneGeometry(2.8, 2.1);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.65,
    });
    geometriesToDispose.push(shadowGeo);
    materialsToDispose.push(shadowMat);
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0, -H / 2 - 0.25, 0);
    scene.add(shadowPlane);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let disposed = false;
    let renderBusy = false;
    let renderDirty = false;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext | null;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const requestRender = () => {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = window.requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;

        const now = performance.now();
        const dt = Math.min((now - lastTime) / 1000, 0.1);
        lastTime = now;

        let needsMoreFrames = false;

        // Smoothly reset book group rotation to dead-straight 0 when preset/reset triggered
        if (resetBookRotRef.current) {
          bookGroup.rotation.y = THREE.MathUtils.damp(bookGroup.rotation.y, 0, 8, dt);
          if (Math.abs(bookGroup.rotation.y) < 0.002) {
            bookGroup.rotation.y = 0;
            resetBookRotRef.current = false;
          } else {
            needsMoreFrames = true;
          }
        }

        // Smooth front cover open-hinge damping
        const targetOpen = -openAngleRadRef.current;
        if (Math.abs(frontHinge.rotation.y - targetOpen) > 0.002) {
          frontHinge.rotation.y = THREE.MathUtils.damp(
            frontHinge.rotation.y,
            targetOpen,
            7,
            dt
          );
          needsMoreFrames = true;
        } else {
          frontHinge.rotation.y = targetOpen;
        }

        // Smooth camera preset glide
        if (presetCmdRef.current.active) {
          _targetCamPos.copy(presetCmdRef.current.pos);
          _targetControlsLook.copy(presetCmdRef.current.target);
          camera.position.lerp(_targetCamPos, 1 - Math.exp(-7 * dt));
          controls.target.lerp(_targetControlsLook, 1 - Math.exp(-7 * dt));

          if (
            camera.position.distanceTo(_targetCamPos) < 0.012 &&
            controls.target.distanceTo(_targetControlsLook) < 0.012
          ) {
            camera.position.copy(_targetCamPos);
            controls.target.copy(_targetControlsLook);
            presetCmdRef.current.active = false;
          } else {
            needsMoreFrames = true;
          }
        }

        // Optional turntable auto-rotation
        if (autoRotateRef.current && !presetCmdRef.current.active) {
          bookGroup.rotation.y += dt * 0.42;
          needsMoreFrames = true;
        }

        controls.update();
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (!disposed && (renderDirty || needsMoreFrames)) {
            requestRender();
          }
        };

        if (isSoftwareGl) {
          afterDraw(done);
        } else {
          done();
        }
      });
    };

    requestRenderRef.current = requestRender;

    const handleControlsStart = () => {
      presetCmdRef.current.active = false;
      resetBookRotRef.current = false;
      setAutoRotate(false);
    };
    const handleControlsChange = () => {
      requestRender();
    };
    controls.addEventListener('start', handleControlsStart);
    controls.addEventListener('change', handleControlsChange);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry || disposed) return;
      const w = Math.max(entry.contentRect.width, 280);
      const h = Math.max(entry.contentRect.height, 320);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    });
    resizeObserver.observe(container);

    requestRender();

    return () => {
      disposed = true;
      requestRenderRef.current = null;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', handleControlsStart);
      controls.removeEventListener('change', handleControlsChange);
      controls.dispose();
      domEl.removeEventListener('webglcontextlost', onContextLost);
      domEl.removeEventListener('webglcontextrestored', onContextRestored);

      geometriesToDispose.forEach((g) => g.dispose());
      materialsToDispose.forEach((m) => m.dispose());
      texturesToDispose.forEach((t) => t.dispose());
      envRT.dispose();
      renderer.dispose();
      if (domEl.parentNode === container) {
        container.removeChild(domEl);
      }
    };
  }, [item]);

  if (webglError) {
    return (
      <div className="rounded-2xl border border-[#172d35]/15 bg-[#f7f2e7] p-5">
        <div className="text-xs font-semibold uppercase tracking-wider text-[#9c5947]">
          Ấn bản sách · {item.libCode}
        </div>
        <h4 className="mt-1 font-serif text-lg font-semibold text-[#142b36]">
          {item.bookTitle}
        </h4>
        <p className="mt-2 text-xs text-[#4f5d59]">{item.shortDesc}</p>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-[#172d35]/15 bg-[#f7f2e7] ${
        compact ? 'h-[360px] sm:h-[410px]' : 'h-[430px] sm:h-[490px]'
      }`}
    >
      <div
        ref={mountRef}
        className="h-full w-full cursor-grab active:cursor-grabbing"
        aria-label={`Mô hình sách 3D tương tác: ${item.bookTitle}`}
      />

      <div className="pointer-events-none absolute top-3.5 left-3.5 z-10 rounded-full border border-[#172d35]/12 bg-[#fbf9f5]/95 px-3 py-1.5 text-[11px] font-medium text-[#142b36] shadow-xs">
        Kéo để xoay 360° · Cuộn để thu phóng
      </div>

      <button
        type="button"
        onClick={() => setHudExpanded((v) => !v)}
        aria-label={hudExpanded ? 'Thu gọn thanh điều khiển 3D' : 'Mở thanh điều khiển 3D'}
        className="absolute top-3.5 right-3.5 z-10 inline-flex items-center gap-1.5 rounded-full border border-[#172d35]/15 bg-[#fbf9f5]/95 px-3 py-1.5 text-[11px] font-semibold text-[#142b36] shadow-xs hover:bg-white"
      >
        {hudExpanded ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
        <span>{hudExpanded ? 'Ẩn điều khiển' : 'Hiện điều khiển'}</span>
      </button>

      {hudExpanded && (
        <div className="absolute right-3 bottom-3 left-3 z-10 mx-auto max-w-[780px] rounded-2xl border border-[#172d35]/15 bg-[#fbf9f5]/95 p-2.5 shadow-md">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Góc quan sát sách 3D">
              {(Object.keys(CAMERA_PRESETS) as CameraPresetId[]).map((presetKey) => {
                const isActive = activePreset === presetKey && !autoRotate;
                return (
                  <button
                    key={presetKey}
                    type="button"
                    onClick={() => handleSelectPreset(presetKey)}
                    className={`rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                      isActive
                        ? 'bg-[#142b36] text-white'
                        : 'bg-[#ebe5d8] text-[#293a37] hover:bg-[#dfd7c5]'
                    }`}
                  >
                    {CAMERA_PRESETS[presetKey].label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <label className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#142b36]">
                <BookOpen className="h-3.5 w-3.5 text-[#9c5947]" />
                <span>Mở bìa</span>
                <input
                  type="range"
                  min={0}
                  max={38}
                  step={1}
                  value={openAngleDeg}
                  onChange={(e) => setOpenAngleDeg(Number(e.target.value))}
                  aria-label="Độ mở bìa sách 3D"
                  className="h-1.5 w-16 cursor-pointer accent-[#700000]"
                />
              </label>

              <button
                type="button"
                onClick={() => setAutoRotate((v) => !v)}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                  autoRotate
                    ? 'bg-[#700000] text-white'
                    : 'border border-[#172d35]/20 bg-white text-[#142b36] hover:bg-[#f1ede4]'
                }`}
              >
                <RotateCw className="h-3 w-3" />
                {autoRotate ? 'Đang xoay' : 'Tự xoay'}
              </button>

              <button
                type="button"
                onClick={handleReset}
                title="Đặt lại góc nhìn thẳng"
                className="inline-flex items-center gap-1 rounded-full border border-[#172d35]/20 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#142b36] hover:bg-[#f1ede4]"
              >
                <RotateCcw className="h-3 w-3" />
                Đặt lại
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
