import * as THREE from 'three';
import { feature, mesh } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import land110m from 'world-atlas/land-110m.json';
import countries110m from 'world-atlas/countries-110m.json';

/**
 * Generates a weathered architectural stone diffuse + bump texture pair
 * for the Arrival monumental portal ring and stairway.
 */
export function createStoneTexture(maxAnisotropy: number): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  ctx.fillStyle = '#5e554b';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y += 6) {
    const shade = 82 + Math.floor(Math.sin(y * 0.08) * 14 + ((y * 37) % 19));
    ctx.fillStyle = `rgba(${shade + 18}, ${shade + 8}, ${shade - 4}, 0.24)`;
    ctx.fillRect(0, y, size, 4);

    const bVal = 115 + Math.floor(Math.sin(y * 0.11) * 20);
    bCtx.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
    bCtx.fillRect(0, y, size, 3);
  }

  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 3600; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 1 + rand() * 3.5;
    const warm = rand() > 0.5;
    ctx.fillStyle = warm ? 'rgba(233, 221, 201, 0.08)' : 'rgba(16, 24, 32, 0.14)';
    ctx.fillRect(x, y, r, r);

    const bv = Math.floor(90 + rand() * 80);
    bCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bCtx.fillRect(x, y, r, r);
  }

  ctx.strokeStyle = 'rgba(16, 24, 32, 0.36)';
  ctx.lineWidth = 2;
  bCtx.strokeStyle = '#383838';
  bCtx.lineWidth = 3;
  for (let row = 0; row < 4; row++) {
    const ry = row * (size / 4);
    ctx.beginPath();
    ctx.moveTo(0, ry);
    ctx.lineTo(size, ry);
    ctx.stroke();
    bCtx.beginPath();
    bCtx.moveTo(0, ry);
    bCtx.lineTo(size, ry);
    bCtx.stroke();
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = maxAnisotropy;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.anisotropy = maxAnisotropy;

  return { map, bumpMap };
}

/**
 * Generates a warm honed-travertine texture with realistic stone veining and contrast
 * for the ROOTS architectural courtyard, stepped plinth, and colonnade.
 */
export function createTravertineTexture(maxAnisotropy: number): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 512;
  const cCanvas = document.createElement('canvas');
  cCanvas.width = size;
  cCanvas.height = size;
  const ctx = cCanvas.getContext('2d')!;

  const bCanvas = document.createElement('canvas');
  bCanvas.width = size;
  bCanvas.height = size;
  const bCtx = bCanvas.getContext('2d')!;

  ctx.fillStyle = '#E2D4BC';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#848484';
  bCtx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y += 5) {
    const wave = Math.sin(y * 0.065) * 10 + Math.cos(y * 0.14) * 6;
    const r = Math.min(255, Math.max(0, Math.round(224 + wave)));
    const g = Math.min(255, Math.max(0, Math.round(210 + wave * 0.9)));
    const b = Math.min(255, Math.max(0, Math.round(186 + wave * 0.8)));
    ctx.fillStyle = `rgba(${r},${g},${b},0.55)`;
    ctx.fillRect(0, y, size, 4);

    const bv = Math.round(126 + wave * 1.4);
    bCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bCtx.fillRect(0, y, size, 3);
  }

  let seed = 7719;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 2800; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const w = 1.5 + rand() * 6;
    const h = 1 + rand() * 2;
    ctx.fillStyle = rand() > 0.48 ? 'rgba(250,244,234,0.22)' : 'rgba(130,108,82,0.18)';
    ctx.fillRect(x, y, w, h);
    const bv = Math.floor(102 + rand() * 52);
    bCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bCtx.fillRect(x, y, w, h);
  }

  ctx.strokeStyle = 'rgba(101, 71, 53, 0.28)';
  ctx.lineWidth = 1.5;
  for (let row = 0; row < 4; row++) {
    const ry = row * (size / 4);
    ctx.beginPath();
    ctx.moveTo(0, ry);
    ctx.lineTo(size, ry);
    ctx.stroke();
  }

  const map = new THREE.CanvasTexture(cCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = maxAnisotropy;

  const bumpMap = new THREE.CanvasTexture(bCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.anisotropy = maxAnisotropy;

  return { map, bumpMap };
}

/**
 * Projects [lon, lat] onto equirectangular canvas pixels.
 */
function projectLonLat(lon: number, lat: number, w: number, h: number): [number, number] {
  return [((lon + 180) / 360) * w, ((90 - lat) / 180) * h];
}

function drawRing(ctx: CanvasRenderingContext2D, ring: number[][], w: number, h: number) {
  if (!ring.length) return;
  for (let i = 0; i < ring.length; i++) {
    const [lon, lat] = ring[i];
    const [x, y] = projectLonLat(lon, lat, w, h);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

function traceGeoGeometry(ctx: CanvasRenderingContext2D, geom: any, w: number, h: number) {
  if (!geom) return;
  if (geom.type === 'Polygon') {
    for (const ring of geom.coordinates) {
      drawRing(ctx, ring, w, h);
    }
  } else if (geom.type === 'MultiPolygon') {
    for (const poly of geom.coordinates) {
      for (const ring of poly) {
        drawRing(ctx, ring, w, h);
      }
    }
  } else if (geom.type === 'GeometryCollection') {
    for (const child of geom.geometries) {
      traceGeoGeometry(ctx, child, w, h);
    }
  } else if (geom.type === 'Feature') {
    traceGeoGeometry(ctx, geom.geometry, w, h);
  } else if (geom.type === 'FeatureCollection') {
    for (const feat of geom.features) {
      traceGeoGeometry(ctx, feat.geometry, w, h);
    }
  }
}

function traceLineString(ctx: CanvasRenderingContext2D, coords: number[][], w: number, h: number) {
  for (let i = 0; i < coords.length; i++) {
    const [lon, lat] = coords[i];
    const [x, y] = projectLonLat(lon, lat, w, h);
    if (i === 0) {
      ctx.moveTo(x, y);
    } else {
      const [prevLon] = coords[i - 1];
      // Avoid antimeridian wrap streaks
      if (Math.abs(lon - prevLon) > 180) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
  }
}

/**
 * Generates a geographically accurate, museum-grade sunlit ROOTS Earth globe texture
 * derived from Natural Earth 110m Public Domain datasets (via world-atlas / topojson-client):
 * Warm stone-parchment oceans, rich Olive Green & Deep Olive continents, crisp coastlines,
 * subtle country borders, cartographic graticules, and calibrated tactile bump/roughness maps.
 */
export function createSunlitRootsGlobeTextures(maxAnisotropy: number): {
  map: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const w = 2048;
  const h = 1024;

  const cCanvas = document.createElement('canvas');
  cCanvas.width = w;
  cCanvas.height = h;
  const ctx = cCanvas.getContext('2d')!;

  const rCanvas = document.createElement('canvas');
  rCanvas.width = w;
  rCanvas.height = h;
  const rCtx = rCanvas.getContext('2d')!;

  const bCanvas = document.createElement('canvas');
  bCanvas.width = w;
  bCanvas.height = h;
  const bCtx = bCanvas.getContext('2d')!;

  // 1. Warm Limestone / Parchment Architectural Ocean (calibrated mid-warm value for high contrast)
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, h);
  oceanGrad.addColorStop(0, '#CFC0A6');
  oceanGrad.addColorStop(0.22, '#DFD2BC');
  oceanGrad.addColorStop(0.5, '#E7DCC8');
  oceanGrad.addColorStop(0.78, '#DFD2BC');
  oceanGrad.addColorStop(1, '#CBBBA0');
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, w, h);

  // Subtle ceramic stone ocean grain
  let gSeed = 4201;
  const gRand = () => {
    gSeed = (gSeed * 16807) % 2147483647;
    return (gSeed - 1) / 2147483646;
  };
  for (let i = 0; i < 6500; i++) {
    const gx = gRand() * w;
    const gy = gRand() * h;
    ctx.fillStyle = gRand() > 0.5 ? 'rgba(255,250,240,0.08)' : 'rgba(101,71,53,0.06)';
    ctx.fillRect(gx, gy, 2, 2);
  }

  // Satin ocean roughness vs matte relief landmasses
  rCtx.fillStyle = '#787878';
  rCtx.fillRect(0, 0, w, h);

  bCtx.fillStyle = '#585858';
  bCtx.fillRect(0, 0, w, h);

  // 2. Refined Cartographic Graticule (every 15 deg lon, 15 deg lat)
  ctx.strokeStyle = 'rgba(101, 71, 53, 0.14)';
  ctx.lineWidth = 1.1;
  for (let lon = -180; lon <= 180; lon += 15) {
    const [x] = projectLonLat(lon, 0, w, h);
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let lat = -75; lat <= 75; lat += 15) {
    const [, y] = projectLonLat(0, lat, w, h);
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Equator & Tropics fine cartographic bronze rules
  ctx.strokeStyle = 'rgba(163, 68, 50, 0.24)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(0, h / 2);
  ctx.lineTo(w, h / 2);
  ctx.stroke();

  // 3. Natural Earth 110m Accurate World Landmasses (Public Domain)
  const landTopo = land110m as unknown as Topology<{ land: GeometryCollection }>;
  const landGeo = feature(landTopo, landTopo.objects.land);

  const landGrad = ctx.createLinearGradient(0, h * 0.1, 0, h * 0.9);
  landGrad.addColorStop(0, '#5A6547'); // Northern Olive
  landGrad.addColorStop(0.35, '#485437'); // Rich Architectural Olive
  landGrad.addColorStop(0.62, '#3A452E'); // Deep Olive Equatorial Band
  landGrad.addColorStop(0.85, '#594A39'); // Warm Coffee-Olive Southern Relief
  landGrad.addColorStop(1, '#7A7263'); // Antarctic Stone

  // Soft coastal shadow beneath landmasses for carved architectural depth
  ctx.save();
  ctx.shadowColor = 'rgba(37, 40, 33, 0.32)';
  ctx.shadowBlur = 7;
  ctx.shadowOffsetX = 2;
  ctx.shadowOffsetY = 2;
  ctx.beginPath();
  traceGeoGeometry(ctx, landGeo, w, h);
  ctx.fillStyle = landGrad;
  ctx.fill('evenodd');
  ctx.restore();

  // Crisp Dark Olive Coastline Stroke
  ctx.beginPath();
  traceGeoGeometry(ctx, landGeo, w, h);
  ctx.strokeStyle = '#262E1F';
  ctx.lineWidth = 2.0;
  ctx.lineJoin = 'round';
  ctx.stroke();

  // Matte landmass roughness + raised landmass bump map
  rCtx.beginPath();
  traceGeoGeometry(rCtx, landGeo, w, h);
  rCtx.fillStyle = '#D4D4D4';
  rCtx.fill('evenodd');

  bCtx.beginPath();
  traceGeoGeometry(bCtx, landGeo, w, h);
  bCtx.fillStyle = '#CCCCCC';
  bCtx.fill('evenodd');
  bCtx.strokeStyle = '#F2F2F2';
  bCtx.lineWidth = 2.5;
  bCtx.stroke();

  // 4. Subtle Interior Country Borders from Natural Earth 110m Countries
  const countriesTopo = countries110m as unknown as Topology<{ countries: GeometryCollection }>;
  const borders = mesh(countriesTopo, countriesTopo.objects.countries, (a, b) => a !== b);
  ctx.beginPath();
  if (borders.type === 'MultiLineString') {
    for (const line of borders.coordinates) {
      traceLineString(ctx, line, w, h);
    }
  }
  ctx.strokeStyle = 'rgba(233, 221, 201, 0.22)';
  ctx.lineWidth = 0.9;
  ctx.stroke();

  // 5. Restrained Global Ecosystem Hubs & Great-Circle Arcs anchored to Real Coordinates
  const hubs: Array<{ lon: number; lat: number; primary?: boolean }> = [
    { lon: 77.2, lat: 23.0, primary: true }, // India core network
    { lon: 72.8, lat: 19.0 }, // Mumbai
    { lon: 77.6, lat: 13.0 }, // Bengaluru
    { lon: -0.1, lat: 51.5 }, // London
    { lon: -74.0, lat: 40.7 }, // New York
    { lon: 103.8, lat: 1.35 }, // Singapore
    { lon: 55.3, lat: 25.2 }, // Dubai
    { lon: 139.7, lat: 35.7 }, // Tokyo
    { lon: 151.2, lat: -33.9 }, // Sydney
  ];

  const [indiaX, indiaY] = projectLonLat(77.2, 23.0, w, h);
  ctx.strokeStyle = 'rgba(179, 138, 94, 0.52)';
  ctx.lineWidth = 1.6;
  hubs.forEach((hPoint) => {
    if (hPoint.primary) return;
    const [tx, ty] = projectLonLat(hPoint.lon, hPoint.lat, w, h);
    if (Math.abs(tx - indiaX) < w * 0.55) {
      ctx.beginPath();
      ctx.moveTo(indiaX, indiaY);
      ctx.quadraticCurveTo((indiaX + tx) / 2, Math.min(indiaY, ty) - 46, tx, ty);
      ctx.stroke();
    }
  });

  hubs.forEach((hPoint) => {
    const [cx, cy] = projectLonLat(hPoint.lon, hPoint.lat, w, h);
    ctx.fillStyle = hPoint.primary ? '#A34432' : '#B38A5E';
    ctx.beginPath();
    ctx.arc(cx, cy, hPoint.primary ? 7.5 : 4.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#F6F1E7';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(cx, cy, hPoint.primary ? 12.5 : 7.2, 0, Math.PI * 2);
    ctx.stroke();
  });

  const map = new THREE.CanvasTexture(cCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = maxAnisotropy;

  const roughnessMap = new THREE.CanvasTexture(rCanvas);
  roughnessMap.anisotropy = maxAnisotropy;

  const bumpMap = new THREE.CanvasTexture(bCanvas);
  bumpMap.anisotropy = maxAnisotropy;

  return { map, roughnessMap, bumpMap };
}

/**
 * Draws a crisp minimal architectural line icon onto a 2D canvas for a ROOTS globe card.
 */
function drawPillarIcon(
  ctx: CanvasRenderingContext2D,
  id: string,
  cx: number,
  cy: number,
  color: string
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 4.2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (id === 'learn') {
    // Open architectural book / mortarboard crest
    ctx.beginPath();
    ctx.moveTo(cx - 26, cy - 12);
    ctx.lineTo(cx, cy - 22);
    ctx.lineTo(cx + 26, cy - 12);
    ctx.lineTo(cx, cy - 2);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 18, cy - 5);
    ctx.lineTo(cx - 18, cy + 12);
    ctx.quadraticCurveTo(cx, cy + 20, cx + 18, cy + 12);
    ctx.lineTo(cx + 18, cy - 5);
    ctx.stroke();
  } else if (id === 'lead') {
    // Three-node community leadership crest
    ctx.beginPath();
    ctx.arc(cx, cy - 14, 9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx - 20, cy - 6, 6.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + 20, cy - 6, 6.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 16, cy + 18);
    ctx.quadraticCurveTo(cx, cy + 2, cx + 16, cy + 18);
    ctx.stroke();
  } else if (id === 'build') {
    // Sculpted lightbulb / blueprint prism
    ctx.beginPath();
    ctx.arc(cx, cy - 8, 16, Math.PI * 0.78, Math.PI * 2.22, false);
    ctx.lineTo(cx + 9, cy + 10);
    ctx.lineTo(cx - 9, cy + 10);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 8, cy + 18);
    ctx.lineTo(cx + 8, cy + 18);
    ctx.stroke();
  } else if (id === 'collaborate') {
    // Interconnected peer network nodes
    ctx.beginPath();
    ctx.moveTo(cx - 18, cy + 10);
    ctx.lineTo(cx, cy - 14);
    ctx.lineTo(cx + 18, cy + 10);
    ctx.lineTo(cx - 18, cy + 10);
    ctx.stroke();
    [
      [cx, cy - 14],
      [cx - 18, cy + 10],
      [cx + 18, cy + 10],
    ].forEach(([px, py]) => {
      ctx.beginPath();
      ctx.arc(px, py, 6.5, 0, Math.PI * 2);
      ctx.fillStyle = '#343D2B';
      ctx.fill();
      ctx.stroke();
    });
  } else {
    // Create Impact / Leaf & Globe sprout
    ctx.beginPath();
    ctx.moveTo(cx - 16, cy + 18);
    ctx.quadraticCurveTo(cx - 16, cy - 16, cx + 20, cy - 18);
    ctx.quadraticCurveTo(cx + 18, cy + 16, cx - 16, cy + 18);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 16, cy + 18);
    ctx.lineTo(cx + 8, cy - 6);
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Generates a high-DPI world-space CanvasTexture for each floating 3D ROOTS globe card:
 * Deep Olive (#343D2B) / Warm Charcoal (#252821) matte surface, restrained bronze (#B38A5E)
 * hairline frame, crisp line icon, bold Ivory (#F6F1E7) title, Soft Beige (#E9DDC9) subtitle,
 * and circular bronze navigation arrow.
 */
export function createRootsCardTexture(
  card: { id: string; pillar: string; subtitle: string; accentNote: string },
  hovered: boolean,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const w = 1024;
  const h = 560;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Rich Matte Deep Olive -> Warm Charcoal architectural gradient (zero white/milky glass)
  const bg = ctx.createLinearGradient(0, 0, w, h);
  if (hovered) {
    bg.addColorStop(0, '#3D4832');
    bg.addColorStop(0.55, '#2E3626');
    bg.addColorStop(1, '#23261E');
  } else {
    bg.addColorStop(0, '#343D2B');
    bg.addColorStop(0.58, '#2B3124');
    bg.addColorStop(1, '#22251E');
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle fine stone/linen architectural grain so cards feel tactile, never flat plastic
  let s = 311 + card.pillar.length * 97;
  const r = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
  for (let i = 0; i < 1600; i++) {
    ctx.fillStyle = r() > 0.5 ? 'rgba(246, 241, 231, 0.025)' : 'rgba(15, 16, 12, 0.05)';
    ctx.fillRect(r() * w, r() * h, 3, 2);
  }

  // Subtle top warm bronze illumination sheen
  const topSheen = ctx.createLinearGradient(0, 0, 0, 120);
  topSheen.addColorStop(0, hovered ? 'rgba(179, 138, 94, 0.22)' : 'rgba(179, 138, 94, 0.11)');
  topSheen.addColorStop(1, 'rgba(179, 138, 94, 0)');
  ctx.fillStyle = topSheen;
  ctx.fillRect(0, 0, w, 120);

  // Restrained thin Bronze Architectural Inner Border
  ctx.strokeStyle = hovered ? 'rgba(218, 179, 132, 0.92)' : 'rgba(179, 138, 94, 0.52)';
  ctx.lineWidth = hovered ? 4 : 2.5;
  ctx.strokeRect(16, 16, w - 32, h - 32);

  // Corner hairline rule
  ctx.strokeStyle = 'rgba(233, 221, 201, 0.28)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(56, 144);
  ctx.lineTo(w - 56, 144);
  ctx.stroke();

  // Top-left minimal line icon inside a subtle bronze medallion
  ctx.strokeStyle = hovered ? '#D9B487' : '#B38A5E';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(92, 82, 34, 0, Math.PI * 2);
  ctx.stroke();
  drawPillarIcon(ctx, card.id, 92, 82, '#F6F1E7');

  // Top-right category eyebrow (auto-clamped to stay clear of left medallion)
  ctx.fillStyle = '#B38A5E';
  let eyebrowFontSize = 24;
  ctx.font = `600 ${eyebrowFontSize}px Manrope, -apple-system, BlinkMacSystemFont, sans-serif`;
  const eyebrowText = card.accentNote.toUpperCase();
  while (eyebrowFontSize > 17 && ctx.measureText(eyebrowText).width > w - 220) {
    eyebrowFontSize -= 2;
    ctx.font = `600 ${eyebrowFontSize}px Manrope, -apple-system, BlinkMacSystemFont, sans-serif`;
  }
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.fillText(eyebrowText, w - 56, 82);

  // Main Destination Title in Crisp Warm Ivory (#F6F1E7) — auto-sized so zero edge clipping
  ctx.fillStyle = '#F6F1E7';
  let titleFontSize = 72;
  ctx.font = `600 ${titleFontSize}px Manrope, -apple-system, BlinkMacSystemFont, sans-serif`;
  while (titleFontSize > 52 && ctx.measureText(card.pillar).width > w - 120) {
    titleFontSize -= 4;
    ctx.font = `600 ${titleFontSize}px Manrope, -apple-system, BlinkMacSystemFont, sans-serif`;
  }
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(card.pillar, 56, 176);

  // Supporting Description in Soft Beige (#E9DDC9) with clean wrapping inside safe margins
  ctx.fillStyle = '#E9DDC9';
  ctx.font = '400 38px Manrope, -apple-system, BlinkMacSystemFont, sans-serif';
  const maxTextWidth = w - 235;
  const words = card.subtitle.split(' ');
  let line = '';
  let lineY = 282;
  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxTextWidth && line) {
      ctx.fillText(line, 56, lineY);
      line = words[i];
      lineY += 50;
    } else {
      line = testLine;
    }
  }
  if (line) ctx.fillText(line, 56, lineY);

  // Bottom-left restrained action label
  ctx.fillStyle = hovered ? '#F6F1E7' : '#B38A5E';
  ctx.font = '600 24px Manrope, -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText(hovered ? 'ENTER DESTINATION' : 'INTERACTUP ROOTS', 56, h - 82);

  // Bottom-right Circular Navigation Arrow Button
  const btnX = w - 96;
  const btnY = h - 92;
  ctx.beginPath();
  ctx.arc(btnX, btnY, 38, 0, Math.PI * 2);
  ctx.fillStyle = hovered ? '#B38A5E' : 'rgba(233, 221, 201, 0.1)';
  ctx.fill();
  ctx.strokeStyle = hovered ? '#F6F1E7' : '#B38A5E';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Crisp right-pointing arrow inside circle
  ctx.strokeStyle = hovered ? '#22251E' : '#F6F1E7';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(btnX - 14, btnY);
  ctx.lineTo(btnX + 14, btnY);
  ctx.moveTo(btnX + 3, btnY - 11);
  ctx.lineTo(btnX + 14, btnY);
  ctx.lineTo(btnX + 3, btnY + 11);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Loads a studio-photographed university student image on a pure white studio background
 * and performs an edge-connected BFS flood-fill alpha key so exterior white becomes
 * cleanly transparent while interior highlights (sneakers, collars) stay 100% solid.
 */
export function createKeyedCutoutTexture(
  url: string,
  maxAnisotropy: number
): THREE.CanvasTexture {
  // Fixed 480x640 (3:4) allocation from frame 1 so WebGL2 texStorage2D never mismatches on onload
  const w = 480;
  const h = 640;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctxInit = canvas.getContext('2d')!;
  ctxInit.clearRect(0, 0, w, h);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    try {
      const ctx = canvas.getContext('2d')!;
      ctx.clearRect(0, 0, w, h);
      const scale = Math.min(w / img.width, h / img.height);
      const dw = Math.round(img.width * scale);
      const dh = Math.round(img.height * scale);
      const dx = Math.round((w - dw) / 2);
      const dy = h - dh; // Anchor shoes cleanly to the bottom edge
      ctx.drawImage(img, dx, dy, dw, dh);

      const imgData = ctx.getImageData(0, 0, w, h);
      const data = imgData.data;
      const visited = new Uint8Array(w * h);
      const queue = new Int32Array(w * h);
      let head = 0;
      let tail = 0;

      const isBgWhite = (idx: number): boolean => {
        const p = idx * 4;
        const r = data[p];
        const g = data[p + 1];
        const b = data[p + 2];
        const maxC = Math.max(r, g, b);
        const minC = Math.min(r, g, b);
        const y = (idx / w) | 0;
        // Cleanly key soft studio floor shadows in the lower 14% alongside bright studio white
        const isLowerFloorShadow = y > h * 0.86 && r > 192 && g > 192 && b > 192 && maxC - minC < 16;
        return (r > 224 && g > 224 && b > 224 && maxC - minC < 26) || isLowerFloorShadow;
      };

      const seedPixel = (x: number, y: number) => {
        const idx = y * w + x;
        if (!visited[idx] && isBgWhite(idx)) {
          visited[idx] = 1;
          queue[tail++] = idx;
        }
      };

      for (let x = 0; x < w; x++) {
        seedPixel(x, 0);
        seedPixel(x, h - 1);
      }
      for (let y = 0; y < h; y++) {
        seedPixel(0, y);
        seedPixel(w - 1, y);
      }

      while (head < tail) {
        const idx = queue[head++];
        const x = idx % w;
        const y = (idx - x) / w;

        if (x > 0) {
          const n = idx - 1;
          if (!visited[n] && isBgWhite(n)) {
            visited[n] = 1;
            queue[tail++] = n;
          }
        }
        if (x < w - 1) {
          const n = idx + 1;
          if (!visited[n] && isBgWhite(n)) {
            visited[n] = 1;
            queue[tail++] = n;
          }
        }
        if (y > 0) {
          const n = idx - w;
          if (!visited[n] && isBgWhite(n)) {
            visited[n] = 1;
            queue[tail++] = n;
          }
        }
        if (y < h - 1) {
          const n = idx + w;
          if (!visited[n] && isBgWhite(n)) {
            visited[n] = 1;
            queue[tail++] = n;
          }
        }
      }

      for (let i = 0; i < w * h; i++) {
        const p = i * 4;
        if (visited[i]) {
          data[p + 3] = 0;
        } else {
          data[p] = Math.round(data[p] * 0.9);
          data[p + 1] = Math.round(data[p + 1] * 0.87);
          data[p + 2] = Math.round(data[p + 2] * 0.84);
        }
      }

      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const idx = y * w + x;
          if (visited[idx]) continue;
          const touchesBg =
            visited[idx - 1] || visited[idx + 1] || visited[idx - w] || visited[idx + w];
          if (touchesBg) {
            const p = idx * 4;
            const lum = (data[p] + data[p + 1] + data[p + 2]) / 3;
            if (lum > 185) {
              data[p + 3] = 110;
            }
            data[p] = Math.min(255, data[p] + 22);
            data[p + 1] = Math.min(255, data[p + 1] + 9);
            data[p + 2] = Math.max(0, data[p + 2] - 8);
          }
        }
      }

      ctx.putImageData(imgData, 0, 0);
      tex.needsUpdate = true;
    } catch {
      // Fallback safely if canvas readback fails
    }
  };
  img.src = url;

  return tex;
}

/**
 * Generates a fine metallic woven acoustic mesh texture for the 3D Studio Condenser Microphone.
 */
export function createMicMeshTexture(maxAnisotropy: number): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 256;
  const cCanvas = document.createElement('canvas');
  cCanvas.width = size;
  cCanvas.height = size;
  const ctx = cCanvas.getContext('2d')!;

  const bCanvas = document.createElement('canvas');
  bCanvas.width = size;
  bCanvas.height = size;
  const bCtx = bCanvas.getContext('2d')!;

  ctx.fillStyle = '#4B3A2C';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#303030';
  bCtx.fillRect(0, 0, size, size);

  const step = 10;
  for (let y = 0; y < size; y += step) {
    for (let x = 0; x < size; x += step) {
      const offset = ((y / step) % 2) * (step / 2);
      ctx.strokeStyle = '#C69D72';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + offset, y);
      ctx.lineTo(x + offset + step, y + step);
      ctx.stroke();

      ctx.strokeStyle = '#9D7751';
      ctx.beginPath();
      ctx.moveTo(x + offset + step, y);
      ctx.lineTo(x + offset, y + step);
      ctx.stroke();

      bCtx.strokeStyle = '#E0E0E0';
      bCtx.lineWidth = 2;
      bCtx.beginPath();
      bCtx.moveTo(x + offset, y);
      bCtx.lineTo(x + offset + step, y + step);
      bCtx.stroke();
    }
  }

  const map = new THREE.CanvasTexture(cCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(4, 3);
  map.anisotropy = maxAnisotropy;

  const bumpMap = new THREE.CanvasTexture(bCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(4, 3);
  bumpMap.anisotropy = maxAnisotropy;

  return { map, bumpMap };
}

/**
 * Generates the InteractUp banner flag texture shown inside the architectural portal,
 * rendering the official InteractUp logo asset onto a Deep Olive banner with thin bronze trim.
 */
export function createInteractUpFlagTexture(
  maxAnisotropy: number,
  logoUrl = '/src/assets/images/interactup_official_logo_light.png'
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 340;
  const ctx = canvas.getContext('2d')!;

  const drawBase = () => {
    const grad = ctx.createLinearGradient(0, 0, 512, 340);
    grad.addColorStop(0, '#343D2B');
    grad.addColorStop(0.5, '#424E37');
    grad.addColorStop(1, '#252B1E');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 340);

    ctx.strokeStyle = 'rgba(179, 138, 94, 0.7)';
    ctx.lineWidth = 4;
    ctx.strokeRect(18, 18, 476, 304);
  };

  drawBase();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;

  const logoImg = new Image();
  logoImg.crossOrigin = 'anonymous';
  logoImg.onload = () => {
    drawBase();
    const targetSize = 232;
    ctx.drawImage(
      logoImg,
      (512 - targetSize) / 2,
      (340 - targetSize) / 2,
      targetSize,
      targetSize
    );
    tex.needsUpdate = true;
  };
  logoImg.src = logoUrl;

  return tex;
}

/**
 * Generates an editorial cloth-bound book spine texture for sculpted books.
 */
export function createBookSpineTexture(
  title: string,
  bgColor: string,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, 512, 128);

  ctx.fillStyle = 'rgba(246, 241, 231, 0.28)';
  ctx.fillRect(28, 14, 4, 100);
  ctx.fillRect(480, 14, 4, 100);

  ctx.fillStyle = '#F6F1E7';
  ctx.font = '500 36px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, 256, 66);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

/**
 * Creates a soft radial contact shadow texture so architectural objects and people sit grounded.
 */
export function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 128, 14, 128, 128, 124);
  grad.addColorStop(0, 'rgba(22, 19, 15, 0.82)');
  grad.addColorStop(0.5, 'rgba(22, 19, 15, 0.36)');
  grad.addColorStop(1, 'rgba(22, 19, 15, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  const tex = new THREE.CanvasTexture(canvas);
  return tex;
}
