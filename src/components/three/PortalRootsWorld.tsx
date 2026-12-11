import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { buildInteractUpWorld, BuiltWorldRefs } from './sceneBuilders';
import { ExperienceMode, MEDIA_ASSETS } from '../../data/interactupData';

interface PortalRootsWorldProps {
  /** Normalized scroll progress from 0 (Arrival at Portal) to 1 (Inside ROOTS Courtyard) */
  scrollProgressRef: React.MutableRefObject<number>;
  /** Reactive scroll percentage so Lightweight fallback updates cleanly on scroll */
  scrollPct: number;
  experienceMode: ExperienceMode;
  reducedMotion: boolean;
  hoveredDestinationId: string | null;
  onHoverDestination: (id: string | null) => void;
  onSelectDestination: (id: string) => void;
  onPortalBlend?: (blend: number) => void;
}

// Pre-allocated math & color helpers (zero GC inside animation loop)
const _camTargetPos = new THREE.Vector3();
const _lookTarget = new THREE.Vector3();
const _currentLook = new THREE.Vector3(1.15, 1.35, 0);
const _dummyObj = new THREE.Object3D();
const _mouseNdc = new THREE.Vector2();

// Environment A (Arrival Twilight) vs Environment B (Rich Sunlit Sandstone / Warm Ivory ROOTS)
const _colArrivalBg = new THREE.Color('#101820');
const _colRootsBg = new THREE.Color('#E8DDCB');

const _colArrivalFog = new THREE.Color('#152230');
const _colRootsFog = new THREE.Color('#E5D8C3');

const _colArrivalZenith = new THREE.Color('#0c141d');
const _colRootsZenith = new THREE.Color('#CBBBA2');

const _colArrivalMid = new THREE.Color('#1c3044');
const _colRootsMid = new THREE.Color('#E2D4BE');

const _colArrivalHorizon = new THREE.Color('#5a463a');
const _colRootsHorizon = new THREE.Color('#EFE5D4');

const _colArrivalSunGlow = new THREE.Color('#c47c45');
const _colRootsSunGlow = new THREE.Color('#D4AA7D');

const _colArrivalHemiSky = new THREE.Color('#627d96');
const _colRootsHemiSky = new THREE.Color('#F8EFE1');

const _colArrivalHemiGround = new THREE.Color('#2a221d');
const _colRootsHemiGround = new THREE.Color('#9E8A6E');

const _colArrivalRim = new THREE.Color('#6d8fad');
const _colRootsRim = new THREE.Color('#DFCFB7');

const _colArrivalDust = new THREE.Color('#e9cfa5');
const _colRootsDust = new THREE.Color('#7B6A52');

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

export const PortalRootsWorld: React.FC<PortalRootsWorldProps> = ({
  scrollProgressRef,
  scrollPct,
  experienceMode,
  reducedMotion,
  hoveredDestinationId,
  onHoverDestination,
  onSelectDestination,
  onPortalBlend,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const hoveredRef = useRef<string | null>(hoveredDestinationId);
  const onHoverRef = useRef(onHoverDestination);
  const onSelectRef = useRef(onSelectDestination);
  const onBlendRef = useRef(onPortalBlend);
  const modeRef = useRef(experienceMode);
  const reducedRef = useRef(reducedMotion);

  hoveredRef.current = hoveredDestinationId;
  onHoverRef.current = onHoverDestination;
  onSelectRef.current = onSelectDestination;
  onBlendRef.current = onPortalBlend;
  modeRef.current = experienceMode;
  reducedRef.current = reducedMotion;

  useEffect(() => {
    if (experienceMode === 'Lightweight') return;
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl && experienceMode === 'Cinematic',
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    const dprCap = isSoftwareGl ? 1 : experienceMode === 'Cinematic' ? 2 : 1.35;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap));
    renderer.shadowMap.enabled = !isSoftwareGl && experienceMode === 'Cinematic';
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const bgColor = _colArrivalBg.clone();
    scene.background = bgColor;
    const fog = new THREE.FogExp2('#152230', 0.02);
    scene.fog = fog;

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    scene.environmentIntensity = 0.52; // Controlled IBL so dark olive cards stay genuinely deep
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 185);
    camera.position.set(-0.35, 1.35, 13.4);
    camera.lookAt(1.15, 1.35, 0);

    const world: BuiltWorldRefs = buildInteractUpWorld(scene, renderer, isSoftwareGl);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    const hitTargets = world.destinationNodes.map((n) => n.hitMesh);

    const pointer = { x: 0, y: 0, smoothX: 0, smoothY: 0 };
    let lastRaycastTime = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointer.x = nx;
      pointer.y = ny;

      const now = performance.now();
      if (scrollProgressRef.current > 0.6 && now - lastRaycastTime > 45) {
        lastRaycastTime = now;
        _mouseNdc.set(nx, ny);
        raycaster.setFromCamera(_mouseNdc, camera);
        const hits = raycaster.intersectObjects(hitTargets, false);
        if (hits.length > 0) {
          const destId = hits[0].object.userData.destinationId as string;
          renderer.domElement.style.cursor = 'pointer';
          if (hoveredRef.current !== destId) onHoverRef.current(destId);
        } else {
          renderer.domElement.style.cursor = 'default';
          if (hoveredRef.current !== null) onHoverRef.current(null);
        }
      }
    };

    const handleClick = (e: MouseEvent) => {
      if (scrollProgressRef.current <= 0.6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      _mouseNdc.set(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1
      );
      raycaster.setFromCamera(_mouseNdc, camera);
      const hits = raycaster.intersectObjects(hitTargets, false);
      if (hits.length > 0) {
        const destId = hits[0].object.userData.destinationId as string;
        onSelectRef.current(destId);
      }
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    renderer.domElement.addEventListener('click', handleClick);
    window.addEventListener('resize', handleResize);
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    let frameId = 0;
    let disposed = false;
    let smoothProgress = scrollProgressRef.current;
    const clock = new THREE.Clock();
    let elapsed = 0;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 85);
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
          frameId = window.setTimeout(poll, 8);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 8);
    };

    const tick = () => {
      if (disposed) return;

      const delta = Math.min(clock.getDelta(), 0.08);
      if (!reducedRef.current) {
        elapsed += delta;
      }

      const targetProgress = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);
      smoothProgress = reducedRef.current
        ? targetProgress
        : THREE.MathUtils.damp(smoothProgress, targetProgress, 5.5, delta);

      pointer.smoothX = THREE.MathUtils.damp(pointer.smoothX, pointer.x, 4.0, delta);
      pointer.smoothY = THREE.MathUtils.damp(pointer.smoothY, pointer.y, 4.0, delta);

      const parallaxScale = reducedRef.current ? 0 : modeRef.current === 'Cinematic' ? 1 : 0.5;
      const px = pointer.smoothX * 0.48 * parallaxScale;
      const py = pointer.smoothY * 0.24 * parallaxScale;

      // ---------------------------------------------------------------------
      // SEAMLESS ENVIRONMENT TRANSITION: Arrival Twilight (0) -> Rich Warm ROOTS Daylight (1)
      // Carefully calibrated contrast so nothing washes out.
      // ---------------------------------------------------------------------
      const portalBlend = THREE.MathUtils.smoothstep(smoothProgress, 0.36, 0.66);
      if (onBlendRef.current) {
        onBlendRef.current(portalBlend);
      }

      bgColor.copy(_colArrivalBg).lerp(_colRootsBg, portalBlend);
      fog.color.copy(_colArrivalFog).lerp(_colRootsFog, portalBlend);
      fog.density = THREE.MathUtils.lerp(0.021, 0.009, portalBlend);

      world.skyUniforms.uZenith.value.copy(_colArrivalZenith).lerp(_colRootsZenith, portalBlend);
      world.skyUniforms.uMid.value.copy(_colArrivalMid).lerp(_colRootsMid, portalBlend);
      world.skyUniforms.uHorizon.value.copy(_colArrivalHorizon).lerp(_colRootsHorizon, portalBlend);
      world.skyUniforms.uSunGlow.value.copy(_colArrivalSunGlow).lerp(_colRootsSunGlow, portalBlend);

      world.hemiLight.color.copy(_colArrivalHemiSky).lerp(_colRootsHemiSky, portalBlend);
      world.hemiLight.groundColor.copy(_colArrivalHemiGround).lerp(_colRootsHemiGround, portalBlend);
      world.hemiLight.intensity = THREE.MathUtils.lerp(1.05, 0.94, portalBlend);

      world.sunLight.intensity = THREE.MathUtils.lerp(2.15, 1.62, portalBlend);
      world.coolRimLight.color.copy(_colArrivalRim).lerp(_colRootsRim, portalBlend);
      world.coolRimLight.intensity = THREE.MathUtils.lerp(0.9, 0.58, portalBlend);

      world.dustMat.color.copy(_colArrivalDust).lerp(_colRootsDust, portalBlend);
      world.dustMat.opacity = THREE.MathUtils.lerp(0.38, 0.2, portalBlend);

      renderer.toneMappingExposure = THREE.MathUtils.lerp(1.06, 0.95, portalBlend);
      scene.environmentIntensity = THREE.MathUtils.lerp(0.55, 0.44, portalBlend);

      // ---------------------------------------------------------------------
      // 5-STAGE CAMERA CHOREOGRAPHY WITH NON-OVERLAPPING RESPONSIVE FRAMING
      // Desktop >=1024px: Left 38% open for editorial copy; Right 62% frames globe + 5 dark cards
      // ---------------------------------------------------------------------
      const vw = container.clientWidth || window.innerWidth;
      const isMobile = vw < 768;
      const isTablet = vw >= 768 && vw < 1024;

      const stage5CamX = isMobile ? 1.55 : isTablet ? -0.9 : -2.25;
      const stage5CamY = isMobile ? 0.85 : 0.72;
      const stage5CamZ = isMobile ? -10.5 : isTablet ? -11.4 : -12.3;
      const stage5LookX = isMobile ? 1.55 : isTablet ? -0.45 : -1.45;
      const stage5LookY = isMobile ? -0.35 : 0.52;

      if (smoothProgress < 0.45) {
        const t = smoothProgress / 0.45;
        const ease = t * t * (3 - 2 * t);
        _camTargetPos.set(
          THREE.MathUtils.lerp(isMobile ? 0.85 : -0.35, 1.05, ease) + px,
          THREE.MathUtils.lerp(1.35, 1.55, ease) + py,
          THREE.MathUtils.lerp(isMobile ? 15.2 : 13.4, 3.2, ease)
        );
        _lookTarget.set(
          THREE.MathUtils.lerp(isMobile ? 1.05 : 1.15, 1.15, ease),
          THREE.MathUtils.lerp(1.3, 1.55, ease),
          THREE.MathUtils.lerp(0, -8, ease)
        );
      } else if (smoothProgress < 0.72) {
        const t = (smoothProgress - 0.45) / 0.27;
        const ease = t * t * (3 - 2 * t);
        _camTargetPos.set(
          THREE.MathUtils.lerp(1.05, stage5CamX * 0.75, ease) + px * 0.45,
          THREE.MathUtils.lerp(1.55, 1.05, ease) + py * 0.35,
          THREE.MathUtils.lerp(3.2, stage5CamZ + 1.2, ease)
        );
        _lookTarget.set(
          THREE.MathUtils.lerp(1.15, stage5LookX * 0.8, ease),
          THREE.MathUtils.lerp(1.55, 0.62, ease),
          THREE.MathUtils.lerp(-8, -24.5, ease)
        );
      } else {
        const t = (smoothProgress - 0.72) / 0.28;
        const ease = t * t * (3 - 2 * t);
        _camTargetPos.set(
          THREE.MathUtils.lerp(stage5CamX * 0.75, stage5CamX, ease) + px * 0.55,
          THREE.MathUtils.lerp(1.05, stage5CamY, ease) + py * 0.35,
          THREE.MathUtils.lerp(stage5CamZ + 1.2, stage5CamZ, ease)
        );
        _lookTarget.set(
          THREE.MathUtils.lerp(stage5LookX * 0.8, stage5LookX, ease),
          THREE.MathUtils.lerp(0.62, stage5LookY, ease),
          -24.5
        );
      }

      camera.position.copy(_camTargetPos);
      _currentLook.lerp(_lookTarget, reducedRef.current ? 1 : Math.min(1, delta * 7.5));
      camera.lookAt(_currentLook);

      const flyPulse = Math.sin(
        THREE.MathUtils.clamp((smoothProgress - 0.35) / 0.38, 0, 1) * Math.PI
      );
      const targetFov = (isMobile ? 48 : 44) + flyPulse * 9;
      if (Math.abs(camera.fov - targetFov) > 0.05) {
        camera.fov = targetFov;
        camera.updateProjectionMatrix();
      }

      // Cross-dissolve the portal vista cleanly as camera crosses arch
      const vistaMat = world.campusBackdrop.material as THREE.MeshBasicMaterial;
      const vistaAlpha = 1 - THREE.MathUtils.smoothstep(smoothProgress, 0.34, 0.52);
      vistaMat.opacity = vistaAlpha * 0.96;
      world.campusBackdrop.visible = vistaAlpha > 0.02;

      // Grounded photographic student cutouts: calm depth-layered camera parallax ONLY (zero bounce)
      const studentFade = 1 - THREE.MathUtils.smoothstep(smoothProgress, 0.32, 0.5);
      world.studentCutouts.forEach((student, idx) => {
        const depthFactor = 0.12 - idx * 0.03;
        student.group.position.set(
          student.baseX - pointer.smoothX * depthFactor * parallaxScale,
          student.baseY,
          student.baseZ
        );
        student.plane.rotation.z = 0;
        const mat = student.plane.material as THREE.MeshBasicMaterial;
        mat.opacity = studentFade;
        student.group.visible = studentFade > 0.02;
      });

      // Floating photographic ribbons parallax
      const ribbonSpread = THREE.MathUtils.smoothstep(smoothProgress, 0.1, 0.58) * 3.8;
      world.leftRibbon.position.x = -1.35 - ribbonSpread;
      world.leftRibbon.position.y = 0.72 + Math.sin(elapsed * 0.6) * 0.1;
      world.leftRibbon.rotation.y = Math.sin(elapsed * 0.3) * 0.04;

      world.rightRibbon.position.x = 1.25 + ribbonSpread;
      world.rightRibbon.position.y = 1.18 + Math.cos(elapsed * 0.55) * 0.1;
      world.rightRibbon.rotation.y = -Math.sin(elapsed * 0.28) * 0.04;

      // Flag wind wave
      const flagPos = world.flagMesh.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < flagPos.count; i++) {
        const fx = flagPos.getX(i);
        const wave = Math.sin(fx * 3.5 - elapsed * 2.4) * 0.055 * ((fx + 0.6) / 1.2);
        flagPos.setZ(i, wave);
      }
      flagPos.needsUpdate = true;

      world.portalInnerLight.intensity = (1 - portalBlend * 0.68) * (15 + flyPulse * 10);
      // Controlled warm globe key light (never overexposes ivory/beige surfaces)
      world.globeLight.intensity = 4.2 + portalBlend * 3.2;

      // Sunlit ROOTS Globe planetary rotation & bronze armillary rings
      const globeMesh = world.globeGroup.children[0];
      if (globeMesh && !reducedRef.current) {
        globeMesh.rotation.y += delta * 0.065;
      }
      world.orbitalRings.forEach((ring, idx) => {
        if (!reducedRef.current) {
          ring.rotation.z += delta * (idx % 2 === 0 ? 0.048 : -0.036);
        }
      });

      // Animate 5 Dark-Olive Sculpted Floating Cards with smooth hover elevation & texture swap
      world.destinationNodes.forEach((node, idx) => {
        const isHovered = hoveredRef.current === node.id;
        const floatY = reducedRef.current ? 0 : Math.sin(elapsed * 0.75 + idx * 1.25) * 0.055;
        const targetScale = isHovered ? 1.075 : 1.0;
        const targetZ = node.baseZ + (isHovered ? 0.28 : 0);

        node.group.scale.setScalar(
          THREE.MathUtils.damp(node.group.scale.x, targetScale, 8, delta)
        );
        node.group.position.y = node.baseY + floatY + (isHovered ? 0.09 : 0);
        node.group.position.z = THREE.MathUtils.damp(node.group.position.z, targetZ, 8, delta);

        const faceMat = node.faceMesh.material as THREE.MeshStandardMaterial;
        const desiredTex = isHovered ? node.hoverTex : node.restTex;
        if (faceMat.map !== desiredTex) {
          faceMat.map = desiredTex;
          faceMat.emissiveMap = desiredTex;
          faceMat.needsUpdate = true;
        }
        faceMat.emissiveIntensity = isHovered ? 0.38 : 0.26;

        const fMat = node.frameMesh.material as THREE.MeshPhysicalMaterial;
        fMat.emissive.setHex(isHovered ? 0xb38a5e : 0x000000);
        fMat.emissiveIntensity = isHovered ? 0.42 : 0;
      });

      if (!reducedRef.current) {
        const count = world.dustParticles.count;
        for (let i = 0; i < count; i++) {
          const bx = world.dustBasePositions[i * 3];
          const by = world.dustBasePositions[i * 3 + 1];
          const bz = world.dustBasePositions[i * 3 + 2];
          _dummyObj.position.set(
            bx + Math.sin(elapsed * 0.24 + i) * 0.22,
            by + Math.cos(elapsed * 0.28 + i * 0.7) * 0.16,
            bz
          );
          _dummyObj.rotation.y = elapsed * 0.3 + i;
          _dummyObj.scale.setScalar(0.75 + (i % 3) * 0.2);
          _dummyObj.updateMatrix();
          world.dustParticles.setMatrixAt(i, _dummyObj.matrix);
        }
        world.dustParticles.instanceMatrix.needsUpdate = true;
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('click', handleClick);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      envTex.dispose();
      world.disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, [experienceMode]);

  // Reactive Lightweight / WebGL-fallback architectural vista
  if (experienceMode === 'Lightweight' || webglFailed) {
    const isLightPhase = scrollPct > 0.5;
    return (
      <div
        className="relative h-full w-full overflow-hidden transition-colors duration-700"
        style={{ backgroundColor: isLightPhase ? '#E9DDC9' : '#101820' }}
      >
        <img
          src={isLightPhase ? MEDIA_ASSETS.warmLibrary : MEDIA_ASSETS.portalCampus}
          alt="InteractUp ROOTS architectural vista"
          referrerPolicy="no-referrer"
          className={`h-full w-full object-cover transition-opacity duration-700 ${
            isLightPhase ? 'opacity-22' : 'opacity-55'
          }`}
        />
        <div
          className="absolute inset-0 transition-opacity duration-700"
          style={{
            background: isLightPhase
              ? 'radial-gradient(circle at 68% 48%, rgba(233,221,201,0.35) 0%, rgba(246,241,231,0.85) 60%, rgba(246,241,231,0.96) 100%)'
              : 'radial-gradient(circle at 60% 48%, rgba(196,124,69,0.22) 0%, rgba(36,59,80,0.68) 45%, rgba(16,24,32,0.95) 85%)',
          }}
        />
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div
            className={`h-[54vh] w-[54vh] rounded-full border-[10px] transition-colors duration-700 ${
              isLightPhase ? 'border-[#343D2B]/20' : 'border-[#E9DDC9]/20'
            }`}
          />
        </div>
        <div className="sr-only">
          Interactive architectural vista running in Lightweight mode. All ROOTS destinations remain accessible below.
        </div>
      </div>
    );
  }

  return <div ref={mountRef} className="h-full w-full" aria-hidden="true" />;
};
