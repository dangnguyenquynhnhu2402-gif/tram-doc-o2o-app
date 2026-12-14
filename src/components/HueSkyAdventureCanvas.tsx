import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
} from 'react';
import valleyBackdropUrl from '../assets/images/hue_painterly_valley_v2_1797178574009.jpg';

export interface HueSkyAdventureHandle {
  handlePointerMove: (clientX: number, clientY: number) => void;
}

interface CloudPuff {
  x: number;
  y: number;
  scale: number;
  speed: number;
  layer: 'back' | 'front';
  opacity: number;
  seed: number;
}

interface CurtainCloud {
  xRatio: number;
  yRatio: number;
  radius: number;
  dirX: number;
  dirY: number;
  tone: string;
  seed: number;
}

interface CursorParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  kind: 'spark' | 'puff' | 'leaf' | 'swirl';
  angle: number;
  spin: number;
  color: string;
}

const SOFT_UMBER = 'rgba(104, 58, 28, 0.62)';

const CURTAIN_CLOUDS: CurtainCloud[] = [
  { xRatio: 0.14, yRatio: 0.18, radius: 245, dirX: -1.15, dirY: -0.38, tone: '#FFF6DB', seed: 1.1 },
  { xRatio: 0.42, yRatio: 0.14, radius: 265, dirX: -0.35, dirY: -0.95, tone: '#FFE9B5', seed: 2.3 },
  { xRatio: 0.72, yRatio: 0.18, radius: 255, dirX: 0.92, dirY: -0.45, tone: '#FFF6DB', seed: 3.7 },
  { xRatio: 0.92, yRatio: 0.34, radius: 235, dirX: 1.25, dirY: 0.12, tone: '#FFE09E', seed: 4.5 },
  { xRatio: 0.22, yRatio: 0.5, radius: 280, dirX: -1.35, dirY: 0.22, tone: '#FFF9E8', seed: 5.2 },
  { xRatio: 0.52, yRatio: 0.48, radius: 300, dirX: -0.15, dirY: 0.85, tone: '#FFE6AC', seed: 6.4 },
  { xRatio: 0.8, yRatio: 0.54, radius: 270, dirX: 1.25, dirY: 0.42, tone: '#FFF4D4', seed: 7.8 },
  { xRatio: 0.14, yRatio: 0.82, radius: 255, dirX: -1.1, dirY: 0.78, tone: '#FFE3A4', seed: 8.6 },
  { xRatio: 0.5, yRatio: 0.84, radius: 275, dirX: 0.12, dirY: 1.15, tone: '#FFF7DF', seed: 9.1 },
  { xRatio: 0.86, yRatio: 0.82, radius: 255, dirX: 1.15, dirY: 0.88, tone: '#FFE7B3', seed: 10.4 },
];

function createAmbientClouds(width: number, height: number): CloudPuff[] {
  const clouds: CloudPuff[] = [];
  const count = width < 640 ? 8 : 13;
  for (let i = 0; i < count; i++) {
    const isFront = i % 3 === 0;
    clouds.push({
      x: (i / count) * (width + 260) - 130,
      y: height * (0.08 + ((i * 37) % 30) / 100),
      scale: isFront ? 0.62 + (i % 3) * 0.15 : 0.76 + (i % 4) * 0.18,
      speed: isFront ? 28 + (i % 4) * 6 : 14 + (i % 3) * 4,
      layer: isFront ? 'front' : 'back',
      opacity: isFront ? 0.52 : 0.74,
      seed: i * 1.9 + 0.4,
    });
  }
  return clouds;
}

function drawPainterlyCloud(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  alpha: number,
  fillTop: string,
  fillWarm: string,
  seed: number
) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(cx, cy);

  const w1 = Math.sin(seed) * 0.06;
  const puffs = [
    { ox: -radius * 0.78, oy: radius * 0.16, r: radius * 0.46 },
    { ox: -radius * 0.36, oy: -radius * 0.14, r: radius * (0.58 + w1) },
    { ox: radius * 0.08, oy: -radius * 0.24, r: radius * 0.66 },
    { ox: radius * 0.52, oy: -radius * 0.08, r: radius * (0.52 - w1) },
    { ox: radius * 0.85, oy: radius * 0.18, r: radius * 0.42 },
  ];

  const grad = ctx.createLinearGradient(0, -radius * 0.85, 0, radius * 0.52);
  grad.addColorStop(0, fillTop);
  grad.addColorStop(1, fillWarm);

  ctx.fillStyle = grad;
  ctx.beginPath();
  for (const p of puffs) {
    ctx.moveTo(p.ox + p.r, p.oy);
    ctx.arc(p.ox, p.oy, p.r, 0, Math.PI * 2);
  }
  ctx.ellipse(0, radius * 0.24, radius * 1.05, radius * 0.36, 0, 0, Math.PI * 2);
  ctx.fill();

  // Warm sunlit luminous rim along top puffs (soft painterly feel, no harsh ink)
  ctx.strokeStyle = 'rgba(255, 252, 232, 0.55)';
  ctx.lineWidth = Math.max(1.5, radius * 0.028);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(-radius * 0.36, -radius * 0.14, radius * (0.56 + w1), Math.PI * 1.12, Math.PI * 1.78);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(radius * 0.08, -radius * 0.24, radius * 0.64, Math.PI * 1.14, Math.PI * 1.84);
  ctx.stroke();

  ctx.restore();
}

function drawTinySampan(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  bob: number
) {
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(scale, scale);

  // Soft golden water ripple wake
  ctx.strokeStyle = 'rgba(255, 246, 206, 0.7)';
  ctx.lineWidth = 1.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-18, 2);
  ctx.lineTo(-34, 4);
  ctx.moveTo(-14, 4.5);
  ctx.lineTo(-27, 6.5);
  ctx.stroke();

  // Painterly wooden hull
  ctx.fillStyle = '#754122';
  ctx.beginPath();
  ctx.moveTo(-14, 0);
  ctx.quadraticCurveTo(0, 5.5, 15, -1);
  ctx.lineTo(11, 3.2);
  ctx.quadraticCurveTo(0, 6.5, -11, 2.5);
  ctx.closePath();
  ctx.fill();

  // Soft sunlit bamboo canopy
  ctx.fillStyle = '#E0B25A';
  ctx.beginPath();
  ctx.moveTo(-6, 0.8);
  ctx.quadraticCurveTo(-1, -7.5, 5, 0);
  ctx.closePath();
  ctx.fill();

  // Rower wearing tiny nón lá
  ctx.fillStyle = '#5E331A';
  ctx.fillRect(6, -5, 2.8, 5);
  ctx.fillStyle = '#F7D26A';
  ctx.beginPath();
  ctx.moveTo(4, -5);
  ctx.lineTo(7.5, -8.5);
  ctx.lineTo(11, -5);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function drawFluidWing(
  ctx: CanvasRenderingContext2D,
  flapPhase: number,
  glideFactor: number,
  isFarWing: boolean,
  scale: number
) {
  ctx.save();
  const phase = isFarWing ? flapPhase - 0.34 : flapPhase;

  // 3-stage wave-propagated wing kinematics (shoulder -> wrist -> trailing primary tips)
  const shoulderSin = Math.sin(phase);
  const wristSin = Math.sin(phase - 0.72);
  const tipSin = Math.sin(phase - 1.42);

  // Asymmetric wing beat: broader sweeping downstroke, soft folded wrist on upstroke
  const shoulderLift = shoulderSin * (1 - glideFactor) + 0.28 * glideFactor;
  const wristLift = wristSin * (1 - glideFactor) + 0.36 * glideFactor;
  const tipLift = tipSin * (1 - glideFactor) + 0.42 * glideFactor;

  const foldFactor = Math.max(0, shoulderSin) * 0.22 * (1 - glideFactor);
  const span = (isFarWing ? 84 : 92) * (1 - foldFactor) * scale;

  const shoulderX = 6 * scale;
  const shoulderY = -4 * scale;

  const wristX = -span * 0.44;
  const wristY = (-shoulderLift * 28 - wristLift * 18 - 6) * scale;

  const tipX = -span;
  const tipY = (-wristLift * 26 - tipLift * 34 - 8) * scale;

  // Fluid S-curve leading edge from shoulder -> wrist -> tip
  ctx.beginPath();
  ctx.moveTo(shoulderX, shoulderY);
  ctx.bezierCurveTo(
    shoulderX - span * 0.16,
    wristY - 12 * scale,
    wristX + span * 0.14,
    wristY - 8 * scale,
    wristX,
    wristY
  );
  ctx.bezierCurveTo(
    wristX - span * 0.22,
    wristY + (tipY - wristY) * 0.35 - 6 * scale,
    tipX + span * 0.2,
    tipY - 4 * scale,
    tipX,
    tipY
  );

  // Supple scalloped trailing primary feathers waving individually
  const featherCount = 6;
  for (let i = 0; i < featherCount; i++) {
    const t = (i + 1) / featherCount;
    const prevT = i / featherCount;
    const wave = Math.sin(phase - 1.3 - i * 0.24) * (1 - glideFactor) * 5.5 * scale;

    const endX = tipX + t * (span + 8 * scale);
    const endY =
      tipY +
      Math.pow(t, 0.78) * (26 * scale - tipY * 0.55) +
      wave * (1 - t * 0.65);

    const midT = (prevT + t) * 0.5;
    const ctrlX = tipX + midT * (span + 4 * scale) - 6 * scale;
    const ctrlY =
      tipY +
      Math.pow(midT, 0.78) * (31 * scale - tipY * 0.55) +
      wave * (1 - midT * 0.5) +
      8 * scale;

    ctx.quadraticCurveTo(ctrlX, ctrlY, endX, endY);
  }
  ctx.quadraticCurveTo(14 * scale, 10 * scale, shoulderX, shoulderY);
  ctx.closePath();

  // Warm sunlit painterly shading matching the sunset valley below
  const grad = ctx.createLinearGradient(0, Math.min(tipY, wristY) - 10 * scale, 0, 22 * scale);
  if (isFarWing) {
    grad.addColorStop(0, '#F8E3AF');
    grad.addColorStop(0.55, '#EED192');
    grad.addColorStop(1, '#DDA95C');
  } else {
    grad.addColorStop(0, '#FFFDF7');
    grad.addColorStop(0.6, '#FFF2CE');
    grad.addColorStop(1, '#F6CE7E');
  }
  ctx.fillStyle = grad;
  ctx.fill();

  // Soft warm umber rim contour (gentle, painterly, never harsh black)
  ctx.strokeStyle = isFarWing ? 'rgba(110, 62, 28, 0.42)' : SOFT_UMBER;
  ctx.lineWidth = (isFarWing ? 1.3 : 1.7) * scale;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.stroke();

  // Delicate secondary feather flow lines following the wing curve
  ctx.strokeStyle = isFarWing ? 'rgba(122, 72, 34, 0.22)' : 'rgba(130, 76, 36, 0.34)';
  ctx.lineWidth = 1.1 * scale;
  for (let j = 1; j <= 4; j++) {
    const r = j / 5;
    const fxStart = shoulderX + (wristX - shoulderX) * r;
    const fyStart = shoulderY + (wristY - shoulderY) * r + 4 * scale;
    const fxEnd = tipX + (1 - r) * (span * 0.72) + 12 * scale;
    const fyEnd = fyStart + 14 * scale + (tipY - wristY) * (1 - r) * 0.35;
    ctx.beginPath();
    ctx.moveTo(fxStart, fyStart);
    ctx.quadraticCurveTo((fxStart + fxEnd) * 0.5 - 4 * scale, (fyStart + fyEnd) * 0.5 + 3 * scale, fxEnd, fyEnd);
    ctx.stroke();
  }

  ctx.restore();
}

function drawFluidStork(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  tiltRad: number,
  flapPhase: number,
  glideFactor: number,
  headLookAngle: number,
  blinkAmount: number,
  timeSec: number
) {
  ctx.save();

  // Subtle physical lift reaction: body rises slightly on downstrokes & relaxes on upstrokes
  const bodyLift = -Math.sin(flapPhase - 0.35) * 4.5 * scale * (1 - glideFactor);
  ctx.translate(x, y + bodyLift);
  ctx.rotate(tiltRad);

  // Subtle squash & stretch during powerful beats
  const stretchY = 1 + Math.sin(flapPhase - 0.4) * 0.032 * (1 - glideFactor);
  const stretchX = 1 / stretchY;
  ctx.scale(stretchX, stretchY);

  // 1. Far wing (behind body)
  ctx.save();
  ctx.translate(-3 * scale, -8 * scale);
  drawFluidWing(ctx, flapPhase, glideFactor, true, scale * 0.94);
  ctx.restore();

  // 2. Supple Trailing Legs with gentle aerodynamic wave
  ctx.save();
  const legWave1 = Math.sin(timeSec * 4.4) * 4 * scale;
  const legWave2 = Math.cos(timeSec * 4.1) * 5 * scale;
  ctx.strokeStyle = SOFT_UMBER;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  for (const offset of [-3.5, 3]) {
    const startY = (9 + offset * 0.4) * scale;
    const midX = -54 * scale;
    const midY = (14 + offset * 0.8) * scale + legWave1 * 0.55;
    const footX = -86 * scale;
    const footY = (16 + offset * 0.9) * scale + legWave2;

    // Slender golden-orange leg contour
    ctx.strokeStyle = '#EB9528';
    ctx.lineWidth = 3.2 * scale;
    ctx.beginPath();
    ctx.moveTo(-24 * scale, startY);
    ctx.quadraticCurveTo(midX, midY, footX, footY);
    ctx.stroke();

    // Soft warm umber edge highlight
    ctx.strokeStyle = SOFT_UMBER;
    ctx.lineWidth = 1.2 * scale;
    ctx.stroke();

    // Soft trailing webbed toes
    ctx.fillStyle = '#F2A334';
    ctx.beginPath();
    ctx.moveTo(footX, footY);
    ctx.lineTo(footX - 11 * scale, footY - 4 * scale + legWave1 * 0.25);
    ctx.lineTo(footX - 7 * scale, footY + 1 * scale);
    ctx.lineTo(footX - 12 * scale, footY + 5 * scale + legWave2 * 0.25);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();

  // 3. Soft Feather Tail fanning gracefully on glides
  ctx.save();
  ctx.translate(-34 * scale, 2 * scale);
  ctx.rotate(Math.sin(timeSec * 3.1) * 0.065);
  const fanSpread = 1 + glideFactor * 0.35;
  ctx.beginPath();
  ctx.moveTo(2 * scale, -5 * scale);
  ctx.quadraticCurveTo(-22 * scale, -13 * scale * fanSpread, -35 * scale, -7 * scale * fanSpread);
  ctx.quadraticCurveTo(-28 * scale, 0, -37 * scale, 6 * scale * fanSpread);
  ctx.quadraticCurveTo(-20 * scale, 12 * scale * fanSpread, 2 * scale, 7 * scale);
  ctx.closePath();
  ctx.fillStyle = '#FCEBC0';
  ctx.fill();
  ctx.strokeStyle = SOFT_UMBER;
  ctx.lineWidth = 1.5 * scale;
  ctx.stroke();
  ctx.restore();

  // 4. Soft Painterly Body with Sunlit Golden Bounce Glow
  ctx.save();
  const bodyGrad = ctx.createLinearGradient(0, -24 * scale, 0, 24 * scale);
  bodyGrad.addColorStop(0, '#FFFDF7');
  bodyGrad.addColorStop(0.62, '#FFF3D2');
  bodyGrad.addColorStop(1, '#F5CE7E');

  ctx.beginPath();
  ctx.moveTo(-36 * scale, 2 * scale);
  ctx.bezierCurveTo(-24 * scale, -24 * scale, 15 * scale, -22 * scale, 34 * scale, -4 * scale);
  ctx.bezierCurveTo(28 * scale, 22 * scale, -12 * scale, 24 * scale, -36 * scale, 2 * scale);
  ctx.closePath();
  ctx.fillStyle = bodyGrad;
  ctx.fill();
  ctx.strokeStyle = SOFT_UMBER;
  ctx.lineWidth = 1.7 * scale;
  ctx.stroke();
  ctx.restore();

  // 5. Supple Wave-Undulating S-Neck + Expressive Head + Nón Lá
  ctx.save();
  ctx.translate(27 * scale, -5 * scale);
  const neckWave = Math.sin(flapPhase - 0.65) * 3.2 * scale * (1 - glideFactor);
  const headBob = Math.sin(flapPhase - 1.05) * 3.5 * scale * (1 - glideFactor);
  ctx.rotate(headLookAngle * 0.42);

  // Graceful S-curved neck
  ctx.beginPath();
  ctx.moveTo(-5 * scale, -7 * scale);
  ctx.bezierCurveTo(
    14 * scale,
    -15 * scale + neckWave * 0.6,
    24 * scale,
    -30 * scale + neckWave,
    36 * scale,
    -35 * scale + headBob
  );
  ctx.arc(43 * scale, -34 * scale + headBob, 12.8 * scale, Math.PI * 1.15, Math.PI * 0.25, false);
  ctx.bezierCurveTo(
    33 * scale,
    -14 * scale + neckWave,
    20 * scale,
    4 * scale + neckWave * 0.4,
    2 * scale,
    11 * scale
  );
  ctx.closePath();

  const neckGrad = ctx.createLinearGradient(0, -36 * scale, 20 * scale, 12 * scale);
  neckGrad.addColorStop(0, '#FFFDF7');
  neckGrad.addColorStop(1, '#FCECC6');
  ctx.fillStyle = neckGrad;
  ctx.fill();
  ctx.strokeStyle = SOFT_UMBER;
  ctx.lineWidth = 1.6 * scale;
  ctx.stroke();

  // Signature 3 warm amber-gold neck patches (softly painted ellipses)
  const patches = [
    { px: 11 * scale, py: -11 * scale + neckWave * 0.35, w: 6.2 * scale, h: 4.2 * scale, r: -0.55 },
    { px: 19 * scale, py: -20 * scale + neckWave * 0.65, w: 5.8 * scale, h: 4.0 * scale, r: -0.6 },
    { px: 27 * scale, py: -28 * scale + headBob * 0.85, w: 5.2 * scale, h: 3.6 * scale, r: -0.5 },
  ];
  for (const pt of patches) {
    ctx.save();
    ctx.translate(pt.px, pt.py);
    ctx.rotate(pt.r);
    ctx.beginPath();
    ctx.ellipse(0, 0, pt.w / 2, pt.h / 2, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#F6BA4C';
    ctx.fill();
    ctx.strokeStyle = 'rgba(110, 62, 28, 0.42)';
    ctx.lineWidth = 1.1 * scale;
    ctx.stroke();
    ctx.restore();
  }

  // Head looking gently down over Huế landmarks
  ctx.save();
  ctx.translate(43 * scale, -34 * scale + headBob);
  ctx.rotate(headLookAngle * 0.52);

  // Expressive Eyes
  const eyeHeight = Math.max(0.14, 1 - blinkAmount) * 6.0 * scale;
  for (const ex of [3.5 * scale, 10 * scale]) {
    ctx.beginPath();
    ctx.ellipse(ex, -2 * scale, 5.0 * scale, eyeHeight, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = SOFT_UMBER;
    ctx.lineWidth = 1.3 * scale;
    ctx.stroke();

    if (blinkAmount < 0.7) {
      ctx.beginPath();
      ctx.arc(ex + 1.7 * scale, -0.7 * scale, 2.2 * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#331A0C';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(ex + 2.4 * scale, -1.5 * scale, 0.8 * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
    }
  }

  // Rosy blush cheek
  ctx.beginPath();
  ctx.arc(2 * scale, 5.4 * scale, 3.2 * scale, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(232, 95, 68, 0.65)';
  ctx.fill();

  // Golden Beak
  const beakGrad = ctx.createLinearGradient(11 * scale, -2 * scale, 41 * scale, 6 * scale);
  beakGrad.addColorStop(0, '#FBB83D');
  beakGrad.addColorStop(1, '#E68A1E');
  ctx.beginPath();
  ctx.moveTo(12 * scale, -2 * scale);
  ctx.quadraticCurveTo(28 * scale, 0, 42 * scale, 4 * scale);
  ctx.quadraticCurveTo(27 * scale, 8 * scale, 11 * scale, 6 * scale);
  ctx.closePath();
  ctx.fillStyle = beakGrad;
  ctx.fill();
  ctx.strokeStyle = SOFT_UMBER;
  ctx.lineWidth = 1.5 * scale;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(13 * scale, 3 * scale);
  ctx.quadraticCurveTo(26 * scale, 4 * scale, 39 * scale, 4.3 * scale);
  ctx.strokeStyle = 'rgba(110, 62, 28, 0.55)';
  ctx.lineWidth = 1.1 * scale;
  ctx.stroke();

  // Flowing Double Silk Nón Lá Chin Ribbon fluttering smoothly in the breeze
  ctx.save();
  const rw1 = Math.sin(timeSec * 8.2) * 5 * scale;
  const rw2 = Math.cos(timeSec * 6.8) * 7 * scale;
  ctx.beginPath();
  ctx.moveTo(-4 * scale, -7 * scale);
  ctx.bezierCurveTo(
    -14 * scale,
    -1 * scale + rw1 * 0.6,
    -24 * scale,
    -8 * scale + rw2 * 0.7,
    -38 * scale,
    -4 * scale + rw1
  );
  ctx.strokeStyle = '#C93827';
  ctx.lineWidth = 2.4 * scale;
  ctx.lineCap = 'round';
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-1 * scale, -6 * scale);
  ctx.bezierCurveTo(
    -12 * scale,
    3 * scale + rw2 * 0.5,
    -22 * scale,
    -2 * scale + rw1 * 0.8,
    -34 * scale,
    3 * scale + rw2
  );
  ctx.strokeStyle = '#E0523E';
  ctx.lineWidth = 2.0 * scale;
  ctx.stroke();
  ctx.restore();

  // Golden Woven Vietnamese Nón Lá Hat
  ctx.save();
  ctx.translate(-1 * scale, -13 * scale);
  ctx.rotate(-0.15 + Math.sin(timeSec * 3.5) * 0.025);
  const hatGrad = ctx.createLinearGradient(0, -24 * scale, 0, 7 * scale);
  hatGrad.addColorStop(0, '#FFF1A8');
  hatGrad.addColorStop(0.5, '#F5C656');
  hatGrad.addColorStop(1, '#D8962E');

  ctx.beginPath();
  ctx.moveTo(-25 * scale, 4 * scale);
  ctx.lineTo(1 * scale, -23 * scale);
  ctx.lineTo(25 * scale, 6 * scale);
  ctx.quadraticCurveTo(0, 10 * scale, -25 * scale, 4 * scale);
  ctx.closePath();
  ctx.fillStyle = hatGrad;
  ctx.fill();
  ctx.strokeStyle = SOFT_UMBER;
  ctx.lineWidth = 1.6 * scale;
  ctx.lineJoin = 'round';
  ctx.stroke();

  ctx.strokeStyle = 'rgba(130, 76, 30, 0.35)';
  ctx.lineWidth = 1.0 * scale;
  for (const rib of [-14, -6, 2, 10, 17]) {
    ctx.beginPath();
    ctx.moveTo(1 * scale, -21 * scale);
    ctx.lineTo(rib * scale, 5.5 * scale);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.ellipse(0.5 * scale, -5 * scale, 13 * scale, 2.2 * scale, 0.03, 0, Math.PI);
  ctx.stroke();
  ctx.restore();

  ctx.restore(); // end head
  ctx.restore(); // end neck

  // 6. Near wing (smoothly articulated & overlapping body)
  ctx.save();
  ctx.translate(-2 * scale, -4 * scale);
  drawFluidWing(ctx, flapPhase, glideFactor, false, scale);
  ctx.restore();

  ctx.restore();
}

function drawFourPointSpark(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  angle: number,
  color: string,
  alpha: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.quadraticCurveTo(size * 0.22, -size * 0.22, size, 0);
  ctx.quadraticCurveTo(size * 0.22, size * 0.22, 0, size);
  ctx.quadraticCurveTo(-size * 0.22, size * 0.22, -size, 0);
  ctx.quadraticCurveTo(-size * 0.22, -size * 0.22, 0, -size);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawPainterlyValleyStage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement | null,
  width: number,
  height: number,
  timeSec: number,
  cursorX: number,
  cursorY: number
) {
  // Base warm golden gradient while image decodes
  const skyFallback = ctx.createLinearGradient(0, 0, width, height);
  skyFallback.addColorStop(0, '#FFE895');
  skyFallback.addColorStop(0.5, '#F5BA54');
  skyFallback.addColorStop(1, '#C4923B');
  ctx.fillStyle = skyFallback;
  ctx.fillRect(0, 0, width, height);

  if (img && img.complete && img.naturalWidth > 0) {
    // Seamless aerial camera glide + gentle Ken Burns zoom + cursor depth parallax
    const coverScale = Math.max(width / img.naturalWidth, height / img.naturalHeight) * 1.12;
    const drawW = img.naturalWidth * coverScale;
    const drawH = img.naturalHeight * coverScale;

    const excessW = Math.max(0, drawW - width);
    const excessH = Math.max(0, drawH - height);

    const driftX = (0.5 + Math.sin(timeSec * 0.22) * 0.42) * excessW + (cursorX - 0.5) * -18;
    const driftY = (0.5 + Math.cos(timeSec * 0.17) * 0.35) * excessH + (cursorY - 0.5) * -12;

    ctx.save();
    ctx.drawImage(img, -driftX, -driftY, drawW, drawH);
    ctx.restore();
  }

  // Animated sunlit diagonal rays gently breathing from top-left sun
  const sunX = width * 0.21;
  const sunY = height * 0.16;
  ctx.save();
  for (let r = 0; r < 5; r++) {
    const ang = 0.2 + r * 0.23 + Math.sin(timeSec * 0.42 + r) * 0.04;
    const beamGrad = ctx.createLinearGradient(
      sunX,
      sunY,
      sunX + Math.cos(ang) * width * 0.72,
      sunY + Math.sin(ang) * height * 0.88
    );
    beamGrad.addColorStop(0, 'rgba(255, 248, 204, 0.22)');
    beamGrad.addColorStop(1, 'rgba(255, 232, 150, 0)');
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(sunX, sunY);
    ctx.lineTo(sunX + Math.cos(ang - 0.05) * width * 0.85, sunY + Math.sin(ang - 0.05) * height);
    ctx.lineTo(sunX + Math.cos(ang + 0.055) * width * 0.85, sunY + Math.sin(ang + 0.055) * height);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Animated shimmering ripples across the Perfume River (mid-left band)
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 250, 224, 0.62)';
  ctx.lineWidth = 1.4;
  ctx.lineCap = 'round';
  const riverYStart = height * 0.44;
  const riverH = height * 0.12;
  for (let w = 0; w < 12; w++) {
    const rx = width * (0.04 + ((w * 0.036 + timeSec * 0.018) % 0.42));
    const ry = riverYStart + ((w * 19) % Math.max(18, riverH));
    const len = 10 + (w % 3) * 7 + Math.sin(timeSec * 2.6 + w) * 3;
    ctx.globalAlpha = 0.3 + 0.4 * Math.sin(timeSec * 2.2 + w * 1.3) ** 2;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx + len, ry);
    ctx.stroke();
  }
  ctx.restore();

  // Tiny painted sampan boat gently gliding across the Perfume River
  const boatProgress = (timeSec * 0.022) % 1;
  const boatX = width * (0.08 + boatProgress * 0.34);
  const boatY = height * (0.51 - Math.sin(boatProgress * Math.PI) * 0.015);
  drawTinySampan(
    ctx,
    boatX,
    boatY,
    width < 640 ? 0.65 : 0.85,
    Math.sin(timeSec * 2.8) * 1.4
  );

  // Delicate wisps of cozy hearth smoke rising from the sunlit nhà rường rooftops
  ctx.save();
  const smokeOriginX = width * 0.7;
  const smokeOriginY = height * 0.56;
  for (let s = 0; s < 4; s++) {
    const phase = (timeSec * 0.35 + s * 0.25) % 1;
    const sx = smokeOriginX + Math.sin(timeSec * 1.5 + s * 2) * 8 + phase * 18;
    const sy = smokeOriginY - phase * 44;
    const sr = 4 + phase * 9;
    ctx.globalAlpha = (1 - phase) * 0.36;
    ctx.fillStyle = '#FFF5D8';
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Tiny distant birds gliding near the golden sun
  ctx.save();
  ctx.strokeStyle = 'rgba(110, 62, 28, 0.52)';
  ctx.lineWidth = 1.3;
  ctx.lineCap = 'round';
  for (let b = 0; b < 4; b++) {
    const bx =
      ((width * 0.45 - timeSec * (14 + b * 2) + b * 54) % (width + 100) + (width + 100)) %
        (width + 100) -
      50;
    const by = height * 0.22 + Math.sin(timeSec * 1.5 + b) * 7 + (b % 2) * 12;
    const flap = Math.sin(timeSec * 6.5 + b * 1.5) * 3;
    ctx.beginPath();
    ctx.moveTo(bx - 5, by + flap);
    ctx.quadraticCurveTo(bx - 1.5, by - 1.8, bx, by);
    ctx.quadraticCurveTo(bx + 1.5, by - 1.8, bx + 5, by + flap);
    ctx.stroke();
  }
  ctx.restore();
}

export const HueSkyAdventureCanvas = forwardRef<HueSkyAdventureHandle>(
  function HueSkyAdventureCanvas(_props, ref) {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    const animStateRef = useRef({
      introElapsed: 0,
      introDuration: 2.5,
      cursorX: 0.42,
      cursorY: 0.36,
      cursorActive: false,
      lastSpawnX: -999,
      lastSpawnY: -999,
      ambientClouds: [] as CloudPuff[],
      particles: [] as CursorParticle[],
    });

    const spawnCursorEffects = useCallback((clientX: number, clientY: number) => {
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      const s = animStateRef.current;
      s.cursorX = Math.max(0, Math.min(1, x / Math.max(1, rect.width)));
      s.cursorY = Math.max(0, Math.min(1, y / Math.max(1, rect.height)));
      s.cursorActive = true;

      const movedDist = Math.hypot(x - s.lastSpawnX, y - s.lastSpawnY);
      if (movedDist < 12) return;
      s.lastSpawnX = x;
      s.lastSpawnY = y;

      const palette = ['#FFF8D6', '#FFE082', '#F7B948', '#E5C657'];
      const kinds: CursorParticle['kind'][] = ['spark', 'puff', 'swirl', 'leaf'];
      for (let i = 0; i < 3; i++) {
        if (s.particles.length > 95) break;
        const kind = kinds[Math.floor(Math.random() * kinds.length)];
        s.particles.push({
          x: x + (Math.random() - 0.5) * 20,
          y: y + (Math.random() - 0.5) * 20,
          vx: -36 + (Math.random() - 0.5) * 40,
          vy: (kind === 'leaf' ? 20 : -14) + (Math.random() - 0.5) * 26,
          life: 0,
          maxLife: 0.78 + Math.random() * 0.65,
          size: kind === 'puff' ? 15 + Math.random() * 11 : 6 + Math.random() * 7,
          kind,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 4,
          color: palette[Math.floor(Math.random() * palette.length)],
        });
      }
    }, []);

    useImperativeHandle(
      ref,
      () => ({ handlePointerMove: spawnCursorEffects }),
      [spawnCursorEffects]
    );

    useEffect(() => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const valleyImg = new Image();
      valleyImg.src = valleyBackdropUrl;

      let width = 0;
      let height = 0;
      const resize = () => {
        const rect = container.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = Math.max(320, rect.width);
        height = Math.max(320, rect.height);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        if (animStateRef.current.ambientClouds.length === 0) {
          animStateRef.current.ambientClouds = createAmbientClouds(width, height);
        }
      };

      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(container);

      let rafId = 0;
      let lastTs = performance.now();
      let totalTime = 0;

      const renderFrame = (dt: number) => {
        const state = animStateRef.current;
        totalTime += dt;
        if (state.introElapsed < state.introDuration) {
          state.introElapsed = Math.min(state.introDuration, state.introElapsed + dt);
        }

        const introT = Math.min(1, state.introElapsed / state.introDuration);
        const easedIntro = 1 - Math.pow(1 - introT, 3);

        ctx.clearRect(0, 0, width, height);

        // 1. Painterly Sunset Huế Valley Stage matching image_9de9d89e.png + Live Water/Boat/Smoke/Sunbeams
        drawPainterlyValleyStage(
          ctx,
          valleyImg,
          width,
          height,
          totalTime,
          state.cursorX,
          state.cursorY
        );

        // 2. Back Cloud Layer (behind stork)
        for (const cloud of state.ambientClouds) {
          cloud.x -= cloud.speed * 1.9 * dt;
          if (cloud.x < -220) {
            cloud.x = width + 220;
          }
          if (cloud.layer === 'back') {
            const cxPx = state.cursorX * width;
            const cyPx = state.cursorY * height;
            const dx = cloud.x - cxPx;
            const dy = cloud.y - cyPx;
            const dist = Math.hypot(dx, dy);
            const push = dist < 170 && state.cursorActive ? (1 - dist / 170) * 34 : 0;
            const pushX = dist > 1 ? (dx / dist) * push : 0;
            const pushY = dist > 1 ? (dy / dist) * push * 0.6 : 0;

            drawPainterlyCloud(
              ctx,
              cloud.x + pushX,
              cloud.y + pushY,
              76 * cloud.scale,
              cloud.opacity * (0.4 + 0.6 * easedIntro),
              '#FFF9E6',
              '#F7D188',
              cloud.seed
            );
          }
        }

        // 3. Fluid, Gracefully Soaring Con Cò đội nón lá ("cò tự bay", soft wave-propagated motion)
        const baseSkyX = width < 640 ? 0.42 : 0.34;
        const baseSkyY = width < 640 ? 0.26 : 0.29;

        const autoX =
          baseSkyX + Math.sin(totalTime * 0.55) * 0.12 + Math.cos(totalTime * 0.28) * 0.04;
        const autoY =
          baseSkyY + Math.sin(totalTime * 1.05) * 0.055 + Math.cos(totalTime * 0.62) * 0.02;

        const storkXRatio = introT < 1 ? 0.05 + (autoX - 0.05) * easedIntro : autoX;
        const storkYRatio = introT < 1 ? 0.54 + (autoY - 0.54) * easedIntro : autoY;

        const storkPxX = storkXRatio * width;
        const storkPxY = storkYRatio * height;

        const verticalSlope = Math.cos(totalTime * 1.05) * 1.05 * 0.055;
        const naturalTilt =
          introT < 1
            ? -0.2 * (1 - easedIntro)
            : Math.max(-0.22, Math.min(0.18, verticalSlope * 3.2 - 0.04));

        const headLook = 0.2 + Math.sin(totalTime * 0.95) * 0.16;

        // Smooth natural blend between wing flaps & peaceful gliding
        const cyclePos = (totalTime % 5.2) / 5.2;
        const glideFactor =
          introT < 0.78
            ? 0
            : cyclePos > 0.62 && cyclePos < 0.94
              ? Math.sin(((cyclePos - 0.62) / 0.32) * Math.PI)
              : 0;
        const flapPhase = totalTime * 8.2;

        const blinkMod = totalTime % 3.9;
        const blinkAmount = blinkMod > 3.72 ? Math.sin(((blinkMod - 3.72) / 0.18) * Math.PI) : 0;

        const storkScale =
          (width < 640 ? 0.88 : width < 1024 ? 1.12 : 1.3) * (0.5 + 0.5 * easedIntro);

        // Soft breeze flow lines trailing smoothly from wingtips
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 248, 224, 0.58)';
        ctx.lineWidth = 1.7;
        ctx.lineCap = 'round';
        for (let w = 0; w < 3; w++) {
          const wy = storkPxY + (w - 1) * 18 * storkScale;
          const dashOffset = (totalTime * 175 + w * 45) % 100;
          ctx.beginPath();
          ctx.moveTo(storkPxX - (86 + dashOffset) * storkScale, wy);
          ctx.quadraticCurveTo(
            storkPxX - (108 + dashOffset) * storkScale,
            wy + Math.sin(totalTime * 5 + w) * 4 * storkScale,
            storkPxX - (128 + dashOffset) * storkScale,
            wy + 4 * storkScale
          );
          ctx.stroke();
        }
        ctx.restore();

        drawFluidStork(
          ctx,
          storkPxX,
          storkPxY,
          storkScale,
          naturalTilt,
          flapPhase,
          glideFactor,
          headLook,
          blinkAmount,
          totalTime
        );

        // 4. Front Cloud Wisps drifting IN FRONT of the stork
        for (const cloud of state.ambientClouds) {
          if (cloud.layer === 'front') {
            const cxPx = state.cursorX * width;
            const cyPx = state.cursorY * height;
            const dx = cloud.x - cxPx;
            const dy = cloud.y - cyPx;
            const dist = Math.hypot(dx, dy);
            const push = dist < 185 && state.cursorActive ? (1 - dist / 185) * 38 : 0;
            const pushX = dist > 1 ? (dx / dist) * push : 0;
            const pushY = dist > 1 ? (dy / dist) * push * 0.65 : 0;

            drawPainterlyCloud(
              ctx,
              cloud.x + pushX,
              cloud.y + pushY,
              90 * cloud.scale,
              cloud.opacity * (0.3 + 0.7 * easedIntro),
              'rgba(255, 250, 234, 0.88)',
              'rgba(250, 216, 146, 0.62)',
              cloud.seed
            );
          }
        }

        // 5. Cursor-Driven Sparkles, Cloud Puffs, Wind Swirls & Golden Leaves
        const nextParticles: CursorParticle[] = [];
        for (const p of state.particles) {
          p.life += dt;
          if (p.life >= p.maxLife) continue;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.angle += p.spin * dt;
          const progress = p.life / p.maxLife;
          const alpha = (1 - progress) * (progress < 0.15 ? progress / 0.15 : 1);

          if (p.kind === 'spark') {
            drawFourPointSpark(ctx, p.x, p.y, p.size * (1 - progress * 0.35), p.angle, p.color, alpha);
          } else if (p.kind === 'puff') {
            drawPainterlyCloud(
              ctx,
              p.x,
              p.y,
              p.size * (0.8 + progress * 0.8),
              alpha * 0.56,
              '#FFF9E8',
              '#FCE0A2',
              p.angle
            );
          } else if (p.kind === 'leaf') {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.angle);
            ctx.globalAlpha = alpha * 0.88;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.ellipse(0, 0, p.size * 0.75, p.size * 0.34, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          } else if (p.kind === 'swirl') {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.angle);
            ctx.globalAlpha = alpha * 0.72;
            ctx.strokeStyle = '#FFF5CC';
            ctx.lineWidth = 1.8;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.arc(0, 0, p.size * (0.7 + progress * 1.15), 0.2, Math.PI * 1.4);
            ctx.stroke();
            ctx.restore();
          }

          nextParticles.push(p);
        }
        state.particles = nextParticles;

        // 6. Opening Full-Screen Cloud Curtain Parting Smoothly as Stork Flies Through
        if (introT < 1) {
          const curtainAlpha = Math.max(0, 1 - Math.pow(Math.max(0, (introT - 0.12) / 0.88), 1.35));
          if (curtainAlpha > 0.02) {
            ctx.save();
            ctx.fillStyle = `rgba(255, 246, 218, ${(curtainAlpha * 0.72).toFixed(3)})`;
            ctx.fillRect(0, 0, width, height);
            ctx.restore();
          }

          const spreadScale = Math.max(width, height) * 0.62;
          for (const cc of CURTAIN_CLOUDS) {
            const cx = cc.xRatio * width + cc.dirX * easedIntro * spreadScale;
            const cy = cc.yRatio * height + cc.dirY * easedIntro * spreadScale * 0.6;
            const puffRadius = cc.radius * (width < 640 ? 0.78 : 1.14);
            drawPainterlyCloud(
              ctx,
              cx,
              cy,
              puffRadius,
              curtainAlpha,
              '#FFFBF0',
              cc.tone,
              cc.seed
            );
          }
        }
      };

      const tick = (now: number) => {
        const dt = Math.min(0.05, Math.max(0.008, (now - lastTs) / 1000));
        lastTs = now;
        try {
          renderFrame(dt);
        } finally {
          rafId = window.requestAnimationFrame(tick);
        }
      };

      renderFrame(0.016);
      rafId = window.requestAnimationFrame(tick);

      return () => {
        window.cancelAnimationFrame(rafId);
        ro.disconnect();
      };
    }, []);

    return (
      <div
        ref={containerRef}
        onPointerMove={(e) => spawnCursorEffects(e.clientX, e.clientY)}
        onPointerLeave={() => {
          animStateRef.current.cursorActive = false;
        }}
        className="absolute inset-0 overflow-hidden select-none"
      >
        <canvas
          ref={canvasRef}
          aria-label="Hoạt cảnh chú cò đội nón lá bay uyển chuyển xuyên tầng mây vàng trên bầu trời xứ Huế"
          className="block h-full w-full"
        />
      </div>
    );
  }
);
