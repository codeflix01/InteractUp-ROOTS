import * as THREE from 'three';
import {
  createBookSpineTexture,
  createContactShadowTexture,
  createInteractUpFlagTexture,
  createKeyedCutoutTexture,
  createRootsCardTexture,
  createStoneTexture,
  createSunlitRootsGlobeTextures,
  createTravertineTexture,
} from './proceduralTextures';
import { MEDIA_ASSETS, ROOTS_DESTINATIONS } from '../../data/interactupData';

export interface StudentCutoutRef {
  group: THREE.Group;
  plane: THREE.Mesh;
  baseX: number;
  baseY: number;
  baseZ: number;
}

export interface DestinationNodeRef {
  id: string;
  group: THREE.Group;
  hitMesh: THREE.Mesh;
  faceMesh: THREE.Mesh;
  frameMesh: THREE.Mesh;
  restTex: THREE.CanvasTexture;
  hoverTex: THREE.CanvasTexture;
  baseX: number;
  baseY: number;
  baseZ: number;
}

export interface BuiltWorldRefs {
  portalGroup: THREE.Group;
  leftRibbon: THREE.Group;
  rightRibbon: THREE.Group;
  flagMesh: THREE.Mesh;
  campusBackdrop: THREE.Mesh;
  studentCutouts: StudentCutoutRef[];
  rootsGroup: THREE.Group;
  globeGroup: THREE.Group;
  orbitalRings: THREE.Mesh[];
  destinationNodes: DestinationNodeRef[];
  dustParticles: THREE.InstancedMesh;
  dustBasePositions: Float32Array;
  dustMat: THREE.MeshBasicMaterial;
  skyUniforms: {
    uZenith: { value: THREE.Color };
    uMid: { value: THREE.Color };
    uHorizon: { value: THREE.Color };
    uSunGlow: { value: THREE.Color };
  };
  hemiLight: THREE.HemisphereLight;
  sunLight: THREE.DirectionalLight;
  coolRimLight: THREE.DirectionalLight;
  portalInnerLight: THREE.PointLight;
  globeLight: THREE.PointLight;
  disposables: Array<{ dispose: () => void }>;
}

/**
 * Builds a curved ribbon strip geometry for floating photography ribbons.
 */
function createCurvedRibbonGeometry(
  radius: number,
  height: number,
  arcAngle: number,
  widthSegments = 36
): THREE.BufferGeometry {
  const geo = new THREE.CylinderGeometry(
    radius,
    radius,
    height,
    widthSegments,
    1,
    true,
    -arcAngle / 2,
    arcAngle
  );
  geo.scale(-1, 1, 1);
  return geo;
}

/**
 * Builds a subtly curved front-facing card plane with guaranteed upright, non-mirrored UVs.
 */
function createCurvedCardPlaneGeometry(
  width: number,
  height: number,
  curveDepth = 0.12
): THREE.BufferGeometry {
  const geo = new THREE.PlaneGeometry(width, height, 18, 2);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const halfW = width * 0.5;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const nx = x / halfW;
    // Gently curves back at the outer edges like a sculpted architectural tablet
    pos.setZ(i, -nx * nx * curveDepth);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds the continuous dual-environment InteractUp ROOTS 3D world:
 * - Zone A (Z = 0, Arrival): Monumental architectural stone & bronze circular portal in
 *   twilight charcoal/slate & sunset amber, ascending stone steps, grounded photographic
 *   university student cutouts (zero robotic primitives, zero unnatural bouncing),
 *   floating photographic ribbons, illuminated campus vista & flag.
 * - Zone B (Z = -24.5, Inside ROOTS): Rich sunlit Warm Ivory / Beige / Sand / Deep Olive
 *   architectural courtyard with honed travertine plaza, stepped plinth, Natural Earth 110m
 *   accurate sculptural globe, brushed bronze armillary rings, and 5 dark-olive curved 3D
 *   destination cards with crisp world-space typography and line icons.
 */
export function buildInteractUpWorld(
  scene: THREE.Scene,
  renderer: THREE.WebGLRenderer,
  isSoftwareGl: boolean
): BuiltWorldRefs {
  const disposables: Array<{ dispose: () => void }> = [];
  const maxAnisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
  const textureLoader = new THREE.TextureLoader();

  const loadPhotoTex = (url: string) => {
    const tex = textureLoader.load(url);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAnisotropy;
    disposables.push(tex);
    return tex;
  };

  // --- Dynamic Atmospheric Sky Dome Shader (Interpolates Twilight Slate -> Rich Warm Sandstone Daylight) ---
  const skyGeo = new THREE.SphereGeometry(115, 32, 24);
  const skyUniforms = {
    uZenith: { value: new THREE.Color('#0c141d') },
    uMid: { value: new THREE.Color('#1c3044') },
    uHorizon: { value: new THREE.Color('#5a463a') },
    uSunGlow: { value: new THREE.Color('#c47c45') },
  };
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      ...skyUniforms,
      uSunDir: { value: new THREE.Vector3(0.18, 0.24, -1).normalize() },
    },
    vertexShader: `
      varying vec3 vWorldDir;
      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(worldPos.xyz);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: `
      uniform vec3 uZenith;
      uniform vec3 uMid;
      uniform vec3 uHorizon;
      uniform vec3 uSunGlow;
      uniform vec3 uSunDir;
      varying vec3 vWorldDir;
      void main() {
        float h = clamp(vWorldDir.y, -0.2, 1.0);
        vec3 col = mix(uHorizon, uMid, smoothstep(-0.08, 0.30, h));
        col = mix(col, uZenith, smoothstep(0.24, 0.80, h));
        float sunAmt = max(dot(normalize(vWorldDir), uSunDir), 0.0);
        col += uSunGlow * pow(sunAmt, 8.0) * 0.34;
        col += vec3(0.95, 0.88, 0.76) * pow(sunAmt, 42.0) * 0.22;
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  scene.add(new THREE.Mesh(skyGeo, skyMat));
  disposables.push(skyGeo, skyMat);

  // --- Shared Calibrated PBR Materials (Richer Contrast & Lower Washout) ---
  const { map: stoneMap, bumpMap: stoneBump } = createStoneTexture(maxAnisotropy);
  const { map: travMap, bumpMap: travBump } = createTravertineTexture(maxAnisotropy);
  const shadowTex = createContactShadowTexture();
  disposables.push(stoneMap, stoneBump, travMap, travBump, shadowTex);

  const stoneMat = new THREE.MeshStandardMaterial({
    color: '#8c8071',
    map: stoneMap,
    bumpMap: stoneBump,
    bumpScale: 0.09,
    roughness: 0.86,
    metalness: 0.05,
  });

  const darkStoneMat = new THREE.MeshStandardMaterial({
    color: '#2e3740',
    map: stoneMap,
    bumpMap: stoneBump,
    bumpScale: 0.07,
    roughness: 0.82,
    metalness: 0.1,
  });

  const travertineIvoryMat = new THREE.MeshStandardMaterial({
    color: '#E6DAC6',
    map: travMap,
    bumpMap: travBump,
    bumpScale: 0.05,
    roughness: 0.82,
    metalness: 0.02,
  });

  const travertineBeigeMat = new THREE.MeshStandardMaterial({
    color: '#D5C5AA',
    map: travMap,
    bumpMap: travBump,
    bumpScale: 0.06,
    roughness: 0.84,
    metalness: 0.03,
  });

  const travertineSandMat = new THREE.MeshStandardMaterial({
    color: '#BEA989',
    map: travMap,
    bumpMap: travBump,
    bumpScale: 0.06,
    roughness: 0.84,
    metalness: 0.04,
  });

  const deepOliveMat = new THREE.MeshStandardMaterial({
    color: '#2F3827',
    roughness: 0.64,
    metalness: 0.12,
  });

  const warmCharcoalMat = new THREE.MeshStandardMaterial({
    color: '#23261F',
    roughness: 0.72,
    metalness: 0.1,
  });

  const oliveAccentMat = new THREE.MeshStandardMaterial({
    color: '#4F5A3C',
    roughness: 0.84,
    metalness: 0.04,
  });

  const bronzeMat = new THREE.MeshPhysicalMaterial({
    color: '#A88057',
    metalness: 0.82,
    roughness: 0.3,
    clearcoat: 0.28,
  });

  const darkSteelMat = new THREE.MeshStandardMaterial({
    color: '#27313B',
    metalness: 0.74,
    roughness: 0.36,
  });

  const amberEmitMat = new THREE.MeshStandardMaterial({
    color: '#F5C997',
    emissive: new THREE.Color('#C47C45'),
    emissiveIntensity: 1.75,
    roughness: 0.25,
    metalness: 0.08,
  });

  disposables.push(
    stoneMat,
    darkStoneMat,
    travertineIvoryMat,
    travertineBeigeMat,
    travertineSandMat,
    deepOliveMat,
    warmCharcoalMat,
    oliveAccentMat,
    bronzeMat,
    darkSteelMat,
    amberEmitMat
  );

  // --- Balanced Lighting Rig (Rich Contrast, Zero Overexposure) ---
  const hemiLight = new THREE.HemisphereLight('#627d96', '#2a221d', 1.05);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight('#f4c691', 2.15);
  sunLight.position.set(8, 12, -5);
  if (!isSoftwareGl) {
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024);
    sunLight.shadow.camera.near = 1;
    sunLight.shadow.camera.far = 48;
    sunLight.shadow.camera.left = -14;
    sunLight.shadow.camera.right = 14;
    sunLight.shadow.camera.top = 14;
    sunLight.shadow.camera.bottom = -14;
    sunLight.shadow.bias = -0.0005;
    sunLight.shadow.normalBias = 0.02;
  }
  scene.add(sunLight);

  const coolRimLight = new THREE.DirectionalLight('#6d8fad', 0.9);
  coolRimLight.position.set(-10, 6, 12);
  scene.add(coolRimLight);

  const portalInnerLight = new THREE.PointLight('#e59b5c', 15, 22, 1.5);
  portalInnerLight.position.set(1.2, 1.6, -2.8);
  scene.add(portalInnerLight);

  // Restrained warm key fill for the ROOTS globe (max ~7.5 instead of 22!)
  const globeLight = new THREE.PointLight('#f7e2c3', 5.5, 24, 1.4);
  globeLight.position.set(3.8, 3.8, -19.2);
  scene.add(globeLight);

  // =========================================================================
  // ZONE A: MONUMENTAL ARCHITECTURAL PORTAL (Environment A — Arrival ONLY)
  // =========================================================================
  const portalGroup = new THREE.Group();
  portalGroup.position.set(1.15, 0.35, 0);
  scene.add(portalGroup);

  const portalRadius = 4.05;
  const blockCount = 18;
  for (let i = 0; i < blockCount; i++) {
    const angle = (i / blockCount) * Math.PI * 2;
    const isBottomCutout = angle > Math.PI * 1.32 && angle < Math.PI * 1.68;
    if (isBottomCutout) continue;

    const blockDepth = 1.55 + (i % 3 === 0 ? 0.25 : 0);
    const blockHeight = 1.02 + (i % 2 === 0 ? 0.12 : -0.04);
    const blockGeo = new THREE.BoxGeometry(1.48, blockHeight, blockDepth);
    const mat = i % 4 === 0 ? darkStoneMat : stoneMat;
    const block = new THREE.Mesh(blockGeo, mat);
    block.position.set(Math.cos(angle) * portalRadius, Math.sin(angle) * portalRadius + 1.35, 0);
    block.rotation.z = angle + Math.PI / 2;
    block.castShadow = !isSoftwareGl;
    block.receiveShadow = !isSoftwareGl;
    portalGroup.add(block);
    disposables.push(blockGeo);
  }

  const innerBronzeRingGeo = new THREE.TorusGeometry(3.48, 0.14, 18, 64);
  const innerBronzeRing = new THREE.Mesh(innerBronzeRingGeo, bronzeMat);
  innerBronzeRing.position.set(0, 1.35, 0.35);
  portalGroup.add(innerBronzeRing);
  disposables.push(innerBronzeRingGeo);

  const outerSteelRimGeo = new THREE.TorusGeometry(4.52, 0.08, 12, 64);
  const outerSteelRim = new THREE.Mesh(outerSteelRimGeo, darkSteelMat);
  outerSteelRim.position.set(0, 1.35, -0.15);
  portalGroup.add(outerSteelRim);
  disposables.push(outerSteelRimGeo);

  const lightArc1Geo = new THREE.TorusGeometry(3.75, 0.065, 10, 32, Math.PI * 0.28);
  const lightArc1 = new THREE.Mesh(lightArc1Geo, amberEmitMat);
  lightArc1.position.set(0, 1.35, 0.68);
  lightArc1.rotation.z = Math.PI * 0.22;
  portalGroup.add(lightArc1);

  const lightArc2 = new THREE.Mesh(lightArc1Geo, amberEmitMat);
  lightArc2.position.set(0, 1.35, 0.68);
  lightArc2.rotation.z = Math.PI * 0.92;
  portalGroup.add(lightArc2);
  disposables.push(lightArc1Geo);

  // Restrained Olive Moss Accents on Upper Arch Crown
  const foliageGeo = new THREE.IcosahedronGeometry(0.3, 1);
  const foliageSpots: Array<[number, number, number, number]> = [
    [-2.5, 4.75, 0.35, 0.95],
    [-1.9, 5.2, 0.22, 0.8],
    [-3.1, 4.15, 0.15, 0.72],
    [2.65, 4.5, -0.15, 0.68],
  ];
  foliageSpots.forEach(([fx, fy, fz, fs]) => {
    const tuft = new THREE.Mesh(foliageGeo, oliveAccentMat);
    tuft.position.set(fx, fy, fz);
    tuft.scale.set(fs * 1.3, fs * 0.75, fs);
    portalGroup.add(tuft);
  });
  disposables.push(foliageGeo);

  // Stepped Stone Approach Stairs & Rock Outcrop Foundation
  const approachGroup = new THREE.Group();
  for (let s = 0; s < 9; s++) {
    const stepW = 5.4 - s * 0.18;
    const stepGeo = new THREE.BoxGeometry(stepW, 0.28, 1.15);
    const step = new THREE.Mesh(stepGeo, s % 2 === 0 ? stoneMat : darkStoneMat);
    step.position.set(-0.35 + s * 0.04, -2.55 + s * 0.13, 8.2 - s * 1.05);
    step.receiveShadow = !isSoftwareGl;
    approachGroup.add(step);
    disposables.push(stepGeo);
  }

  const cliffGeo = new THREE.DodecahedronGeometry(2.6, 1);
  const leftCliff = new THREE.Mesh(cliffGeo, darkStoneMat);
  leftCliff.position.set(-4.8, -2.9, 2.2);
  leftCliff.scale.set(1.4, 0.85, 1.8);
  approachGroup.add(leftCliff);

  const rightCliff = new THREE.Mesh(cliffGeo, darkStoneMat);
  rightCliff.position.set(4.5, -2.7, 1.5);
  rightCliff.scale.set(1.5, 0.9, 1.6);
  approachGroup.add(rightCliff);
  disposables.push(cliffGeo);

  portalGroup.add(approachGroup);

  // Grounded Photographic University Student Cutouts (Controlled Depth Parallax, ZERO artificial bouncing)
  const studentCutouts: StudentCutoutRef[] = [];
  const walkerSpecs: Array<{
    url: string;
    x: number;
    y: number;
    z: number;
    height: number;
    rotY: number;
  }> = [
    {
      url: MEDIA_ASSETS.studentWalker2,
      x: -2.25,
      y: -2.38,
      z: 7.15,
      height: 2.34,
      rotY: 0.12,
    },
    {
      url: MEDIA_ASSETS.studentWalker1,
      x: -0.94,
      y: -2.08,
      z: 5.05,
      height: 2.08,
      rotY: 0.07,
    },
    {
      url: MEDIA_ASSETS.studentWalker3,
      x: 0.44,
      y: -1.8,
      z: 2.95,
      height: 1.88,
      rotY: -0.05,
    },
  ];

  const footShadowGeo = new THREE.PlaneGeometry(1.22, 0.68);
  disposables.push(footShadowGeo);

  walkerSpecs.forEach((spec) => {
    const cutoutGroup = new THREE.Group();
    cutoutGroup.position.set(spec.x, spec.y, spec.z);
    cutoutGroup.rotation.y = spec.rotY;

    const cutoutTex = createKeyedCutoutTexture(spec.url, maxAnisotropy);
    disposables.push(cutoutTex);

    const width = spec.height * 0.75;
    const planeGeo = new THREE.PlaneGeometry(width, spec.height);
    const planeMat = new THREE.MeshBasicMaterial({
      map: cutoutTex,
      transparent: true,
      alphaTest: 0.14,
      side: THREE.DoubleSide,
    });
    const plane = new THREE.Mesh(planeGeo, planeMat);
    plane.position.set(0, spec.height * 0.48, 0);
    cutoutGroup.add(plane);

    // Stronger grounded contact shadow directly beneath shoes on stair tread
    const footShadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.78,
    });
    const footShadow = new THREE.Mesh(footShadowGeo, footShadowMat);
    footShadow.rotation.x = -Math.PI / 2;
    footShadow.position.set(0, 0.025, 0.08);
    cutoutGroup.add(footShadow);

    portalGroup.add(cutoutGroup);
    disposables.push(planeGeo, planeMat, footShadowMat);

    studentCutouts.push({
      group: cutoutGroup,
      plane,
      baseX: spec.x,
      baseY: spec.y,
      baseZ: spec.z,
    });
  });

  // Sunlit Contemporary Campus Vista Inside the Portal Arch
  const campusTex = loadPhotoTex(MEDIA_ASSETS.portalCampus);
  const campusBackdropGeo = new THREE.CircleGeometry(3.42, 48);
  const campusBackdropMat = new THREE.MeshBasicMaterial({
    map: campusTex,
    transparent: true,
    opacity: 0.96,
    side: THREE.DoubleSide,
  });
  const campusBackdrop = new THREE.Mesh(campusBackdropGeo, campusBackdropMat);
  campusBackdrop.position.set(0, 1.35, -1.15);
  portalGroup.add(campusBackdrop);
  disposables.push(campusBackdropGeo, campusBackdropMat);

  // Fluttering InteractUp Flag right beyond the arch (with real official logo)
  const flagTex = createInteractUpFlagTexture(maxAnisotropy, MEDIA_ASSETS.officialLogoLight);
  disposables.push(flagTex);

  const poleGeo = new THREE.CylinderGeometry(0.035, 0.045, 3.1, 10);
  const pole = new THREE.Mesh(poleGeo, bronzeMat);
  pole.position.set(1.25, 0.05, -0.65);
  portalGroup.add(pole);
  disposables.push(poleGeo);

  const flagGeo = new THREE.PlaneGeometry(1.15, 0.76, 12, 4);
  const flagMat = new THREE.MeshStandardMaterial({
    map: flagTex,
    roughness: 0.62,
    metalness: 0.06,
    side: THREE.DoubleSide,
  });
  const flagMesh = new THREE.Mesh(flagGeo, flagMat);
  flagMesh.position.set(1.82, 1.12, -0.65);
  portalGroup.add(flagMesh);
  disposables.push(flagGeo, flagMat);

  // Curved 3D Floating Photographic Ribbons Arcing Through Space
  const photoTextures = [
    loadPhotoTex(MEDIA_ASSETS.speakingStage),
    loadPhotoTex(MEDIA_ASSETS.buildersWorkshop),
    loadPhotoTex(MEDIA_ASSETS.debateForum),
    loadPhotoTex(MEDIA_ASSETS.mentorshipLounge),
  ];

  const leftRibbon = new THREE.Group();
  leftRibbon.position.set(-1.35, 0.72, 1.55);
  const leftGeo = createCurvedRibbonGeometry(4.35, 1.02, 0.78);
  const leftMat = new THREE.MeshStandardMaterial({
    map: photoTextures[0],
    roughness: 0.34,
    metalness: 0.08,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.94,
  });
  const leftRibbonMesh = new THREE.Mesh(leftGeo, leftMat);
  leftRibbonMesh.rotation.y = Math.PI * 0.74;
  leftRibbonMesh.rotation.z = -0.08;
  leftRibbon.add(leftRibbonMesh);

  const railGeo = new THREE.TorusGeometry(4.35, 0.018, 8, 36, 0.78);
  const railTop = new THREE.Mesh(railGeo, bronzeMat);
  railTop.rotation.x = Math.PI / 2;
  railTop.rotation.z = -Math.PI * 0.24 - 0.39;
  railTop.position.y = 0.52;
  leftRibbon.add(railTop);

  const leftGeo2 = createCurvedRibbonGeometry(4.36, 1.02, 0.48);
  const leftMat2 = new THREE.MeshStandardMaterial({
    map: photoTextures[2],
    roughness: 0.36,
    metalness: 0.08,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.88,
  });
  const leftRibbonMesh2 = new THREE.Mesh(leftGeo2, leftMat2);
  leftRibbonMesh2.rotation.y = Math.PI * 0.96;
  leftRibbonMesh2.rotation.z = -0.08;
  leftRibbon.add(leftRibbonMesh2);
  portalGroup.add(leftRibbon);
  disposables.push(leftGeo, leftMat, leftGeo2, leftMat2, railGeo);

  const rightRibbon = new THREE.Group();
  rightRibbon.position.set(1.25, 1.18, 1.45);
  const rightGeo = createCurvedRibbonGeometry(4.25, 0.94, 0.72);
  const rightMat = new THREE.MeshStandardMaterial({
    map: photoTextures[1],
    roughness: 0.34,
    metalness: 0.08,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.94,
  });
  const rightRibbonMesh = new THREE.Mesh(rightGeo, rightMat);
  rightRibbonMesh.rotation.y = -Math.PI * 0.68;
  rightRibbonMesh.rotation.z = 0.09;
  rightRibbon.add(rightRibbonMesh);

  const rightGeo2 = createCurvedRibbonGeometry(4.26, 0.94, 0.45);
  const rightMat2 = new THREE.MeshStandardMaterial({
    map: photoTextures[3],
    roughness: 0.36,
    metalness: 0.08,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.88,
  });
  const rightRibbonMesh2 = new THREE.Mesh(rightGeo2, rightMat2);
  rightRibbonMesh2.rotation.y = -Math.PI * 0.9;
  rightRibbonMesh2.rotation.z = 0.09;
  rightRibbon.add(rightRibbonMesh2);
  portalGroup.add(rightRibbon);
  disposables.push(rightGeo, rightMat, rightGeo2, rightMat2);

  // =========================================================================
  // ZONE B: SUNLIT ROOTS ARCHITECTURAL COURTYARD (Environment B — Warm Beige/Olive)
  // =========================================================================
  const rootsGroup = new THREE.Group();
  rootsGroup.position.set(1.55, -0.35, -24.5);
  scene.add(rootsGroup);

  // 1. Honed Limestone Courtyard Floor with Concentric Bronze Inlays
  const plazaGeo = new THREE.CylinderGeometry(24, 26, 0.6, 56);
  const plaza = new THREE.Mesh(plazaGeo, travertineIvoryMat);
  plaza.position.set(0, -3.15, 0);
  plaza.receiveShadow = !isSoftwareGl;
  rootsGroup.add(plaza);
  disposables.push(plazaGeo);

  [5.4, 8.2, 11.4].forEach((r) => {
    const inlayGeo = new THREE.TorusGeometry(r, 0.025, 8, 72);
    const inlay = new THREE.Mesh(inlayGeo, bronzeMat);
    inlay.rotation.x = Math.PI / 2;
    inlay.position.set(0, -2.84, 0);
    rootsGroup.add(inlay);
    disposables.push(inlayGeo);
  });

  // Stronger Contact Shadow beneath Plinth for Architectural Weight
  const shadowPlaneGeo = new THREE.PlaneGeometry(11.4, 11.4);
  const shadowPlaneMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    depthWrite: false,
    opacity: 0.56,
  });
  const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.set(0, -2.83, 0);
  rootsGroup.add(shadowPlane);
  disposables.push(shadowPlaneGeo, shadowPlaneMat);

  // 2. Stepped Warm Travertine & Deep Olive Plinth with Brushed Bronze Trim
  const plinthTiers = [
    { rTop: 4.15, rBot: 4.45, h: 0.42, y: -2.62, mat: travertineBeigeMat },
    { rTop: 3.4, rBot: 3.6, h: 0.36, y: -2.22, mat: travertineSandMat },
    { rTop: 2.65, rBot: 2.82, h: 0.34, y: -1.86, mat: deepOliveMat },
  ];
  plinthTiers.forEach((tier) => {
    const geo = new THREE.CylinderGeometry(tier.rTop, tier.rBot, tier.h, 52);
    const mesh = new THREE.Mesh(geo, tier.mat);
    mesh.position.set(0, tier.y, 0);
    mesh.receiveShadow = !isSoftwareGl;
    mesh.castShadow = !isSoftwareGl;
    rootsGroup.add(mesh);
    disposables.push(geo);

    const ringGeo = new THREE.TorusGeometry(tier.rTop + 0.015, 0.024, 8, 64);
    const ring = new THREE.Mesh(ringGeo, bronzeMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, tier.y + tier.h / 2 - 0.02, 0);
    rootsGroup.add(ring);
    disposables.push(ringGeo);
  });

  // 3. Central Sculpted Architectural ROOTS Globe (Natural Earth 110m Accurate Continents)
  const globeGroup = new THREE.Group();
  globeGroup.position.set(0, 0.85, 0);
  rootsGroup.add(globeGroup);

  const { map: globeMap, roughnessMap: globeRough, bumpMap: globeBump } =
    createSunlitRootsGlobeTextures(maxAnisotropy);
  disposables.push(globeMap, globeRough, globeBump);

  const globeGeo = new THREE.SphereGeometry(2.05, 56, 40);
  const globeMat = new THREE.MeshPhysicalMaterial({
    map: globeMap,
    roughnessMap: globeRough,
    bumpMap: globeBump,
    bumpScale: 0.06,
    roughness: 0.56,
    metalness: 0.08,
    clearcoat: 0.24,
    clearcoatRoughness: 0.36,
  });
  const globeMesh = new THREE.Mesh(globeGeo, globeMat);
  // Orient India & Eurasia naturally toward the viewer on entry
  globeMesh.rotation.y = -Math.PI * 0.92;
  globeMesh.castShadow = !isSoftwareGl;
  globeGroup.add(globeMesh);
  disposables.push(globeGeo, globeMat);

  // Sculpted Brushed Bronze Meridian & Armillary Rings (kept cleanly inside card orbit)
  const orbitalRings: THREE.Mesh[] = [];
  const ringConfigs: Array<[number, number, number, number]> = [
    [2.32, 0.024, 0.36, 0.22],
    [2.58, 0.018, -0.3, 0.52],
    [2.84, 0.014, 0.16, -0.44],
  ];
  ringConfigs.forEach(([r, tube, rx, rz]) => {
    const rGeo = new THREE.TorusGeometry(r, tube, 14, 84);
    const rMesh = new THREE.Mesh(rGeo, bronzeMat);
    rMesh.rotation.set(rx, 0, rz);
    globeGroup.add(rMesh);
    orbitalRings.push(rMesh);
    disposables.push(rGeo);
  });

  // 4. Five Dark-Olive Curved Architectural Floating Cards with Crisp World-Space Text & Icons
  // Positioned cleanly outside the armillary rings with matching curved thin bronze rim
  // (zero flat BoxGeometry intersections, zero clipped card typography).
  const destinationNodes: DestinationNodeRef[] = [];

  const cardPlacements: Record<string, { x: number; y: number; z: number; rotY: number; rotX: number }> = {
    learn: { x: -1.88, y: 1.96, z: 2.05, rotY: 0.22, rotX: 0.05 },
    lead: { x: 2.08, y: 1.76, z: 1.88, rotY: -0.24, rotX: 0.05 },
    build: { x: -2.72, y: 0.04, z: 2.38, rotY: 0.28, rotX: 0.0 },
    collaborate: { x: 2.78, y: -0.14, z: 2.22, rotY: -0.28, rotX: 0.0 },
    'create-impact': { x: -0.04, y: -1.72, z: 2.74, rotY: 0.02, rotX: -0.07 },
  };

  const panelW = 2.22;
  const panelH = 1.2;
  const cardCurve = 0.095;
  const faceGeo = createCurvedCardPlaneGeometry(panelW, panelH, cardCurve);
  // Curved thin bronze rim & charcoal back share identical curvature and sit strictly behind faceGeo
  const rimGeo = createCurvedCardPlaneGeometry(panelW + 0.04, panelH + 0.04, cardCurve);
  const backGeo = createCurvedCardPlaneGeometry(panelW + 0.04, panelH + 0.04, cardCurve);
  const hitGeo = new THREE.BoxGeometry(panelW + 0.28, panelH + 0.28, 0.45);
  disposables.push(faceGeo, rimGeo, backGeo, hitGeo);

  ROOTS_DESTINATIONS.forEach((dest) => {
    const place = cardPlacements[dest.id] || { x: 0, y: 0, z: 2.6, rotY: 0, rotX: 0 };
    const nodeGroup = new THREE.Group();
    nodeGroup.position.set(place.x, place.y, place.z);
    nodeGroup.rotation.set(place.rotX, place.rotY, 0);

    const restTex = createRootsCardTexture(dest, false, maxAnisotropy);
    const hoverTex = createRootsCardTexture(dest, true, maxAnisotropy);

    // Rich Dark-Olive Front Surface carrying crisp world-space title, subtitle, icon, and arrow
    const faceMat = new THREE.MeshStandardMaterial({
      map: restTex,
      emissive: new THREE.Color('#ffffff'),
      emissiveMap: restTex,
      emissiveIntensity: 0.28, // Keeps ivory typography effortlessly crisp without neon glow
      roughness: 0.65,
      metalness: 0.06,
    });
    const faceMesh = new THREE.Mesh(faceGeo, faceMat);
    faceMesh.position.z = 0.024;
    nodeGroup.add(faceMesh);

    // Thin curved bronze perimeter rim strictly behind faceMesh (never intersects curved face)
    const frameMat = bronzeMat.clone();
    const frameMesh = new THREE.Mesh(rimGeo, frameMat);
    frameMesh.position.z = 0.008;
    nodeGroup.add(frameMesh);

    // Deep Warm Charcoal Architectural Backing Shell
    const backMesh = new THREE.Mesh(backGeo, warmCharcoalMat);
    backMesh.position.z = -0.012;
    backMesh.rotation.y = Math.PI;
    nodeGroup.add(backMesh);

    // Generous Raycast Hit Proxy
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });
    const hitMesh = new THREE.Mesh(hitGeo, hitMat);
    hitMesh.userData.destinationId = dest.id;
    hitMesh.layers.enable(1);
    nodeGroup.add(hitMesh);

    globeGroup.add(nodeGroup);

    destinationNodes.push({
      id: dest.id,
      group: nodeGroup,
      hitMesh,
      faceMesh,
      frameMesh,
      restTex,
      hoverTex,
      baseX: place.x,
      baseY: place.y,
      baseZ: place.z,
    });
    disposables.push(restTex, hoverTex, faceMat, frameMat, hitMat);
  });

  // 5. Sunlit Travertine Colonnade Pillars Framing the Architectural Courtyard
  const colGeo = new THREE.CylinderGeometry(0.32, 0.38, 8.2, 20);
  const capGeo = new THREE.BoxGeometry(1.18, 0.34, 1.18);
  const baseGeo = new THREE.BoxGeometry(1.06, 0.42, 1.06);
  const colPositions: Array<[number, number]> = [
    [-8.8, -5.6],
    [-6.0, -8.2],
    [7.4, -6.4],
    [9.8, -3.6],
  ];
  colPositions.forEach(([cx, cz]) => {
    const col = new THREE.Mesh(colGeo, travertineBeigeMat);
    col.position.set(cx, 1.2, cz);
    col.castShadow = !isSoftwareGl;
    rootsGroup.add(col);

    const cap = new THREE.Mesh(capGeo, travertineIvoryMat);
    cap.position.set(cx, 5.38, cz);
    rootsGroup.add(cap);

    const base = new THREE.Mesh(baseGeo, travertineSandMat);
    base.position.set(cx, -2.65, cz);
    rootsGroup.add(base);
  });
  disposables.push(colGeo, capGeo, baseGeo);

  // 6. Foreground Travertine Bench with Cloth-Bound Books & Bronze Lamp (positioned cleanly right-bottom)
  const booksGroup = new THREE.Group();
  booksGroup.position.set(4.5, -2.35, 3.85);
  booksGroup.rotation.y = -0.45;

  const benchGeo = new THREE.BoxGeometry(2.9, 0.24, 1.45);
  const bench = new THREE.Mesh(benchGeo, travertineSandMat);
  bench.position.set(0.38, -0.14, 0);
  booksGroup.add(bench);
  disposables.push(benchGeo);

  const bookTitles = [
    { title: 'Social Impact', color: '#654735', w: 1.5, h: 0.24, d: 1.05 },
    { title: 'Communication', color: '#343D2B', w: 1.44, h: 0.24, d: 1.0 },
    { title: 'Innovation', color: '#596344', w: 1.38, h: 0.23, d: 0.96 },
    { title: 'Leadership', color: '#A34432', w: 1.32, h: 0.23, d: 0.92 },
  ];
  let stackY = 0;
  bookTitles.forEach((b, idx) => {
    const spineTex = createBookSpineTexture(b.title, b.color, maxAnisotropy);
    disposables.push(spineTex);
    const coverMat = new THREE.MeshStandardMaterial({ color: b.color, roughness: 0.82 });
    const spineMat = new THREE.MeshStandardMaterial({ map: spineTex, roughness: 0.72 });
    const pageMat = new THREE.MeshStandardMaterial({ color: '#F6F1E7', roughness: 0.92 });
    const bGeo = new THREE.BoxGeometry(b.w, b.h, b.d);
    const bMesh = new THREE.Mesh(bGeo, [pageMat, pageMat, coverMat, coverMat, spineMat, coverMat]);
    bMesh.position.set(idx % 2 === 0 ? -0.04 : 0.05, stackY + b.h / 2, 0);
    bMesh.rotation.y = (idx - 1.5) * 0.05;
    booksGroup.add(bMesh);
    stackY += b.h + 0.005;
    disposables.push(bGeo, coverMat, spineMat, pageMat);
  });

  const lampBaseGeo = new THREE.CylinderGeometry(0.24, 0.28, 0.08, 24);
  const lampBase = new THREE.Mesh(lampBaseGeo, deepOliveMat);
  lampBase.position.set(1.12, 0.04, -0.05);
  booksGroup.add(lampBase);

  const lampStemGeo = new THREE.CylinderGeometry(0.032, 0.038, 0.56, 14);
  const lampStem = new THREE.Mesh(lampStemGeo, bronzeMat);
  lampStem.position.set(1.12, 0.34, -0.05);
  booksGroup.add(lampStem);

  const lampShadeGeo = new THREE.ConeGeometry(0.26, 0.22, 24, 1, true);
  const lampShade = new THREE.Mesh(lampShadeGeo, bronzeMat);
  lampShade.position.set(1.12, 0.64, -0.05);
  booksGroup.add(lampShade);
  disposables.push(lampBaseGeo, lampStemGeo, lampShadeGeo);

  rootsGroup.add(booksGroup);

  // Subtle Atmospheric Dust Motes
  const particleCount = 84;
  const pGeo = new THREE.OctahedronGeometry(0.025, 0);
  const dustMat = new THREE.MeshBasicMaterial({
    color: '#e9cfa5',
    transparent: true,
    opacity: 0.38,
  });
  const dustParticles = new THREE.InstancedMesh(pGeo, dustMat, particleCount);
  dustParticles.frustumCulled = false;

  const dustBasePositions = new Float32Array(particleCount * 3);
  const dummy = new THREE.Object3D();
  let pSeed = 9001;
  const pRand = () => {
    pSeed = (pSeed * 16807) % 2147483647;
    return (pSeed - 1) / 2147483646;
  };
  for (let i = 0; i < particleCount; i++) {
    const px = (pRand() - 0.5) * 20;
    const py = -1.5 + pRand() * 9.5;
    const pz = 11 - pRand() * 40;
    dustBasePositions[i * 3] = px;
    dustBasePositions[i * 3 + 1] = py;
    dustBasePositions[i * 3 + 2] = pz;
    dummy.position.set(px, py, pz);
    dummy.scale.setScalar(0.5 + pRand() * 0.9);
    dummy.updateMatrix();
    dustParticles.setMatrixAt(i, dummy.matrix);
  }
  dustParticles.instanceMatrix.needsUpdate = true;
  scene.add(dustParticles);
  disposables.push(pGeo, dustMat);

  return {
    portalGroup,
    leftRibbon,
    rightRibbon,
    flagMesh,
    campusBackdrop,
    studentCutouts,
    rootsGroup,
    globeGroup,
    orbitalRings,
    destinationNodes,
    dustParticles,
    dustBasePositions,
    dustMat,
    skyUniforms,
    hemiLight,
    sunLight,
    coolRimLight,
    portalInnerLight,
    globeLight,
    disposables,
  };
}
