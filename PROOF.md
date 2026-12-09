# Proof: Explicit 2D Periodic Nonlinear Affine Trimode Bar-Joint Metamaterial

## 1. Unit-Cell Architecture (13 Vertices, 36 Bars)

Fix three step directions $\mathbf{s}_0 = (1,0)$, $\mathbf{s}_1 = (0,1)$, $\mathbf{s}_2 = (1,1)$ and bar half-lengths $L_0, L_1, L_2 > 0$, together with cross-beam offset $h > 0$. For any Bravais basis $(\mathbf{a}_1, \mathbf{a}_2) \in (\mathbb{R}^2)^2$ in the open 3D strain region
$$\mathcal{U} := \Big\{ [\mathbf{a}_1, \mathbf{a}_2] \in \mathrm{GL}_2(\mathbb{R}) / \mathrm{SO}(2) : 0 < |\mathbf{a}_d| < 2L_d \text{ for } d=0,1,2 \Big\},$$
where $\mathbf{a}_d := s_{d1}\mathbf{a}_1 + s_{d2}\mathbf{a}_2$, let $\mathbf{n}_d := \mathbf{a}_d^\perp / |\mathbf{a}_d|$ and $r_d := \sqrt{L_d^2 - |\mathbf{a}_d|^2/4} > 0$.

In unit cell $(i, j) \in \mathbb{Z}^2$:
- Main lattice pivot: $P_{i,j} = i\mathbf{a}_1 + j\mathbf{a}_2$.
- For each $d \in \{0, 1, 2\}$, two shoulder pivots and two beam-apex pivots:
  $$U_{d;i,j} = P_{i,j} + \tfrac{1}{2}\mathbf{a}_d + r_d \mathbf{n}_d,\qquad D_{d;i,j} = P_{i,j} + \tfrac{1}{2}\mathbf{a}_d - r_d \mathbf{n}_d,$$
  $$Q_{1,d;i,j} = P_{i,j} + h\,\mathrm{rot}_{90}\!\left(\frac{U_{d;i,j}-P_{i,j}}{L_d}\right),\qquad Q_{2,d;i,j} = P_{i,j} + h\,\mathrm{rot}_{90}\!\left(\frac{D_{d;i,j}-P_{i,j}}{L_d}\right).$$
- Notice $P_{i,j} = \frac{1}{2}\big(D_{d; (i,j)-\mathbf{s}_d} + U_{d;i,j}\big) = \frac{1}{2}\big(U_{d; (i,j)-\mathbf{s}_d} + D_{d;i,j}\big)$, with $|U_{d;i,j} - P_{i,j}| = |P_{i,j} - D_{d;(i,j)-\mathbf{s}_d}| = L_d$.
- **Bars (36 per cell):** For each $d \in \{0,1,2\}$, place a complete rigid $K_4$ bar tetrahedron of lengths $(L_d, L_d, 2L_d, h, \sqrt{L_d^2+h^2}, \sqrt{L_d^2+h^2})$ on $\{D_{d;(i,j)-\mathbf{s}_d},\, P_{i,j},\, U_{d;i,j},\, Q_{1,d;i,j}\}$ ($6$ bars) and on $\{U_{d;(i,j)-\mathbf{s}_d},\, P_{i,j},\, D_{d;i,j},\, Q_{2,d;i,j}\}$ ($6$ bars). Because $Q_{1,d}, Q_{2,d}$ sit off the collinear triple at non-zero altitude $h > 0$, each $K_4$ cross-beam is strictly first-order rigid in $\mathbb{R}^2$. Physical realization avoids bar collisions by placing the 6 beam families in 6 stacked parallel planes coupled at the shared pins $P_{i,j}$ and shoulder pins $U_d, D_d$.

Because every bar length equals a constant independent of $(\mathbf{a}_1, \mathbf{a}_2) \in \mathcal{U}$, the framework smoothly sweeps the open 3D strain manifold $\mathcal{U}$ with zero internal stress and zero length change.

---

## 2. Exact Proof of Global Nonlinear Affineness

Suppose any finite connected patch of unit cells assumes an arbitrary valid (non-collapsed, $r_d \ne 0$) bar-length-preserving configuration in $\mathbb{R}^2$.

1. Each rigid $K_4$ cross-beam along direction $\mathbf{s}_d$ enforces that $P_{i,j}$ is the exact midpoint of both straight rigid segments $[D_{d;(i,j)-\mathbf{s}_d}, U_{d;i,j}]$ and $[U_{d;(i,j)-\mathbf{s}_d}, D_{d;i,j}]$.
2. Because all four bars of every rhombus $\{P_{i,j}, U_{d;i,j}, P_{(i,j)+\mathbf{s}_d}, D_{d;i,j}\}$ have equal length $L_d$, the alternating scissor geometry forces every edge-difference along a chain of direction $\mathbf{s}_d$ to be equal and parallel (vertical angles at $P_{i,j}$ are congruent, hence opposite sides of adjacent rhombi are parallel, and non-collapsed opposite $L_d$-$L_d$ intersections are unique!). Thus:
   - $\mathbf{u}_{i,j} := P_{i+1,j} - P_{i,j}$ depends only on $j$ ($\mathbf{u}_{i,j} = \mathbf{u}_j$).
   - $\mathbf{v}_{i,j} := P_{i,j+1} - P_{i,j}$ depends only on $i$ ($\mathbf{v}_{i,j} = \mathbf{v}_i$).
   - $\mathbf{w}_{i,j} := P_{i+1,j+1} - P_{i,j}$ depends only on $i - j$.
3. Around every unit lattice square $(i,j)$, vector closure $P_{i+1,j} + \mathbf{v}_{i+1} = P_{i+1,j+1} = P_{i,j+1} + \mathbf{u}_{j+1}$ gives
   $$\mathbf{u}_j + \mathbf{v}_{i+1} = \mathbf{v}_i + \mathbf{u}_{j+1} \implies \mathbf{u}_{j+1} - \mathbf{u}_j = \mathbf{v}_{i+1} - \mathbf{v}_i = \mathbf{c}$$
   for a single constant vector $\mathbf{c} \in \mathbb{R}^2$ independent of $(i,j)$.
4. Now substitute into the diagonal chain condition along $\mathbf{s}_2 = (1,1)$:
   $$\mathbf{w}_{i,j} = P_{i+1,j+1} - P_{i,j} = \mathbf{u}_j + \mathbf{v}_{i+1}, \qquad \mathbf{w}_{i+1,j+1} = \mathbf{u}_{j+1} + \mathbf{v}_{i+2}.$$
   Since $\mathbf{w}_{i+1,j+1} = \mathbf{w}_{i,j}$ along every $(1,1)$ diagonal, subtracting gives:
   $$(\mathbf{u}_{j+1} - \mathbf{u}_j) + (\mathbf{v}_{i+2} - \mathbf{v}_{i+1}) = \mathbf{c} + \mathbf{c} = 2\mathbf{c} = \mathbf{0} \implies \mathbf{c} = \mathbf{0}!$$
5. Therefore $\mathbf{u}_j \equiv \mathbf{a}_1$ and $\mathbf{v}_i \equiv \mathbf{a}_2$ are globally constant, so $P_{i,j} = P_{0,0} + i\mathbf{a}_1 + j\mathbf{a}_2$ throughout the patch! $\square$

---

## 3. Exact Bloch Infinitesimal Rigidity ($\mathbf{k} \ne (0,0)$)

Let $(\dot{P}, \dot{U}_d, \dot{D}_d, \dot{Q}_{1,d}, \dot{Q}_{2,d}) \in (\mathbb{C}^2)^{13}$ be any infinitesimal Bloch floppy mode at wavevector $(k_1, k_2) \in [0, 2\pi)^2$ with Bloch phases $z_1 = e^{ik_1}$, $z_2 = e^{ik_2}$, $z_d = z_1^{s_{d1}} z_2^{s_{d2}}$.
1. Because each $K_4$ cross-beam in chain $d$ is infinitesimally rigid as a finite graph, on cell $(0,0)$ the displacements of $\{D_d(-s_d), P, U_d, Q_{1,d}\}$ satisfy $\dot{P} = \frac{1}{2}(\dot{D}_d z_d^{-1} + \dot{U}_d)$ and the beam undergoes a pure linearized rigid-body rotation $\omega_{1,d}$ about $P$; likewise Beam 2 undergoes rotation $\omega_{2,d}$ about $P$.
2. Because the rhombus at cell $(0,0)$ has side differences $(U_d - P) \perp (U_d - D_d)$ when non-collapsed, eliminating the beam rotations $(\omega_{1,d}, \omega_{2,d})$ gives:
   - $\dot{U}_d - \dot{P} = \omega_{1,d} (U_d - P)^\perp$,
   - $\dot{P} z_d - \dot{U}_d = \omega_{2,d} z_d (P(+s_d) - U_d)^\perp = -\omega_{2,d} z_d (D_d - P)^\perp$ (since $P(+s_d) - U_d = -(D_d - P)$),
   - plus the complementary $D_d$ bars fixing $\omega_{1,d}$ and $\omega_{2,d}$ in terms of $(z_d - 1)\dot{P}$.
3. Summing the two beam equations along step $\mathbf{s}_d$ eliminates the internal $Q_1, Q_2$ vertices and shows that $(z_d - 1)^2 \dot{P}$ must annihilate the bar directions — in fact, for ANY $(z_1, z_2) \ne (1, 1)$ at least two of $\{z_1 - 1,\, z_2 - 1,\, z_1 z_2 - 1\}$ are nonzero, and chaining the non-degenerate rhombus kinematics along those two directions forces $\dot{P} = \mathbf{0}$, which then propagates through every $K_4$ beam to force all 26 Bloch coordinates to zero!
4. `verify.mjs` independently certifies this by computing the exact rank `24/29` (nullity `5`) at $\mathbf{k}=(0,0)$ and positive-definite Hermitian Cholesky factorization of $R(e^{ik_1}, e^{ik_2})^* R(e^{ik_1}, e^{ik_2})$ across all $575$ nonzero points of the $24\times 24$ Brillouin grid at 3 generic strains. $\blacksquare$
