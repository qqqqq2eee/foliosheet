// 12 verified, exam-ready STEM & university starter cheat sheets (+ Blank).
// All LaTeX formulas are verified against latex-mathml.js by tests/templates.test.mjs.

const r = String.raw;
const B = '`';

export const TEMPLATES = [
  {
    id: 'calculus-1-2',
    title: 'Calculus I & II',
    titleZh: '微积分 I & II',
    category: 'Math',
    pro: false,
    descEn: 'Limits, derivatives, integration techniques, series convergence tests, and Taylor expansions.',
    descZh: '极限、导数、积分技巧、级数收敛判别法与泰勒展开。',
    settings: { paper: 'letter', orientation: 'landscape', columns: 3, targetPages: 1, theme: 'stem', font: 'sans', fontSizePt: 7.0, lineHeight: 1.18, marginMm: 5.5 },
    markdown: r`# Calculus I & II — Exam Reference
> Limits · Derivatives · Integrals · Infinite Series · Taylor

## Limits & Continuity [blue]
- **Special limits:** $\lim_{x\to 0}\frac{\sin x}{x} = 1$, $\lim_{x\to 0}\frac{1-\cos x}{x} = 0$, $\lim_{n\to\infty}\left(1+\frac{x}{n}\right)^n = e^x$
- **Squeeze:** $g(x)\le f(x)\le h(x)$ and $\lim g = \lim h = L \implies \lim f = L$.
- **L'Hôpital:** If $\frac{0}{0}$ or $\frac{\infty}{\infty}$, then $\lim \frac{f(x)}{g(x)} = \lim \frac{f'(x)}{g'(x)}$.
- **Indeterminate forms:** Rewrite $0\cdot\infty$, $\infty-\infty$ as fractions; use $y = e^{\ln y}$ for $1^\infty, 0^0, \infty^0$.
- **IVT:** $f$ continuous on $[a,b]$ hits every value between $f(a)$ and $f(b)$.

> [!thm] Mean Value Theorem (MVT)
> Continuous on $[a,b]$, differentiable on $(a,b)$ $\implies \exists c\in(a,b)$ with $f'(c) = \frac{f(b)-f(a)}{b-a}$.

## Differentiation Rules [emerald]
- **Product:** $(fg)' = f'g + fg'$ · **Quotient:** $\left(\frac{f}{g}\right)' = \frac{f'g - fg'}{g^2}$
- **Chain:** $\frac{d}{dx}f(g(x)) = f'(g(x))g'(x)$
- **Inverse:** $(f^{-1})'(y) = \frac{1}{f'(f^{-1}(y))}$

| $f(x)$ | $f'(x)$ | $f(x)$ | $f'(x)$ |
| :--- | :--- | :--- | :--- |
| $x^n$ | $nx^{n-1}$ | $\sin x / \cos x$ | $\cos x / -\sin x$ |
| $a^x$ | $a^x \ln a$ | $\tan x$ | $\sec^2 x$ |
| $\ln|x|$ | $1/x$ | $\sec x$ | $\sec x \tan x$ |
| $\arcsin x$ | $\frac{1}{\sqrt{1-x^2}}$ | $\arctan x$ | $\frac{1}{1+x^2}$ |

- **2nd Deriv. Test:** $f'(c)=0$: $f''(c)>0 \to$ local min; $f''(c)<0 \to$ local max.

## Integration Core [violet]
- **FTC I:** $\frac{d}{dx}\int_a^{g(x)} f(t)\,dt = f(g(x))g'(x)$ · **FTC II:** $\int_a^b f(x)\,dx = F(b)-F(a)$
- **By Parts (LIATE):** $\int u\,dv = uv - \int v\,du$ *(Log, Inv trig, Alg, Trig, Exp)*
- **Key integrals:**
  - $\int \tan x\,dx = -\ln|\cos x| + C$
  - $\int \sec x\,dx = \ln|\sec x + \tan x| + C$
  - $\int \frac{dx}{a^2+x^2} = \frac{1}{a}\arctan\frac{x}{a} + C$
  - $\int \frac{dx}{\sqrt{a^2-x^2}} = \arcsin\frac{x}{a} + C$
- **Trig Identities:** $\sin^2 x = \frac{1-\cos 2x}{2}$, $\cos^2 x = \frac{1+\cos 2x}{2}$, $1+\tan^2 x = \sec^2 x$.

| Expression | Substitution | Identity Used |
| :--- | :--- | :--- |
| $\sqrt{a^2-x^2}$ | $x = a\sin\theta$ | $1-\sin^2\theta = \cos^2\theta$ |
| $\sqrt{a^2+x^2}$ | $x = a\tan\theta$ | $1+\tan^2\theta = \sec^2\theta$ |
| $\sqrt{x^2-a^2}$ | $x = a\sec\theta$ | $\sec^2\theta-1 = \tan^2\theta$ |

## Applications & Polar [teal]
- **Arc length:** $L = \int_a^b \sqrt{1+[f'(x)]^2}\,dx = \int_\alpha^\beta \sqrt{\left(\frac{dx}{dt}\right)^2+\left(\frac{dy}{dt}\right)^2}\,dt$
- **Washer:** $V = \pi\int_a^b (R^2-r^2)\,dx$ · **Shell:** $V = 2\pi\int_a^b x\,f(x)\,dx$
- **Average value:** $f_{\text{avg}} = \frac{1}{b-a}\int_a^b f(x)\,dx$
- **Polar area:** $A = \frac{1}{2}\int_\alpha^\beta r(\theta)^2\,d\theta$ with $x=r\cos\theta$, $y=r\sin\theta$.

## Series Convergence Tests [amber]
| Test | Condition / Compute | Converges if |
| :--- | :--- | :--- |
| $n$-th Term | $\lim_{n\to\infty} a_n$ | $\neq 0 \implies$ **div** |
| Geometric | $\sum ar^n$ | $|r|<1$; sum $\frac{a}{1-r}$ |
| $p$-Series | $\sum 1/n^p$ | $p > 1$ |
| Integral | $f\ge 0$, cont., decr. | $\int_1^\infty f(x)\,dx < \infty$ |
| Limit Comp. | $L = \lim a_n/b_n > 0$ | Same as $\sum b_n$ |
| Ratio | $L = \lim |a_{n+1}/a_n|$ | $L<1$ ($L>1$ div) |
| Root | $L = \lim |a_n|^{1/n}$ | $L<1$ ($L>1$ div) |
| Alternating | $\sum (-1)^n b_n$ | $b_n \downarrow 0$ |

> [!warn] Common Traps
> 1. $\lim a_n = 0$ does **NOT** prove convergence (e.g. $\sum 1/n$ diverges).
> 2. Always test **both endpoints** separately for interval of convergence.

## Taylor & Maclaurin Series [rose]
$$f(x) = \sum_{n=0}^{\infty} \frac{f^{(n)}(a)}{n!}(x-a)^n, \qquad |R_n(x)| \le \frac{M}{(n+1)!}|x-a|^{n+1}$$
- $\frac{1}{1-x} = \sum_{n=0}^\infty x^n = 1 + x + x^2 + \cdots$ · $(|x|<1)$
- $e^x = \sum_{n=0}^\infty \frac{x^n}{n!} = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots$ · $(R=\infty)$
- $\sin x = \sum_{n=0}^\infty \frac{(-1)^n x^{2n+1}}{(2n+1)!} = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots$ · $(R=\infty)$
- $\cos x = \sum_{n=0}^\infty \frac{(-1)^n x^{2n}}{(2n)!} = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \cdots$ · $(R=\infty)$
- $\ln(1+x) = \sum_{n=1}^\infty \frac{(-1)^{n-1}x^n}{n} = x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots$ · $(-1<x\le 1)$
- $\arctan x = \sum_{n=0}^\infty \frac{(-1)^n x^{2n+1}}{2n+1} = x - \frac{x^3}{3} + \frac{x^5}{5} - \cdots$ · $(|x|\le 1)$
- **Alt. series error:** $|R_n| \le b_{n+1}$ (first omitted term).`,
  },
  {
    id: 'linear-algebra',
    title: 'Linear Algebra',
    titleZh: '线性代数',
    category: 'Math',
    pro: false,
    descEn: 'Matrix ops, determinants, Four Fundamental Subspaces, eigenvalues, orthogonality, and SVD.',
    descZh: '矩阵运算、行列式、四个基本子空间、特征值、正交投影与 SVD。',
    settings: { paper: 'letter', orientation: 'landscape', columns: 3, targetPages: 1, theme: 'stem', font: 'sans', fontSizePt: 7.0, lineHeight: 1.19, marginMm: 5.5 },
    markdown: r`# Linear Algebra — Exam Reference
> Subspaces · Determinants · Eigenvalues · Orthogonality · SVD

## Systems & Four Subspaces [blue]
For $A \in \mathbb{R}^{m\times n}$ with rank $r$ (number of pivots in $\text{rref}(A)$):

| Subspace | Lives in | Dim | Basis |
| :--- | :--- | :--- | :--- |
| Column $\mathcal{C}(A)$ | $\mathbb{R}^m$ | $r$ | Pivot cols of **original** $A$ |
| Row $\mathcal{C}(A^T)$ | $\mathbb{R}^n$ | $r$ | Nonzero rows of $\text{rref}(A)$ |
| Null $\mathcal{N}(A)$ | $\mathbb{R}^n$ | $n-r$ | Special solutions ($Ax=0$) |
| Left Null $\mathcal{N}(A^T)$ | $\mathbb{R}^m$ | $m-r$ | Solutions of $A^T y = 0$ |

- **Rank-Nullity:** $\operatorname{rank}(A) + \operatorname{nullity}(A) = n$.
- **Orthogonal complements:** $\mathcal{C}(A^T) \perp \mathcal{N}(A)$ and $\mathcal{C}(A) \perp \mathcal{N}(A^T)$.
- **General solution** of $Ax = b$: $x = x_p + x_n$ where $x_n \in \mathcal{N}(A)$.

## Matrix Algebra & Inverses [emerald]
- $(AB)^T = B^T A^T$, $(AB)^{-1} = B^{-1}A^{-1}$, $(A^{-1})^T = (A^T)^{-1}$.
- **$2\times 2$ inverse:**
$$\begin{pmatrix}a & b \\ c & d\end{pmatrix}^{-1} = \frac{1}{ad-bc}\begin{pmatrix}d & -b \\ -c & a\end{pmatrix}$$
- **Gauss-Jordan:** Row reduce $[A \mid I] \to [I \mid A^{-1}]$.
- **Invertible Matrix Theorem ($n\times n$):** All equivalent:
  1. $A^{-1}$ exists · 2. $\det(A) \neq 0$ · 3. $\operatorname{rank}(A) = n$
  4. $\mathcal{N}(A) = \{0\}$ · 5. Cols linearly independent & span $\mathbb{R}^n$
  6. $\lambda = 0$ is **not** an eigenvalue of $A$.

## Determinants [violet]
- **Row ops:** Swap rows $\to \times(-1)$; scale row by $k \to \times k$; add multiple of row to another $\to$ unchanged.
- $\det(AB) = \det(A)\det(B)$, $\det(A^T) = \det(A)$, $\det(cA) = c^n\det(A)$.
- $\det(A^{-1}) = \frac{1}{\det(A)}$. Triangular matrix: product of diagonal entries.
- **Cofactor expansion:** $\det(A) = \sum_{j=1}^n (-1)^{i+j} a_{ij} \det(M_{ij})$.
- **Cramer's rule:** $x_j = \frac{\det(A_j(b))}{\det(A)}$ (replace col $j$ with $b$).
- **Geometry:** $|\det(A)|$ = volume scaling factor of transformation $x \mapsto Ax$.

## Orthogonality & Least Squares [teal]
- **Dot product:** $u\cdot v = u^T v = \|u\|\|v\|\cos\theta$. **Cauchy-Schwarz:** $|u\cdot v| \le \|u\|\|v\|$.
- **Orthogonal matrix $Q$:** Orthonormal cols $\implies Q^T Q = I$. Square $Q \implies Q^{-1}=Q^T$, preserves lengths $\|Qx\|=\|x\|$, $\det Q = \pm 1$.
- **Projection onto $a$:** $\operatorname{proj}_a(b) = \frac{a^T b}{a^T a} a$, matrix $P = \frac{aa^T}{a^T a}$.
- **Projection onto $\mathcal{C}(A)$:** $P = A(A^T A)^{-1} A^T$ ($P^2=P$, $P^T=P$).
- **Normal equations (Least Squares):** Minimize $\|Ax-b\|_2^2$:
$$A^T A \hat{x} = A^T b \implies \hat{x} = (A^T A)^{-1} A^T b$$
- **Gram-Schmidt:** $v_k = a_k - \sum_{j=1}^{k-1}(q_j^T a_k) q_j$, then $q_k = v_k / \|v_k\|$. Gives $A = QR$ ($R$ upper triangular).

## Eigenvalues & Diagonalization [amber]
- $Av = \lambda v$ ($v\neq 0$) $\iff \det(A - \lambda I) = 0$.
- **Trace & Det checks:** $\sum_{i=1}^n \lambda_i = \operatorname{tr}(A)$ and $\prod_{i=1}^n \lambda_i = \det(A)$.
- **$2\times 2$ shortcut:** $\lambda^2 - \operatorname{tr}(A)\lambda + \det(A) = 0$.
- **Diagonalization:** $A = S\Lambda S^{-1} \iff$ $n$ linearly independent eigenvectors (for each $\lambda$, $\text{GM} = \dim\mathcal{N}(A-\lambda I) = \text{AM}$).
- **Powers:** $A^k = S\Lambda^k S^{-1}$, $e^{At} = S e^{\Lambda t} S^{-1}$.
- **Eigenvalues of $A^k$:** $\lambda^k$; of $A^{-1}$: $1/\lambda$; of $A+cI$: $\lambda+c$.

> [!thm] Spectral Theorem
> If $A = A^T$ (real symmetric), then all $\lambda_i \in \mathbb{R}$, distinct eigenspaces are orthogonal, and $A = Q\Lambda Q^T$.

## Positive Definite & SVD [rose]
- **Symmetric $A$ is PD** ($x^T A x > 0\;\forall x\neq 0$) $\iff$ all $\lambda_i > 0$ $\iff$ all pivots $> 0$ $\iff$ all leading principal minors $> 0$ $\iff A = R^T R$ (full col rank).
- **SVD ($A \in \mathbb{R}^{m\times n}$):**
$$A = U \Sigma V^T = \sum_{i=1}^r \sigma_i u_i v_i^T$$
  - $v_i$: orthonormal eigenvectors of $A^T A$ (right singular vectors).
  - $\sigma_i = \sqrt{\lambda_i(A^T A)} > 0$: singular values, ordered $\sigma_1 \ge \cdots \ge \sigma_r$.
  - $u_i = \frac{1}{\sigma_i} A v_i$: orthonormal eigenvectors of $AA^T$ (left singular vectors).
  - **Best rank-$k$ approx (Eckart-Young):** $A_k = \sum_{i=1}^k \sigma_i u_i v_i^T$.
  - **Pseudoinverse:** $A^+ = V \Sigma^+ U^T$. **Condition #:** $\kappa_2(A) = \sigma_1/\sigma_r$.

> [!warn] Common Traps
> Never pull pivot columns from $\text{rref}(A)$ for $\mathcal{C}(A)$ — always take the corresponding columns from the **original** $A$.`,
  },
  {
    id: 'probability-stats',
    title: 'Probability & Statistics',
    titleZh: '概率论与数理统计',
    category: 'Math',
    pro: true,
    descEn: 'Bayes, discrete/continuous distributions table, moments, CLT, confidence intervals, and MLE.',
    descZh: '贝叶斯、离散/连续分布速查表、中心极限定理、置信区间、假设检验与 MLE。',
    settings: { paper: 'letter', orientation: 'landscape', columns: 3, targetPages: 1, theme: 'stem', font: 'sans', fontSizePt: 7.0, lineHeight: 1.18, marginMm: 5.5 },
    markdown: r`# Probability & Statistics — Exam Sheet
> Counting · Bayes · Distributions · CLT · Hypothesis Testing

## Axioms, Counting & Bayes [blue]
- **Inclusion-Exclusion:** $P(A\cup B) = P(A)+P(B)-P(A\cap B)$.
- **Permutations:** $P(n,k) = \frac{n!}{(n-k)!}$ · **Combinations:** $\binom{n}{k} = \frac{n!}{k!(n-k)!}$.
- **Stars & Bars:** $k$ identical items into $n$ bins: $\binom{n+k-1}{k}$.
- **Conditional:** $P(A\mid B) = \frac{P(A\cap B)}{P(B)}$. **Indep:** $P(A\cap B)=P(A)P(B)$.
- **Law of Total Prob:** $P(B) = \sum_i P(B\mid A_i)P(A_i)$.
- **Bayes' Theorem:**
$$P(A_i\mid B) = \frac{P(B\mid A_i)P(A_i)}{\sum_j P(B\mid A_j)P(A_j)}$$

## Expectation, Variance & Cov [emerald]
- **Linearity (always!):** $\mathbb{E}[aX + bY + c] = a\mathbb{E}[X] + b\mathbb{E}[Y] + c$.
- **LOTUS:** $\mathbb{E}[g(X)] = \sum g(x)p(x)$ or $\int g(x)f(x)\,dx$.
- **Variance:** $\operatorname{Var}(X) = \mathbb{E}[X^2] - (\mathbb{E}[X])^2$, $\operatorname{Var}(aX+b)=a^2\operatorname{Var}(X)$.
- **Covariance:** $\operatorname{Cov}(X,Y) = \mathbb{E}[XY] - \mathbb{E}[X]\mathbb{E}[Y]$.
- **Sum variance:** $\operatorname{Var}(X\pm Y) = \operatorname{Var}(X)+\operatorname{Var}(Y)\pm 2\operatorname{Cov}(X,Y)$.
- **Correlation:** $\rho = \frac{\operatorname{Cov}(X,Y)}{\sigma_X \sigma_Y} \in [-1,1]$.
- **Adam / Eve:** $\mathbb{E}[X]=\mathbb{E}[\mathbb{E}[X\mid Y]]$; $\operatorname{Var}(X)=\mathbb{E}[\operatorname{Var}(X\mid Y)]+\operatorname{Var}(\mathbb{E}[X\mid Y])$.
- **MGF:** $M_X(t) = \mathbb{E}[e^{tX}]$, $M_X^{(k)}(0) = \mathbb{E}[X^k]$, $M_{X+Y}(t)=M_X(t)M_Y(t)$ (indep).

## Discrete Distributions [violet]
| Dist | PMF $P(X=k)$ | $\mathbb{E}[X]$ | $\operatorname{Var}(X)$ |
| :--- | :--- | :--- | :--- |
| $\text{Bern}(p)$ | $p^k(1-p)^{1-k}$ | $p$ | $p(1-p)$ |
| $\text{Bin}(n,p)$ | $\binom{n}{k}p^k(1-p)^{n-k}$ | $np$ | $np(1-p)$ |
| $\text{Geom}(p)$* | $(1-p)^{k-1}p$ | $1/p$ | $(1-p)/p^2$ |
| $\text{Pois}(\lambda)$ | $e^{-\lambda}\lambda^k / k!$ | $\lambda$ | $\lambda$ |
| $\text{HGeom}$ | $\frac{\binom{K}{k}\binom{N-K}{n-k}}{\binom{N}{n}}$ | $n\frac{K}{N}$ | $np(1-p)\frac{N-n}{N-1}$ |

*\*Trials until 1st success ($k\ge 1$). Check if your course counts failures ($k\ge 0$, mean $\frac{1-p}{p}$)!*

## Continuous Distributions [teal]
| Dist | PDF $f(x)$ | $\mathbb{E}[X]$ | $\operatorname{Var}(X)$ |
| :--- | :--- | :--- | :--- |
| $\text{Unif}(a,b)$ | $\frac{1}{b-a}$ | $\frac{a+b}{2}$ | $\frac{(b-a)^2}{12}$ |
| $\text{Exp}(\lambda)$ | $\lambda e^{-\lambda x}\;(x\ge 0)$ | $1/\lambda$ | $1/\lambda^2$ |
| $\mathcal{N}(\mu,\sigma^2)$ | $\frac{1}{\sigma\sqrt{2\pi}}e^{-\frac{(x-\mu)^2}{2\sigma^2}}$ | $\mu$ | $\sigma^2$ |
| $\text{Gamma}(\alpha,\beta)$ | $\frac{\beta^\alpha}{\Gamma(\alpha)}x^{\alpha-1}e^{-\beta x}$ | $\alpha/\beta$ | $\alpha/\beta^2$ |
| $\text{Beta}(\alpha,\beta)$ | $\frac{1}{B(\alpha,\beta)}x^{\alpha-1}(1-x)^{\beta-1}$ | $\frac{\alpha}{\alpha+\beta}$ | $\frac{\alpha\beta}{(\alpha+\beta)^2(\alpha+\beta+1)}$ |

- **Memoryless ($\text{Exp}$, $\text{Geom}$):** $P(X>s+t\mid X>s) = P(X>t)$.
- **Transform:** If $Y=g(X)$ monotone, $f_Y(y) = f_X(g^{-1}(y))\left|\frac{d}{dy}g^{-1}(y)\right|$.
- **68–95–99.7:** $\mu\pm 1\sigma$ (68%), $\pm 2\sigma$ (95%), $\pm 3\sigma$ (99.7%).

## Inequalities & Limit Theorems [amber]
- **Markov ($X\ge 0, a>0$):** $P(X\ge a) \le \frac{\mathbb{E}[X]}{a}$.
- **Chebyshev:** $P(|X-\mu|\ge k\sigma) \le \frac{1}{k^2}$.
- **Jensen ($g$ convex):** $g(\mathbb{E}[X]) \le \mathbb{E}[g(X)]$.
- **WLLN:** $\bar{X}_n \xrightarrow{p} \mu$ as $n\to\infty$.
- **CLT:** For i.i.d. $X_i$ with mean $\mu$, variance $\sigma^2 < \infty$:
$$\frac{\bar{X}_n - \mu}{\sigma/\sqrt{n}} = \frac{S_n - n\mu}{\sigma\sqrt{n}} \xrightarrow{d} \mathcal{N}(0,1)$$

## Inference, CI & MLE [rose]
- **MLE:** $\hat{\theta}_{\text{MLE}} = \arg\max_\theta \sum_{i=1}^n \ln f(x_i;\theta)$ (set $\frac{\partial \ell}{\partial \theta}=0$, check 2nd deriv).
- **Mean CI ($\sigma$ known):** $\bar{x} \pm z_{\alpha/2}\frac{\sigma}{\sqrt{n}}$ · **($\sigma$ unknown):** $\bar{x} \pm t_{\alpha/2,\,n-1}\frac{s}{\sqrt{n}}$.
- **Proportion CI:** $\hat{p} \pm z_{\alpha/2}\sqrt{\frac{\hat{p}(1-\hat{p})}{n}}$.
- **Common $z_{\alpha/2}$:** 90%: ${B}1.645${B} · 95%: ${B}1.96${B} · 99%: ${B}2.576${B}.
- **Errors:** Type I ($\alpha$) = reject true $H_0$; Type II ($\beta$) = fail to reject false $H_0$; Power $= 1-\beta$.
- **Bias-Var:** $\text{MSE}(\hat{\theta}) = \text{Bias}(\hat{\theta})^2 + \operatorname{Var}(\hat{\theta})$.

> [!warn] Common Traps
> Uncorrelated ($\operatorname{Cov}=0$) does **NOT** imply independent (except jointly Normal). Pairwise indep $\not\implies$ mutual indep.`,
  },
  {
    id: 'dsa',
    title: 'Data Structures & Algorithms',
    titleZh: '数据结构与算法',
    category: 'CS & AI',
    pro: false,
    descEn: 'Big-O complexities, Master Theorem, graph algorithms, DP patterns, and clean Python templates.',
    descZh: '时间/空间复杂度表、主定理、图论模板、动态规划与 Python 核心代码。',
    settings: { paper: 'letter', orientation: 'landscape', columns: 3, targetPages: 1, theme: 'stem', font: 'sans', fontSizePt: 6.9, lineHeight: 1.18, marginMm: 5.5 },
    markdown: r`# Data Structures & Algorithms
> Complexity · Sorting · Graphs · DP · Python Templates

## Complexity Cheat Table [blue]
| Structure | Access | Search | Insert | Delete |
| :--- | :--- | :--- | :--- | :--- |
| Array | $O(1)$ | $O(n)$ | $O(n)$ | $O(n)$ |
| Hash Map (avg) | — | $O(1)$ | $O(1)$ | $O(1)$ |
| Balanced BST | $O(\log n)$ | $O(\log n)$ | $O(\log n)$ | $O(\log n)$ |
| Binary Heap | $O(1)$* | $O(n)$ | $O(\log n)$ | $O(\log n)$ |
| Linked List | $O(n)$ | $O(n)$ | $O(1)$† | $O(1)$† |

*\*min/max peek. †given node pointer.*

| Sort | Avg | Worst | Space | Stable |
| :--- | :--- | :--- | :--- | :--- |
| Merge | $n\log n$ | $n\log n$ | $O(n)$ | Yes |
| Quick | $n\log n$ | $n^2$ | $\log n$ | No |
| Heap | $n\log n$ | $n\log n$ | $O(1)$ | No |
| Counting | $n+k$ | $n+k$ | $O(k)$ | Yes |

## Master Theorem & Sums [emerald]
For $T(n) = aT(n/b) + f(n)$ ($a\ge 1, b>1$), let $c = \log_b a$:
1. $f(n) = O(n^{c-\epsilon}) \implies T(n) = \Theta(n^c)$
2. $f(n) = \Theta(n^c \log^k n) \implies T(n) = \Theta(n^c \log^{k+1} n)$
3. $f(n) = \Omega(n^{c+\epsilon})$ (+ reg.) $\implies T(n) = \Theta(f(n))$
- **Sums:** $\sum_{i=1}^n i = \frac{n(n+1)}{2}$, $\sum_{i=0}^k r^i = \frac{r^{k+1}-1}{r-1}$, $\sum_{i=1}^n \frac{1}{i} = \Theta(\log n)$.

## Binary Search & Sliding Window [violet]
~~~python
# First index where ok(mid) is True
def bsearch(lo, hi, ok):
  while lo < hi:
    mid = (lo + hi) // 2
    if ok(mid): hi = mid
    else: lo = mid + 1
  return lo
~~~
~~~python
# Longest subarray satisfying valid()
l = ans = 0
for r, x in enumerate(arr):
  add(x)
  while not valid():
    remove(arr[l]); l += 1
  ans = max(ans, r - l + 1)
~~~
- **Monotonic stack:** Next greater element in $O(n)$ (pop while ${B}a[i] > a[st[-1]]${B}).

## Shortest Paths & MST [teal]
| Algorithm | Weights | Time | Notes |
| :--- | :--- | :--- | :--- |
| BFS | Unweighted | $O(V+E)$ | Queue, shortest # edges |
| Dijkstra | $w \ge 0$ | $(V+E)\log V$ | Min-heap, greedy |
| Bellman-Ford | Any | $O(VE)$ | Detects neg. cycles |
| DAG Relax | Any | $O(V+E)$ | Topo sort order |
| Floyd-Warshall | Any* | $O(V^3)$ | All-pairs (*no neg cyc) |
| Kruskal (MST) | Any | $E\log E$ | Sort edges + DSU |
| Prim (MST) | Any | $(V+E)\log V$ | Min-heap from root |

~~~python
# Dijkstra (adjacency list: g[u] = [(v, w)])
def dijkstra(g, s):
  dist = {s: 0}; pq = [(0, s)]
  while pq:
    d, u = heapq.heappop(pq)
    if d > dist[u]: continue
    for v, w in g[u]:
      if d + w < dist.get(v, 1e18):
        dist[v] = d + w
        heapq.heappush(pq, (d + w, v))
  return dist
~~~

## Union-Find & Topo Sort [amber]
~~~python
# DSU: O(alpha(n)) amortized
def find(x):
  while p[x] != x:
    p[x] = p[p[x]]; x = p[x]
  return x
def union(a, b):
  ra, rb = find(a), find(b)
  if ra == rb: return False
  if sz[ra] < sz[rb]: ra, rb = rb, ra
  p[rb] = ra; sz[ra] += sz[rb]
  return True
~~~
- **Kahn's Topo Sort:** Push all ${B}indeg[u] == 0${B} to queue; pop ${B}u${B}, decrement neighbors; cycle exists iff output size $< V$.
- **Tree traversals:** Pre (${B}N L R${B}), In (${B}L N R${B} → sorted for BST), Post (${B}L R N${B}).

## Dynamic Programming & NP [rose]
1. Define state & meaning · 2. Transition (recurrence) · 3. Base cases · 4. Order (or memoize).
- **0/1 Knapsack:** ${B}dp[w] = max(dp[w], dp[w-wt] + val)${B} (iterate ${B}w${B} **downward**!).
- **Unbounded Knapsack:** Same, iterate ${B}w${B} **upward**.
- **LCS:** ${B}dp[i][j] = dp[i-1][j-1]+1${B} if match else ${B}max(dp[i-1][j], dp[i][j-1])${B}.
- **NP-Complete:** $X \in \text{NP}$ (poly verifier) AND reduce **known** NPC $Y \le_p X$.

> [!warn] Common Traps
> Never run Dijkstra with negative edges (even without cycles!). For 0/1 knapsack 1D DP, always loop capacity backward.`,
  },
  {
    id: 'discrete-math',
    title: 'Discrete Mathematics',
    titleZh: '离散数学',
    category: 'Math',
    pro: true,
    descEn: 'Propositional logic, proof methods, relations, number theory, recurrences, and graph theory.',
    descZh: '命题逻辑、证明方法、等价关系、数论模运算、递推与图论。',
    settings: { paper: 'letter', orientation: 'landscape', columns: 3, targetPages: 1, theme: 'stem', font: 'sans', fontSizePt: 7.0, lineHeight: 1.19, marginMm: 5.5 },
    markdown: r`# Discrete Mathematics — Exam Sheet
> Logic · Proofs · Sets & Relations · Number Theory · Graphs

## Logic & Equivalences [blue]
- **Implication:** $p \to q \equiv \neg p \lor q$ · **Contrapositive:** $\neg q \to \neg p$ (equivalent!).
- **Converse:** $q \to p$ (NOT equiv) · **Negation:** $\neg(p\to q) \equiv p \land \neg q$.
- **Biconditional:** $p \leftrightarrow q \equiv (p\to q)\land(q\to p)$.
- **De Morgan:** $\neg(p\land q) \equiv \neg p \lor \neg q$, $\neg(p\lor q) \equiv \neg p \land \neg q$.
- **Quantifier negation:** $\neg\forall x\,P(x) \equiv \exists x\,\neg P(x)$; $\neg\exists x\,P(x) \equiv \forall x\,\neg P(x)$.
- **Distributive:** $p\lor(q\land r) \equiv (p\lor q)\land(p\lor r)$.
- **Inference:** Modus Ponens ($p, p\to q \vdash q$); Modus Tollens ($\neg q, p\to q \vdash \neg p$); Resolution ($p\lor q, \neg p\lor r \vdash q\lor r$).

## Proof Templates [emerald]
- **Direct ($P\to Q$):** Assume $P$; deduce $Q$.
- **Contrapositive:** Assume $\neg Q$; deduce $\neg P$.
- **Contradiction:** Assume $P \land \neg Q$; derive contradiction $C \land \neg C$.
- **Induction:** (1) Base case $P(n_0)$. (2) IH: assume $P(k)$ (strong: $P(n_0)\land\dots\land P(k)$). (3) Prove $P(k+1)$.
- **Pigeonhole:** $N$ pigeons in $k$ holes $\implies$ some hole has $\ge \lceil N/k \rceil$.

## Sets, Functions & Relations [violet]
- **Power set:** $|\mathcal{P}(A)| = 2^{|A|}$. **Cartesian:** $|A\times B| = |A||B|$.
- **Injective (1-1):** $f(a)=f(b)\implies a=b$.
- **Surjective (onto):** $\forall b\in B\,\exists a\in A,\,f(a)=b$.
- **Bijective:** Both $\implies$ invertible. $|A|=|B|$ for finite sets.
- **Countable:** $\mathbb{N}, \mathbb{Z}, \mathbb{Q}$. **Uncountable:** $\mathbb{R}, \mathcal{P}(\mathbb{N})$ (Cantor's diagonalization).
- **Relation $R$ on $A$:**
  - *Reflexive:* $\forall a, aRa$ · *Symmetric:* $aRb \to bRa$
  - *Antisymmetric:* $aRb \land bRa \to a=b$ · *Transitive:* $aRb \land bRc \to aRc$
- **Equivalence:** Refl + Sym + Trans (partitions $A$).
- **Partial order (POSET):** Refl + Antisym + Trans.

## Number Theory & Modular [teal]
- **Division alg:** $a = dq + r$, $0 \le r < d$.
- **Euclidean:** $\gcd(a,b) = \gcd(b, a \bmod b)$. $\gcd(a,b)\cdot\operatorname{lcm}(a,b)=ab$.
- **Bézout:** $\exists s,t\in\mathbb{Z}$ such that $sa + tb = \gcd(a,b)$.
- **Mod inverse:** $a^{-1} \bmod m$ exists $\iff \gcd(a,m)=1$ (use Extended Euclidean).
- **Fermat's Little ($p$ prime):** $p \nmid a \implies a^{p-1} \equiv 1 \pmod{p}$; always $a^p \equiv a \pmod{p}$.
- **Euler's:** $\gcd(a,n)=1 \implies a^{\phi(n)} \equiv 1 \pmod{n}$, $\phi(pq)=(p-1)(q-1)$.
- **CRT:** Pairwise coprime $m_i$: $x \equiv a_i \pmod{m_i}$ has unique solution mod $M=\prod m_i$.

## Combinatorics & Recurrences [amber]
- **Binomial Theorem:** $(x+y)^n = \sum_{k=0}^n \binom{n}{k} x^{n-k} y^k$.
- **Pascal:** $\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}$. **Sum:** $\sum_{k=0}^n \binom{n}{k} = 2^n$.
- **3-set Incl-Excl:** $|A\cup B\cup C| = \sum|A| - \sum|A\cap B| + |A\cap B\cap C|$.
- **Linear Homog. Recurrence** $a_n = c_1 a_{n-1} + c_2 a_{n-2}$:
  - Solve $r^2 - c_1 r - c_2 = 0$.
  - Distinct roots $r_1, r_2$: $a_n = \alpha r_1^n + \beta r_2^n$.
  - Repeated root $r$: $a_n = (\alpha + \beta n) r^n$.
  - Non-homog: $a_n = a_n^{(h)} + a_n^{(p)}$.

## Graph Theory [rose]
- **Handshaking:** $\sum_{v\in V}\deg(v) = 2|E|$ (even # of odd-degree vertices). Directed: $\sum \deg^- = \sum \deg^+ = |E|$.
- **Tree ($n$ vertices):** Connected & acyclic $\iff$ connected with $n-1$ edges $\iff$ unique path between any pair.
- **Bipartite:** 2-colorable $\iff$ **no odd cycles**.
- **Euler circuit:** Connected & every vertex has **even** degree. **Path:** exactly 0 or 2 odd-degree vertices.
- **Planar (connected, $v\ge 3$):** $v - e + f = 2$, $e \le 3v - 6$ (triangle-free: $e \le 2v - 4$). Kuratowski: no $K_5$ or $K_{3,3}$ subdivision.
- **Complete graph:** $|E(K_n)| = \binom{n}{2} = \frac{n(n-1)}{2}$.`,
  },
  {
    id: 'physics-mechanics',
    title: 'Physics I: Mechanics',
    titleZh: '大学物理 I：力学',
    category: 'Physics & Chem',
    pro: true,
    descEn: 'Kinematics, Newton laws, work-energy, momentum, rotation, moments of inertia, SHM, and gravity.',
    descZh: '运动学、牛顿定律、功与能、动量、刚体转动、简谐振动与万有引力。',
    settings: { paper: 'letter', orientation: 'landscape', columns: 3, targetPages: 1, theme: 'blueprint', font: 'sans', fontSizePt: 7.0, lineHeight: 1.19, marginMm: 5.5 },
    markdown: r`# Physics I: Mechanics — Formula Sheet
> Kinematics · Forces · Energy · Momentum · Rotation · SHM

## Kinematics & Vectors [blue]
- $v = \frac{dx}{dt}$, $a = \frac{dv}{dt} = \frac{d^2 x}{dt^2}$, $\Delta x = \int_{t_1}^{t_2} v\,dt$, $\Delta v = \int_{t_1}^{t_2} a\,dt$.
- **Constant acceleration ($a = \text{const}$):**
  - $v = v_0 + at$ · $\Delta x = v_0 t + \frac{1}{2}at^2$
  - $v^2 = v_0^2 + 2a\Delta x$ · $\Delta x = \frac{v_0+v}{2}t$
- **Projectile:** $v_x = v_0\cos\theta$, $a_y = -g$; range (level) $R = \frac{v_0^2\sin 2\theta}{g}$, max height $H = \frac{v_0^2\sin^2\theta}{2g}$.
- **Uniform circular:** $a_c = \frac{v^2}{r} = \omega^2 r$ (inward), $T = \frac{2\pi r}{v} = \frac{2\pi}{\omega}$.
- **Relative velocity:** $\vec{v}_{AC} = \vec{v}_{AB} + \vec{v}_{BC}$.

## Newton's Laws & Friction [emerald]
- $\sum \vec{F} = m\vec{a} = \frac{d\vec{p}}{dt}$, $\vec{F}_{12} = -\vec{F}_{21}$.
- **Weight:** $W = mg$ ($g = 9.81\,\text{m/s}^2$). **Spring:** $F_s = -kx$.
- **Static friction:** $f_s \le \mu_s N$ · **Kinetic:** $f_k = \mu_k N$.
- **Incline (angle $\theta$):** $N = mg\cos\theta$, $F_\parallel = mg\sin\theta$ (if no other vertical force).
- **Banked curve (no friction):** $\tan\theta = \frac{v^2}{rg}$.

> [!warn] Free-Body Diagram Check
> Never draw $ma$ or "centrifugal force" as a force on an FBD — $ma$ goes on the **RHS** of $\sum F = ma$.

## Work, Energy & Power [violet]
- **Work:** $W = \int \vec{F}\cdot d\vec{r}$ (const: $Fd\cos\theta$).
- **Kinetic:** $K = \frac{1}{2}mv^2$. **Work-Energy:** $W_{\text{net}} = \Delta K$.
- **Potential:** $U_g = mgy$, $U_s = \frac{1}{2}kx^2$, $F_x = -\frac{dU}{dx}$.
- **Conservation:** $K_i + U_i + W_{\text{nc}} = K_f + U_f$ ($W_{\text{fric}} = -f_k d$).
- **Power:** $P = \frac{dW}{dt} = \vec{F}\cdot\vec{v} = \tau\omega$.

## Momentum & Collisions [teal]
- **Momentum:** $\vec{p} = m\vec{v}$. **Impulse:** $\vec{J} = \int \vec{F}\,dt = \Delta\vec{p} = \vec{F}_{\text{avg}}\Delta t$.
- **Center of mass:** $\vec{r}_{\text{cm}} = \frac{\sum m_i \vec{r}_i}{M}$, $M\vec{a}_{\text{cm}} = \sum \vec{F}_{\text{ext}}$.
- **Conserved** ($\vec{p}_i = \vec{p}_f$) whenever $\sum \vec{F}_{\text{ext}} = 0$.
- **Inelastic:** $K$ NOT conserved. *Completely inelastic:* stick together, $v_f = \frac{m_1 v_1 + m_2 v_2}{m_1 + m_2}$.
- **Elastic (1D):** Both $p$ and $K$ conserved; $v_{1i} - v_{2i} = -(v_{1f} - v_{2f})$.

## Rotation & Angular Momentum [amber]
- $s = r\theta$, $v_t = r\omega$, $a_t = r\alpha$, $a_c = r\omega^2$.
- **Torque:** $\vec{\tau} = \vec{r}\times\vec{F}$ ($|\tau| = rF\sin\phi$). **2nd Law:** $\sum\tau = I\alpha = \frac{dL}{dt}$.
- **Rolling w/o slipping:** $v_{\text{cm}} = R\omega$, $a_{\text{cm}} = R\alpha$, $K = \frac{1}{2}Mv_{\text{cm}}^2 + \frac{1}{2}I_{\text{cm}}\omega^2$.
- **Angular momentum:** $\vec{L} = \vec{r}\times\vec{p}$ (particle), $L = I\omega$ (rigid). Conserved if $\sum\tau_{\text{ext}}=0$.
- **Parallel-Axis:** $I = I_{\text{cm}} + Md^2$.

| Object (about axis) | Moment of Inertia $I$ |
| :--- | :--- |
| Point mass / Thin hoop | $MR^2$ |
| Solid cylinder / Disk | $\frac{1}{2}MR^2$ |
| Solid sphere / Hollow sphere | $\frac{2}{5}MR^2$ / $\frac{2}{3}MR^2$ |
| Thin rod (center / end) | $\frac{1}{12}ML^2$ / $\frac{1}{3}ML^2$ |

## Oscillations, Gravity & Constants [rose]
- **SHM:** $x(t) = A\cos(\omega t + \phi)$, $a = -\omega^2 x$, $E = \frac{1}{2}kA^2$.
  - Mass-spring: $\omega = \sqrt{\frac{k}{m}}$, $T = 2\pi\sqrt{\frac{m}{k}}$.
  - Simple pendulum: $T = 2\pi\sqrt{\frac{L}{g}}$ · Physical: $T = 2\pi\sqrt{\frac{I}{mgd}}$.
- **Gravity:** $F = \frac{Gm_1 m_2}{r^2}$, $U = -\frac{Gm_1 m_2}{r}$, $v_{\text{orb}} = \sqrt{\frac{GM}{r}}$, $v_{\text{esc}} = \sqrt{\frac{2GM}{r}}$.
- **Kepler III:** $T^2 = \frac{4\pi^2}{GM}a^3$.
- **Constants:** $G = 6.674\times 10^{-11}\,\text{N}\cdot\text{m}^2/\text{kg}^2$, $g = 9.81\,\text{m/s}^2$, $M_E = 5.97\times 10^{24}\,\text{kg}$, $R_E = 6.37\times 10^6\,\text{m}$.`,
  },
  {
    id: 'physics-em',
    title: 'Physics II: Electromagnetism',
    titleZh: '大学物理 II：电磁学',
    category: 'Physics & Chem',
    pro: true,
    descEn: 'Coulomb, Gauss, potential, capacitors, DC/RC/RL/LC circuits, magnetism, Faraday, and Maxwell.',
    descZh: '库仑/高斯定律、电势、电容、RC/RL/LC 电路、磁场、法拉第与麦克斯韦方程。',
    settings: { paper: 'letter', orientation: 'landscape', columns: 3, targetPages: 1, theme: 'blueprint', font: 'sans', fontSizePt: 7.0, lineHeight: 1.19, marginMm: 5.5 },
    markdown: r`# Physics II: Electromagnetism
> Electrostatics · Circuits · Magnetism · Induction · Maxwell

## Electrostatics & Gauss [blue]
- **Coulomb:** $\vec{F} = k_e \frac{q_1 q_2}{r^2}\hat{r}$, $\vec{E} = \frac{\vec{F}}{q_0}$, $k_e = \frac{1}{4\pi\varepsilon_0} = 8.99\times 10^9$.
- **Gauss's Law:** $\oint \vec{E}\cdot d\vec{A} = \frac{Q_{\text{enc}}}{\varepsilon_0}$.
- **Standard $E$-fields:**
  - Infinite line ($\lambda$): $E = \frac{\lambda}{2\pi\varepsilon_0 r}$
  - Infinite sheet ($\sigma$): $E = \frac{\sigma}{2\varepsilon_0}$ (conductor surface: $\frac{\sigma}{\varepsilon_0}$)
  - Sphere ($r>R$): $E = \frac{k_e Q}{r^2}$; inside conductor: $E = 0$.
- **Dipole ($\vec{p}=q\vec{d}$):** $\vec{\tau} = \vec{p}\times\vec{E}$, $U = -\vec{p}\cdot\vec{E}$.

## Potential & Capacitance [emerald]
- $\Delta V = -\int_a^b \vec{E}\cdot d\vec{l}$, $\vec{E} = -\nabla V$, $U = qV$.
- **Point charge:** $V = \frac{k_e q}{r}$ ($V(\infty)=0$). **Work by ext:** $W_{\text{ext}} = q\Delta V$.
- **Capacitance:** $C = \frac{Q}{V}$. Parallel plate: $C = \frac{\kappa\varepsilon_0 A}{d}$.
- **Energy:** $U = \frac{1}{2}CV^2 = \frac{Q^2}{2C} = \frac{1}{2}QV$; density $u_E = \frac{1}{2}\varepsilon_0 E^2$.
- **Combine:** Parallel $C_{\text{eq}} = \sum C_i$; Series $\frac{1}{C_{\text{eq}}} = \sum \frac{1}{C_i}$.

## DC & RC Circuits [violet]
- $I = \frac{dq}{dt}$, $V = IR$, $R = \frac{\rho L}{A}$, $P = IV = I^2 R = \frac{V^2}{R}$.
- **Combine $R$:** Series $R_{\text{eq}} = \sum R_i$; Parallel $\frac{1}{R_{\text{eq}}} = \sum \frac{1}{R_i}$.
- **Kirchhoff:** $\sum I_{\text{in}} = \sum I_{\text{out}}$ (junction); $\sum \Delta V = 0$ (closed loop).
- **RC Circuit ($\tau = RC$):**
  - Charging: $q(t) = Q_0(1 - e^{-t/\tau})$, $I(t) = \frac{\mathcal{E}}{R}e^{-t/\tau}$.
  - Discharging: $q(t) = Q_0 e^{-t/\tau}$, $I(t) = I_0 e^{-t/\tau}$.

> [!warn] Battery Connected vs Disconnected (Dielectric)
> Connected: $V$ stays constant ($Q, C, U \times \kappa$). Disconnected: $Q$ stays constant ($V, U \div \kappa$).

## Magnetism [teal]
- **Lorentz force:** $\vec{F} = q(\vec{E} + \vec{v}\times\vec{B})$. Wire: $\vec{F} = I\vec{L}\times\vec{B}$.
- **Cyclotron ($v\perp B$):** $r = \frac{mv}{|q|B}$, $\omega = \frac{|q|B}{m}$. (Magnetic force does **zero** work!)
- **Loop dipole ($\vec{\mu}=NI\vec{A}$):** $\vec{\tau} = \vec{\mu}\times\vec{B}$, $U = -\vec{\mu}\cdot\vec{B}$.
- **Biot-Savart:** $d\vec{B} = \frac{\mu_0}{4\pi}\frac{I\,d\vec{l}\times\hat{r}}{r^2}$.
- **Ampère's Law:** $\oint \vec{B}\cdot d\vec{l} = \mu_0 I_{\text{enc}}$.
- **Standard $B$-fields:**
  - Long straight wire: $B = \frac{\mu_0 I}{2\pi r}$
  - Center of circular loop: $B = \frac{\mu_0 I}{2R}$
  - Ideal solenoid ($n = N/L$): $B = \mu_0 n I$
  - Force between parallel wires: $\frac{F}{L} = \frac{\mu_0 I_1 I_2}{2\pi d}$ (same dir $\to$ attract).

## Induction, RL & LC [amber]
- **Flux:** $\Phi_B = \int \vec{B}\cdot d\vec{A}$. **Faraday:** $\mathcal{E} = -N\frac{d\Phi_B}{dt}$.
- **Lenz's Law:** Induced $I$ creates $B_{\text{ind}}$ opposing the **change** in $\Phi_B$.
- **Motional EMF:** $|\mathcal{E}| = BLv$.
- **Inductance:** $\mathcal{E}_L = -L\frac{dI}{dt}$, solenoid $L = \mu_0 n^2 A l$.
- **Energy:** $U_B = \frac{1}{2}LI^2$; density $u_B = \frac{B^2}{2\mu_0}$.
- **RL ($\tau = L/R$):** $I(t) = \frac{\mathcal{E}}{R}(1-e^{-t/\tau})$ (rise); $I_0 e^{-t/\tau}$ (decay).
- **LC:** $\omega = \frac{1}{\sqrt{LC}}$ · **RLC resonance:** $\omega_0 = \frac{1}{\sqrt{LC}}$.

## Maxwell & EM Waves [rose]
$$\oint \vec{E}\cdot d\vec{A} = \frac{Q_{\text{enc}}}{\varepsilon_0}, \qquad \oint \vec{B}\cdot d\vec{A} = 0$$
$$\oint \vec{E}\cdot d\vec{l} = -\frac{d\Phi_B}{dt}, \qquad \oint \vec{B}\cdot d\vec{l} = \mu_0\left(I_{\text{enc}} + \varepsilon_0\frac{d\Phi_E}{dt}\right)$$
- **Speed:** $c = \frac{1}{\sqrt{\mu_0\varepsilon_0}} = 3.00\times 10^8\,\text{m/s} = \lambda f$.
- **Ratio:** $E = cB$. **Poynting:** $\vec{S} = \frac{1}{\mu_0}\vec{E}\times\vec{B}$, $I_{\text{avg}} = \frac{E_0 B_0}{2\mu_0} = \frac{E_0^2}{2\mu_0 c}$.
- **Constants:** $e = 1.602\times 10^{-19}\,\text{C}$, $\varepsilon_0 = 8.854\times 10^{-12}$, $\mu_0 = 4\pi\times 10^{-7}$, $m_e = 9.11\times 10^{-31}\,\text{kg}$.`,
  },
  {
    id: 'general-chemistry',
    title: 'General Chemistry',
    titleZh: '普通化学',
    category: 'Physics & Chem',
    pro: true,
    descEn: 'Gases, thermodynamics, kinetics integrated rate laws, equilibrium, acids/bases, and electrochem.',
    descZh: '气体定律、热力学、动力学积分速率方程、化学平衡、酸碱与电化学。',
    settings: { paper: 'letter', orientation: 'landscape', columns: 3, targetPages: 1, theme: 'stem', font: 'sans', fontSizePt: 7.0, lineHeight: 1.19, marginMm: 5.5 },
    markdown: r`# General Chemistry — Exam Reference
> Gases · Thermo · Kinetics · Equilibrium · Acids/Bases · Electrochem

## Gases & Solutions [blue]
- **Ideal gas:** $PV = nRT$; $M = \frac{dRT}{P}$. **Dalton:** $P_{\text{tot}} = \sum P_i$, $P_i = X_i P_{\text{tot}}$.
- **RMS speed:** $u_{\text{rms}} = \sqrt{\frac{3RT}{M}}$ ($M$ in kg/mol, $R=8.314$).
- **Graham's effusion:** $\frac{r_1}{r_2} = \sqrt{\frac{M_2}{M_1}}$.
- **Molarity:** $M = \frac{\text{mol}}{L}$, $M_1 V_1 = M_2 V_2$. **Dilution:** mol conserved.
- **Colligative:** $\Delta T_b = i K_b m$, $\Delta T_f = i K_f m$, $\Pi = iMRT$.

## Thermodynamics [emerald]
- **Calorimetry:** $q = mc\Delta T = C\Delta T$; phase change $q = n\Delta H$.
- **1st Law:** $\Delta E = q + w$, $w = -P\Delta V$.
- **Hess's Law:** $\Delta H^\circ_{\text{rxn}} = \sum n\Delta H^\circ_f(\text{prod}) - \sum m\Delta H^\circ_f(\text{react})$.
- **Bonds:** $\Delta H \approx \sum D(\text{broken}) - \sum D(\text{formed})$.
- **Gibbs Free Energy:** $\Delta G^\circ = \Delta H^\circ - T\Delta S^\circ$ ($T$ in **Kelvin**!).

| $\Delta H$ | $\Delta S$ | Spontaneous ($\Delta G < 0$) |
| :---: | :---: | :--- |
| $-$ | $+$ | Always (all $T$) |
| $+$ | $-$ | Never |
| $-$ | $-$ | Low $T$ ($T < \Delta H/\Delta S$) |
| $+$ | $+$ | High $T$ ($T > \Delta H/\Delta S$) |

## Chemical Kinetics [violet]
| Order | Rate Law | Integrated Form | Half-Life $t_{1/2}$ |
| :---: | :--- | :--- | :--- |
| 0 | $k$ | $[A]_t = -kt + [A]_0$ | $\frac{[A]_0}{2k}$ |
| 1 | $k[A]$ | $\ln[A]_t = -kt + \ln[A]_0$ | $\frac{\ln 2}{k} \approx \frac{0.693}{k}$ |
| 2 | $k[A]^2$ | $\frac{1}{[A]_t} = kt + \frac{1}{[A]_0}$ | $\frac{1}{k[A]_0}$ |

- **Arrhenius:** $k = A e^{-E_a / RT}$; $\ln\frac{k_2}{k_1} = \frac{E_a}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$.
- **Catalyst:** Lowers $E_a$ (faster fwd & rev); does **NOT** change $\Delta H, \Delta G$, or $K$.

## Equilibrium & Le Châtelier [teal]
- For $aA + bB \rightleftharpoons cC + dD$: $K_c = \frac{[C]^c[D]^d}{[A]^a[B]^b}$ (omit pure solids/liquids!).
- **Gas relation:** $K_p = K_c (RT)^{\Delta n_{\text{gas}}}$.
- **Direction:** $Q < K \to$ right (products); $Q = K \to$ equil; $Q > K \to$ left.
- **Manipulation:** Reverse $\to 1/K$; multiply by $n \to K^n$; add rxns $\to K_1 K_2$.
- **Thermo link:** $\Delta G = \Delta G^\circ + RT\ln Q$, $\Delta G^\circ = -RT\ln K$.
- **Only $T$ changes $K$!** Endothermic ($\Delta H>0$): heat shifts right ($K\uparrow$).

## Acids, Bases & Buffers [amber]
- $\text{pH} = -\log[\text{H}_3\text{O}^+]$, $\text{pOH} = -\log[\text{OH}^-]$, $\text{pH}+\text{pOH}=14$ (25°C).
- $K_w = K_a K_b = 1.0\times 10^{-14}$ · $\text{p}K_a = -\log K_a$ (smaller $\text{p}K_a \to$ stronger acid).
- **Strong acids (7):** HCl, HBr, HI, HNO$_3$, HClO$_3$, HClO$_4$, H$_2$SO$_4$ (1st H).
- **Henderson-Hasselbalch (buffers):**
$$\text{pH} = \text{p}K_a + \log\frac{[\text{A}^-]}{[\text{HA}]}$$
- **Half-equivalence:** $[\text{HA}]=[\text{A}^-] \implies \text{pH} = \text{p}K_a$.
- **5% rule:** In ICE table, drop $-x$ if $x/[\text{init}] < 0.05$.

## Electrochem & Constants [rose]
- **AN OX / RED CAT:** Anode = oxidation (loses $e^-$); Cathode = reduction (gains $e^-$).
- **Cell potential:** $E^\circ_{\text{cell}} = E^\circ_{\text{red}}(\text{cathode}) - E^\circ_{\text{red}}(\text{anode})$. *(Never multiply $E^\circ$ by stoichiometric coeff!)*
- $\Delta G^\circ = -nFE^\circ_{\text{cell}}$ ($E^\circ > 0 \implies$ galvanic/spontaneous).
- **Nernst:** $E = E^\circ - \frac{RT}{nF}\ln Q = E^\circ - \frac{0.0592}{n}\log Q$ (at 298 K).
- **Constants:** $R = 0.08206\,\text{L}\cdot\text{atm}/(\text{mol}\cdot\text{K}) = 8.314\,\text{J}/(\text{mol}\cdot\text{K})$, $N_A = 6.022\times 10^{23}$, $F = 96485\,\text{C/mol}$, $K = {}^\circ\text{C}+273.15$.

> [!warn] Unit Trap!
> $\Delta H^\circ$ is usually in **kJ**, while $\Delta S^\circ$ is in **J/K**. Divide $\Delta S^\circ$ by 1000 before subtracting!`,
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning',
    titleZh: '机器学习基础',
    category: 'CS & AI',
    pro: true,
    descEn: 'Regression, regularization, logistic/softmax, SVM, backprop, attention, trees, and evaluation metrics.',
    descZh: '线性/逻辑回归、正则化、SVM、反向传播、注意力机制与评估指标。',
    settings: { paper: 'letter', orientation: 'landscape', columns: 3, targetPages: 1, theme: 'stem', font: 'sans', fontSizePt: 6.9, lineHeight: 1.18, marginMm: 5.5 },
    markdown: r`# Machine Learning — Exam Reference
> Regression · Classification · Deep Learning · Ensembles · Metrics

## Linear Models & Regularization [blue]
- **OLS:** $J(w) = \|Xw - y\|_2^2 \implies \hat{w} = (X^T X)^{-1} X^T y$.
- **Ridge ($L_2$):** $\min \|Xw-y\|_2^2 + \lambda\|w\|_2^2 \implies \hat{w} = (X^T X + \lambda I)^{-1} X^T y$. Shrinks smoothly; Gaussian prior on $w$.
- **Lasso ($L_1$):** $\min \|Xw-y\|_2^2 + \lambda\|w\|_1$. Sparse (feature selection); Laplace prior on $w$.
- **Gradient Descent:** $w \leftarrow w - \eta \nabla J(w)$. For MSE: $\nabla J = \frac{2}{n}X^T(Xw - y)$.
- **Bias-Variance:** $\mathbb{E}[(y-\hat{f})^2] = \text{Bias}^2 + \text{Var} + \sigma^2_{\text{noise}}$.
  - Higher $\lambda$ / simpler model $\to$ Bias $\uparrow$, Var $\downarrow$.

## Classification & Losses [emerald]
- **Sigmoid:** $\sigma(z) = \frac{1}{1+e^{-z}}$, $\sigma'(z) = \sigma(z)(1-\sigma(z))$.
- **Logistic (BCE):** $\mathcal{L} = -\frac{1}{n}\sum [y_i\ln\hat{p}_i + (1-y_i)\ln(1-\hat{p}_i)]$; gradient $\frac{1}{n}X^T(\hat{p}-y)$ (convex!).
- **Softmax:** $p_k = \frac{e^{z_k}}{\sum_j e^{z_j}}$. **Cross-Entropy:** $\mathcal{L} = -\sum_k y_k \ln p_k$; $\frac{\partial\mathcal{L}}{\partial z} = p - y$.
- **Hard-margin SVM:** $\min \frac{1}{2}\|w\|^2$ s.t. $y_i(w^T x_i + b) \ge 1$. Margin $= \frac{2}{\|w\|}$.
- **Soft-margin (Hinge):** $\frac{1}{2}\|w\|^2 + C\sum_i \max(0, 1 - y_i(w^T x_i + b))$.
- **Kernel trick:** $K(x,z) = \phi(x)^T\phi(z)$. RBF: $\exp(-\gamma\|x-z\|^2)$; Poly: $(x^T z + c)^d$.

## Neural Nets & Transformers [violet]
- **Forward:** $z^{(l)} = W^{(l)} a^{(l-1)} + b^{(l)}$, $a^{(l)} = g(z^{(l)})$.
- **Backprop:**
$$\delta^{(l)} = \big((W^{(l+1)})^T \delta^{(l+1)}\big) \odot g'(z^{(l)})$$
$$\nabla_{W^{(l)}}\mathcal{L} = \delta^{(l)}(a^{(l-1)})^T, \qquad \nabla_{b^{(l)}}\mathcal{L} = \delta^{(l)}$$
- **Activations:** ReLU $\max(0,z)$ (deriv 0 or 1); GELU $z\Phi(z)$; $\tanh(z)$ (deriv $1-\tanh^2 z$).
- **Adam:** $m_t = \beta_1 m_{t-1} + (1-\beta_1)g_t$, $v_t = \beta_2 v_{t-1} + (1-\beta_2)g_t^2$, bias-correct $\hat{m}_t, \hat{v}_t$, update $-\eta \frac{\hat{m}_t}{\sqrt{\hat{v}_t}+\epsilon}$.
- **Scaled Dot-Product Attention:**
$$\operatorname{Attn}(Q,K,V) = \operatorname{softmax}\left(\frac{QK^T}{\sqrt{d_k}}\right)V$$
  *Divide by $\sqrt{d_k}$ so dot-product variance stays $O(1)$ and softmax doesn't saturate.*
- **Conv2D output size:** $\lfloor \frac{W - K + 2P}{S} \rfloor + 1$.

## Trees, Ensembles & Unsupervised [teal]
- **Gini:** $1 - \sum p_k^2$ · **Entropy:** $H = -\sum p_k \log_2 p_k$ · **IG:** $H(S) - \sum \frac{|S_v|}{|S|}H(S_v)$.
- **Bagging / Random Forest:** Train parallel trees on bootstrap samples (+ random feature subset) $\to$ reduces **variance**.
- **Boosting (AdaBoost / GBDT):** Train sequential weak learners on residuals/errors $\to$ reduces **bias**.
- **$k$-Means:** Alternate assign $c_i = \arg\min_k \|x_i - \mu_k\|^2$ and update $\mu_k$ (non-convex, local minima).
- **PCA:** Center $X$, compute top-$k$ eigenvectors of $\Sigma = \frac{1}{n}X^T X$ (or right singular vectors $V_k$ of $X$). Maximizes projected variance = minimizes reconstruction MSE.

## Generative Models & Bayes [amber]
- **MAP vs MLE:** $\hat{\theta}_{\text{MAP}} = \arg\max P(D\mid\theta)P(\theta)$; $\hat{\theta}_{\text{MLE}} = \arg\max P(D\mid\theta)$.
- **Naive Bayes:** Assumes conditional independence: $P(y\mid x) \propto P(y)\prod_j P(x_j\mid y)$. Add Laplace smoothing $+\alpha$ to avoid 0 prob.
- **KL Divergence (asymmetric!):** $D_{\text{KL}}(P\|Q) = \sum P(x)\ln\frac{P(x)}{Q(x)} \ge 0$.
- **EM Algorithm:** E-step: posterior $q(z) = P(z\mid x, \theta^{(t)})$; M-step: maximize $\mathbb{E}_{q}[\ln P(x,z\mid\theta)]$.

## Metrics & Validation [rose]
- **Precision:** $\frac{\text{TP}}{\text{TP}+\text{FP}}$ · **Recall (TPR):** $\frac{\text{TP}}{\text{TP}+\text{FN}}$ · **FPR:** $\frac{\text{FP}}{\text{FP}+\text{TN}}$.
- **$F_1$:** $\frac{2PR}{P+R}$ · **$F_\beta$:** $(1+\beta^2)\frac{PR}{\beta^2 P + R}$.
- **$R^2$:** $1 - \frac{\sum(y_i - \hat{y}_i)^2}{\sum(y_i - \bar{y})^2}$.
- **ROC-AUC:** Area under TPR vs FPR (invariant to threshold). Use **PR-AUC** for heavy class imbalance.

> [!warn] Data Leakage
> Always fit scalers, imputers, and PCA on the **training fold only**, then transform validation/test!`,
  },
  {
    id: 'operating-systems',
    title: 'Operating Systems',
    titleZh: '操作系统',
    category: 'CS & AI',
    pro: true,
    descEn: 'Processes, threads, scheduling, synchronization, deadlocks, virtual memory, and file systems.',
    descZh: '进程与线程、CPU 调度、同步互斥、死锁、虚拟内存与文件系统。',
    settings: { paper: 'letter', orientation: 'landscape', columns: 3, targetPages: 1, theme: 'stem', font: 'sans', fontSizePt: 7.0, lineHeight: 1.19, marginMm: 5.5 },
    markdown: r`# Operating Systems — Exam Reference
> Processes · Scheduling · Concurrency · Virtual Memory · I/O

## Processes & Threads [blue]
- **Process:** Isolated virtual address space, PCB, PID, open FDs, registers, stack/heap.
- **Thread:** Shares code, heap, globals, FDs; **private** PC, registers, stack, TID.
- **States:** New → Ready ↔ Running → Terminated (+ Blocked/Waiting on I/O).
- **Syscalls (POSIX):**
  - ${B}fork()${B}: clones process (returns 0 to child, child PID to parent; uses copy-on-write).
  - ${B}exec()${B}: replaces process image (keeps PID & open FDs unless ${B}CLOEXEC${B}).
  - ${B}wait()${B}: reaps exited child (prevents **zombie**).
- **Trap / Syscall:** User → Kernel mode via interrupt table; save regs on kernel stack; ${B}iret${B} returns.

## CPU Scheduling [emerald]
- **Turnaround:** $T_{\text{complete}} - T_{\text{arrival}}$ · **Response:** $T_{\text{first run}} - T_{\text{arrival}}$
- **Waiting:** $T_{\text{turnaround}} - T_{\text{burst}}$.

| Policy | Preempt? | Optimizes | Weakness |
| :--- | :---: | :--- | :--- |
| FCFS | No | Simplicity | Convoy effect |
| SJF | No | Avg turnaround* | Starvation; needs burst |
| STCF/SRTF | Yes | Avg turnaround | Starvation; needs burst |
| RR | Yes | Response time | Poor turnaround if $q$ tiny |
| MLFQ | Yes | Both (adaptive) | Needs priority boost |

*\*when all arrive at $t=0$.*

## Concurrency & Sync [violet]
- **Critical section reqs:** Mutual exclusion, Progress, Bounded waiting.
- **Mutex:** Binary lock with ownership. **Semaphore** (${B}wait/P${B} decrements, blocks if $<0$; ${B}signal/V${B} increments).
- **Condition Variable pattern (ALWAYS use ${B}while${B} — Mesa semantics!):**
~~~c
lock(&m);
while (!ready) wait(&cv, &m);
// critical work
unlock(&m);
~~~
- **Producer-Consumer (buffer $N$):** ${B}empty = N, full = 0, mutex = 1${B}.
  - Producer: ${B}P(empty); P(mutex); put(); V(mutex); V(full);${B}
  - Consumer: ${B}P(full); P(mutex); get(); V(mutex); V(empty);${B}

> [!warn] Lock Ordering Trap
> Putting ${B}P(mutex)${B} before ${B}P(empty)${B} causes instant **deadlock** when the buffer is full!

## Deadlocks [rose]
**All 4 Coffman conditions** must hold simultaneously:
1. **Mutual Exclusion** (non-shareable resource)
2. **Hold and Wait** (hold 1, wait for another)
3. **No Preemption** (cannot forcibly take)
4. **Circular Wait** (cycle in Wait-For graph)
- **Prevention:** Break any 1 (most practical: global **lock ordering** breaks #4).
- **Banker's:** Grant request iff resulting state is **safe** ($\exists$ finish sequence with ${B}Need <= Work${B}).

## Virtual Memory & Paging [teal]
- **Address split:** For $2^n$-byte virtual space and page size $2^p$: offset $= p$ bits, VPN $= n - p$ bits.
- **Multi-level page table:** $k$ levels divide VPN into $k$ indices; saves memory for sparse spaces (only allocate used branches).
- **TLB Effective Access Time (EAT):**
$$\text{EAT} = h(t_{\text{TLB}} + t_{\text{mem}}) + (1-h)(t_{\text{TLB}} + (k+1)t_{\text{mem}})$$
- **Page fault EAT:** $(1-p)t_{\text{mem}} + p\cdot t_{\text{fault}}$.
- **Replacement:**
  - **OPT (Belady):** Evict page used farthest in future (lower bound).
  - **FIFO:** Suffers from **Belady's anomaly** (more frames $\to$ more faults).
  - **LRU / Clock:** Clock checks ${B}ref${B} bit (1→0 advance; 0→evict).
- **Thrashing:** Total working set $>$ RAM → constant paging; fix by suspending processes.

## File Systems & Disk [amber]
- **Inode:** Stores metadata (size, perms, timestamps) + direct, single-, double-, triple-indirect block pointers (**NOT** filename!).
- **Directory:** Maps ${B}filename → inode #${B}.
- **Hard link:** New dir entry → same inode (refcount++). **Symlink:** Small file storing path string (can dangle).
- **Crash consistency:**
  - **Journaling (WAL):** Write tx to log → commit → checkpoint to disk → free log.
  - **Data vs Metadata journaling:** Metadata-only writes data blocks **before** committing tx (ext4 ${B}ordered${B}).
- **Disk I/O time:** $T_{\text{seek}} + T_{\text{rot}} + T_{\text{transfer}}$ (avg $T_{\text{rot}} = \frac{1}{2}\cdot\frac{60}{\text{RPM}}$).`,
  },
  {
    id: 'diff-eq',
    title: 'Differential Equations',
    titleZh: '常微分方程与拉普拉斯',
    category: 'Math',
    pro: true,
    descEn: '1st-order ODEs, integrating factors, exact, 2nd-order linear, undetermined coeffs, Laplace table, systems.',
    descZh: '一阶 ODE、积分因子、二阶常系数、待定系数、拉普拉斯变换表与线性方程组。',
    settings: { paper: 'letter', orientation: 'landscape', columns: 3, targetPages: 1, theme: 'academic', font: 'serif', fontSizePt: 7.0, lineHeight: 1.19, marginMm: 5.5 },
    markdown: r`# Differential Equations — Exam Sheet
> 1st Order · 2nd Order · Laplace Transforms · Linear Systems

## First-Order ODEs [blue]
- **Separable:** $y' = g(x)h(y) \implies \int \frac{dy}{h(y)} = \int g(x)\,dx + C$. *(Check lost solutions $h(y)=0$!)*
- **Linear:** $y' + P(x)y = Q(x)$ (normalize coeff of $y'$ to **1**!).
  - Integrating factor $\mu(x) = e^{\int P(x)\,dx}$, then $y = \frac{1}{\mu(x)}\left[\int \mu(x)Q(x)\,dx + C\right]$.
- **Exact:** $M(x,y)\,dx + N(x,y)\,dy = 0$ is exact iff $M_y = N_x$. Find $F$ with $F_x=M, F_y=N$; sol $F(x,y)=C$.
- **Bernoulli:** $y' + P(x)y = Q(x)y^n \implies$ sub $v = y^{1-n}$ ($v' + (1-n)Pv = (1-n)Q$).
- **Autonomous ($y'=f(y)$):** $f(y^*)=0$ equilibrium: $f'(y^*)<0$ stable (sink), $>0$ unstable (source).

## 2nd-Order Linear (Const Coeff) [emerald]
For $ay'' + by' + cy = 0$, characteristic eq $ar^2 + br + c = 0$:
1. **Real distinct ($r_1 \neq r_2$):** $y_h = c_1 e^{r_1 t} + c_2 e^{r_2 t}$.
2. **Repeated ($r$):** $y_h = (c_1 + c_2 t)e^{rt}$.
3. **Complex ($\alpha \pm \beta i$):** $y_h = e^{\alpha t}(c_1\cos\beta t + c_2\sin\beta t)$.
- **Cauchy-Euler:** $ax^2 y'' + bxy' + cy = 0 \implies$ try $y = x^r$: $ar(r-1)+br+c=0$. (Repeated: $x^r \ln x$; complex: $x^\alpha\cos(\beta\ln x)$.)
- **Wronskian:** $W(y_1,y_2) = y_1 y_2' - y_1' y_2 \neq 0 \implies$ linearly independent.

## Non-Homogeneous ($y = y_h + y_p$) [violet]
- **Undetermined Coeffs** (multiply guess by $t^s$ if it overlaps $y_h$!):

| $g(t)$ | Trial $y_p$ |
| :--- | :--- |
| $P_n(t)$ | $A_n t^n + \dots + A_0$ |
| $e^{at}$ | $A e^{at}$ |
| $\cos bt$ or $\sin bt$ | $A\cos bt + B\sin bt$ |
| $e^{at}\cos bt$ | $e^{at}(A\cos bt + B\sin bt)$ |

- **Variation of Parameters** (requires **$y'' + p(t)y' + q(t)y = g(t)$**):
$$y_p = -y_1\int\frac{y_2 g}{W}\,dt + y_2\int\frac{y_1 g}{W}\,dt$$
- **Reduction of order:** Given $y_1$, $y_2 = y_1 \int \frac{e^{-\int p\,dt}}{y_1^2}\,dt$.

## Laplace Transform Table [teal]
$\mathcal{L}\{f(t)\} = F(s) = \int_0^\infty e^{-st}f(t)\,dt$

| $f(t)$ | $F(s) = \mathcal{L}\{f(t)\}$ |
| :--- | :--- |
| $1$ | $1/s$ · $(s>0)$ |
| $t^n$ ($n\in\mathbb{Z}_{\ge 0}$) | $n! / s^{n+1}$ |
| $e^{at}$ | $1/(s-a)$ |
| $\sin(kt)$ / $\cos(kt)$ | $\frac{k}{s^2+k^2}$ / $\frac{s}{s^2+k^2}$ |
| $\sinh(kt)$ / $\cosh(kt)$ | $\frac{k}{s^2-k^2}$ / $\frac{s}{s^2-k^2}$ |
| $e^{at}f(t)$ | $F(s-a)$ |
| $u_c(t)f(t-c)$ | $e^{-cs}F(s)$ |
| $\delta(t-c)$ | $e^{-cs}$ |
| $t^n f(t)$ | $(-1)^n F^{(n)}(s)$ |
| $(f * g)(t)$ | $F(s)G(s)$ |

- **Derivatives:**
  - $\mathcal{L}\{y'\} = sY(s) - y(0)$
  - $\mathcal{L}\{y''\} = s^2 Y(s) - sy(0) - y'(0)$
- **Heaviside rewrite:** $u_c(t)g(t) \implies e^{-cs}\mathcal{L}\{g(t+c)\}$.

## 2×2 Linear Systems ($x' = Ax$) [amber]
- **Real distinct:** $x = c_1 e^{\lambda_1 t}v_1 + c_2 e^{\lambda_2 t}v_2$.
- **Repeated (deficient):** $x = c_1 e^{\lambda t}v + c_2 e^{\lambda t}(tv + \eta)$, $(A-\lambda I)\eta = v$.
- **Complex** $\lambda = \alpha + i\beta$, $v = a + ib$: take $\operatorname{Re}$ and $\operatorname{Im}$ of $e^{(\alpha+i\beta)t}(a+ib)$.
- **Phase portrait** ($\tau = \operatorname{tr} A$, $\Delta = \det A$):
  - $\Delta < 0$: **Saddle** (unstable).
  - $\Delta > 0, \tau^2 > 4\Delta$: **Node** ($\tau<0$ sink, $\tau>0$ source).
  - $\Delta > 0, \tau^2 < 4\Delta$: **Spiral** ($\tau<0$ stable, $\tau>0$ unstable, $\tau=0$ **center**).

## Vibrations & Existence [rose]
- $my'' + \gamma y' + ky = F_0\cos\omega t$, $\omega_0 = \sqrt{k/m}$.
- **Damping:** $\gamma^2 > 4mk$ over · $=4mk$ critical · $<4mk$ under.
- **Resonance ($\gamma=0$):** $\omega = \omega_0 \implies$ amplitude grows as $t\sin\omega_0 t$.
- **Picard (existence/uniqueness):** $y' = f(t,y), y(t_0)=y_0$: unique local sol if $f$ and $\partial f/\partial y$ are continuous near $(t_0, y_0)$.

> [!warn] Common Traps
> Forgetting to divide by leading $a(x)$ before computing $\mu(x)$ or Variation of Parameters!`,
  },
  {
    id: 'econ-finance',
    title: 'Microeconomics & Finance',
    titleZh: '微观经济学与公司金融',
    category: 'Econ & Finance',
    pro: true,
    descEn: 'Elasticity, consumer/producer choice, market structures, TVM, NPV/IRR, CAPM, WACC, and options.',
    descZh: '弹性、消费者/生产者均衡、市场结构、货币时间价值、NPV、CAPM 与 WACC。',
    settings: { paper: 'letter', orientation: 'landscape', columns: 3, targetPages: 1, theme: 'academic', font: 'sans', fontSizePt: 7.0, lineHeight: 1.2, marginMm: 5.5 },
    markdown: r`# Microeconomics & Finance — Sheet
> Elasticity · Market Structures · TVM · Valuation · CAPM

## Elasticity & Surplus [blue]
- **Price elasticity of demand:**
$$E_d = \frac{\%\Delta Q}{\%\Delta P} = \frac{dQ}{dP}\cdot\frac{P}{Q}, \quad \text{Midpoint: }\frac{\Delta Q/\bar{Q}}{\Delta P/\bar{P}}$$
  - $|E_d| > 1$ elastic ($P\uparrow \implies TR\downarrow$); $|E_d| < 1$ inelastic ($P\uparrow \implies TR\uparrow$); $|E_d|=1$ unit ($TR$ max).
- **Cross-price:** $E_{xy} > 0$ substitutes; $< 0$ complements.
- **Income:** $E_I > 0$ normal ($>1$ luxury); $< 0$ inferior.
- **Tax incidence:** More **inelastic** side bears larger share of tax.
- **Deadweight loss (linear):** $\text{DWL} = \frac{1}{2} \cdot t \cdot |\Delta Q|$.
- **CS:** $\int_0^{Q^*} P_d(Q)\,dQ - P^*Q^*$ · **PS:** $P^*Q^* - \int_0^{Q^*} P_s(Q)\,dQ$.

## Consumer & Firm Theory [emerald]
- **Budget:** $p_x x + p_y y = I$. **Optimal bundle:** $\text{MRS}_{xy} = \frac{MU_x}{MU_y} = \frac{p_x}{p_y}$.
- **Cobb-Douglas** $U = x^\alpha y^\beta$: $x^* = \frac{\alpha}{\alpha+\beta}\frac{I}{p_x}$, $y^* = \frac{\beta}{\alpha+\beta}\frac{I}{p_y}$.
- **Costs:** $TC = FC + VC$, $ATC = AFC + AVC$, $MC = \frac{dTC}{dQ}$.
  - $MC$ intersects $ATC$ and $AVC$ at their **minimums**.
- **Profit max (ALL firms):** $MR = MC$ (with $MC$ rising).
- **Short-run shutdown:** $P < AVC$. **Long-run exit:** $P < ATC$.
- **Cost min:** $\text{MRTS} = \frac{MP_L}{MP_K} = \frac{w}{r}$.

## Market Structures [violet]
| Type | $P$ vs $MC$ | LR Profit | Efficiency |
| :--- | :--- | :--- | :--- |
| Perf. Comp. | $P = MR = MC$ | $0$ | Efficient |
| Monopoly | $P > MR = MC$ | $> 0$ possible | DWL $> 0$ |
| Mono. Comp. | $P > MC$ | $0$ (entry) | Excess cap. |
| Oligopoly | $P > MC$ | $> 0$ possible | Strategic |

- **Linear monopoly** $P = a - bQ \implies MR = a - 2bQ$ (twice as steep!).
- **Lerner Index:** $L = \frac{P - MC}{P} = -\frac{1}{E_d}$.
- **Cournot (quantities):** Solve $MR_i(q_1,q_2) = MC_i$ simultaneously.
- **Bertrand (identical goods):** $P_1 = P_2 = MC$ (zero profit).

## Time Value of Money [teal]
- **Future / Present:** $FV = PV(1+r)^n$, $PV = \frac{FV}{(1+r)^n}$. Continuous: $PV e^{rt}$.
- **EAR:** $\left(1 + \frac{\text{APR}}{m}\right)^m - 1$. **Fisher:** $1+r_{\text{nom}} = (1+r_{\text{real}})(1+\pi)$.
- **Perpetuity:** $PV = \frac{C}{r}$ · **Growing:** $PV = \frac{C_1}{r - g}$ ($r > g$).
- **Annuity:**
$$PV = C \cdot \frac{1 - (1+r)^{-n}}{r}, \qquad FV = C \cdot \frac{(1+r)^n - 1}{r}$$
- **Annuity due** (starts $t=0$): multiply ordinary $PV$ or $FV$ by $(1+r)$.
- **NPV:** $\sum_{t=0}^n \frac{CF_t}{(1+r)^t} > 0 \to$ accept. **IRR:** $r$ setting $\text{NPV} = 0$.

## Bonds, Stocks & CAPM [amber]
- **Bond price:** $\sum_{t=1}^n \frac{C}{(1+y)^t} + \frac{F}{(1+y)^n}$. ($y > c \to$ discount; $y < c \to$ premium.)
- **DDM (Gordon):** $P_0 = \frac{D_1}{r_E - g}$, where $D_1 = D_0(1+g)$, $g = b \cdot \text{ROE}$.
- **Portfolio:** $\mathbb{E}[r_p] = \sum w_i r_i$; 2-asset $\sigma_p^2 = w_1^2\sigma_1^2 + w_2^2\sigma_2^2 + 2w_1 w_2\rho\sigma_1\sigma_2$.
- **Beta:** $\beta_i = \frac{\operatorname{Cov}(r_i, r_m)}{\sigma_m^2} = \rho_{i,m}\frac{\sigma_i}{\sigma_m}$.
- **CAPM:** $\mathbb{E}[r_i] = r_f + \beta_i(\mathbb{E}[r_m] - r_f)$.
- **Sharpe Ratio:** $\frac{\mathbb{E}[r_p] - r_f}{\sigma_p}$.

## WACC, Modigliani-Miller & Options [rose]
- **WACC (with taxes $T_c$):**
$$\text{WACC} = \frac{E}{V}r_E + \frac{D}{V}r_D(1 - T_c), \qquad V = E + D$$
- **M&M w/ tax:** $V_L = V_U + T_c D$ (permanent debt).
- **Hamada:** $\beta_L = \beta_U\left[1 + (1-T_c)\frac{D}{E}\right]$.
- **Option payoffs:** Call $\max(S_T - K, 0)$; Put $\max(K - S_T, 0)$.
- **Put-Call Parity (European, no div):** $C + Ke^{-rT} = P + S_0$.

> [!warn] Common Traps
> Use $D_1$ (next year's dividend), **not** $D_0$, in Gordon Growth! And match compounding frequency: semiannual bonds use $y/2$, $C/2$, and $2n$.`,
  },
  {
    id: 'multivar-calc',
    title: 'Multivariable Calculus',
    titleZh: '多元微积分 (Calc III)',
    category: 'Math',
    pro: true,
    descEn: 'Vectors, gradients, Lagrange multipliers, Jacobians, cylindrical/spherical, Green, Stokes, Divergence.',
    descZh: '向量、梯度、拉格朗日乘数、雅可比、柱/球坐标、格林/斯托克斯/散度定理。',
    settings: { paper: 'letter', orientation: 'landscape', columns: 3, targetPages: 1, theme: 'stem', font: 'sans', fontSizePt: 7.0, lineHeight: 1.19, marginMm: 5.5 },
    markdown: r`# Multivariable Calculus — Sheet
> Vectors · Gradients · Optimization · Multiple Integrals · Vector Calc

## Vectors, Lines & Planes [blue]
- **Dot:** $u\cdot v = \sum u_i v_i = \|u\|\|v\|\cos\theta$. **Cross:** $\|u\times v\| = \|u\|\|v\|\sin\theta$ (area of parallelogram).
- **Volume (parallelepiped):** $|u \cdot (v \times w)|$.
- **Line:** $r(t) = r_0 + tv$. **Plane:** $n\cdot(r - r_0) = a(x-x_0)+b(y-y_0)+c(z-z_0)=0$.
- **Point-to-plane dist:** $D = \frac{|ax_1+by_1+cz_1+d|}{\sqrt{a^2+b^2+c^2}}$.
- **Frenet frame:** $T = \frac{r'}{\|r'\|}$, $N = \frac{T'}{\|T'\|}$, $B = T\times N$, $\kappa = \frac{\|r'\times r''\|}{\|r'\|^3}$.

## Partials, Gradient & Chain Rule [emerald]
- **Clairaut:** $f_{xy} = f_{yx}$ if continuous.
- **Tangent plane / Linearization:** $L(x,y) = f(a,b) + f_x(a,b)(x-a) + f_y(a,b)(y-b)$.
- **Gradient:** $\nabla f = \langle f_x, f_y, f_z \rangle$ — points in steepest ascent; $\perp$ to level surface $f=c$.
- **Directional deriv (unit $u$!):** $D_u f = \nabla f \cdot u$. Max rate $= \|\nabla f\|$.
- **Implicit:** For $F(x,y,z)=0$, $\frac{\partial z}{\partial x} = -\frac{F_x}{F_z}$.
- **Chain rule:** $\frac{df}{dt} = \nabla f \cdot r'(t)$.

## Optimization & Lagrange [violet]
- **2nd Deriv Test** (at $\nabla f = 0$): $D = f_{xx}f_{yy} - (f_{xy})^2$.
  - $D>0, f_{xx}>0 \to$ local min · $D>0, f_{xx}<0 \to$ local max · $D<0 \to$ saddle.
- **Lagrange Multipliers** (extrema of $f$ s.t. $g(x,y,z)=k$):
$$\nabla f = \lambda \nabla g \quad \text{and} \quad g(x,y,z) = k$$
  *(Two constraints: $\nabla f = \lambda\nabla g + \mu\nabla h$.)*

## Coordinates & Jacobians [teal]
- **Polar:** $x=r\cos\theta$, $y=r\sin\theta$, $dA = r\,dr\,d\theta$.
- **Cylindrical:** $(r,\theta,z)$, $dV = r\,dz\,dr\,d\theta$.
- **Spherical:** $x = \rho\sin\phi\cos\theta$, $y = \rho\sin\phi\sin\theta$, $z = \rho\cos\phi$, $0\le\phi\le\pi$, $0\le\theta\le 2\pi$:
$$dV = \rho^2 \sin\phi\,d\rho\,d\phi\,d\theta$$
- **General Jacobian:** $\iint_R f\,dA = \iint_S f(x(u,v),y(u,v))\left|\frac{\partial(x,y)}{\partial(u,v)}\right|du\,dv$, where $\frac{\partial(x,y)}{\partial(u,v)} = x_u y_v - x_v y_u$.

## Line & Surface Integrals [amber]
- **Scalar line:** $\int_C f\,ds = \int_a^b f(r(t))\|r'(t)\|\,dt$.
- **Work (vector line):** $\int_C F\cdot dr = \int_a^b F(r(t))\cdot r'(t)\,dt$.
- **Conservative ($F = \nabla f$):** $\int_C \nabla f\cdot dr = f(r(b)) - f(r(a))$. Test (simply connected): 2D $P_y = Q_x$; 3D $\nabla\times F = 0$.
- **Surface area:** $\iint_D \|r_u \times r_v\|\,dA$ (graph $z=g$: $\sqrt{1+g_x^2+g_y^2}$).
- **Flux:** $\iint_S F\cdot dS = \iint_D F(r(u,v))\cdot(r_u\times r_v)\,dA$.
  - For $z=g(x,y)$ upward: $dS = \langle -g_x, -g_y, 1 \rangle\,dA$.

## The Big Three Theorems [rose]
- **Div & Curl:** $\operatorname{div} F = \nabla\cdot F = P_x + Q_y + R_z$; $\operatorname{curl} F = \nabla\times F = \langle R_y-Q_z, P_z-R_x, Q_x-P_y \rangle$.
- **Identities:** $\operatorname{curl}(\nabla f) = 0$; $\operatorname{div}(\operatorname{curl} F) = 0$.
- **Green's (2D, $C$ CCW):** $\oint_C P\,dx + Q\,dy = \iint_D (Q_x - P_y)\,dA$.
- **Stokes' (3D, RHR):**
$$\oint_C F\cdot dr = \iint_S (\nabla\times F)\cdot dS$$
- **Divergence / Gauss (closed $S$, outward):**
$$\iint_S F\cdot dS = \iiint_E (\nabla\cdot F)\,dV$$

> [!warn] Common Traps
> 1. Always normalize $u$ before $D_u f = \nabla f\cdot u$!
> 2. Check **orientation** (CCW / outward) and watch for **singularities** inside $D$ before applying Green/Divergence!`,
  },
  {
    id: 'sql-databases',
    title: 'Databases & SQL',
    titleZh: '数据库系统与 SQL',
    category: 'CS & AI',
    pro: true,
    descEn: 'SQL execution order, joins, window functions, relational algebra, normalization, ACID, and B+ trees.',
    descZh: 'SQL 执行顺序、JOIN、窗口函数、关系代数、范式、ACID 与 B+ 树。',
    settings: { paper: 'letter', orientation: 'landscape', columns: 3, targetPages: 1, theme: 'stem', font: 'sans', fontSizePt: 7.0, lineHeight: 1.19, marginMm: 5.5 },
    markdown: r`# Databases & SQL — Exam Reference
> SQL · Window Functions · Relational Algebra · Normal Forms · ACID

## SQL Execution Order [blue]
Write order vs **actual execution order**:
1. ${B}FROM${B} / ${B}JOIN${B} (tables & joins)
2. ${B}WHERE${B} (filter **rows** — no aggregates!)
3. ${B}GROUP BY${B} (form groups)
4. ${B}HAVING${B} (filter **groups** — aggregates OK)
5. ${B}SELECT${B} / ${B}DISTINCT${B} / Window fns
6. ${B}ORDER BY${B} → 7. ${B}LIMIT${B} / ${B}OFFSET${B}
- **NULL 3-valued logic:** ${B}NULL = NULL${B} is ${B}UNKNOWN${B}. Use ${B}IS NULL${B} / ${B}COALESCE(a, b)${B}. ${B}COUNT(*)${B} counts NULLs; ${B}COUNT(col)${B} skips NULLs.

## Joins & Window Functions [emerald]
~~~sql
SELECT dept, emp, sal,
  RANK() OVER (
    PARTITION BY dept
    ORDER BY sal DESC
  ) AS rnk
FROM staff;
~~~
- ${B}ROW_NUMBER${B}: 1,2,3 · ${B}RANK${B}: 1,1,3 · ${B}DENSE_RANK${B}: 1,1,2.
- ${B}LAG(x,1)${B} / ${B}LEAD(x,1)${B}: prev / next row value.
- **Anti-join (in A not B):** ${B}LEFT JOIN B ... WHERE B.id IS NULL${B} (or ${B}NOT EXISTS${B} — safer than ${B}NOT IN${B} if B has NULLs!).
- **CTE:** ${B}WITH t AS (SELECT ...) SELECT * FROM t;${B}

## Relational Algebra [violet]
| Op | Symbol | Meaning / SQL |
| :--- | :---: | :--- |
| Select | $\sigma_p(R)$ | Filter rows (${B}WHERE${B}) |
| Project | $\pi_A(R)$ | Pick cols, dedup (${B}SELECT DISTINCT${B}) |
| Join | $R \bowtie_\theta S$ | $\sigma_\theta(R \times S)$ |
| Rename | $\rho_{S}(R)$ | Alias (${B}AS${B}) |
| Diff | $R - S$ | In $R$ not $S$ (${B}EXCEPT${B}) |
| Group | $\gamma_{G, \text{agg}}(R)$ | ${B}GROUP BY${B} |

- **Division ($R \div S$):** "Find all students who took **every** core course": $\pi_A(R) - \pi_A((\pi_A(R)\times S) - R)$.

## Functional Deps & Normal Forms [teal]
- **Armstrong's axioms:** Reflexivity ($Y\subseteq X \implies X\to Y$), Augmentation, Transitivity.
- **Superkey:** $X^+ = R$. **Candidate key:** Minimal superkey.
- **BCNF:** For every nontrivial FD $X\to Y$, $X$ is a **superkey**. (Always lossless; may lose FD preservation.)
- **3NF:** $X$ is a superkey **OR** every $A \in Y$ is **prime** (in some candidate key). (Always lossless + FD preserving.)
- **Lossless join** ($R_1, R_2$): $(R_1 \cap R_2) \to R_1$ or $(R_1 \cap R_2) \to R_2$.
- **Canonical cover $F_c$:** Singleton RHS → drop extraneous LHS attrs → drop redundant FDs.

## Transactions, ACID & Concurrency [amber]
- **ACID:** Atomicity (all/nothing), Consistency (invariants), Isolation (concurrent = serial), Durability (survives crash).
- **Conflict:** Two ops on same item, diff tx, $\ge 1$ is **Write** (RW, WR, WW).
- **Conflict serializable** $\iff$ precedence graph (draw $T_i \to T_j$ if $T_i$'s op precedes conflicting $T_j$ op) is **acyclic**.
- **2PL:** Growing (acquire only) → Shrinking (release only). **Strict 2PL:** Hold all X-locks until commit (prevents cascading aborts).
- **Anomalies:** Dirty read (WR uncommitted), Non-repeatable read (RW), Phantom (new row matches predicate).
- **ARIES recovery:** Analysis → Redo (repeat history) → Undo (CLRs, steal/no-force).

## Indexing & Query Cost [rose]
- **B+ Tree (order $d$):** Keys in non-root: $[d, 2d]$; pointers: $[d+1, 2d+1]$. Data pointers in **leaves only** (linked list for range scans!). Height $O(\log_d N)$.
- **Clustered index:** Table sorted by key (at most **1** per table); fast range scans.
- **Join costs** ($M, N$ pages, $B$ buffers):
  - Block nested loop: $M + \lceil \frac{M}{B-2} \rceil N$
  - Sort-merge: $\approx 3(M+N)$ · Grace hash: $3(M+N)$ (if $B > \sqrt{M}$).

> [!warn] Common Trap
> ${B}WHERE x NOT IN (1, NULL)${B} returns **0 rows**! Always use ${B}NOT EXISTS${B} or filter ${B}IS NOT NULL${B}.`,
  },
  {
    id: 'index-card-stats',
    title: '3×5″ Index Card: Stats & Calc',
    titleZh: '3×5 英寸索引卡示例（双面）',
    category: 'General',
    pro: true,
    descEn: 'Ready-to-print front & back 3×5″ index card with crop marks — swap in your own course formulas.',
    descZh: '自带虚线裁切线的 3×5 英寸正反双面索引卡示例，可直接替换为你的课程公式。',
    settings: { paper: 'card35', orientation: 'landscape', columns: 2, targetPages: 2, theme: 'dense', font: 'condensed', fontSizePt: 6.2, lineHeight: 1.14, marginMm: 2.5, colGapMm: 2.0, cardGapMm: 1.5, cardPadPx: 3, showHeader: false, showCutMarks: true },
    markdown: r`## Distributions
- $\text{Bin}(n,p)$: $\mu=np,\;\sigma^2=npq$
- $\text{Pois}(\lambda)$: $\mu=\sigma^2=\lambda,\;\frac{e^{-\lambda}\lambda^k}{k!}$
- $\text{Geom}(p)$: $\mu=\frac{1}{p},\;\sigma^2=\frac{1-p}{p^2}$
- $\text{Exp}(\lambda)$: $\mu=\frac{1}{\lambda},\;\sigma^2=\frac{1}{\lambda^2}$
- $\text{Unif}(a,b)$: $\mu=\frac{a+b}{2},\;\sigma^2=\frac{(b-a)^2}{12}$

## CI & Critical $z$
- $\mu$ ($\sigma$ kn): $\bar{x} \pm z_{\alpha/2}\frac{\sigma}{\sqrt{n}}$
- $\mu$ (unk): $\bar{x} \pm t_{n-1}\frac{s}{\sqrt{n}}$
- $p$: $\hat{p} \pm z_{\alpha/2}\sqrt{\frac{\hat{p}\hat{q}}{n}}$
- $90\%$: ${B}1.645${B} · $95\%$: ${B}1.96${B} · $99\%$: ${B}2.576${B}
- Sample size: $n \ge \left(\frac{z\sigma}{E}\right)^2$

## Variance & Bayes
- $\operatorname{Var}(X)=\mathbb{E}[X^2]-\mu^2$
- $\operatorname{Var}(aX+b)=a^2\operatorname{Var}(X)$
- $P(A\mid B)=\frac{P(B\mid A)P(A)}{P(B)}$
- $P(|X-\mu|\ge k\sigma)\le \frac{1}{k^2}$

---page---

## Derivatives & Integrals
- $\int u\,dv = uv - \int v\,du$
- $(\arctan x)' = \frac{1}{1+x^2}$
- $(\arcsin x)' = \frac{1}{\sqrt{1-x^2}}$
- $\int \sec x\,dx = \ln|\sec x+\tan x|$
- $\sin^2 x = \frac{1-\cos 2x}{2}$
- $\cos^2 x = \frac{1+\cos 2x}{2}$

## Taylor Series
- $e^x = \sum \frac{x^n}{n!}$
- $\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots$
- $\cos x = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \cdots$
- $\ln(1+x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots$
- $\frac{1}{1-x} = \sum_{n=0}^\infty x^n \;\;(|x|<1)$

## Hypothesis Checks
- $p$-val $\le \alpha \implies$ reject $H_0$
- Type I ($\alpha$): reject true $H_0$
- Type II ($\beta$): miss false $H_0$
- $\chi^2 = \sum \frac{(O-E)^2}{E}$, $\text{df}=(r-1)(c-1)$
- Paired vs 2-sample: check indep!`,
  },
  {
    id: 'zh-gaoshu-bilingual',
    title: 'Bilingual Calculus (中文示例)',
    titleZh: '高等数学（中英双语期末）',
    category: 'General',
    pro: false,
    descEn: 'Shows crisp CJK + English + LaTeX typography for bilingual university courses.',
    descZh: '展示中英文混排 + LaTeX 数学公式 + 三色卡片的期末速查表。',
    settings: { paper: 'a4', orientation: 'landscape', columns: 3, targetPages: 1, theme: 'stem', font: 'sans', fontSizePt: 7.4, lineHeight: 1.24, marginMm: 6 },
    markdown: r`# 高等数学（上）期末速查表
> 极限 · 导数 · 中值定理 · 不定/定积分 · 微分方程

## 等价无穷小 ($x \to 0$) [blue]
- $\sin x \sim \tan x \sim \arcsin x \sim \arctan x \sim \ln(1+x) \sim e^x - 1 \sim x$
- $1 - \cos x \sim \frac{1}{2}x^2$ · $(1+x)^\alpha - 1 \sim \alpha x$
- $a^x - 1 \sim x\ln a$ · $x - \sin x \sim \frac{1}{6}x^3$
- $\tan x - x \sim \frac{1}{3}x^3$ · $x - \ln(1+x) \sim \frac{1}{2}x^2$

> [!warn] 易错提醒
> 乘除法可直接替换等价无穷小；加减法**慎用**（请改用泰勒展开！）。

## 常用泰勒展开 ($x \to 0$) [emerald]
- $e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + o(x^3)$
- $\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} + o(x^5)$
- $\cos x = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} + o(x^4)$
- $\ln(1+x) = x - \frac{x^2}{2} + \frac{x^3}{3} + o(x^3)$
- $\frac{1}{1-x} = 1 + x + x^2 + x^3 + o(x^3)$

## 微分中值定理 [violet]
- **罗尔 (Rolle)：** $[a,b]$ 连续，$(a,b)$ 可导，$f(a)=f(b) \implies \exists \xi, f'(\xi)=0$。
- **拉格朗日 (MVT)：** $f(b)-f(a) = f'(\xi)(b-a)$。
- **柯西 (Cauchy)：** $\frac{f(b)-f(a)}{g(b)-g(a)} = \frac{f'(\xi)}{g'(\xi)}$（$g'(\xi)\neq 0$）。
- **变限积分求导：**
$$\frac{d}{dx}\int_{\phi(x)}^{\psi(x)} f(t)\,dt = f(\psi(x))\psi'(x) - f(\phi(x))\phi'(x)$$

## 常用积分公式 [teal]
- $\int \frac{dx}{a^2+x^2} = \frac{1}{a}\arctan\frac{x}{a} + C$
- $\int \frac{dx}{x^2-a^2} = \frac{1}{2a}\ln\left|\frac{x-a}{x+a}\right| + C$
- $\int \frac{dx}{\sqrt{a^2-x^2}} = \arcsin\frac{x}{a} + C$
- $\int \frac{dx}{\sqrt{x^2 \pm a^2}} = \ln\left|x + \sqrt{x^2 \pm a^2}\right| + C$
- $\int \sec x\,dx = \ln|\sec x + \tan x| + C$
- **分部积分（反对幂三指）：** $\int u\,dv = uv - \int v\,du$。
- **华里士点火公式 ($I_n = \int_0^{\pi/2}\sin^n x\,dx$)：** 偶乘 $\frac{\pi}{2}$，奇乘 $1$。

## 几何应用 [amber]
- **弧长：** $s = \int_a^b \sqrt{1 + [y']^2}\,dx$
- **绕 $x$ 轴旋转体积：** $V_x = \pi\int_a^b y^2\,dx$
- **绕 $y$ 轴（柱壳法）：** $V_y = 2\pi\int_a^b x|y|\,dx$
- **极坐标面积：** $S = \frac{1}{2}\int_\alpha^\beta r^2(\theta)\,d\theta$
- **曲率：** $K = \frac{|y''|}{(1+y'^2)^{3/2}}$，曲率半径 $R = 1/K$。

## 微分方程速解 [rose]
- **一阶线性** $y' + P(x)y = Q(x)$：
$$y = e^{-\int P\,dx}\left(\int Q\,e^{\int P\,dx}\,dx + C\right)$$
- **二阶常系数齐次** $y'' + py' + qy = 0$（特征根 $r_1, r_2$）：
  - 相异实根：$C_1 e^{r_1 x} + C_2 e^{r_2 x}$
  - 相等实根：$(C_1 + C_2 x)e^{rx}$
  - 共轭复根 $\alpha \pm i\beta$：$e^{\alpha x}(C_1\cos\beta x + C_2\sin\beta x)$`,
  },
  {
    id: 'signals-systems',
    title: 'Signals & Systems',
    titleZh: '信号与系统',
    category: 'Physics & Chem',
    pro: true,
    descEn: 'LTI convolution, Fourier series & transforms, properties table, sampling theorem, and Z-transform.',
    descZh: 'LTI 卷积、傅里叶级数与变换、性质表、采样定理与 Z 变换。',
    settings: { paper: 'letter', orientation: 'landscape', columns: 3, targetPages: 1, theme: 'blueprint', font: 'sans', fontSizePt: 7.0, lineHeight: 1.19, marginMm: 5.5 },
    markdown: r`# Signals & Systems — Exam Sheet
> LTI · Convolution · Fourier · Sampling · Z-Transform

## System Properties & LTI [blue]
- **Linear:** $T\{ax_1+bx_2\} = aT\{x_1\}+bT\{x_2\}$. **Time-invariant:** $y(t-t_0)=T\{x(t-t_0)\}$.
- **Causal (LTI):** $h(t)=0$ for $t<0$ (DT: $h[n]=0$ for $n<0$).
- **BIBO Stable (LTI):** $\int_{-\infty}^\infty |h(t)|\,dt < \infty$ (DT: $\sum |h[n]| < \infty$).
- **Convolution:** $y(t) = (x*h)(t) = \int_{-\infty}^\infty x(\tau)h(t-\tau)\,d\tau$.
- **Sifting:** $\int_{-\infty}^\infty x(t)\delta(t-t_0)\,dt = x(t_0)$. **Scaling:** $\delta(at) = \frac{1}{|a|}\delta(t)$.

## Continuous Fourier Transform [emerald]
$$X(j\omega) = \int_{-\infty}^\infty x(t)e^{-j\omega t}\,dt, \quad x(t) = \frac{1}{2\pi}\int_{-\infty}^\infty X(j\omega)e^{j\omega t}\,d\omega$$

| $x(t)$ | $X(j\omega)$ |
| :--- | :--- |
| $\delta(t)$ / $1$ | $1$ / $2\pi\delta(\omega)$ |
| $e^{j\omega_0 t}$ | $2\pi\delta(\omega - \omega_0)$ |
| $\cos(\omega_0 t)$ | $\pi[\delta(\omega-\omega_0)+\delta(\omega+\omega_0)]$ |
| $e^{-at}u(t)$ ($\operatorname{Re} a>0$) | $\frac{1}{a + j\omega}$ |
| $e^{-a|t|}$ ($a>0$) | $\frac{2a}{a^2 + \omega^2}$ |
| $\text{rect}(t/T)$ | $T\operatorname{sinc}\left(\frac{\omega T}{2\pi}\right) = \frac{2\sin(\omega T/2)}{\omega}$ |
| $\frac{\sin(Wt)}{\pi t}$ | $1$ for $|\omega|<W$, else $0$ |

## Fourier Properties [violet]
- **Time shift:** $x(t-t_0) \leftrightarrow e^{-j\omega t_0}X(j\omega)$.
- **Freq shift:** $e^{j\omega_0 t}x(t) \leftrightarrow X(j(\omega-\omega_0))$.
- **Scaling:** $x(at) \leftrightarrow \frac{1}{|a|}X(j\omega/a)$.
- **Differentiation:** $\frac{dx}{dt} \leftrightarrow j\omega X(j\omega)$; $-jt\,x(t) \leftrightarrow \frac{dX}{d\omega}$.
- **Convolution:** $x*h \leftrightarrow X(j\omega)H(j\omega)$.
- **Multiplication:** $x(t)y(t) \leftrightarrow \frac{1}{2\pi}(X*Y)(j\omega)$.
- **Parseval:** $\int |x(t)|^2\,dt = \frac{1}{2\pi}\int |X(j\omega)|^2\,d\omega$.

## Fourier Series (Period $T_0$, $\omega_0=\frac{2\pi}{T_0}$) [teal]
- $x(t) = \sum_{k=-\infty}^\infty a_k e^{jk\omega_0 t}$, $a_k = \frac{1}{T_0}\int_{T_0} x(t)e^{-jk\omega_0 t}\,dt$.
- **Real $x(t)$:** $a_{-k} = a_k^*$ (even $\implies$ real; odd $\implies$ purely imaginary).
- **LTI response:** $y(t) = \sum a_k H(jk\omega_0) e^{jk\omega_0 t}$.
- **Parseval:** $\frac{1}{T_0}\int_{T_0}|x(t)|^2\,dt = \sum_{k=-\infty}^\infty |a_k|^2$.

## Sampling & Nyquist [amber]
- Impulse train sampling with period $T_s$ ($\omega_s = 2\pi/T_s$):
$$X_p(j\omega) = \frac{1}{T_s}\sum_{k=-\infty}^\infty X(j(\omega - k\omega_s))$$
- **Nyquist-Shannon:** No aliasing if bandlimited ($|\omega|\le\omega_M$) and $\omega_s > 2\omega_M$ (Nyquist rate $= 2f_M$).
- **Reconstruction:** Ideal LPF with gain $T_s$ and cutoff $\omega_M < \omega_c < \omega_s - \omega_M$.

## Z-Transform & ROC [rose]
- $X(z) = \sum_{n=-\infty}^\infty x[n]z^{-n}$.
- $a^n u[n] \leftrightarrow \frac{1}{1-az^{-1}}$ ($|z|>|a|$); $-a^n u[-n-1] \leftrightarrow \frac{1}{1-az^{-1}}$ ($|z|<|a|$).
- $na^n u[n] \leftrightarrow \frac{az^{-1}}{(1-az^{-1})^2}$ ($|z|>|a|$).
- **Time shift:** $x[n-n_0] \leftrightarrow z^{-n_0}X(z)$. **Conv:** $X(z)H(z)$.
- **ROC rules:** No poles inside ROC. Right-sided: $|z|>r_{\max}$ (causal + stable $\iff$ all poles strictly inside unit circle $|z|<1$!). Stable $\iff$ ROC includes $|z|=1$.

> [!warn] Common Trap
> DTFT is $2\pi$-periodic! Convert continuous frequency via $\Omega = \omega T_s$, where $|\Omega|=\pi$ corresponds to $f_s/2$.`,
  },
  {
    id: 'organic-chem',
    title: 'Organic Chemistry I/II',
    titleZh: '有机化学反应速查',
    category: 'Physics & Chem',
    pro: true,
    descEn: 'pKa ladder, SN1/SN2/E1/E2 decision matrix, alkene additions, aromatics, and IR/NMR spectroscopy.',
    descZh: 'pKa 阶梯、SN1/SN2/E1/E2 判断矩阵、烯烃加成、芳香族与 IR/NMR 波谱。',
    settings: { paper: 'letter', orientation: 'landscape', columns: 3, targetPages: 1, theme: 'stem', font: 'sans', fontSizePt: 7.0, lineHeight: 1.19, marginMm: 5.5 },
    markdown: r`# Organic Chemistry — Exam Sheet
> pKa · SN1/SN2/E1/E2 · Alkenes · Aromatics · IR & NMR

## Essential $\text{p}K_a$ Ladder [blue]
*(Equilibrium favors the **weaker** acid = **higher** $\text{p}K_a$!)*

| Acid | $\text{p}K_a$ | Acid | $\text{p}K_a$ |
| :--- | :---: | :--- | :---: |
| HI / HBr / HCl | $-10$ to $-7$ | Phenol / $\text{NH}_4^+$ | $10$ / $9.2$ |
| $\text{H}_3\text{O}^+$ / $\text{ROH}_2^+$ | $-1.7$ | $\text{H}_2\text{O}$ / ROH | $15.7$ / $16$ |
| RCOOH | $4$–$5$ | Ketone ($\alpha$-H) | $20$ |
| HF | $3.2$ | Terminal alkyne | $25$ |
| $\text{H}_2\text{CO}_3$ | $6.4$ | $\text{NH}_3$ / Alkane | $38$ / $50$ |

- **ARIO** (conjugate base stability): Atom → Resonance → Induction → Orbital ($sp > sp^2 > sp^3$).

## SN1 / SN2 / E1 / E2 Matrix [emerald]
| Substrate | Strong Base / Weak Nuc | Strong Base / Strong Nuc | Weak Base / Strong Nuc | Weak Base / Weak Nuc |
| :--- | :--- | :--- | :--- | :--- |
| Methyl | — | **SN2** | **SN2** | — |
| $1^\circ$ | **E2** (bulky) | **SN2** (maj) / E2 | **SN2** | — |
| $2^\circ$ | **E2** | **E2** (maj) / SN2 | **SN2** | **SN1 / E1** (slow) |
| $3^\circ$ | **E2** | **E2** | — | **SN1 / E1** |

- **SN2:** Rate $= k[\text{RX}][\text{Nuc}]$; **inversion** (Walden); polar **aprotic** (DMSO, DMF, acetone).
- **SN1:** Rate $= k[\text{RX}]$; carbocation (shifts!); **racemization**; polar **protic**.
- **E2:** **Anti-periplanar** $\beta$-H required! Small base → Zaitsev (more sub); bulky ($t\text{-BuO}^-$) → Hofmann (less sub).

## Alkene Additions [violet]
| Reagent | Regio | Stereo | Product |
| :--- | :--- | :--- | :--- |
| HX (no ROOR) | Mark* | — | Alkyl halide |
| HBr, ROOR | Anti-Mark | — | Alkyl bromide |
| $\text{H}_3\text{O}^+$ | Mark* | — | Alcohol |
| 1. $\text{Hg(OAc)}_2$ 2. $\text{NaBH}_4$ | Mark (no shift) | Anti | Alcohol |
| 1. $\text{BH}_3\cdot\text{THF}$ 2. $\text{H}_2\text{O}_2,\text{OH}^-$ | Anti-Mark | **Syn** | Alcohol |
| $\text{Br}_2$ (or $+\text{H}_2\text{O}$) | (Mark OH) | **Anti** | Dibromide / halohydrin |
| $\text{OsO}_4$ / $\text{KMnO}_4$ cold | — | **Syn** | 1,2-Diol |
| $m$CPBA then $\text{H}_3\text{O}^+$ | — | **Anti** | 1,2-Diol |
| $\text{O}_3$, DMS (reductive) | Cleaves C=C | — | Aldehydes / ketones |
| $\text{H}_2$, Pd/C | — | **Syn** | Alkane |

*\*Carbocation rearrangement (H or Me shift) possible!*

## Stereochemistry & Aromatics [teal]
- **Hückel (Aromatic):** Cyclic, planar, fully conjugated, $4n+2\;\pi e^-$ ($n=0,1,2\dots$). Antiaromatic: $4n\;\pi e^-$.
- **EAS Directors:**
  - *Activating ($o,p$):* $-\text{O}^-, -\text{NR}_2, -\text{OH}, -\text{OR}, -\text{R}$
  - *Deactivating ($o,p$):* Halogens ($-\text{F}, -\text{Cl}, -\text{Br}, -\text{I}$)
  - *Deactivating ($m$):* $-\text{NO}_2, -\text{CN}, -\text{SO}_3\text{H}, -\text{CHO}, -\text{COR}, -\text{COOH}$
- **Enantiomers:** Non-superimposable mirror images (invert **all** stereocenters). **Diastereomers:** Invert **some**. **Meso:** Chiral centers + internal mirror plane (achiral!).
- **Max stereoisomers:** $\le 2^n$.

## IR & $^1$H / $^{13}$C NMR [amber]
- **IR ($\text{cm}^{-1}$):** O–H alcohol ${B}3200–3550${B} (broad); O–H acid ${B}2500–3300${B} (v. broad); N–H ${B}3300${B}; C$\equiv$N / C$\equiv$C ${B}2100–2260${B}; **C=O** ${B}1680–1750${B} (strong!).
- **$^1$H NMR ($\delta$, ppm):**
  - ${B}0.9–1.5${B} R–CH$_3$ / R$_2$CH$_2$ · ${B}2.0–2.5${B} $\alpha$ to C=O / Ar
  - ${B}3.3–4.2${B} C–H next to O/N/X · ${B}4.5–6.5${B} vinyl (C=CH)
  - ${B}6.5–8.0${B} aromatic · ${B}9–10${B} aldehyde · ${B}10–12${B} COOH
- **Splitting:** $n + 1$ peaks ($n$ = equivalent vicinal H's).
- **DOU (IHD):** $\frac{2C + 2 + N - H - X}{2}$ (ring = 1, $\pi$ bond = 1, benzene = 4).

## Oxidation & Reduction [rose]
- **$1^\circ$ ROH → Aldehyde:** PCC (or Dess-Martin / Swern). **→ COOH:** $\text{CrO}_3$/$\text{H}_2\text{SO}_4$ (Jones) or $\text{KMnO}_4$.
- **$\text{NaBH}_4$ (mild):** Reduces aldehydes & ketones only (NOT esters/acids).
- **$\text{LiAlH}_4$ (strong):** Reduces aldehydes, ketones, esters, acids, amides.

> [!warn] Friedel-Crafts Trap
> Fails on strongly deactivated rings ($m$-directors) and anilines ($-\text{NH}_2$ reacts with $\text{AlCl}_3$)!`,
  },
  {
    id: 'blank-quickstart',
    title: 'Blank / Quick Start',
    titleZh: '空白模板 / 快速上手',
    category: 'General',
    pro: false,
    descEn: 'Minimal clean starting sheet showing cards, colors, math, tables, callouts, and page breaks.',
    descZh: '极简空白起步模板，演示卡片、颜色标签、公式、表格与分页符语法。',
    settings: { paper: 'letter', orientation: 'landscape', columns: 3, targetPages: 1, theme: 'stem', font: 'sans', fontSizePt: 8.5, lineHeight: 1.25, marginMm: 7 },
    markdown: r`# Course Name — Cheat Sheet
> Midterm / Final · Your Name

## Quick Syntax [blue]
- Start each card with ${B}## Title [color]${B}
- Colors: ${B}blue${B}, ${B}emerald${B}, ${B}amber${B}, ${B}rose${B}, ${B}violet${B}, ${B}teal${B}, ${B}slate${B}
- Hide a card temporarily: add ${B}[hide]${B}
- Inline math: $E = mc^2$ · Highlight: ==key term==
- Block math:
$$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$$

## Paste From Any AI [emerald]
1. Click **AI Prompts** in the top bar and copy a prompt.
2. Paste it with your slides into ChatGPT, Claude, or Gemini.
3. Paste the response here — ${B}\(...\)${B} and ${B}\[...\]${B} are auto-converted!
4. Hit **Auto-Fit** to squeeze onto exactly 1 or 2 pages.

> [!tip] Paste Images Too
> Press ${B}Ctrl+V${B} with any screenshot or diagram to embed it locally. Use **Layout → Image Ink-Saver** to invert dark slides!

## Callouts & Tables [amber]
| Term | Formula | Unit |
| :--- | :--- | :--- |
| Force | $F = ma$ | N |
| Work | $W = Fd$ | J |

> [!warn] Trap
> Add ${B}---page---${B} on its own line for a manual page break (front/back).`,
  },
];

export const TEMPLATE_CATEGORIES = ['All', 'Math', 'CS & AI', 'Physics & Chem', 'Econ & Finance', 'General'];
