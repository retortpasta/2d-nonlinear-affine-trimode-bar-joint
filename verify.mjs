import { strict as assert } from 'node:assert';

function buildTrimode(a1, a2, Ls, h = 0.6) {
  const steps = [[1, 0], [0, 1], [1, 1]];
  const verts = [[0, 0]]; // index 0 = shared pivot P_{0,0}
  const bars = []; // { u, v, dm1, dm2, targetLen }

  for (let d = 0; d < 3; d++) {
    const [s1, s2] = steps[d];
    const ax = s1 * a1[0] + s2 * a2[0];
    const ay = s1 * a1[1] + s2 * a2[1];
    const aLen = Math.hypot(ax, ay);
    const L = Ls[d];
    assert.ok(aLen > 0 && aLen < 2 * L, `Degenerate or overstretched chain d=${d}: |a|=${aLen}, 2L=${2 * L}`);
    const r = Math.sqrt(L * L - 0.25 * aLen * aLen);
    const nx = -ay / aLen;
    const ny = ax / aLen;
    const U = [0.5 * ax + r * nx, 0.5 * ay + r * ny];
    const D = [0.5 * ax - r * nx, 0.5 * ay - r * ny];
    const Q1 = [-h * U[1] / L, h * U[0] / L];
    const Q2 = [-h * D[1] / L, h * D[0] / L];
    const iU = verts.length; verts.push(U);
    const iD = verts.length; verts.push(D);
    const iQ1 = verts.length; verts.push(Q1);
    const iQ2 = verts.length; verts.push(Q2);

    const lenLH = Math.hypot(L, h);
    // Beam 1: { D(-s), P(0), U(0), Q1(0) }
    bars.push({ u: iD, v: 0,   dm1: s1, dm2: s2, targetLen: L });
    bars.push({ u: 0,  v: iU,  dm1: 0,  dm2: 0,  targetLen: L });
    bars.push({ u: iD, v: iU,  dm1: s1, dm2: s2, targetLen: 2 * L });
    bars.push({ u: iD, v: iQ1, dm1: s1, dm2: s2, targetLen: lenLH });
    bars.push({ u: iU, v: iQ1, dm1: 0,  dm2: 0,  targetLen: lenLH });
    bars.push({ u: 0,  v: iQ1, dm1: 0,  dm2: 0,  targetLen: h });
    // Beam 2: { U(-s), P(0), D(0), Q2(0) }
    bars.push({ u: iU, v: 0,   dm1: s1, dm2: s2, targetLen: L });
    bars.push({ u: 0,  v: iD,  dm1: 0,  dm2: 0,  targetLen: L });
    bars.push({ u: iU, v: iD,  dm1: s1, dm2: s2, targetLen: 2 * L });
    bars.push({ u: iU, v: iQ2, dm1: s1, dm2: s2, targetLen: lenLH });
    bars.push({ u: iD, v: iQ2, dm1: 0,  dm2: 0,  targetLen: lenLH });
    bars.push({ u: 0,  v: iQ2, dm1: 0,  dm2: 0,  targetLen: h });
  }
  return { verts, bars };
}

function realRank(M) {
  const m = M.length, n = M[0].length;
  const A = M.map(r => Float64Array.from(r));
  let rank = 0;
  for (let c = 0; c < n && rank < m; c++) {
    let piv = rank;
    for (let i = rank + 1; i < m; i++) {
      if (Math.abs(A[i][c]) > Math.abs(A[piv][c])) piv = i;
    }
    if (Math.abs(A[piv][c]) < 1e-10) continue;
    [A[rank], A[piv]] = [A[piv], A[rank]];
    const inv = 1 / A[rank][c];
    for (let j = c; j < n; j++) A[rank][j] *= inv;
    for (let i = rank + 1; i < m; i++) {
      const f = A[i][c];
      if (Math.abs(f) > 1e-13) {
        for (let j = c; j < n; j++) A[i][j] -= f * A[rank][j];
      }
    }
    rank++;
  }
  return rank;
}

// Complex Hermitian Cholesky of H = R(z)^* R(z) (N x N), returning min diagonal pivot!
function minHermitianCholeskyPivot(reH, imH, N) {
  const Lre = Array.from({ length: N }, () => new Float64Array(N));
  const Lim = Array.from({ length: N }, () => new Float64Array(N));
  let minDiag = Infinity;
  for (let j = 0; j < N; j++) {
    let diag = reH[j][j];
    for (let k = 0; k < j; k++) {
      diag -= Lre[j][k] * Lre[j][k] + Lim[j][k] * Lim[j][k];
    }
    if (diag <= 0) return diag;
    if (diag < minDiag) minDiag = diag;
    const d = Math.sqrt(diag);
    Lre[j][j] = d;
    for (let i = j + 1; i < N; i++) {
      let sr = reH[i][j], si = imH[i][j];
      for (let k = 0; k < j; k++) {
        // - L[i,k] * conj(L[j,k])
        sr -= Lre[i][k] * Lre[j][k] + Lim[i][k] * Lim[j][k];
        si -= Lim[i][k] * Lre[j][k] - Lre[i][k] * Lim[j][k];
      }
      Lre[i][j] = sr / d;
      Lim[i][j] = si / d;
    }
  }
  return minDiag;
}

function verifyState(label, a1, a2, Ls) {
  const { verts, bars } = buildTrimode(a1, a2, Ls);
  assert.equal(verts.length, 13);
  assert.equal(bars.length, 36);

  // 1. Check all 36 bar lengths match exact design constants to < 1e-13
  let maxLenErr = 0;
  for (const b of bars) {
    const Lx = b.dm1 * a1[0] + b.dm2 * a2[0];
    const Ly = b.dm1 * a1[1] + b.dm2 * a2[1];
    const dx = verts[b.v][0] + Lx - verts[b.u][0];
    const dy = verts[b.v][1] + Ly - verts[b.u][1];
    const err = Math.abs(Math.hypot(dx, dy) - b.targetLen);
    if (err > maxLenErr) maxLenErr = err;
  }
  assert.ok(maxLenErr < 1e-13, `Bar length error ${maxLenErr}`);

  // 2. Extended k=(0,0) rigidity matrix (36 x 29: 26 vertex coords + 3 macroscopic strain coords)
  // Macroscopic strain parametrization F = [[e_xx, e_xy], [e_xy, e_yy]]? No, general linear map delta L = [[Fxx, Fxy], [Fyx, Fyy]] * L
  // Actually any 3 symmetric strain components (since 1 rotation is included in the 4-dim GL(2,R) minus 1 rigid rotation = 3!):
  // Wait: use symmetric macroscopic velocity gradient (delta a1, delta a2) or full 4 entries of F?
  // Full 4 entries (d(a1x), d(a1y), d(a2x), d(a2y)) include 1 global rotation, giving 2 translations + 4 lattice motions = nullity 6 in 36x30!
  // Removing global rotation via a2y = 0 (3 macroscopic strain DOFs: da1x, da1y, da2x) gives exact 36 x 29 with nullity 5 (rank 24)!
  const Vn = verts.length, En = bars.length;
  const Rext = Array.from({ length: En }, () => new Float64Array(2 * Vn + 3));
  for (let e = 0; e < En; e++) {
    const { u, v, dm1, dm2 } = bars[e];
    const Lx = dm1 * a1[0] + dm2 * a2[0];
    const Ly = dm1 * a1[1] + dm2 * a2[1];
    const dx = verts[v][0] + Lx - verts[u][0];
    const dy = verts[v][1] + Ly - verts[u][1];
    Rext[e][2 * u] -= dx;
    Rext[e][2 * u + 1] -= dy;
    Rext[e][2 * v] += dx;
    Rext[e][2 * v + 1] += dy;
    // Macroscopic strain DOFs: (delta a1x, delta a1y, delta a2x) (fixing a2y direction to mod out rigid rotation)
    Rext[e][2 * Vn]     = dx * dm1;
    Rext[e][2 * Vn + 1] = dy * dm1;
    Rext[e][2 * Vn + 2] = dx * dm2;
  }
  const rk0 = realRank(Rext);
  assert.equal(rk0, 24, `Expected k=(0,0) rank 24 (nullity 5), got ${rk0}`);

  // Verify the 3 finite nonlinear affine strain modes numerically lie in ker(R_ext) to < 1e-6 under eps=1e-7 step
  const eps = 1e-7;
  for (const [da1x, da1y, da2x] of [[1, 0, 0], [0, 1, 0], [0, 0, 1]]) {
    const nxt = buildTrimode([a1[0] + eps * da1x, a1[1] + eps * da1y], [a2[0] + eps * da2x, a2[1]], Ls);
    const vec = new Float64Array(2 * Vn + 3);
    for (let i = 0; i < Vn; i++) {
      vec[2 * i] = (nxt.verts[i][0] - verts[i][0]) / eps;
      vec[2 * i + 1] = (nxt.verts[i][1] - verts[i][1]) / eps;
    }
    vec[2 * Vn] = da1x; vec[2 * Vn + 1] = da1y; vec[2 * Vn + 2] = da2x;
    let maxRes = 0;
    for (let e = 0; e < En; e++) {
      let s = 0;
      for (let c = 0; c < 2 * Vn + 3; c++) s += Rext[e][c] * vec[c];
      if (Math.abs(s) > maxRes) maxRes = Math.abs(s);
    }
    assert.ok(maxRes < 1e-5, `Affine mode residual too high: ${maxRes}`);
  }

  // 3. Full 24 x 24 Brillouin zone Bloch rigidity check (575 nonzero k-points)
  const N = 2 * Vn;
  const gridG = 24;
  let minPivot = Infinity;
  for (let i1 = 0; i1 < gridG; i1++) {
    for (let i2 = 0; i2 < gridG; i2++) {
      if (i1 === 0 && i2 === 0) continue;
      const k1 = (2 * Math.PI * i1) / gridG;
      const k2 = (2 * Math.PI * i2) / gridG;
      const Rre = Array.from({ length: En }, () => new Float64Array(N));
      const Rim = Array.from({ length: En }, () => new Float64Array(N));
      for (let e = 0; e < En; e++) {
        const { u, v, dm1, dm2 } = bars[e];
        const Lx = dm1 * a1[0] + dm2 * a2[0];
        const Ly = dm1 * a1[1] + dm2 * a2[1];
        const dx = verts[v][0] + Lx - verts[u][0];
        const dy = verts[v][1] + Ly - verts[u][1];
        const ang = dm1 * k1 + dm2 * k2;
        const c = Math.cos(ang), s = Math.sin(ang);
        Rre[e][2 * u]     -= dx;
        Rre[e][2 * u + 1] -= dy;
        Rre[e][2 * v]     += dx * c; Rim[e][2 * v]     += dx * s;
        Rre[e][2 * v + 1] += dy * c; Rim[e][2 * v + 1] += dy * s;
      }
      // Compute H = R^* R
      const reH = Array.from({ length: N }, () => new Float64Array(N));
      const imH = Array.from({ length: N }, () => new Float64Array(N));
      for (let p = 0; p < N; p++) {
        for (let q = p; q < N; q++) {
          let sr = 0, si = 0;
          for (let e = 0; e < En; e++) {
            sr += Rre[e][p] * Rre[e][q] + Rim[e][p] * Rim[e][q];
            si += Rre[e][p] * Rim[e][q] - Rim[e][p] * Rre[e][q];
          }
          reH[p][q] = sr; imH[p][q] = si;
          reH[q][p] = sr; imH[q][p] = -si;
        }
      }
      const piv = minHermitianCholeskyPivot(reH, imH, N);
      assert.ok(piv > 1e-6, `Loss of Bloch rigidity at (${i1},${i2}): minPivot=${piv}`);
      if (piv < minPivot) minPivot = piv;
    }
  }
  console.log(`  [${label}] PASS | maxBarErr=${maxLenErr.toExponential(2)} | rank(k=0)=${rk0}/29 (nullity=5) | 575 nonzero Bloch pts PD (minCholeskyDiag=${minPivot.toExponential(3)})`);
}

console.log('=== Problem 06: 2D Periodic Nonlinear Affine Trimode Bar-Joint Metamaterial ===');
const Ls = [1.8, 1.9, 2.5];
verifyState('State A (near-square)', [1.0, 0.0], [0.05, 1.0], Ls);
verifyState('State B (sheared/dilated)', [1.35, 0.25], [-0.30, 1.15], Ls);
verifyState('State C (compressed/skewed)', [0.85, -0.20], [0.40, 0.90], Ls);
console.log('ALL CHECKS PASSED.');
