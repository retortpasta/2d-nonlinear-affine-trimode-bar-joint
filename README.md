# Explicit 2D Periodic Nonlinear Affine Trimode Bar-Joint Metamaterial

**Yusuke Saito** · December 9, 2026 · Unrefereed preprint

[Paper (PDF)](paper/main.pdf) · [日本語解説](README.ja.md) · [Proof](PROOF.md) · [Mechanics](MECHANICS.md) · [Statements](STATEMENTS.md) · [Sources](SOURCES.md)

An explicit 13-vertex, 36-bar 2D periodic rigid-bar and pin-joint framework solving the open problem posed by G. W. Milton (*J. Mech. Phys. Solids* **61**(7): 1561–1568, 2013, `arXiv:1206.0325v2`, Abstract) of constructing an explicit 2D bar-joint **nonlinear affine trimode metamaterial** without relying on infinitesimal or affine-only linearization.

![2D Periodic Nonlinear Affine Trimode Metamaterial](figures/diagram.svg)

## Headline Results

The unit cell shares one lattice pivot $P_{i,j}$ among three intersecting lazy-tongs chains along lattice directions $\mathbf{s}_0=(1,0)$, $\mathbf{s}_1=(0,1)$, and $\mathbf{s}_2=(1,1)$ (realized in 6 non-colliding stacked parallel planes via non-degenerate rigid-$K_4$ cross-beams):

1. **Open 3D Nonlinear Strain Region:** Smoothly realizes all Bravais lattices $(\mathbf{a}_1, \mathbf{a}_2)$ in the open 3D strain region $\{0 < |\mathbf{a}_d| < 2 L_d\ (d=0,1,2),\ \det(\mathbf{a}_1,\mathbf{a}_2) \ne 0\}$ modulo rigid motions.
2. **Global Nonlinear Affineness (`2c = 0 => c = 0`):** Every non-collapsed configuration of any finite patch is globally strictly affine, $P_{i,j} = P_{0,0} + i\mathbf{a}_1 + j\mathbf{a}_2$.
3. **Full-Bloch Infinitesimal Rigidity:** At $\mathbf{k} = (0,0)$, the $36 \times 29$ extended rigidity matrix has exact rank $24$ and exact nullity $5$ ($2$ translations + $3$ independent affine strains, zero spurious floppy modes); at all $\mathbf{k} \ne (0,0)$ in the Brillouin torus, $R(e^{ik_1}, e^{ik_2})$ has full column rank $26$.

## Quick Verification

```bash
node figures/draw.mjs
node verify.mjs
```

## Repository Contents

- [`PROOF.md`](PROOF.md) — Exact bar geometry, global $2\mathbf{c} = \mathbf{0}$ affineness proof, and full-Bloch $K_4$-elimination rigidity proof.
- [`STATEMENTS.md`](STATEMENTS.md) — Formal theorem statements and explicit trust boundaries.
- [`SOURCES.md`](SOURCES.md) — Primary bibliography and dated (`2026-12-08`) novelty audit.
- [`paper/main.tex`](paper/main.tex) — Self-contained LaTeX manuscript.
- [`verify.mjs`](verify.mjs) — Complex Hermitian Cholesky verification across 575 nonzero Bloch wavevectors at 3 distinct strain states.

## Scope & Transparency Notice

This work has not undergone external peer review; it was produced with AI assistance and verified both analytically and via `verify.mjs`.
