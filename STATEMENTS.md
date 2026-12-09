# Formal Statements and Trust Boundaries

## Theorem 1 (Explicit 2D Nonlinear Affine Trimode Framework)
Let $L_0, L_1, L_2, h > 0$ be fixed bar parameters. The 13-vertex, 36-bar periodic framework $\mathcal{F}(L_0, L_1, L_2, h)$ exhibits:
1. (**Open 3D Nonlinear Deformation Space:**) An exact smooth immersion $\mathcal{U} \to (\mathbb{R}^2)^{13} \times \mathrm{GL}_2(\mathbb{R})$ sweeping the entire open 3D strain set $\{0 < |\mathbf{a}_d| < 2 L_d\ (d=0,1,2),\ \det(\mathbf{a}_1, \mathbf{a}_2) \ne 0\}$ modulo $\mathrm{SO}(2)$ with constant bar lengths.
2. (**Global Nonlinear Affineness:**) Every non-collapsed bar-length-preserving embedding of any finite rectangular patch satisfies $P_{i,j} = P_{0,0} + i\mathbf{a}_1 + j\mathbf{a}_2$.
3. (**Full-Bloch Rigidity:**) At every $(\mathbf{a}_1,\mathbf{a}_2) \in \mathcal{U}$, $\dim \ker R_{\mathrm{ext}}(0,0) = 5$ ($2$ translations + $3$ affine strains) and $\ker R(e^{ik_1}, e^{ik_2}) = \{0\}$ for all $(k_1, k_2) \in [0, 2\pi)^2 \setminus \{(0,0)\}$.

## Trust Boundaries

| Claim | Verification Status |
| :--- | :--- |
| Global nonlinear affineness ($2\mathbf{c} = \mathbf{0} \implies \mathbf{c} = \mathbf{0}$) | Pure algebraic proof for all finite patches (`PROOF.md` §2). |
| Exact bar lengths (error $< 10^{-13}$) and finite-difference affine modes | Numerically verified at 3 generic strain states (`verify.mjs`). |
| Rank `24/29` at $\mathbf{k}=(0,0)$ & full rank `26/26` on $24\times 24$ Brillouin grid | Verified via Gaussian elimination and complex Hermitian Cholesky factorization of $R^*R$ across all 575 nonzero grid wavevectors (`verify.mjs`); continuous analytic $K_4$-elimination argument given in `PROOF.md` §3. |
