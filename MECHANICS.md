# Mechanics Model and Rigidity Idealizations

This note documents the structural-mechanics model, kinematic assumptions, and Bloch-wave rigidity verification underlying the 13-vertex, 36-bar periodic trimode framework in [`PROOF.md`](PROOF.md) and [`verify.mjs`](verify.mjs).

## 1. Ideal Pin-Jointed Rigid-Bar Model

- **Elements:** Massless, inextensible rigid bars connecting ideal frictionless pin joints in $\mathbb{R}^2$. Each bar $(i, j)$ with lattice shift $\mathbf{m} \in \mathbb{Z}^2$ enforces the exact finite-strain length constraint
  $$\|\mathbf{x}_j + \mathbf{A}\mathbf{m} - \mathbf{x}_i\|^2 = L_{ij}^2,$$
  where $\mathbf{A} = [\mathbf{a}_1, \mathbf{a}_2] \in \mathrm{GL}_2(\mathbb{R})$ is the periodic Bravais lattice matrix.
- **Unit Cell Topology:** $13$ vertices and $36$ bars per unit cell, formed by intersecting three families of rigid-$K_4$ lazy-tongs (pantograph) chains running along lattice directions $(1, 0)$, $(0, 1)$, and $(1, 1)$.
- **Crossing Bars:** As in standard 2D mathematical bar-joint rigidity theory (Milton, *JMPS* 2013, `arXiv:1206.0325v2`), non-incident bars that cross in projection are assumed to pass in parallel offset planes without collision.

## 2. Global Nonlinear Affine Trimode Manifold

- Under any finite homogeneous deformation $\mathbf{F} \in \mathrm{GL}_2^+(\mathbb{R})$ within the open kinematic domain where each lazy-tongs scissor angle remains strictly inside $(0, \pi)$, the three independent lattice invariants $(\|\mathbf{a}_1\|, \|\mathbf{a}_2\|, \mathbf{a}_1 \cdot \mathbf{a}_2)$ vary freely ($3$ macroscopic strain degrees of freedom — a *trimode* material).
- Exact algebraic elimination in `PROOF.md` shows that the periodic displacement correction vector satisfies $2\mathbf{c} = \mathbf{0}$, forcing every sub-lattice node to follow the macroscopic affine deformation **globally and nonlinearly**, not merely infinitesimally.

## 3. Infinitesimal and Bloch-Wave Rigidity Checks

- **Zone center ($\mathbf{k} = \mathbf{0}$):** The $36 \times 29$ extended compatibility matrix (26 internal nodal displacements + 3 symmetric macroscopic strain components) has exact rank $24$, leaving nullity $5 = 2$ rigid translations $+ 3$ macroscopic affine trimodes (zero spurious internal zero-energy mechanisms).
- **Nonzero Bloch wavevectors ($\mathbf{k} \ne \mathbf{0}$):** Across all $575$ nonzero wavevectors on a $24 \times 24$ Brillouin-zone grid evaluated at three distinct finite strain states, the $26 \times 26$ complex Hermitian dynamical / stiffness matrix $\mathbf{R}(\mathbf{k})^\dagger \mathbf{R}(\mathbf{k})$ passes exact Hermitian Cholesky factorization, certifying positive definiteness and the absence of finite-wavelength floppy modes.

## 4. Scope and Physical Limitations

- The model assumes ideal zero-clearance pins, infinitely stiff bars, and no self-collision at crossing bars; finite-thickness joint clearances, bar bending compliance, and fabrication tolerances are not modeled.
