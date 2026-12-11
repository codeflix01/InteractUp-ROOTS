import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  createBookSpineTexture,
  createContactShadowTexture,
  createMicMeshTexture,
  createSunlitRootsGlobeTextures,
  createTravertineTexture,
} from './proceduralTextures';
import { useApp } from '../../context/AppContext';

export type StudioArtifactVariant =
  | 'microphone'
  | 'books'
  | 'workbench'
  | 'globe'
  | 'campus'
  | 'exhibition';

interface StudioArtifact3DProps {
  variant: StudioArtifactVariant;
  caption?: string;
  className?: string;
  heightClass?: string;
}

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function buildArtifactGeometry(
  variant: StudioArtifactVariant,
  maxAnisotropy: number,
  disposables: Array<{ dispose: () => void }>
): THREE.Group {
  const root = new THREE.Group();

  const { map: travMap, bumpMap: travBump } = createTravertineTexture(maxAnisotropy);
  disposables.push(travMap, travBump);

  const travertineMat = new THREE.MeshStandardMaterial({
    color: '#EFE6D5',
    map: travMap,
    bumpMap: travBump,
    bumpScale: 0.03,
    roughness: 0.72,
    metalness: 0.03,
  });

  const bronzeMat = new THREE.MeshPhysicalMaterial({
    color: '#A57D56',
    metalness: 0.86,
    roughness: 0.24,
    clearcoat: 0.3,
  });

  const deepOliveMat = new THREE.MeshStandardMaterial({
    color: '#343D2B',
    roughness: 0.48,
    metalness: 0.16,
  });

  const oliveMat = new THREE.MeshStandardMaterial({
    color: '#596344',
    roughness: 0.65,
    metalness: 0.08,
  });

  const coffeeWoodMat = new THREE.MeshStandardMaterial({
    color: '#654735',
    roughness: 0.58,
    metalness: 0.06,
  });

  const brickRedMat = new THREE.MeshStandardMaterial({
    color: '#A34432',
    roughness: 0.52,
    metalness: 0.1,
  });

  const creamPaperMat = new THREE.MeshStandardMaterial({
    color: '#F6F1E7',
    roughness: 0.88,
    metalness: 0.02,
  });

  const warmCharcoalMat = new THREE.MeshStandardMaterial({
    color: '#252420',
    roughness: 0.38,
    metalness: 0.55,
  });

  disposables.push(
    travertineMat,
    bronzeMat,
    deepOliveMat,
    oliveMat,
    coffeeWoodMat,
    brickRedMat,
    creamPaperMat,
    warmCharcoalMat
  );

  // Grounding contact shadow disc under every studio artifact
  const shadowTex = createContactShadowTexture();
  const shadowGeo = new THREE.PlaneGeometry(3.4, 3.4);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    depthWrite: false,
    opacity: 0.26,
  });
  const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = -1.28;
  root.add(shadowPlane);
  disposables.push(shadowTex, shadowGeo, shadowMat);

  if (variant === 'microphone') {
    // Weighted Travertine + Bronze Desk Base
    const baseGeo = new THREE.CylinderGeometry(0.72, 0.82, 0.18, 36);
    const base = new THREE.Mesh(baseGeo, travertineMat);
    base.position.y = -1.16;
    root.add(base);

    const baseCollarGeo = new THREE.CylinderGeometry(0.24, 0.3, 0.12, 24);
    const baseCollar = new THREE.Mesh(baseCollarGeo, bronzeMat);
    baseCollar.position.y = -1.02;
    root.add(baseCollar);

    const stemGeo = new THREE.CylinderGeometry(0.055, 0.065, 0.72, 20);
    const stem = new THREE.Mesh(stemGeo, warmCharcoalMat);
    stem.position.y = -0.62;
    root.add(stem);

    // U-Shaped Yoke Bracket + Shock Mount Rings
    const yokeBaseGeo = new THREE.BoxGeometry(0.92, 0.07, 0.12);
    const yokeBase = new THREE.Mesh(yokeBaseGeo, bronzeMat);
    yokeBase.position.y = -0.25;
    root.add(yokeBase);

    const armGeo = new THREE.BoxGeometry(0.07, 0.84, 0.12);
    const leftArm = new THREE.Mesh(armGeo, bronzeMat);
    leftArm.position.set(-0.43, 0.15, 0);
    root.add(leftArm);
    const rightArm = new THREE.Mesh(armGeo, bronzeMat);
    rightArm.position.set(0.43, 0.15, 0);
    root.add(rightArm);

    const shockRingGeo = new THREE.TorusGeometry(0.36, 0.025, 12, 42);
    const shockLower = new THREE.Mesh(shockRingGeo, bronzeMat);
    shockLower.rotation.x = Math.PI / 2;
    shockLower.position.y = 0.02;
    root.add(shockLower);
    const shockUpper = new THREE.Mesh(shockRingGeo, bronzeMat);
    shockUpper.rotation.x = Math.PI / 2;
    shockUpper.position.y = 0.42;
    root.add(shockUpper);

    // Microphone Chassis Body (Deep Olive anodized cylinder with bronze trim ring)
    const bodyGeo = new THREE.CylinderGeometry(0.24, 0.22, 0.88, 32);
    const body = new THREE.Mesh(bodyGeo, deepOliveMat);
    body.position.y = 0.22;
    root.add(body);

    const trimRingGeo = new THREE.TorusGeometry(0.245, 0.024, 12, 36);
    const trimRing = new THREE.Mesh(trimRingGeo, bronzeMat);
    trimRing.rotation.x = Math.PI / 2;
    trimRing.position.y = 0.65;
    root.add(trimRing);

    // Woven Metallic Acoustic Capsule Grille
    const { map: micMap, bumpMap: micBump } = createMicMeshTexture(maxAnisotropy);
    const grilleMat = new THREE.MeshPhysicalMaterial({
      map: micMap,
      bumpMap: micBump,
      bumpScale: 0.04,
      metalness: 0.78,
      roughness: 0.34,
    });
    const capsuleCylGeo = new THREE.CylinderGeometry(0.245, 0.245, 0.46, 32);
    const capsuleCyl = new THREE.Mesh(capsuleCylGeo, grilleMat);
    capsuleCyl.position.y = 0.9;
    root.add(capsuleCyl);

    const capsuleDomeGeo = new THREE.SphereGeometry(0.245, 32, 18, 0, Math.PI * 2, 0, Math.PI / 2);
    const capsuleDome = new THREE.Mesh(capsuleDomeGeo, grilleMat);
    capsuleDome.position.y = 1.13;
    root.add(capsuleDome);

    // Subtle Brick-Red studio gain dial & indicator dot
    const dialGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.06, 18);
    const dial = new THREE.Mesh(dialGeo, brickRedMat);
    dial.rotation.x = Math.PI / 2;
    dial.position.set(0, 0.22, 0.23);
    root.add(dial);

    // Acoustic Pop Filter Ring slightly forward-right
    const popRingGeo = new THREE.TorusGeometry(0.32, 0.018, 10, 36);
    const popRing = new THREE.Mesh(popRingGeo, warmCharcoalMat);
    popRing.position.set(0.06, 0.92, 0.56);
    popRing.rotation.y = -0.18;
    root.add(popRing);

    const popScreenGeo = new THREE.CircleGeometry(0.31, 32);
    const popScreenMat = new THREE.MeshStandardMaterial({
      color: '#252420',
      roughness: 0.9,
      transparent: true,
      opacity: 0.42,
      side: THREE.DoubleSide,
    });
    const popScreen = new THREE.Mesh(popScreenGeo, popScreenMat);
    popScreen.position.copy(popRing.position);
    popScreen.rotation.copy(popRing.rotation);
    root.add(popScreen);

    disposables.push(
      baseGeo,
      baseCollarGeo,
      stemGeo,
      yokeBaseGeo,
      armGeo,
      shockRingGeo,
      bodyGeo,
      trimRingGeo,
      micMap,
      micBump,
      grilleMat,
      capsuleCylGeo,
      capsuleDomeGeo,
      dialGeo,
      popRingGeo,
      popScreenGeo,
      popScreenMat
    );
  } else if (variant === 'books') {
    // Low Travertine Reading Plinth
    const plinthGeo = new THREE.CylinderGeometry(1.18, 1.26, 0.16, 40);
    const plinth = new THREE.Mesh(plinthGeo, travertineMat);
    plinth.position.y = -1.16;
    root.add(plinth);
    disposables.push(plinthGeo);

    const bookSpecs = [
      { title: 'Financial Valuations', color: '#654735', w: 1.72, h: 0.26, d: 1.24, y: -0.92, ry: 0.14 },
      { title: 'Applied AI Systems', color: '#343D2B', w: 1.62, h: 0.26, d: 1.18, y: -0.62, ry: -0.09 },
      { title: 'Strategic Thinking', color: '#596344', w: 1.54, h: 0.25, d: 1.12, y: -0.32, ry: 0.18 },
      { title: 'Mind Nutrients', color: '#A34432', w: 1.44, h: 0.24, d: 1.06, y: 0.04, ry: -0.15 },
    ];

    bookSpecs.forEach((b, idx) => {
      const spineTex = createBookSpineTexture(b.title, b.color, maxAnisotropy);
      const coverMat = new THREE.MeshStandardMaterial({ color: b.color, roughness: 0.78 });
      const spineMat = new THREE.MeshStandardMaterial({ map: spineTex, roughness: 0.68 });
      const bGeo = new THREE.BoxGeometry(b.w, b.h, b.d);
      const book = new THREE.Mesh(bGeo, [
        creamPaperMat,
        creamPaperMat,
        coverMat,
        coverMat,
        spineMat,
        coverMat,
      ]);
      book.position.set(idx === 3 ? 0.08 : 0, b.y, 0);
      book.rotation.y = b.ry;
      if (idx === 3) {
        book.rotation.z = 0.06; // Top book gently poised in mid-air
      }
      root.add(book);
      disposables.push(spineTex, coverMat, spineMat, bGeo);
    });

    // Brass reading sphere / magnifier accent resting atop the stack
    const orbRingGeo = new THREE.TorusGeometry(0.42, 0.022, 12, 42);
    const orbRing = new THREE.Mesh(orbRingGeo, bronzeMat);
    orbRing.position.set(0.12, 0.62, 0);
    orbRing.rotation.set(0.35, 0.2, 0.15);
    root.add(orbRing);

    const lensGeo = new THREE.SphereGeometry(0.24, 24, 20);
    const lensMat = new THREE.MeshPhysicalMaterial({
      color: '#F6F1E7',
      roughness: 0.12,
      metalness: 0.05,
      transmission: 0.55,
      clearcoat: 1.0,
    });
    const lens = new THREE.Mesh(lensGeo, lensMat);
    lens.position.set(0.12, 0.62, 0);
    root.add(lens);
    disposables.push(orbRingGeo, lensGeo, lensMat);
  } else if (variant === 'workbench') {
    // Architectural Walnut & Travertine Studio Desk Top
    const deskGeo = new THREE.BoxGeometry(2.35, 0.14, 1.52);
    const desk = new THREE.Mesh(deskGeo, coffeeWoodMat);
    desk.position.y = -0.82;
    root.add(desk);

    // 4 tapered brushed-bronze desk legs
    const legGeo = new THREE.CylinderGeometry(0.035, 0.025, 0.52, 12);
    [
      [-1.02, -0.62],
      [1.02, -0.62],
      [-1.02, 0.62],
      [1.02, 0.62],
    ].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(legGeo, bronzeMat);
      leg.position.set(lx, -1.08, lz);
      root.add(leg);
    });

    // Sleek Builder Laptop on left-center of desk
    const lapGroup = new THREE.Group();
    lapGroup.position.set(-0.42, -0.73, 0.05);
    lapGroup.rotation.y = 0.22;

    const lapBaseGeo = new THREE.BoxGeometry(0.95, 0.035, 0.68);
    const lapBase = new THREE.Mesh(lapBaseGeo, warmCharcoalMat);
    lapGroup.add(lapBase);

    const lapLidGeo = new THREE.BoxGeometry(0.95, 0.62, 0.03);
    const lapLid = new THREE.Mesh(lapLidGeo, warmCharcoalMat);
    lapLid.position.set(0, 0.3, -0.34);
    lapLid.rotation.x = -0.22;
    lapGroup.add(lapLid);

    const screenGeo = new THREE.PlaneGeometry(0.86, 0.52);
    const screenMat = new THREE.MeshStandardMaterial({
      color: '#F6F1E7',
      emissive: new THREE.Color('#E9DDC9'),
      emissiveIntensity: 0.35,
      roughness: 0.3,
    });
    const screen = new THREE.Mesh(screenGeo, screenMat);
    screen.position.set(0, 0.3, -0.32);
    screen.rotation.x = -0.22;
    lapGroup.add(screen);
    root.add(lapGroup);

    // Interlocking Architectural Product Prototype (Travertine + Olive + Brick Red)
    const protoGroup = new THREE.Group();
    protoGroup.position.set(0.62, -0.52, -0.05);
    protoGroup.rotation.y = -0.35;

    const pBaseGeo = new THREE.BoxGeometry(0.68, 0.12, 0.68);
    const pBase = new THREE.Mesh(pBaseGeo, travertineMat);
    pBase.position.y = -0.17;
    protoGroup.add(pBase);

    const pTower1Geo = new THREE.BoxGeometry(0.28, 0.66, 0.28);
    const pTower1 = new THREE.Mesh(pTower1Geo, oliveMat);
    pTower1.position.set(-0.12, 0.22, -0.08);
    protoGroup.add(pTower1);

    const pTower2Geo = new THREE.BoxGeometry(0.32, 0.42, 0.26);
    const pTower2 = new THREE.Mesh(pTower2Geo, travertineMat);
    pTower2.position.set(0.14, 0.1, 0.12);
    protoGroup.add(pTower2);

    const pAccentGeo = new THREE.TorusGeometry(0.18, 0.025, 10, 28);
    const pAccent = new THREE.Mesh(pAccentGeo, brickRedMat);
    pAccent.position.set(0.08, 0.48, 0.08);
    pAccent.rotation.y = 0.5;
    protoGroup.add(pAccent);
    root.add(protoGroup);

    // Blueprint Notebook & Brass Ruler
    const noteGeo = new THREE.BoxGeometry(0.54, 0.04, 0.38);
    const note = new THREE.Mesh(noteGeo, creamPaperMat);
    note.position.set(0.52, -0.73, 0.48);
    note.rotation.y = 0.12;
    root.add(note);

    disposables.push(
      deskGeo,
      legGeo,
      lapBaseGeo,
      lapLidGeo,
      screenGeo,
      screenMat,
      pBaseGeo,
      pTower1Geo,
      pTower2Geo,
      pAccentGeo,
      noteGeo
    );
  } else if (variant === 'globe') {
    const { map, roughnessMap, bumpMap } = createSunlitRootsGlobeTextures(maxAnisotropy);
    const standBaseGeo = new THREE.CylinderGeometry(0.68, 0.82, 0.16, 36);
    const standBase = new THREE.Mesh(standBaseGeo, coffeeWoodMat);
    standBase.position.y = -1.16;
    root.add(standBase);

    const standStemGeo = new THREE.CylinderGeometry(0.06, 0.08, 0.42, 16);
    const standStem = new THREE.Mesh(standStemGeo, bronzeMat);
    standStem.position.y = -0.88;
    root.add(standStem);

    const meridianGeo = new THREE.TorusGeometry(1.14, 0.036, 14, 64, Math.PI * 1.25);
    const meridian = new THREE.Mesh(meridianGeo, bronzeMat);
    meridian.position.y = 0.25;
    meridian.rotation.z = -Math.PI * 0.62;
    root.add(meridian);

    const eqRingGeo = new THREE.TorusGeometry(1.26, 0.018, 12, 64);
    const eqRing = new THREE.Mesh(eqRingGeo, bronzeMat);
    eqRing.position.y = 0.25;
    eqRing.rotation.set(Math.PI / 2 - 0.35, 0.2, 0);
    root.add(eqRing);

    const sphereGeo = new THREE.SphereGeometry(0.96, 48, 36);
    const sphereMat = new THREE.MeshPhysicalMaterial({
      map,
      roughnessMap,
      bumpMap,
      bumpScale: 0.03,
      roughness: 0.42,
      metalness: 0.1,
      clearcoat: 0.35,
    });
    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    sphere.position.y = 0.25;
    sphere.rotation.set(0.24, -Math.PI * 0.85, 0);
    sphere.name = 'spinTarget';
    root.add(sphere);

    disposables.push(map, roughnessMap, bumpMap, standBaseGeo, standStemGeo, meridianGeo, eqRingGeo, sphereGeo, sphereMat);
  } else if (variant === 'campus') {
    // Architectural Scale Maquette of a Sunlit Contemporary University Pavilion
    const siteGeo = new THREE.BoxGeometry(2.3, 0.18, 1.9);
    const site = new THREE.Mesh(siteGeo, travertineMat);
    site.position.y = -1.12;
    root.add(site);

    const terraceGeo = new THREE.BoxGeometry(1.75, 0.14, 1.35);
    const terrace = new THREE.Mesh(terraceGeo, creamPaperMat);
    terrace.position.set(0, -0.96, -0.05);
    root.add(terrace);

    // Main Pavilion Hall
    const hallGeo = new THREE.BoxGeometry(1.38, 0.72, 0.86);
    const hall = new THREE.Mesh(hallGeo, travertineMat);
    hall.position.set(0, -0.53, -0.18);
    root.add(hall);

    // Warm Timber Architectural Cantilevered Roof
    const roofGeo = new THREE.BoxGeometry(1.66, 0.1, 1.18);
    const roof = new THREE.Mesh(roofGeo, coffeeWoodMat);
    roof.position.set(0, -0.12, -0.08);
    root.add(roof);

    // Upper Clerestory Atrium
    const clerestoryGeo = new THREE.BoxGeometry(0.82, 0.32, 0.56);
    const clerestory = new THREE.Mesh(clerestoryGeo, deepOliveMat);
    clerestory.position.set(-0.12, 0.08, -0.14);
    root.add(clerestory);

    // Front Colonnade Columns
    const colGeo = new THREE.CylinderGeometry(0.045, 0.045, 0.72, 14);
    [-0.62, -0.22, 0.22, 0.62].forEach((cx) => {
      const col = new THREE.Mesh(colGeo, creamPaperMat);
      col.position.set(cx, -0.53, 0.38);
      root.add(col);
    });

    // Courtyard Olive Trees (minimal architectural scale foliage spheres + bronze trunks)
    const trunkGeo = new THREE.CylinderGeometry(0.022, 0.028, 0.26, 8);
    const canopyGeo = new THREE.IcosahedronGeometry(0.16, 1);
    [
      [-0.86, 0.55],
      [0.86, 0.45],
      [0.82, -0.62],
    ].forEach(([tx, tz]) => {
      const trunk = new THREE.Mesh(trunkGeo, coffeeWoodMat);
      trunk.position.set(tx, -0.9, tz);
      root.add(trunk);
      const canopy = new THREE.Mesh(canopyGeo, oliveMat);
      canopy.position.set(tx, -0.68, tz);
      root.add(canopy);
    });

    // Courtyard Brick-Red Flag / Sculpture Beacon
    const mastGeo = new THREE.CylinderGeometry(0.014, 0.018, 0.72, 8);
    const mast = new THREE.Mesh(mastGeo, bronzeMat);
    mast.position.set(0.55, -0.54, 0.62);
    root.add(mast);

    const pennantGeo = new THREE.BoxGeometry(0.24, 0.14, 0.02);
    const pennant = new THREE.Mesh(pennantGeo, brickRedMat);
    pennant.position.set(0.67, -0.26, 0.62);
    root.add(pennant);

    disposables.push(
      siteGeo,
      terraceGeo,
      hallGeo,
      roofGeo,
      clerestoryGeo,
      colGeo,
      trunkGeo,
      canopyGeo,
      mastGeo,
      pennantGeo
    );
  } else {
    // 'exhibition': Museum Pedestal with Dimensional InteractUp Chevron & Armillary Rings
    const pedGeo = new THREE.CylinderGeometry(0.68, 0.78, 0.72, 36);
    const ped = new THREE.Mesh(pedGeo, travertineMat);
    ped.position.y = -0.88;
    root.add(ped);

    const pedTopGeo = new THREE.CylinderGeometry(0.7, 0.7, 0.05, 36);
    const pedTop = new THREE.Mesh(pedTopGeo, bronzeMat);
    pedTop.position.y = -0.5;
    root.add(pedTop);

    const crestGroup = new THREE.Group();
    crestGroup.position.y = 0.32;
    crestGroup.name = 'spinTarget';

    const ringOuterGeo = new THREE.TorusGeometry(0.72, 0.025, 14, 56);
    const ringOuter = new THREE.Mesh(ringOuterGeo, bronzeMat);
    crestGroup.add(ringOuter);

    const ringInnerGeo = new THREE.TorusGeometry(0.56, 0.018, 12, 48);
    const ringInner = new THREE.Mesh(ringInnerGeo, deepOliveMat);
    ringInner.rotation.y = Math.PI / 3;
    crestGroup.add(ringInner);

    // Sculpted 3D InteractUp Peak Chevron
    const strutGeo = new THREE.BoxGeometry(0.11, 0.68, 0.11);
    const leftStrut = new THREE.Mesh(strutGeo, brickRedMat);
    leftStrut.position.set(-0.18, 0.02, 0);
    leftStrut.rotation.z = -0.48;
    crestGroup.add(leftStrut);

    const rightStrut = new THREE.Mesh(strutGeo, brickRedMat);
    rightStrut.position.set(0.18, 0.02, 0);
    rightStrut.rotation.z = 0.48;
    crestGroup.add(rightStrut);

    const coreGeo = new THREE.OctahedronGeometry(0.11, 0);
    const core = new THREE.Mesh(coreGeo, bronzeMat);
    core.position.set(0, -0.14, 0);
    crestGroup.add(core);

    root.add(crestGroup);
    disposables.push(pedGeo, pedTopGeo, ringOuterGeo, ringInnerGeo, strutGeo, coreGeo);
  }

  return root;
}

const FALLBACK_LABELS: Record<StudioArtifactVariant, { title: string; subtitle: string }> = {
  microphone: { title: 'Acoustic Studio Condenser', subtitle: 'Communication & Stage Fluency' },
  books: { title: 'Curated Library Stack', subtitle: 'Valuations · AI · Strategy' },
  workbench: { title: 'Builder Prototype Studio', subtitle: 'Blueprint Syndicate & Ventures' },
  globe: { title: 'Armillary Global Sphere', subtitle: 'InteractUp International' },
  campus: { title: 'Campus Pavilion Model', subtitle: '45+ Institutional Chapters' },
  exhibition: { title: 'ROOTS Exhibition Crest', subtitle: '13 Original Initiatives' },
};

export const StudioArtifact3D: React.FC<StudioArtifact3DProps> = ({
  variant,
  caption,
  className = '',
  heightClass = 'h-[300px] sm:h-[340px]',
}) => {
  const { experienceMode, reducedMotion } = useApp();
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (experienceMode === 'Lightweight') return;
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFailed(true);
      return;
    }

    const w = container.clientWidth || 420;
    const h = container.clientHeight || 320;
    renderer.setSize(w, h);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSoftwareGl ? 1 : 2));

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(36, w / h, 0.1, 40);
    camera.position.set(0, 0.45, 4.75);
    camera.lookAt(0, -0.05, 0);

    const hemi = new THREE.HemisphereLight('#FFFBF2', '#C9B99F', 1.35);
    scene.add(hemi);

    const key = new THREE.DirectionalLight('#FFEAD0', 2.0);
    key.position.set(4, 6, 5);
    scene.add(key);

    const fill = new THREE.DirectionalLight('#D8E0D4', 0.85);
    fill.position.set(-5, 3, -3);
    scene.add(fill);

    const disposables: Array<{ dispose: () => void }> = [];
    const maxAniso = Math.min(renderer.capabilities.getMaxAnisotropy(), 6);
    const artifact = buildArtifactGeometry(variant, maxAniso, disposables);
    scene.add(artifact);

    const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    };
    const onPointerLeave = () => {
      pointer.x = 0;
      pointer.y = 0;
    };
    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave, { passive: true });

    const onResize = () => {
      if (!container) return;
      const cw = container.clientWidth || 420;
      const ch = container.clientHeight || 320;
      camera.aspect = cw / ch;
      camera.updateProjectionMatrix();
      renderer.setSize(cw, ch);
    };
    window.addEventListener('resize', onResize);

    // Pause rendering whenever off-screen
    let inView = true;
    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();
    let elapsed = 0;
    const spinTarget = artifact.getObjectByName('spinTarget');

    const scheduleNext = () => {
      if (disposed) return;
      if (isSoftwareGl) {
        frameId = window.setTimeout(tick, 120);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.08);
      if (inView) {
        if (!reducedMotion) elapsed += delta;
        pointer.sx = THREE.MathUtils.damp(pointer.sx, pointer.x, 5, delta);
        pointer.sy = THREE.MathUtils.damp(pointer.sy, pointer.y, 5, delta);

        const idleRot = reducedMotion ? 0.25 : Math.sin(elapsed * 0.45) * 0.35 + elapsed * 0.18;
        artifact.rotation.y = idleRot + pointer.sx * 0.55;
        artifact.rotation.x = pointer.sy * 0.22;
        artifact.position.y = reducedMotion ? 0 : Math.sin(elapsed * 1.1) * 0.04;

        if (spinTarget && !reducedMotion) {
          spinTarget.rotation.y += delta * 0.22;
        }

        renderer.render(scene, camera);
      }
      scheduleNext();
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      observer.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', onResize);
      envTex.dispose();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, [variant, experienceMode, reducedMotion]);

  const fallback = FALLBACK_LABELS[variant];

  return (
    <div
      className={`relative overflow-hidden border border-[#191916]/12 bg-gradient-to-br from-[#FBF8F2] via-[#EFE6D6] to-[#E5D8C1] ${heightClass} ${className}`}
    >
      {experienceMode === 'Lightweight' || failed ? (
        <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
          <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-[#596344]/30 bg-[#F6F1E7] text-xs font-semibold tracking-[0.2em] text-[#343D2B] uppercase">
            3D
          </div>
          <p className="text-sm font-semibold text-[#191916]">{fallback.title}</p>
          <p className="mt-1 text-xs text-[#524C44]">{fallback.subtitle}</p>
        </div>
      ) : (
        <div ref={mountRef} className="h-full w-full cursor-grab active:cursor-grabbing" aria-hidden="true" />
      )}

      {caption && (
        <div className="pointer-events-none absolute right-4 bottom-3 left-4 flex items-center justify-between border-t border-[#191916]/10 pt-2 text-[10px] tracking-[0.16em] text-[#524C44] uppercase">
          <span>{caption}</span>
          <span className="text-[#596344]">Move cursor to inspect</span>
        </div>
      )}
    </div>
  );
};
