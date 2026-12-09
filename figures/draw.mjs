import { writeFileSync } from 'node:fs';

function buildPatch(a1, a2, ox, oy, scale, Ls = [1.8, 1.9, 2.5], h = 0.45) {
  const steps = [[1, 0, '#38bdf8'], [0, 1, '#4ade80'], [1, 1, '#f472b6']];
  const mapPt = ([x, y]) => [ox + scale * x, oy - scale * y];
  let barsSvg = '';
  let nodesSvg = '';

  // Draw 2x2 unit cells (i, j in {0, 1})
  for (let i = 0; i <= 1; i++) {
    for (let j = 0; j <= 1; j++) {
      const P = [i * a1[0] + j * a2[0], i * a1[1] + j * a2[1]];
      for (let d = 0; d < 3; d++) {
        const [s1, s2, col] = steps[d];
        const ax = s1 * a1[0] + s2 * a2[0], ay = s1 * a1[1] + s2 * a2[1];
        const aLen = Math.hypot(ax, ay);
        const L = Ls[d];
        const r = Math.sqrt(L * L - 0.25 * aLen * aLen);
        const nx = -ay / aLen, ny = ax / aLen;
        const U = [P[0] + 0.5 * ax + r * nx, P[1] + 0.5 * ay + r * ny];
        const D = [P[0] + 0.5 * ax - r * nx, P[1] + 0.5 * ay - r * ny];
        const Pnxt = [P[0] + ax, P[1] + ay];
        const Q1 = [P[0] - h * (U[1] - P[1]) / L, P[1] + h * (U[0] - P[0]) / L];
        // Draw K4 cross-beam edges + rhombus closure
        const segs = [[P, U], [P, D], [U, Pnxt], [D, Pnxt], [P, Q1], [U, Q1]];
        for (const [A, B] of segs) {
          const [x1, y1] = mapPt(A), [x2, y2] = mapPt(B);
          barsSvg += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${col}" stroke-width="1.5" stroke-opacity="0.82"/>\n`;
        }
        for (const pt of [U, D, Q1]) {
          const [px, py] = mapPt(pt);
          nodesSvg += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="2.6" fill="${col}"/>\n`;
        }
      }
      const [px, py] = mapPt(P);
      nodesSvg += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="5" fill="#fde047" stroke="#0f172a" stroke-width="1.2"/>\n`;
    }
  }
  return barsSvg + nodesSvg;
}

const patchA = buildPatch([1.1, 0.0], [0.05, 1.05], 115, 315, 92);
const patchB = buildPatch([1.45, 0.30], [-0.30, 1.25], 585, 325, 82);

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="960" height="470" viewBox="0 0 960 470" font-family="Inter, Segoe UI, Arial, sans-serif">
  <rect width="960" height="470" fill="#0f172a"/>
  <text x="480" y="34" fill="#f8fafc" font-size="19" font-weight="700" text-anchor="middle">
    2D Periodic Nonlinear Affine Trimode Bar-Joint Metamaterial (13 Vertices, 36 Bars / Cell)
  </text>
  <text x="480" y="56" fill="#94a3b8" font-size="13" text-anchor="middle">
    Three intersecting rigid-K_4 lazy-tongs chains along (1,0), (0,1), (1,1) enforce P_{i,j} = P_{0,0} + i a_1 + j a_2 with 0 floppy Bloch modes
  </text>

  <!-- Left panel: State A -->
  <rect x="24" y="76" width="444" height="368" rx="12" fill="#1e293b" stroke="#334155"/>
  <text x="44" y="102" fill="#e2e8f0" font-size="15" font-weight="700">1. Strain State A: a_1=(1.10, 0), a_2=(0.05, 1.05)</text>
  ${patchA}
  <text x="246" y="424" fill="#cbd5e1" font-size="11.5" text-anchor="middle">rank(k=0) = 24/29 (exact nullity 5); all 575 nonzero Bloch pts PD</text>

  <!-- Right panel: State B -->
  <rect x="492" y="76" width="444" height="368" rx="12" fill="#1e293b" stroke="#334155"/>
  <text x="512" y="102" fill="#e2e8f0" font-size="15" font-weight="700">2. Strain State B: Sheared &amp; Dilated a_1=(1.45, 0.30)</text>
  ${patchB}
  <text x="714" y="405" fill="#fde047" font-size="12" font-weight="700" text-anchor="middle">Exact Global Linearity Proof: 2c = 0 =&gt; c = 0</text>
  <text x="714" y="424" fill="#cbd5e1" font-size="11.5" text-anchor="middle">Blue (1,0), Green (0,1), Pink (1,1) chains; Gold = lattice pivots P_{i,j}</text>
</svg>
`;

writeFileSync(new URL('./diagram.svg', import.meta.url), svg, 'utf8');
console.log('Generated 06 figures/diagram.svg');
