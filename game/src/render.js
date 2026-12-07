// The painted scene and every piece of on-screen text, drawn from the
// world. The art is one inline SVG: night sky, string lights, Momo's
// dumpling stall, the steamer, the paper lantern, the stray cat and the
// brass bell. Nothing here loads over the network.
import { HOTSPOTS, PALETTE } from './config.js';

function stars() {
  const points = [
    [60, 60], [180, 40], [320, 90], [470, 50], [620, 80], [760, 45],
    [900, 70], [1050, 40], [1180, 90], [250, 140], [540, 130], [830, 140],
    [1120, 150], [390, 170], [700, 180], [990, 190],
  ];
  return points
    .map(
      ([x, y], i) =>
        `<circle cx="${x}" cy="${y}" r="${i % 3 === 0 ? 2.4 : 1.5}" fill="#f7ead0" opacity="${0.5 + (i % 4) * 0.12}"/>`,
    )
    .join('');
}

function stringLights() {
  let bulbs = '';
  for (let i = 0; i <= 12; i += 1) {
    const x = 40 + i * 100;
    const y = 96 + Math.sin(i * 0.9) * 14;
    const color = ['#ffb347', '#ff6b5e', '#7fd4c1', '#ffd76a'][i % 4];
    bulbs += `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 12}" stroke="#3a2a1c" stroke-width="2"/><circle cx="${x}" cy="${y + 18}" r="7" fill="${color}"/>`;
  }
  return `<path d="M0 78 Q 640 130 1280 78" stroke="#3a2a1c" stroke-width="3" fill="none"/>${bulbs}`;
}

/** Momo, the dumpling cook, standing behind her counter (left of centre,
 *  so the stall sign above her stays readable). */
function momo() {
  return `
  <g transform="translate(-120, 110)">
    <circle cx="640" cy="330" r="42" fill="${PALETTE.skin}"/>
    <path d="M598 322 Q600 272 640 268 Q680 272 682 322 Q668 292 640 292 Q612 292 598 322Z" fill="#2b2118"/>
    <circle cx="640" cy="262" r="16" fill="#2b2118"/>
    <circle cx="626" cy="330" r="5" fill="#1c1410"/><circle cx="654" cy="330" r="5" fill="#1c1410"/>
    <path d="M632 348 Q640 354 648 348" stroke="#8a4a2a" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="618" cy="342" r="6" fill="#e89a7a" opacity="0.7"/><circle cx="662" cy="342" r="6" fill="#e89a7a" opacity="0.7"/>
    <path d="M596 470 Q600 392 640 388 Q680 392 684 470 L700 560 L580 560 Z" fill="${PALETTE.teal}"/>
    <rect x="606" y="420" width="68" height="110" rx="8" fill="#f3e2c2"/>
    <path d="M606 420 L640 470 L674 420" stroke="#c8442c" stroke-width="3" fill="none"/>
    <path d="M600 470 Q560 500 540 470" stroke="${PALETTE.skin}" stroke-width="16" fill="none" stroke-linecap="round"/>
    <path d="M680 470 Q720 500 740 470" stroke="${PALETTE.skin}" stroke-width="16" fill="none" stroke-linecap="round"/>
  </g>`;
}

function steamer(lit) {
  return `
  <g>
    <ellipse cx="245" cy="470" rx="95" ry="16" fill="#000" opacity="0.25"/>
    <rect x="165" y="400" width="160" height="18" rx="8" fill="#b98a4e"/>
    <rect x="170" y="378" width="150" height="20" rx="8" fill="#c99a5e"/>
    <rect x="175" y="356" width="140" height="20" rx="8" fill="#b98a4e"/>
    <g class="steam" opacity="0.8">
      <path d="M220 350 Q210 320 225 295" stroke="#f7efe0" stroke-width="7" fill="none" stroke-linecap="round" opacity="0.7"/>
      <path d="M260 350 Q272 318 258 290" stroke="#f7efe0" stroke-width="7" fill="none" stroke-linecap="round" opacity="0.55"/>
    </g>
    <text x="245" y="510" text-anchor="middle" font-size="20" fill="${PALETTE.muted}" font-family="Georgia, serif">bamboo steamer</text>
  </g>`;
}

function lantern(lit) {
  const glow = lit
    ? `<circle cx="1085" cy="215" r="120" fill="${PALETTE.glow}" opacity="0.22"/><circle cx="1085" cy="215" r="80" fill="${PALETTE.glow}" opacity="0.25"/>`
    : '';
  return `
  <g>
    ${glow}
    <line x1="1085" y1="96" x2="1085" y2="130" stroke="#3a2a1c" stroke-width="4"/>
    <ellipse cx="1085" cy="215" rx="62" ry="78" fill="${lit ? PALETTE.lanternLit : PALETTE.lanternPale}"/>
    <path d="M1030 180 Q1085 165 1140 180 M1026 215 Q1085 200 1144 215 M1030 250 Q1085 265 1140 250" stroke="#b33926" stroke-width="4" fill="none"/>
    <rect x="1072" y="130" width="26" height="14" rx="4" fill="#c8442c"/>
    <rect x="1072" y="286" width="26" height="14" rx="4" fill="#c8442c"/>
    <text x="1085" y="330" text-anchor="middle" font-size="20" fill="${lit ? '#ffd76a' : PALETTE.muted}" font-family="Georgia, serif">${lit ? 'lit!' : 'unlit'}</text>
  </g>`;
}

function cat(fed) {
  return `
  <g>
    <ellipse cx="1135" cy="585" rx="80" ry="12" fill="#000" opacity="0.25"/>
    <rect x="1060" y="540" width="150" height="46" rx="8" fill="${PALETTE.woodDark}"/>
    <path d="M1085 545 Q1075 500 1095 495 Q1120 490 1135 510 Q1150 490 1175 500 Q1195 515 1185 545 Z" fill="${PALETTE.catOrange}"/>
    <path d="M1092 500 L1088 478 L1104 492 Z" fill="${PALETTE.catOrange}"/>
    <path d="M1168 492 L1184 478 L1188 500 Z" fill="${PALETTE.catOrange}"/>
    <circle cx="1112" cy="520" r="4" fill="#1c1410"/><circle cx="1152" cy="520" r="4" fill="#1c1410"/>
    <path class="tail" d="M1185 540 Q1225 540 1220 505" stroke="${PALETTE.catOrange}" stroke-width="12" fill="none" stroke-linecap="round"/>
    ${fed ? '<circle cx="1132" cy="512" r="3" fill="#1c1410"/><path d="M1124 532 Q1132 537 1140 532" stroke="#8a4a2a" stroke-width="2.5" fill="none"/>' : ''}
    <text x="1135" y="615" text-anchor="middle" font-size="20" fill="${PALETTE.muted}" font-family="Georgia, serif">${fed ? 'a very full cat' : 'a hungry cat'}</text>
  </g>`;
}

/** The whole painted scene as one SVG string, given the world. */
export function sceneSvg(world) {
  const lit = world.lanternLit;
  return `
<svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" role="img"
     aria-label="Momo's dumpling stall at night: a cook behind a wooden counter, a bamboo steamer, a paper lantern and a stray cat">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${PALETTE.skyTop}"/><stop offset="1" stop-color="${PALETTE.skyBottom}"/>
    </linearGradient>
    <linearGradient id="awning" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${PALETTE.awningRed}"/><stop offset="0.5" stop-color="${PALETTE.awningCream}"/><stop offset="1" stop-color="${PALETTE.awningRed}"/>
    </linearGradient>
  </defs>
  <rect width="1280" height="720" fill="url(#sky)"/>
  ${stars()}
  <circle cx="1150" cy="70" r="34" fill="#f7ead0" opacity="0.9"/>
  <circle cx="1138" cy="62" r="30" fill="${PALETTE.skyTop}" opacity="0.55"/>
  <path d="M0 470 L120 420 L260 470 L400 415 L560 470 L720 420 L880 470 L1040 415 L1200 470 L1280 440 L1280 720 L0 720 Z" fill="#241a33"/>
  ${stringLights()}
  <rect x="60" y="180" width="1160" height="26" fill="url(#awning)"/>
  <rect x="60" y="206" width="1160" height="10" fill="${PALETTE.awningRed}" opacity="0.7"/>
  <line x1="80" y1="206" x2="80" y2="560" stroke="${PALETTE.woodDark}" stroke-width="10"/>
  <line x1="1200" y1="206" x2="1200" y2="560" stroke="${PALETTE.woodDark}" stroke-width="10"/>
  <rect x="80" y="330" width="1120" height="230" fill="#3a2a4a" opacity="0.55"/>
  <rect x="330" y="250" width="620" height="110" rx="10" fill="#241a33" stroke="#c9a86a" stroke-width="3"/>
  <text x="640" y="300" text-anchor="middle" font-size="44" fill="#f3e2c2" font-family="Georgia, serif" letter-spacing="4">MOMO'S DUMPLINGS</text>
  <text x="640" y="338" text-anchor="middle" font-size="22" fill="${PALETTE.muted}" font-family="Georgia, serif">pork · mushroom · midnight special — 3 coins</text>
  ${steamer(lit)}
  ${momo()}
  <rect x="420" y="520" width="440" height="40" rx="8" fill="${PALETTE.counter}"/>
  <rect x="420" y="560" width="440" height="120" fill="${PALETTE.wood}"/>
  <line x1="420" y1="600" x2="860" y2="600" stroke="${PALETTE.woodDark}" stroke-width="4"/>
  <line x1="420" y1="640" x2="860" y2="640" stroke="${PALETTE.woodDark}" stroke-width="4"/>
  <g>
    <ellipse cx="685" cy="512" rx="34" ry="10" fill="#000" opacity="0.3"/>
    <path d="M660 505 Q685 470 710 505 Z" fill="#d8a93c"/>
    <circle cx="685" cy="468" r="7" fill="#8a6a1c"/>
    <rect x="678" y="452" width="14" height="16" rx="4" fill="#d8a93c"/>
  </g>
  ${lantern(lit)}
  ${cat(world.catFed)}
  ${lit ? `<rect width="1280" height="720" fill="${PALETTE.glow}" opacity="0.08"/>` : ''}
</svg>`;
}

/** Hotspot buttons, positioned over the scene in percentages. */
export function hotspotButtons() {
  return HOTSPOTS.map(
    (spot) => `
    <button class="hotspot" data-hotspot="${spot.id}" type="button"
      style="left:${((spot.x / 1280) * 100).toFixed(2)}%;top:${((spot.y / 720) * 100).toFixed(2)}%;width:${((spot.w / 1280) * 100).toFixed(2)}%;height:${((spot.h / 720) * 100).toFixed(2)}%;"
      aria-label="${spot.label}">
      <span class="ring"></span><span class="tag">${spot.label}</span>
    </button>`,
  ).join('');
}
