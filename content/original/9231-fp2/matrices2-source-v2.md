# Matrices 2

**Arena Maths4U · Cambridge International AS & A Level Further Mathematics (9231)**

Further Pure Mathematics 2 / Chapter 02 / Review edition 2

Read a matrix equation as a geometric problem. Use elementary row operations to decide whether three planes have common points; use eigenvectors to understand a transformation and simplify its powers. Then connect the characteristic equation to matrix identities. Every method is developed from the underlying equations, not just a formula.

| Lesson | Topic |
|---|---|
| 2.1 | Matrix equations and systems of three equations |
| 2.2 | Consistency and geometrical interpretation |
| 2.3 | Systems with unknown parameters |
| 2.4 | Eigenvalues and eigenvectors of two-by-two matrices |
| 2.5 | Eigenvalues and eigenvectors of three-by-three matrices |
| 2.6 | Properties of eigenvalues and eigenvectors |
| 2.7 | Diagonalisation of matrices |
| 2.8 | Matrix powers and applications of diagonalisation |
| 2.9 | Characteristic equations and the Cayley-Hamilton theorem |
| 2.10 | Mixed examination problems |

### How to use these notes

In a short line of working, $(a,b,c)^T$ denotes a column vector. Write the full column form when required. Read each example, attempt the Stop and Think and Your Turn on paper, and reveal the solutions only after completing the practice. Draw sketches by hand before comparing with the model. Suggested marks are teaching estimates, not official Cambridge mark schemes.

### Before you begin

From FP1, recall matrix multiplication, determinants and inverses of order two and three, vector equations of lines and Cartesian equations of planes. Work through the following mentally: if two equations are multiples of one another, do they add a new constraint? Can a matrix with zero determinant be inverted? What is the normal to the plane $2x-y+3z=7$? The answers are no, no, and a vector parallel to $(2,-1,3)^T$ respectively.

### Scope

Aligned to the [Cambridge 9231 syllabus 2026–2027](https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf), section 2.2, p. 20, and MF19, p. 35. All examples and questions are original. The teaching scope has been checked against the supplied Cambridge Further Pure Mathematics 2 coursebook, Chapter 20, printed pp. 447–471 (Sections 20.1–20.4 and the review exercises). The order below starts with systems to connect with FP1 Vectors, then follows the eigenvalue–matrix algebra–diagonalisation sequence. The recent Paper 22 May/June 2025 [mark scheme, Q8](https://dynamicpapers.com/paper/2026/12/9231_s25_ms_22/), informs the emphasis on characteristic equations, eigenvectors, shifted matrices and matrix identities. All practice marks are suggested, not official. The syllabus restricts eigenpair calculations to matrices of order two or three with real distinct eigenvalues. Repeated/complex eigenvalues, Jordan forms, order four and a general proof of Cayley–Hamilton are excluded.

---

## Lesson 2.1: Matrix equations and systems of three equations

**Learning goals.** Represent simultaneous equations by a matrix equation, solve a nonsingular system and verify the solution.

Recall FP1: a square matrix $A$ has an inverse exactly when $\det A\ne0$. Three linear equations in $x,y,z$ can be written as $A\mathbf x=\mathbf b$ where the rows of $A$ are the coefficients, $\mathbf x=(x,y,z)^T$ and $\mathbf b$ contains the constants. The variable order must remain fixed.

$$\begin{pmatrix}a&b&c\\d&e&f\\g&h&i\end{pmatrix}\begin{pmatrix}x\\y\\z\end{pmatrix}=\begin{pmatrix}p\\q\\r\end{pmatrix}.$$

If $A$ is nonsingular, $\mathbf x=A^{-1}\mathbf b$. Alternatively, use row operations on the augmented matrix $(A\mid\mathbf b)$, eliminating one variable at a time. Row interchange, multiplication of a row by a nonzero constant, and adding a multiple of a different row preserve the solution set. Never perform a row operation on the coefficients without also updating the constants.

### Gaussian elimination: keep the two sides together

Use the augmented matrix to record the original system and its right-hand side. A row represents an equation, so multiplying or adding rows changes its appearance but not the common solutions. The usual goal is row echelon form: eliminate the first variable below its pivot, then the second variable below its pivot. Back-substitution then starts with the last nonzero row. It is not necessary to reduce the left block all the way to $I$.

| Row operation | Meaning |
|---|---|
| $R_1\leftrightarrow R_2$ | Interchange two equations. |
| $R_2\to kR_2$, $k\ne0$ | Multiply both sides of equation 2 by $k$. |
| $R_3\to R_3+kR_1$ | Add a multiple of equation 1 to equation 3. |

If the chosen pivot is zero, interchange rows if possible. Use integer multiples to avoid fractions during elimination. Do not scale by zero, and do not divide by an unknown parameter without considering when it vanishes.

![Elimination changes the rows and the constants together; the successive pivots determine the variables.](diagrams/row_reduction.svg){width=95%}

::: {.keybox title="Key idea"}

The determinant tells you whether $A^{-1}$ exists. Row reduction tells you what the actual solution set is. Use whichever method the question requests.

:::

### Worked Example 2.1.1: Build and solve a system

Write the equations $x+y+z=6$, $2x-y+z=3$, $x+2y-z=2$ as a matrix equation and solve.

**Solution.**

**Step 1. Write the coefficient matrix, unknown column and constant column.**

$$\begin{pmatrix}1&1&1\\2&-1&1\\1&2&-1\end{pmatrix}\begin{pmatrix}x\\y\\z\end{pmatrix}=\begin{pmatrix}6\\3\\2\end{pmatrix}.$$

**Step 2. Eliminate the first variable from the last two rows.**

$$\left(\begin{array}{ccc|c}1&1&1&6\\2&-1&1&3\\1&2&-1&2\end{array}\right)
\xrightarrow{\substack{R_2\to R_2-2R_1\\R_3\to R_3-R_1}}
\left(\begin{array}{ccc|c}1&1&1&6\\0&-3&-1&-9\\0&1&-2&-4\end{array}\right).$$

**Step 3. Eliminate the second variable.** Swap the two lower rows to use the pivot 1.

$$\left(\begin{array}{ccc|c}1&1&1&6\\0&1&-2&-4\\0&-3&-1&-9\end{array}\right)
\xrightarrow{R_3\to R_3+3R_2}
\left(\begin{array}{ccc|c}1&1&1&6\\0&1&-2&-4\\0&0&-7&-21\end{array}\right).$$

**Step 4. Read the equations from the bottom upwards.**

$$-7z=-21\quad\Rightarrow\quad z=3.$$

$$y-2z=-4\quad\Rightarrow\quad y=2.$$

$$x+y+z=6\quad\Rightarrow\quad x=1.$$

The solution is $\boxed{(x,y,z)=(1,2,3)}$. Each pivot is nonzero, so all three coordinates are forced. Substitution gives $6,3,2$ on the three left-hand sides, as required.

### Worked Example 2.1.2: Use a supplied inverse

Given $A^{-1}=\frac12\begin{pmatrix}1&-1&1\\1&1&-1\\-1&1&1\end{pmatrix}$ and $A\mathbf x=(4,6,8)^T$, determine $\mathbf x$ and explain why it is unique.

**Solution.** Premultiply by $A^{-1}$; $\mathbf x=\frac12(4-6+8,4+6-8,-4+6+8)^T=(3,1,5)^T$. Because an inverse exists, no other solution is possible.

### Worked Example 2.1.3: Read equations from a matrix product

The matrix equation is $\begin{pmatrix}2&0&-1\\1&1&0\\0&2&1\end{pmatrix}\mathbf x=(3,5,7)^T$. Write out the equations and solve them by substitution.

**Solution.** $2x-z=3$, $x+y=5$, $2y+z=7$. Then $z=2x-3$, $y=5-x$. Substituting gives $2(5-x)+2x-3=7$, an identity. Thus $x=t$, $y=5-t$, $z=2t-3$ for any real $t$. The system is consistent but not unique. The second lesson explains this case geometrically.

### Worked Example 2.1.4: Choose a pivot rather than divide by zero

Solve the system $y+2z=1$, $x+2y-z=5$, $2x-y+z=3$ using row operations.

**Solution.**

The entry in position $(1,1)$ is zero, so interchange the first two rows. This does not change the solution set.

$$\left(\begin{array}{ccc|c}0&1&2&1\\1&2&-1&5\\2&-1&1&3\end{array}\right)
\xrightarrow{R_1\leftrightarrow R_2}
\left(\begin{array}{ccc|c}1&2&-1&5\\0&1&2&1\\2&-1&1&3\end{array}\right).$$

$$\xrightarrow{R_3\to R_3-2R_1}
\left(\begin{array}{ccc|c}1&2&-1&5\\0&1&2&1\\0&-5&3&-7\end{array}\right)
\xrightarrow{R_3\to R_3+5R_2}
\left(\begin{array}{ccc|c}1&2&-1&5\\0&1&2&1\\0&0&13&-2\end{array}\right).$$

Back-substitution gives $z=-\frac2{13}$, $y=1-2z=\frac{17}{13}$, $x=5-2y+z=\frac{29}{13}$.

$$\boxed{\mathbf x=\frac1{13}\begin{pmatrix}29\\17\\-2\end{pmatrix}}.$$

Check the three original equations rather than only the final row.

::: {.keybox title="Stop and Think"}

Why is $\mathbf x=\mathbf b A^{-1}$ not a valid rearrangement of $A\mathbf x=\mathbf b$?

:::

### Your Turn

**2.1-Y1.** Write the system $2x+y=7$, $x+z=4$, $y+z=5$ in matrix form and solve it.

**2.1-Y2.** Determine the constants $p,q,r$ if $(1,-2,3)^T$ solves $\begin{pmatrix}2&1&0\\1&0&-2\\3&1&1\end{pmatrix}\mathbf x=(p,q,r)^T$.

### Independent Practice

**2.1-P1.** Find the solution of $x+2y+z=9$, $x-y+2z=2$, $2x+y-z=3$.

**2.1-P2.** Explain why replacing row 2 by row 2 plus three times row 1 cannot change the set of solutions.

**2.1-P3.** Given $A\mathbf x=\mathbf b$ with $\det A=7$, explain whether a second distinct solution can exist.

**2.1-P4.** Solve $x+y=4$, $y+z=6$, $2x-z=0$.

**2.1-P5.** For the equations $x+y+z=3$, $2x+y=4$, $x-y+z=1$, show that the unique solution has $y=1$.

**2.1-P6.** A system has augmented matrix $\left(\begin{array}{ccc|c}1&2&-1&4\\0&1&3&5\\0&0&2&2\end{array}\right)$. Without carrying out any further elimination, determine the solution. Explain why it is unique.

**2.1-P7.** Given $A=\begin{pmatrix}1&1&0\\0&1&1\\1&0&1\end{pmatrix}$, (a) find $\det A$; (b) solve $A\mathbf x=(5,7,6)^T$; (c) explain how part (a) guarantees that a different solution is impossible.

---

## Lesson 2.2: Consistency and geometrical interpretation

**Learning goals.** Recognise unique, infinite and impossible solutions; describe the common points of three planes.

Each nontrivial linear equation in three variables represents a plane. Solving all three means finding points common to all three planes. A nonsingular coefficient matrix gives exactly one common point. A singular coefficient matrix may give infinitely many solutions or no solutions; its determinant alone cannot decide which.

![Three planes with one common point and three distinct planes sharing a line. The common set is drawn in dark navy.](diagrams/planes_consistent.svg){width=82%}

![Two ways for a system to be inconsistent. Each arrangement has no common point of all three planes.](diagrams/planes_inconsistent.svg){width=82%}

![Coincident planes and three parallel planes. A plane is a whole solution set only when all three equations describe the same plane.](diagrams/planes_parallel.svg){width=82%}

Use row elimination. A row of the form $(0,0,0\mid c)$ with $c\ne0$ is a contradiction. A zero row on both sides imposes no additional condition. If one independent equation remains, the solution set is a plane (two free variables); if two remain, it is a line (one free variable). If the rows of the original system all describe genuine planes, these cases describe coincident planes or planes sharing a line.

### Read the geometry from the final rows

| Reduced system | Number of solutions | Common geometric set |
|---|---|---|
| Three pivots | One | A point |
| Two pivots, one zero row | Infinitely many | A line |
| One pivot, two zero rows | Infinitely many | A plane |
| A row $0=c$, $c\ne0$ | None | Empty |

A zero coefficient row with a nonzero constant is the crucial test. A zero row on both sides just means one equation was redundant. For genuine planes with no common point, check their normals to distinguish parallel planes from a configuration of distinct parallel pairwise intersection lines. Do not describe the geometry simply as “three parallel planes” unless the normals support that claim.

::: {.warnbox title="Common mistake"}

If $\det A=0$, it is wrong to conclude “no solution”. A singular system may still be consistent. Check the augmented column.

:::

### Worked Example 2.2.1: A consistent singular system

Solve $x+y+z=4$, $2x-y+z=1$, $3x+2z=5$. Describe the geometry.

**Solution.** Use row operations on the augmented matrix:

$$\left(\begin{array}{ccc|c}1&1&1&4\\2&-1&1&1\\3&0&2&5\end{array}\right)
\xrightarrow{\substack{R_2\to R_2-2R_1\\R_3\to R_3-3R_1}}
\left(\begin{array}{ccc|c}1&1&1&4\\0&-3&-1&-7\\0&-3&-1&-7\end{array}\right).$$

$$\xrightarrow{R_3\to R_3-R_2}
\left(\begin{array}{ccc|c}1&1&1&4\\0&-3&-1&-7\\0&0&0&0\end{array}\right).$$

The last row is an identity, not a contradiction. Only two independent equations remain, so one variable is free. Choose $y=t$. Then $z=7-3t$ and $x=2t-3$. The complete solution is

$$\boxed{\mathbf r=\begin{pmatrix}-3\\0\\7\end{pmatrix}+t\begin{pmatrix}2\\1\\-3\end{pmatrix},\quad t\in\mathbb R.}$$

The three planes share this line. Its direction is perpendicular to each of the three normal vectors; substitution of the general point satisfies all three equations.

### Worked Example 2.2.2: An inconsistent system with no parallel pair

Consider $x+y+z=4$, $2x-y+z=1$, $3x+2z=6$. Explain geometrically why there is no solution.

**Solution.** Use the same elimination as in Example 2.2.1 but retain the changed constant in the third row.

$$\left(\begin{array}{ccc|c}1&1&1&4\\2&-1&1&1\\3&0&2&6\end{array}\right)
\xrightarrow{\substack{R_2\to R_2-2R_1\\R_3\to R_3-3R_1}}
\left(\begin{array}{ccc|c}1&1&1&4\\0&-3&-1&-7\\0&-3&-1&-6\end{array}\right).$$

$$\xrightarrow{R_3\to R_3-R_2}
\left(\begin{array}{ccc|c}1&1&1&4\\0&-3&-1&-7\\0&0&0&1\end{array}\right).$$

The final row says $0=1$. Thus the system is inconsistent. The normals $(1,1,1)^T$, $(2,-1,1)^T$ and $(3,0,2)^T$ are not pairwise proportional. Each pair of planes intersects along a line; the three intersection lines have parallel directions but no point is common to all three planes.

### Worked Example 2.2.3: Two free variables

Solve $x-2y+z=3$, $2x-4y+2z=6$, $-x+2y-z=-3$. Interpret the answer.

**Solution.** All equations are multiples of the first. Set $y=s,z=t$; then $x=3+2s-t$. Every point on $\mathbf r=(3,0,0)^T+s(2,1,0)^T+t(-1,0,1)^T$ is a solution. The planes coincide.

### Worked Example 2.2.4: Describe the inconsistent geometry precisely

The three planes are $x-2y+z=1$, $2x-4y+2z=6$ and $y+z=3$. Describe the arrangement and explain why the system is inconsistent.

**Solution.** The first two normals are proportional, but the constant in the second equation is not twice the first. Subtract twice the first equation from the second to obtain $0=4$. The first two planes are distinct and parallel. The normal $(0,1,1)^T$ of the third plane is not proportional to either, so it meets both along separate parallel lines. No point lies on all three planes.

This differs from Example 2.2.2, where none of the pairs of planes is parallel.

::: {.keybox title="Stop and Think"}

Does $\det A=0$ prove that the three planes have no point in common?

:::

### Your Turn

**2.2-Y1.** Classify and solve $x+y=5$, $y+z=4$, $x+2y+z=9$.

**2.2-Y2.** Without finding an inverse, decide whether $x+y+z=2$, $2x+2y+2z=5$, $x-y=0$ is consistent.

### Independent Practice

**2.2-P1.** Solve $x+y-z=1$, $2x+2y-2z=2$, $3x+3y-3z=3$ and give a vector equation of the solution set.

**2.2-P2.** Show that $x+y=3$, $y+z=2$, $x-z=0$ is inconsistent, even though no two planes are parallel.

**2.2-P3.** Given $x+y=5$, $y+z=6$, $x+z=7$, find the common point and justify uniqueness.

**2.2-P4.** Write an example of three distinct planes sharing exactly one line. Explain your choice.

**2.2-P5.** The first two planes are $x+y+z=4$ and $x-y=2$. A third has equation $2x+z=c$. Determine the value of $c$ for consistency and give the solution set.

**2.2-P6.** The planes are $2x+y-z=5$, $4x+2y-2z=10$, and $x-y+z=1$. Show that the first two coincide. Find the common line of all three planes.

**2.2-P7.** Construct three distinct parallel planes which give an inconsistent system. Explain why the coefficient matrix is singular without expanding its determinant.

---

## Lesson 2.3: Systems with unknown parameters

**Learning goals.** Identify exceptional parameter values, solve consistent cases and explain their geometries.

For $A(k)\mathbf x=\mathbf b(k)$, first compute $\det A(k)$. The values with nonzero determinant give one solution. At each zero of the determinant, substitute the value into the original equations and eliminate again. Do not divide by a factor containing the unknown parameter until its zero case has been handled.

### A reliable order for parameter questions

First find the determinant as an expression in the parameter. For every exceptional value, return to the original system and use row reduction or elimination. Finish with a statement of the solution set or the geometry. If a question asks when a system is consistent, include every nonsingular case as well as any consistent singular case.

![Each zero of the determinant requires its own augmented-system check.](diagrams/parameter_flow.svg){width=64%}

::: {.warnbox title="Exam tip"}

A condition such as $k\ne2$ is not a complete answer to “find the values for which the system is consistent”. It is only the unique-solution case; check $k=2$ separately.

:::

### Worked Example 2.3.1: A single exceptional parameter

The system is $x+y+z=3$, $x+2y+z=4$, $x+y+kz=2+k$. Find the values of $k$ giving a unique solution, and solve the exceptional case.

**Solution.** Subtract equation 1 from equations 2 and 3: $y=1$ and $(k-1)z=k-1$. Thus the determinant is $k-1$. If $k\ne1$, $z=1$ and $x=1$. If $k=1$ the last equation becomes $0=0$. With $y=1$, $x+z=2$. The common line is $(2,1,0)^T+t(-1,0,1)^T$.

### Worked Example 2.3.2: Two parameters: consistency is a separate question

The equations are $x+y+z=2$, $x+2y+3z=5$, $2x+3y+kz=m$. Determine the cases for a unique solution and for infinitely many solutions.

**Solution.** Begin with the augmented matrix and eliminate using the first row.

$$\left(\begin{array}{ccc|c}1&1&1&2\\1&2&3&5\\2&3&k&m\end{array}\right)
\xrightarrow{\substack{R_2\to R_2-R_1\\R_3\to R_3-2R_1}}
\left(\begin{array}{ccc|c}1&1&1&2\\0&1&2&3\\0&1&k-2&m-4\end{array}\right).$$

$$\xrightarrow{R_3\to R_3-R_2}
\left(\begin{array}{ccc|c}1&1&1&2\\0&1&2&3\\0&0&k-4&m-7\end{array}\right).$$

These row additions preserve the determinant, so $\det A=k-4$.

**Case 1: $k\ne4$.** All pivots are nonzero. Therefore

$$z=\frac{m-7}{k-4},\qquad y=3-2z,\qquad x=z-1.$$

**Case 2: $k=4$.** The final equation is $0=m-7$. If $m=7$ there is no third restriction. Set $z=t$ to obtain

$$\mathbf r=\begin{pmatrix}-1\\3\\0\end{pmatrix}+t\begin{pmatrix}1\\-2\\1\end{pmatrix}.$$

If $m\ne7$, the system is inconsistent. The normals are not pairwise proportional, so the planes intersect pairwise along parallel lines without a common point.

Thus the unique-solution case is $k\ne4$ (any $m$); the infinitely-many-solutions case is $k=4,m=7$; and the no-solution case is $k=4,m\ne7$.

### Worked Example 2.3.3: Two distinct exceptional values

Consider $x+y+z=4$, $x+ky+z=4$, $x+y+(k-2)z=6$. Determine the nature of the solutions for all real $k$.

**Solution.** Elimination gives $(k-1)y=0$ and $(k-3)z=2$. Thus $\det A=(k-1)(k-3)$. For $k\ne1,3$, $y=0,z=\frac2{k-3},x=4-z$. For $k=1$, $z=-1$ and $x+y=5$, a common line. For $k=3$, the last equation reduces to $0=2$, so no solution.

::: {.keybox title="Stop and Think"}

If elimination gives $(a-2)z=0$, may you conclude $z=0$ for every real $a$?

:::

### Your Turn

**2.3-Y1.** Find all $p$ for which $x+y+z=6$, $x+py+z=6$, $x+y+2z=8$ has infinitely many solutions.

**2.3-Y2.** Determine $k,m$ for a consistent singular system: $x+y+z=4$, $2x+y+z=7$, $3x+2y+kz=m$.

### Independent Practice

**2.3-P1.** For $x+y+z=5$, $x+2y+z=7$, $x+y+kz=9$, find the set of $k$ giving a unique solution and explain the exception.

**2.3-P2.** Find all $p,q$ for which the planes $x+y=2$, $y+z=3$, $x+2y+pz=q$ share a line.

**2.3-P3.** Find the determinant of $\begin{pmatrix}1&1&1\\1&a&1\\1&1&a\end{pmatrix}$. Deduce the values of $a$ for which the corresponding system has a unique solution for every right-hand side.

**2.3-P4.** For the matrix in the preceding question, solve the system with right-hand side $(3,3,3)^T$ when $a=1$.

**2.3-P5.** A system reduces by valid row operations to $x+y+z=1$, $(k+2)y=0$, $(k-2)z=k-2$. Classify all cases.

**2.3-P6.** The equations are $x+y+z=2$, $2x+ay+2z=4$, $x+y+az=b$. (a) Determine the values of $a$ for which there is a unique solution. (b) For each exceptional value of $a$, state the condition on $b$ for consistency and give the complete solution set.

**2.3-P7.** Let $A=\begin{pmatrix}1&2&3\\2&4&6\\0&1&1\end{pmatrix}$. Determine every value of $c$ for which $A\mathbf x=(1,c,2)^T$ is consistent. In the consistent case, give a vector equation for the solution set.

---

## Lesson 2.4: Eigenvalues and eigenvectors of two-by-two matrices

**Learning goals.** Explain the definition, derive the characteristic equation and calculate complete eigenpairs.

A nonzero vector $\mathbf e$ is an eigenvector of $A$ if $A\mathbf e=\lambda\mathbf e$ for a scalar $\lambda$. The transformation changes its magnitude or reverses its direction, or maps it to zero when $\lambda=0$. The zero vector is never an eigenvector. Geometrically, nonzero eigenvalues preserve the corresponding line through the origin; zero collapses it to the origin.

![For the matrix with entries 3, 1; 1, 3, the eigenvectors on the two eigendirections are scaled by 4 and 2.](diagrams/eigen_geometry.svg){width=66%}

Rearrange the definition: $(A-\lambda I)\mathbf e=\mathbf0$. A nonzero solution requires $A-\lambda I$ to be singular, giving the characteristic equation $\det(A-\lambda I)=0$. Each eigenvalue is then substituted into the homogeneous equations to find a nonzero eigenvector. Any nonzero multiple of an eigenvector is acceptable unless a particular form is specified.

### Why the characteristic equation works

$$A\mathbf e=\lambda\mathbf e\quad\Longleftrightarrow\quad (A-\lambda I)\mathbf e=\mathbf0.$$

If $A-\lambda I$ had an inverse, premultiplication would force $\mathbf e=\mathbf0$, which is forbidden. Hence its determinant must vanish. Conversely, a singular homogeneous system has a nonzero solution, which gives an eigenvector. The characteristic equation may be written with either $\det(A-\lambda I)$ or $\det(\lambda I-A)$; the roots agree. We usually use the monic polynomial $\det(\lambda I-A)$ when writing polynomial identities.

![An eigenvector may be stretched, reversed or mapped to zero; its scalar multiplier is the eigenvalue.](diagrams/eigen_sign.svg){width=95%}

::: {.warnbox title="Common mistake"}

An eigenvector is a nonzero column, not the zero vector. The eigenvalue itself can be zero. Also, a vector need not be a unit vector unless the question requires it.

:::

### Worked Example 2.4.1: From a matrix to both eigenpairs

Find the eigenvalues and corresponding eigenvectors of $A=\begin{pmatrix}4&2\\1&3\end{pmatrix}$.

**Solution.**

$$\det(A-\lambda I)=(4-\lambda)(3-\lambda)-2=\lambda^2-7\lambda+10.$$

Factorise: $(\lambda-5)(\lambda-2)=0$. For $\lambda=5$, $-x+2y=0$ gives $x=2y$, so choose $(2,1)^T$. For $\lambda=2$, $2x+2y=0$, giving $(1,-1)^T$. Verify: $A(2,1)^T=(10,5)^T$ and $A(1,-1)^T=(2,-2)^T$.

### Worked Example 2.4.2: An unknown coefficient from an eigenvector

The matrix $B=\begin{pmatrix}p&2\\3&1\end{pmatrix}$ has eigenvector $(1,1)^T$. Find $p$ and the corresponding eigenvalue.

**Solution.** $B(1,1)^T=(p+2,4)^T=\lambda(1,1)^T$. Therefore $\lambda=4$, $p=2$.

### Worked Example 2.4.3: Zero as an eigenvalue

Find the eigenvalues and eigenvectors of $C=\begin{pmatrix}2&4\\1&2\end{pmatrix}$. Explain why one of the eigenvalues is zero.

**Solution.** The characteristic equation is $(2-\lambda)^2-4=\lambda(\lambda-4)=0$. For 0, $2x+4y=0$, choose $(-2,1)^T$. For 4, $-2x+4y=0$, choose $(2,1)^T$. The matrix is singular, so it maps a nonzero vector to zero.

::: {.keybox title="Stop and Think"}

If $(3,-2)^T$ is an eigenvector, is $(-6,4)^T$ also an eigenvector?

:::

### Your Turn

**2.4-Y1.** Find both eigenpairs of $\begin{pmatrix}3&2\\2&3\end{pmatrix}$.

**2.4-Y2.** Given $A=\begin{pmatrix}2&p\\1&4\end{pmatrix}$ and eigenvector $(1,1)^T$, determine $p$.

### Independent Practice

**2.4-P1.** Obtain the characteristic equation and hence determine the eigenvalues and corresponding eigenvectors of $\begin{pmatrix}1&3\\2&2\end{pmatrix}$.

**2.4-P2.** A student claims that $(2,-1)^T$ is an eigenvector of $\begin{pmatrix}1&-2\\-1&2\end{pmatrix}$ with eigenvalue 2. Determine whether the claim is correct.

**2.4-P3.** Find the missing entry $a$ if $\begin{pmatrix}a&1\\2&3\end{pmatrix}$ has eigenvalue 4. Then find an associated eigenvector.

**2.4-P4.** Show that $\begin{pmatrix}3&-1\\2&0\end{pmatrix}$ has eigenvalues 1 and 2 and give an eigenvector for each.

**2.4-P5.** If $A\mathbf v=0$ for a nonzero vector $\mathbf v$, explain what can be deduced about $\det A$.

**2.4-P6.** It is given that $A=\begin{pmatrix}4&-2\\1&1\end{pmatrix}$. A student obtains eigenvalues 2 and 3. Confirm this by forming the characteristic equation, and find a nonzero eigenvector for each.

**2.4-P7.** The vector $(2,1)^T$ is an eigenvector of $M=\begin{pmatrix}a&2\\-1&b\end{pmatrix}$ with eigenvalue 3. Determine $a,b$. Hence find the other eigenvalue and a corresponding eigenvector.

---

## Lesson 2.5: Eigenvalues and eigenvectors of three-by-three matrices

**Learning goals.** Find real distinct eigenvalues and full eigenvectors of general three-by-three matrices.

The same characteristic equation applies. Expand a determinant using a row or column containing zeros when possible; factor the resulting cubic using the factor theorem if necessary. For each root solve $(A-\lambda I)\mathbf e=\mathbf0$. Keep one component free; do not set a component to 1 before confirming it can be nonzero. Check the entire vector by substitution in the original matrix equation.

### Three-dimensional eigenvectors: two methods

Once $\lambda$ is known, write down the three rows of $A-\lambda I$. Solve the resulting homogeneous linear equations by substitution or elimination. With three distinct eigenvalues, each such system has two independent constraints and one free variable. Choose an integer representative by clearing fractions.

There is also a geometric shortcut, using FP1 Vectors. Every row of $A-\lambda I$ is perpendicular to the unknown eigenvector. Take the vector product of any two **independent** rows: it gives a nonzero vector perpendicular to both. Check it is also perpendicular to the remaining row. If the chosen rows have cross product zero, choose another pair.

![The rows define two homogeneous plane constraints. Their common direction is the eigenvector.](diagrams/row_cross.svg){width=88%}

::: {.warnbox title="Exam tip"}

When asked to find or show the eigenvalues via the characteristic equation, expand or factor the determinant. Checking a supplied eigenvalue by multiplication is not a substitute for forming the required equation.

:::

### Worked Example 2.5.1: A triangular matrix with three distinct eigenvalues

Find the eigenvalues and eigenvectors of $T=\begin{pmatrix}1&2&0\\0&3&1\\0&0&4\end{pmatrix}$.

**Solution.** The determinant is $(1-\lambda)(3-\lambda)(4-\lambda)$. For $\lambda=1$, the last two equations give $z=y=0$, so $(1,0,0)^T$. For 3, $z=0$, $-2x+2y=0$, so $(1,1,0)^T$. For 4, $-3x+2y=0$, $-y+z=0$; choose $(2,3,3)^T$.

### Worked Example 2.5.2: A full non-triangular calculation

Find all eigenvalues and corresponding eigenvectors of $A=\begin{pmatrix}2&1&0\\1&2&0\\1&-1&4\end{pmatrix}$.

**Solution.** Expand along column 3:

$$\det(A-\lambda I)=(4-\lambda)[(2-\lambda)^2-1]=(4-\lambda)(1-\lambda)(3-\lambda).$$

For 1: $x+y=0$, $x-y+3z=0$. Set $x=3$, giving $y=-3,z=-2$. For 3: $-x+y=0$, $x-y+z=0$, so $(1,1,0)^T$. For 4: $-2x+y=0$, $x-2y=0$ force $x=y=0$; choose $(0,0,1)^T$. Check each using $A\mathbf e=\lambda\mathbf e$.

### Worked Example 2.5.3: A dense symmetric matrix

Show that $A=\begin{pmatrix}4&1&1\\1&4&1\\1&1&2\end{pmatrix}$ has eigenvalue 3, and find the remaining eigenvalues and corresponding eigenvectors.

**Solution.** For $\mathbf e=(1,-1,0)^T$, direct multiplication gives $(3,-3,0)^T$, so 3 is an eigenvalue. Expanding along the first row gives

$$\begin{aligned}
\det(\lambda I-A)&=\begin{vmatrix}\lambda-4&-1&-1\\-1&\lambda-4&-1\\-1&-1&\lambda-2\end{vmatrix}\\
&=(\lambda-4)[(\lambda-4)(\lambda-2)-1]\\
&\quad-(\lambda-2)-1-(\lambda-4)-1\\
&=\lambda^3-10\lambda^2+29\lambda-24\\
&=(\lambda-3)(\lambda^2-7\lambda+8).
\end{aligned}$$

The other eigenvalues are $\lambda_{\pm}=\frac{7\pm\sqrt{17}}2$. Subtract the first two equations of $(A-\lambda I)\mathbf e=0$: $(3-\lambda)(x-y)=0$, so $x=y$ for either remaining root. Then $(5-\lambda)x+z=0$, giving the vector $(1,1,\lambda-5)^T$. The third equation holds because $(\lambda-2)(\lambda-5)=2$. Thus all three eigenpairs are obtained, including $(3,(1,-1,0)^T)$.

### Worked Example 2.5.4: Find an eigenvector efficiently using a vector product

The matrix $C=\begin{pmatrix}0&-2&5\\-1&-1&5\\2&-2&3\end{pmatrix}$ has characteristic polynomial $\lambda^3-2\lambda^2-5\lambda+6$. (a) Find its eigenvalues. (b) Use a vector product to find an eigenvector for the negative eigenvalue. (c) Find the remaining eigenvectors by solving equations.

**Solution.**

(a) Substitution of $\lambda=1$ gives zero. Hence

$$\lambda^3-2\lambda^2-5\lambda+6=(\lambda-1)(\lambda+2)(\lambda-3).$$

The eigenvalues are $-2,1,3$.

(b) For $\lambda=-2$, the first two rows of $C+2I$ are $(2,-2,5)$ and $(-1,1,5)$. Their vector product is

$$\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\2&-2&5\\-1&1&5\end{vmatrix}=-15\mathbf i-15\mathbf j.$$

A nonzero multiple gives $\mathbf e_1=(1,1,0)^T$. The third row of $C+2I$ is $(2,-2,5)$, whose scalar product with this vector is also zero.

(c) For $\lambda=1$, the equations include $-x-2y+5z=0$ and $2x-2y+2z=0$. The second gives $x=y-z$, so $-3y+6z=0$, i.e. $y=2z,x=z$. Choose $(1,2,1)^T$.

For $\lambda=3$, the equations include $-3x-2y+5z=0$ and $2x-2y=0$. Thus $x=y$ and $z=x$, so choose $(1,1,1)^T$. Check each vector with the original matrix.

$$\boxed{\begin{array}{c|ccc}\lambda&-2&1&3\\\hline\mathbf e&\begin{pmatrix}1\\1\\0\end{pmatrix}&\begin{pmatrix}1\\2\\1\end{pmatrix}&\begin{pmatrix}1\\1\\1\end{pmatrix}\end{array}}$$

::: {.keybox title="Stop and Think"}

Why must we not simply choose $z=1$ in every eigenvector calculation?

:::

### Your Turn

**2.5-Y1.** Find the three eigenpairs of $\begin{pmatrix}2&1&0\\0&3&0\\0&0&5\end{pmatrix}$.

**2.5-Y2.** The matrix $\begin{pmatrix}2&0&0\\1&3&0\\2&1&4\end{pmatrix}$ is given. Find an eigenvector for eigenvalue 2.

### Independent Practice

**2.5-P1.** Find all eigenpairs of $\begin{pmatrix}1&0&0\\2&3&0\\0&1&5\end{pmatrix}$.

**2.5-P2.** Find eigenvalues of $\begin{pmatrix}4&1&0\\1&4&0\\0&2&1\end{pmatrix}$ and a vector for each.

**2.5-P3.** Show that 2 is an eigenvalue of $\begin{pmatrix}3&1&0\\1&3&0\\0&0&5\end{pmatrix}$ by finding an eigenvector. Deduce the other two eigenvalues.

**2.5-P4.** For $\begin{pmatrix}2&0&1\\0&3&0\\0&0&5\end{pmatrix}$ find a vector corresponding to $\lambda=5$ and verify by multiplication.

**2.5-P5.** The characteristic polynomial of a matrix is $(\lambda-1)(\lambda-2)(\lambda-4)$. Explain why the matrix is non-singular. State its determinant, without finding its entries.

**2.5-P6.** The matrix $A=\begin{pmatrix}-1&3&-3\\-4&5&-2\\-4&3&0\end{pmatrix}$ has an eigenvector $(0,1,1)^T$. Find its eigenvalue. Hence factorise the characteristic polynomial completely and find the remaining eigenvectors.

**2.5-P7.** A student claims that $(1,-1,2)^T$ is an eigenvector of $B=\begin{pmatrix}2&0&1\\1&3&0\\0&0&p\end{pmatrix}$ for some real $p$. Decide whether such a value of $p$ exists, giving a reason.

**2.5-P8.** The matrix $M=\begin{pmatrix}1&0&-3\\p&4&3\\0&0&q\end{pmatrix}$ has eigenvector $(1,0,1)^T$. Find the corresponding eigenvalue and the values of $p$ and $q$. Hence determine all its remaining eigenvalues and corresponding eigenvectors.

---

## Lesson 2.6: Properties of eigenvalues and eigenvectors

**Learning goals.** Prove properties from the defining equation and use them to avoid unnecessary determinants.

Start with $A\mathbf e=\lambda\mathbf e$, with $\mathbf e\ne0$. Then $A^2\mathbf e=A(\lambda\mathbf e)=\lambda^2\mathbf e$; by induction $A^n\mathbf e=\lambda^n\mathbf e$ for positive integers $n$. If $A$ is invertible, premultiply by $A^{-1}$ to get $A^{-1}\mathbf e=\frac1\lambda\mathbf e$. For constants $a,b$, $(aA+bI)\mathbf e=(a\lambda+b)\mathbf e$.

::: {.tipbox title="Exam tip"}

The syllabus explicitly tests proofs from $A\mathbf e=\lambda\mathbf e$. Do not simply assert that eigenvalues transform in a certain way. Write the matrix-vector multiplication that proves it. Transformed eigenvalues may coincide; the supplied eigenvectors still satisfy the displayed equation.

:::

### Use a common eigenvector, not just a list of eigenvalues

If $A\mathbf e=\lambda\mathbf e$ and $B\mathbf e=\mu\mathbf e$ for the **same** nonzero vector $\mathbf e$, then

$$\begin{aligned}(A+B)\mathbf e&=A\mathbf e+B\mathbf e=(\lambda+\mu)\mathbf e,\\
AB\mathbf e&=A(B\mathbf e)=A(\mu\mathbf e)=\mu\lambda\mathbf e,\\
BA\mathbf e&=B(A\mathbf e)=B(\lambda\mathbf e)=\lambda\mu\mathbf e.\end{aligned}$$

These statements apply to a specified common eigenvector. They do not say that arbitrary eigenvalues of different matrices can be paired and added or multiplied. Nor do they say that $AB=BA$ in general. When the matrices have a complete common eigenvector basis, the rule can be used for all eigenpairs.

![The same eigenvector is multiplied by two scalars; the composition multiplies those scalars.](diagrams/common_eigen.svg){width=95%}

### A compact method for polynomial expressions

For a polynomial $p$, the equation $p(A)\mathbf e=p(\lambda)\mathbf e$ follows from linearity and the power rule. In the same way, if a common eigenvector is known for $A$ and $B$, substitute its two eigenvalues into an expression built from the two matrices. Use a negative power only if the relevant matrix is invertible.

::: {.warnbox title="Common mistake"}

The spectra of $A+B$ and $AB$ cannot generally be found by adding or multiplying the spectra of $A$ and $B$ independently. Establish the common eigenvector condition first.

:::

### Worked Example 2.6.1: A short proof and deduction

If $A\mathbf e=\lambda\mathbf e$, show that $\lambda^2-3\lambda+2$ is an eigenvalue of $A^2-3A+2I$. Given that $A$ has eigenvalues 1 and 4, find the corresponding eigenvalues of this matrix.

**Solution.**

$$(A^2-3A+2I)\mathbf e=(\lambda^2-3\lambda+2)\mathbf e.$$

Since $\mathbf e\ne0$, the scalar on the right is the required eigenvalue. At 1 it is 0; at 4 it is 6. The transformed matrix is singular because it has eigenvalue zero.

### Worked Example 2.6.2: Inverse eigenvalues

Given that $A$ has eigenvalues 2, $-3$, 5, explain why it is invertible, and state the eigenvalues of $A^{-2}$.

**Solution.** None of the eigenvalues is zero, so the determinant is nonzero. From $A\mathbf e=\lambda\mathbf e$ derive $A^{-1}\mathbf e=\lambda^{-1}\mathbf e$; applying the same again gives $A^{-2}\mathbf e=\lambda^{-2}\mathbf e$. Thus the eigenvalues are $\frac14,\frac19,\frac1{25}$.

### Worked Example 2.6.3: Find an unknown parameter without computing a determinant

A matrix $A$ has eigenvalues 1,3,7. Determine all values of $p$ for which $A-pI$ is singular.

**Solution.** For the eigenvector corresponding to $\lambda$, $(A-pI)\mathbf e=(\lambda-p)\mathbf e$. The characteristic equation $\det(A-pI)=0$ holds exactly at $p=1,3,7$.

### Worked Example 2.6.4: Prove a property and apply it to two matrices

The nonzero vector $\mathbf e$ is a common eigenvector of $A$ and $B$, with eigenvalues $\lambda$ and $\mu$ respectively. (a) Show that $\mathbf e$ is an eigenvector of $AB-2BA+3A$. (b) Given $\lambda=-2$, $\mu=4$, find its corresponding eigenvalue.

**Solution.**

$$\begin{aligned}(AB-2BA+3A)\mathbf e
&=A(\mu\mathbf e)-2B(\lambda\mathbf e)+3\lambda\mathbf e\\
&=\lambda\mu\mathbf e-2\lambda\mu\mathbf e+3\lambda\mathbf e\\
&=\lambda(3-\mu)\mathbf e.\end{aligned}$$

Since $\mathbf e\ne\mathbf0$, the corresponding eigenvalue is $\lambda(3-\mu)$. At the given values, it is $(-2)(-1)=\boxed{2}$. No determinant is needed.

### Worked Example 2.6.5: Use the pairing of common eigenvectors

Let $\mathbf u=(1,1)^T$ and $\mathbf v=(1,-1)^T$. The eigenvalues of $A$ corresponding to $\mathbf u,\mathbf v$ are 2 and 5; those of $B$ corresponding to the same vectors are $-1$ and 3.

(a) Find the eigenvalues and corresponding eigenvectors of $A+B$ and $AB$. (b) Show that $A+B-8I$ is singular. (c) Explain why the eigenvalues of $A+B$ are not found by pairing 2 with 3 and 5 with $-1$.

**Solution.** (a) Because $\mathbf u$ and $\mathbf v$ are common eigenvectors, pair the values by vector:

| Vector | $A$ | $B$ | $A+B$ | $AB$ |
|---|---:|---:|---:|---:|
| $\mathbf u$ | 2 | $-1$ | 1 | $-2$ |
| $\mathbf v$ | 5 | 3 | 8 | 15 |

(b) $(A+B-8I)\mathbf v=(8-8)\mathbf v=\mathbf0$. Since $\mathbf v\ne\mathbf0$, the matrix is singular.

(c) The rule follows by applying both matrices to the same vector. Exchanging the eigenvalues of $B$ without exchanging its eigenvectors changes the pairing and gives no valid deduction.

::: {.keybox title="Stop and Think"}

Can the eigenvalue formula $\lambda^{-1}$ be used when $\lambda=0$?

:::

### Your Turn

**2.6-Y1.** Given eigenvalues $-2,3$ of $A$, find the eigenvalues of $2A+5I$.

**2.6-Y2.** Given that $\lambda$ is an eigenvalue of $A$, show from the definition that $\lambda^3$ is an eigenvalue of $A^3$.

### Independent Practice

**2.6-P1.** A nonsingular matrix has eigenvalues 4 and $-1$. Find the corresponding eigenvalues of $3A^{-1}-I$.

**2.6-P2.** Given $A\mathbf v=2\mathbf v$, find $c$ such that $(A^2+cA)\mathbf v=0$.

**2.6-P3.** If $A$ has eigenvalues 2,4,6, show that $A^2-6A+8I$ is singular and determine its nonzero eigenvalue.

**2.6-P4.** Prove that $A+I$ and $A-I$ have the same corresponding eigenvectors as $A$.

**2.6-P5.** The matrix $B=A^2+I$ has eigenvalue 10 corresponding to an eigenvector of $A$. Find possible values of the corresponding real eigenvalue of $A$.

**2.6-P6.** Given $A\mathbf e=3\mathbf e$, $B\mathbf e=-2\mathbf e$ and $\mathbf e\ne\mathbf0$, show that $\mathbf e$ is an eigenvector of $(A-B)^2$. Find the corresponding eigenvalue of $2AB+A-B$.

**2.6-P7.** The matrices $A$ and $B$ have three independent common eigenvectors. Their eigenvalues, in matching order, are $(1,2,4)$ and $(3,-1,2)$. Find the eigenvalues of $A^2+2B$. Determine the values of $c$ for which $A^2+2B-cI$ is singular.

**2.6-P8.** An eigenvector $\mathbf e$ of an invertible matrix $A$ corresponds to eigenvalue $\lambda$. Prove that it is also an eigenvector of $A+A^{-1}$. If the new eigenvalue is $\frac52$, find the possible values of $\lambda$.

---

## Lesson 2.7: Diagonalisation of matrices

**Learning goals.** Build Q and D from a matrix, derive the identity and verify the correspondence of columns and eigenvalues.

For independent eigenvectors $\mathbf e_1,\dots,\mathbf e_m$ ($m=2$ or 3), place them as columns of $Q$. Put their corresponding eigenvalues in the same order on the diagonal of $D$. The columns of $AQ$ are $A\mathbf e_i=\lambda_i\mathbf e_i$, which are precisely the columns of $QD$. Distinct real eigenvalues give independent eigenvectors, so $Q$ is invertible. From $AQ=QD$, obtain $A=QDQ^{-1}$.

![The complete calculation, from the original matrix to its powers.](diagrams/diagonal_flow.svg){width=88%}

### Read the columns of $AQ=QD$

If the columns of $Q$ are $\mathbf e_1,\mathbf e_2,\mathbf e_3$, multiplication by $A$ acts on each column individually. Multiplication by diagonal $D$ on the right multiplies each column by its corresponding scalar. Hence the two products are equal. The eigenvector columns must be independent, which is guaranteed for the distinct eigenvalues used in this course. The letter $P$ is often used instead of $Q$ in examination questions and in textbooks; the meaning is identical.

![Match each eigenvector column to the eigenvalue in the same position of the diagonal.](diagrams/column_matching.svg){width=82%}

::: {.warnbox title="Exam tip"}

If the question only asks for $Q$ and $D$ such that $A=QDQ^{-1}$, computing $Q^{-1}$ is not necessary. If it asks for an actual power, calculate the inverse and perform the multiplication. Accept any nonzero scaling or simultaneous permutation of the corresponding columns and diagonal entries.

:::

### Worked Example 2.7.1: Complete diagonalisation of a two-by-two matrix

Find matrices $Q,D$ such that $A=QDQ^{-1}$ for $A=\begin{pmatrix}3&1\\1&3\end{pmatrix}$.

**Solution.** $\det(A-\lambda I)=(3-\lambda)^2-1=0$ gives $\lambda=4,2$. For 4, $y=x$; for 2, $y=-x$. Choose $\mathbf e_1=(1,1)^T$ and $\mathbf e_2=(1,-1)^T$. Thus

$$Q=\begin{pmatrix}1&1\\1&-1\end{pmatrix},\quad D=\begin{pmatrix}4&0\\0&2\end{pmatrix},\quad Q^{-1}=\frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}.$$

Check $AQ=\begin{pmatrix}4&2\\4&-2\end{pmatrix}=QD$. Hence $A=QDQ^{-1}$ as required.

### Worked Example 2.7.2: Complete diagonalisation of a three-by-three matrix

Diagonalise $A=\begin{pmatrix}2&1&0\\1&2&0\\1&-1&4\end{pmatrix}$, starting from its characteristic equation.

**Solution.** From expansion along the third column, the eigenvalues are 1,3,4. Solve each homogeneous system as in lesson 2.5: vectors $(3,-3,-2)^T$, $(1,1,0)^T$, $(0,0,1)^T$. Hence

$$Q=\begin{pmatrix}3&1&0\\-3&1&0\\-2&0&1\end{pmatrix},\quad D=\begin{pmatrix}1&0&0\\0&3&0\\0&0&4\end{pmatrix}.$$

To find $Q^{-1}$, write $Q(a,b,c)^T=(x,y,z)^T$. The first two equations give $a=\frac{x-y}{6}$, $b=\frac{x+y}{2}$. The last gives $c=z+2a=z+\frac{x-y}{3}$. Therefore

$$Q^{-1}=\begin{pmatrix}\frac16&-\frac16&0\\\frac12&\frac12&0\\\frac13&-\frac13&1\end{pmatrix}.$$

Because $AQ=QD$ by the verified eigenpairs, multiplying by $Q^{-1}$ proves the factorisation.

### Worked Example 2.7.3: Reconstruct a matrix

A matrix has eigenvalues 5 and 2 with corresponding eigenvectors $(1,1)^T$ and $(1,-1)^T$. Find the matrix.

**Solution.**

$$A=\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}5&0\\0&2\end{pmatrix}\frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}=\frac12\begin{pmatrix}7&3\\3&7\end{pmatrix}.$$

Check the two eigenvector products.

### Worked Example 2.7.4: A complete diagonalisation with no zero entries

The matrix $B=\begin{pmatrix}5&-3&-1\\1&1&-1\\3&-3&1\end{pmatrix}$ is given. Find a diagonal matrix $D$ and an invertible matrix $Q$ such that $B=QDQ^{-1}$.

**Solution.** Use the determinant of $\lambda I-B$:

$$\begin{aligned}\det(\lambda I-B)&=\begin{vmatrix}\lambda-5&3&1\\-1&\lambda-1&1\\-3&3&\lambda-1\end{vmatrix}\\&=(\lambda-5)[(\lambda-1)^2-3]+3(\lambda-4)+3\lambda-6\\&=\lambda^3-7\lambda^2+14\lambda-8\\&=(\lambda-1)(\lambda-2)(\lambda-4).\end{aligned}$$

The eigenvalues are 1, 2 and 4. Solve $(B-\lambda I)(x,y,z)^T=\mathbf0$ for each:

- $\lambda=1$: the second equation gives $x=z$ and the third gives $x=y$. Choose $(1,1,1)^T$.
- $\lambda=2$: subtract the second equation from the first to obtain $2x-2y=0$. The second then gives $z=0$. Choose $(1,1,0)^T$.
- $\lambda=4$: subtract three times the first equation from the third to obtain $6y=0$, then $x=z$. Choose $(1,0,1)^T$.

Arrange the vectors as columns in the same order as their eigenvalues:

$$Q=\begin{pmatrix}1&1&1\\1&1&0\\1&0&1\end{pmatrix},\qquad D=\begin{pmatrix}1&0&0\\0&2&0\\0&0&4\end{pmatrix}.$$

Since $\det Q=-1$, the inverse exists. For this example use row operations on $(Q\mid I)$.

$$\left(\begin{array}{ccc|ccc}1&1&1&1&0&0\\1&1&0&0&1&0\\1&0&1&0&0&1\end{array}\right)
\xrightarrow{\substack{R_2\to R_2-R_1\\R_3\to R_3-R_1}}
\left(\begin{array}{ccc|ccc}1&1&1&1&0&0\\0&0&-1&-1&1&0\\0&-1&0&-1&0&1\end{array}\right).$$

Interchange rows 2 and 3, and multiply each new lower row by $-1$:

$$\left(\begin{array}{ccc|ccc}1&1&1&1&0&0\\0&1&0&1&0&-1\\0&0&1&1&-1&0\end{array}\right)
\xrightarrow{R_1\to R_1-R_2-R_3}
\left(\begin{array}{ccc|ccc}1&0&0&-1&1&1\\0&1&0&1&0&-1\\0&0&1&1&-1&0\end{array}\right).$$

The right-hand block is now the inverse:

$$Q^{-1}=\begin{pmatrix}-1&1&1\\1&0&-1\\1&-1&0\end{pmatrix}.$$

As a check, multiply:

$$BQ=QD=\begin{pmatrix}1&2&4\\1&2&0\\1&0&4\end{pmatrix}.$$

Therefore $B=QDQ^{-1}$. The same matrices can now be used to find any positive integer power of $B$.

::: {.keybox title="Stop and Think"}

If two columns of $Q$ are swapped, what change must be made to $D$?

:::

### Your Turn

**2.7-Y1.** Diagonalise $\begin{pmatrix}4&2\\1&3\end{pmatrix}$.

**2.7-Y2.** Given eigenpairs $(3,(1,0)^T)$ and $(5,(1,2)^T)$, reconstruct $A$.

### Independent Practice

**2.7-P1.** Find $Q,D,Q^{-1}$ for $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$.

**2.7-P2.** Diagonalise $T=\begin{pmatrix}1&2&0\\0&3&1\\0&0&4\end{pmatrix}$.

**2.7-P3.** A student uses $Q=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ and $D=\operatorname{diag}(1,3)$ to diagonalise $\begin{pmatrix}2&1\\1&2\end{pmatrix}$. Identify and correct the error.

**2.7-P4.** Reconstruct a matrix with eigenvalues 4 and $-2$ and corresponding vectors $(1,1)^T$ and $(1,-1)^T$.

**2.7-P5.** Given $A=QDQ^{-1}$, explain why the columns of $Q$ are eigenvectors, assuming they are nonzero.

**2.7-P6.** It is given that $A=\begin{pmatrix}2&1&0\\1&2&0\\0&0&4\end{pmatrix}$. Find a matrix $P$ and a diagonal matrix $E$ such that $A^2=PEP^{-1}$. You are not required to calculate $P^{-1}$.

**2.7-P7.** A matrix has eigenvalues $-1,2,4$ with corresponding eigenvectors $(1,0,0)^T$, $(1,1,0)^T$ and $(1,1,1)^T$. Determine the original matrix $A$, and verify one of the eigenpairs by multiplication.

---

## Lesson 2.8: Matrix powers and applications of diagonalisation

**Learning goals.** Calculate specific and general powers by diagonalisation, including inverse powers for nonsingular matrices.

The product $A^2=(QDQ^{-1})(QDQ^{-1})=QD^2Q^{-1}$ because the middle $Q^{-1}Q=I$. Induction gives $A^n=QD^nQ^{-1}$. Diagonal powers require only scalar powers of the diagonal entries; multiplying the original matrix repeatedly is unnecessary. If $A$ is invertible, negative integer powers work too, using $D^{-1}$.

### Powers of related matrices

Once $A=QDQ^{-1}$ is known, then $A-cI=Q(D-cI)Q^{-1}$, because $I=QIQ^{-1}$. Likewise $A^2+3A-I=Q(D^2+3D-I)Q^{-1}$. Therefore you can diagonalise a polynomial expression without recomputing any eigenvectors. This is the bridge between matrix algebra and diagonalisation that often appears in the later parts of an exam question.

$$\boxed{(A-cI)^n=Q(D-cI)^nQ^{-1}}$$

The same rule applies to negative powers provided the matrix being raised to a negative power is invertible. In particular, $A-cI$ is invertible only if none of the original eigenvalues equals $c$.

![Adjacent inverse factors cancel. The remaining diagonal factors multiply entry by entry.](diagrams/power_cancel.svg){width=95%}

### Worked Example 2.8.1: General powers from a matrix alone

Given $A=\begin{pmatrix}3&1\\1&3\end{pmatrix}$, find $A^n$ for non-negative integers $n$.

**Solution.** As in lesson 2.7, derive eigenvalues 4,2 and vectors $(1,1)^T,(1,-1)^T$. Therefore

$$\begin{aligned}A^n&=\frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}4^n&0\\0&2^n\end{pmatrix}\begin{pmatrix}1&1\\1&-1\end{pmatrix}\\&=\frac12\begin{pmatrix}4^n+2^n&4^n-2^n\\4^n-2^n&4^n+2^n\end{pmatrix}.\end{aligned}$$

Check $n=0$ gives $I$, $n=1$ gives $A$. For $n=3$, $A^3=\begin{pmatrix}36&28\\28&36\end{pmatrix}$.

### Worked Example 2.8.2: General powers in three dimensions

Find $T^n$ for $T=\begin{pmatrix}1&2&0\\0&3&1\\0&0&4\end{pmatrix}$.

**Solution.** The characteristic roots are 1,3,4, and corresponding eigenvectors are $(1,0,0)^T$, $(1,1,0)^T$ and $(2,3,3)^T$. Form

$$Q=\begin{pmatrix}1&1&2\\0&1&3\\0&0&3\end{pmatrix},\quad Q^{-1}=\begin{pmatrix}1&-1&\frac13\\0&1&-1\\0&0&\frac13\end{pmatrix}.$$

With $D^n=\operatorname{diag}(1,3^n,4^n)$, multiply $QD^nQ^{-1}$:

$$T^n=\begin{pmatrix}1&3^n-1&\frac{1+2\cdot4^n}{3}-3^n\\0&3^n&4^n-3^n\\0&0&4^n\end{pmatrix}.$$

At $n=1$, top right is $\frac{1+8}{3}-3=0$; the other entries recover $T$. At $n=0$ the result is $I$.

### Worked Example 2.8.3: Use powers to find a transformed vector

Given $B=\begin{pmatrix}2&1\\1&2\end{pmatrix}$, find $B^5(3,1)^T$ without multiplying five matrices.

**Solution.** Eigenpairs are $3:(1,1)^T$ and $1:(1,-1)^T$. Write $(3,1)^T=2(1,1)^T+(1,-1)^T$. Then $B^5(3,1)^T=2\cdot3^5(1,1)^T+1^5(1,-1)^T=(487,485)^T$.

### Worked Example 2.8.4: Diagonalise a shifted matrix and find a power

Given that $A=\begin{pmatrix}4&1\\2&3\end{pmatrix}$, (a) find matrices $P,D$ such that $A=PDP^{-1}$; (b) hence find $(A-3I)^n$, for positive integers $n$; (c) determine $(A-3I)^3$.

**Solution.** (a) The characteristic equation is $(4-\lambda)(3-\lambda)-2=0$, giving roots 5 and 2. The corresponding eigenvectors are $(1,1)^T$ and $(1,-2)^T$. Hence

$$P=\begin{pmatrix}1&1\\1&-2\end{pmatrix},\qquad D=\operatorname{diag}(5,2),\qquad P^{-1}=\frac13\begin{pmatrix}2&1\\1&-1\end{pmatrix}.$$

(b) The eigenvalues of $A-3I$ are 2 and $-1$ with the same corresponding eigenvectors. Therefore

$$\begin{aligned}(A-3I)^n&=P\begin{pmatrix}2^n&0\\0&(-1)^n\end{pmatrix}P^{-1}\\&=\frac13\begin{pmatrix}2\cdot2^n+(-1)^n&2^n-(-1)^n\\2(2^n-(-1)^n)&2^n+2(-1)^n\end{pmatrix}.\end{aligned}$$

(c) Set $n=3$:

$$\boxed{(A-3I)^3=\begin{pmatrix}5&3\\6&2\end{pmatrix}}.$$

This avoids repeated multiplication of $A-3I$.

### Worked Example 2.8.5: Choose diagonal entries for a related matrix expression

A nonsingular matrix $A$ has three distinct eigenvalues $-2,1,3$ with corresponding eigenvectors $(1,1,0)^T$, $(1,2,1)^T$ and $(1,1,1)^T$. Find matrices $Q$ and $H$ such that $(A^2+A^{-1})^2=QHQ^{-1}$, where $H$ is diagonal.

**Solution.** All three original eigenvalues are nonzero, so the inverse exists. On an eigenvector with eigenvalue $\lambda$, the expression has eigenvalue $(\lambda^2+\lambda^{-1})^2$. Substituting gives

$$\begin{array}{c|ccc}\lambda&-2&1&3\\\hline(\lambda^2+\lambda^{-1})^2&\frac{49}{4}&4&\frac{784}{9}\end{array}.$$

Therefore

$$\boxed{Q=\begin{pmatrix}1&1&1\\1&2&1\\0&1&1\end{pmatrix},\quad H=\begin{pmatrix}\frac{49}{4}&0&0\\0&4&0\\0&0&\frac{784}{9}\end{pmatrix}}.$$

The columns of $Q$ match the order of the entries of $H$. The question does not ask for $Q^{-1}$.

::: {.keybox title="Stop and Think"}

Why is $(QDQ^{-1})^n=Q^nD^nQ^{-n}$ generally not valid?

:::

### Your Turn

**2.8-Y1.** Find $A^4$ for $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ using diagonalisation.

**2.8-Y2.** For $A=\begin{pmatrix}3&1\\1&3\end{pmatrix}$ find the eigenvalues of $A^{-1}$ and hence give $A^{-1}$.

### Independent Practice

**2.8-P1.** Find a general expression for $A^n$ for $A=\begin{pmatrix}1&2\\0&3\end{pmatrix}$.

**2.8-P2.** Given the same matrix, determine the smallest positive integer $n$ for which the upper-right entry of $A^n$ exceeds 100.

**2.8-P3.** A matrix has eigenvalues 2 and $-1$, with eigenvectors $(1,1)^T$ and $(1,-1)^T$. Find $A^6$.

**2.8-P4.** For $T=\begin{pmatrix}2&1&0\\0&3&0\\0&0&5\end{pmatrix}$, derive $T^n$ and give its $(1,2)$ entry when $n=4$.

**2.8-P5.** Suppose $A\mathbf e=3\mathbf e$ and $A\mathbf f=-2\mathbf f$. Find $A^4(2\mathbf e-\mathbf f)$.

**2.8-P6.** Given $A=\begin{pmatrix}3&1\\1&3\end{pmatrix}$, (a) determine a diagonalisation of $A$; (b) hence find a general expression for $(A-I)^n$; (c) find $(A-I)^4$.

**2.8-P7.** A matrix has eigenvalues $1,2,5$ and independent corresponding eigenvectors forming the columns of $P$. State diagonal matrices $D,E$ such that $A=PDP^{-1}$ and $(A^2-3I)^3=PEP^{-1}$. Explain whether $(A-2I)^{-1}$ exists.

---

## Lesson 2.9: Characteristic equations and the Cayley-Hamilton theorem

**Learning goals.** Use a matrix's characteristic equation to find powers and inverse matrices; avoid an unnecessary general proof.

The syllabus requires using the fact that a square matrix satisfies its own characteristic equation. If its characteristic polynomial is $p(\lambda)=\lambda^2+b\lambda+c$, then $p(A)=A^2+bA+cI=O$. For degree three, $A^3+bA^2+cA+dI=O$. Replace constant terms with multiples of the identity matrix, not scalar additions. No proof of the general theorem is required.
If the constant term is nonzero, multiplying the identity by $A^{-1}$ gives a formula for the inverse. This can be faster than computing every cofactor. For powers, first express the highest power as a combination of lower ones, then multiply by $A$ and simplify.

### Characteristic equations are not scalar equations after substitution

The Cayley–Hamilton result says that if the characteristic polynomial is $p$, the matrix satisfies $p(A)=O$. This does not mean that you substitute a matrix into the determinant $\det(A-\lambda I)$ directly; first calculate the scalar polynomial. Expand and simplify it, and only then replace its variable by the matrix. The scalar constant becomes a multiple of $I$.

| Characteristic equation | Result if the constant is nonzero |
|---|---|
| $\lambda^2+b\lambda+c=0$ | $A^{-1}=-\dfrac{A+bI}{c}$ |
| $\lambda^3+b\lambda^2+c\lambda+d=0$ | $A^{-1}=-\dfrac{A^2+bA+cI}{d}$ |

These are consequences, not separate formulas to memorise. Show the matrix identity and the rearrangement in your working.

![A characteristic equation can be used either to reduce higher powers or to derive an inverse.](diagrams/characteristic_flow.svg){width=90%}

### Worked Example 2.9.1: Find the inverse from a quadratic characteristic equation

For $A=\begin{pmatrix}4&2\\1&3\end{pmatrix}$, find its characteristic equation and hence obtain $A^{-1}$.

**Solution.** The equation is $\lambda^2-7\lambda+10=0$. Thus $A^2-7A+10I=O$. The determinant is 10, so $A$ is invertible. Multiply by $A^{-1}$: $A-7I+10A^{-1}=O$. Hence

$$A^{-1}=\frac{7I-A}{10}=\frac1{10}\begin{pmatrix}3&-2\\-1&4\end{pmatrix}.$$

### Worked Example 2.9.2: A cubic identity and a three-by-three inverse

Given $B=\begin{pmatrix}2&1&0\\0&3&1\\0&0&4\end{pmatrix}$, find its inverse using its characteristic equation.

**Solution.** The eigenvalues are 2,3,4, so the monic characteristic polynomial is $(\lambda-2)(\lambda-3)(\lambda-4)=\lambda^3-9\lambda^2+26\lambda-24$. Thus $B^3-9B^2+26B-24I=O$. As $\det B=24$, premultiply by $B^{-1}$ and rearrange:

$$B^{-1}=\frac{B^2-9B+26I}{24}.$$

Calculate $B^2=\begin{pmatrix}4&5&1\\0&9&7\\0&0&16\end{pmatrix}$; hence $B^{-1}=\frac1{24}\begin{pmatrix}12&-4&1\\0&8&-2\\0&0&6\end{pmatrix}$. Multiplying by $B$ gives $I$.

### Worked Example 2.9.3: Reduce a higher power

The matrix $C=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ satisfies $C^2-4C+3I=O$. Express $C^4$ as $aC+bI$.

**Solution.** $C^2=4C-3I$. Therefore $C^3=4C^2-3C=13C-12I$, and $C^4=13C^2-12C=40C-39I$. The numerical matrix is $\begin{pmatrix}41&40\\40&41\end{pmatrix}$, in agreement with diagonalisation.

### Worked Example 2.9.4: Obtain an inverse of a non-triangular matrix

The matrix $B=\begin{pmatrix}0&-2&5\\-1&-1&5\\2&-2&3\end{pmatrix}$ is given.

(a) Find its characteristic equation. (b) Hence find $B^{-1}$.

**Solution.**

(a) Use the monic polynomial:

$$\begin{aligned}\det(\lambda I-B)&=\begin{vmatrix}\lambda&2&-5\\1&\lambda+1&-5\\-2&2&\lambda-3\end{vmatrix}\\
&=\lambda[(\lambda+1)(\lambda-3)+10]\\
&\quad-2[(\lambda-3)-10]-5[2+2(\lambda+1)]\\
&=\lambda^3-2\lambda^2-5\lambda+6.\end{aligned}$$

Thus the characteristic equation is $\lambda^3-2\lambda^2-5\lambda+6=0$.

(b) The constant term is 6, so $\det B=-6\ne0$. By the Cayley–Hamilton theorem,

$$B^3-2B^2-5B+6I=O.$$

Premultiply by $B^{-1}$, then rearrange:

$$B^2-2B-5I+6B^{-1}=O,$$

$$B^{-1}=\frac16(-B^2+2B+5I).$$

Calculate $B^2=\begin{pmatrix}12&-8&5\\11&-7&5\\8&-8&9\end{pmatrix}$. Hence

$$\boxed{B^{-1}=\frac16\begin{pmatrix}-7&4&5\\-13&10&5\\-4&4&2\end{pmatrix}}.$$

A quick check: multiplying $B$ by the first numerator column gives $(6,0,0)^T$. The other columns may be checked similarly.

### Worked Example 2.9.5: Reduce a shifted cubic without repeated multiplication

A matrix $A$ satisfies its characteristic equation $\lambda^3-2\lambda^2-5\lambda+6=0$. Express $(A+I)^3$ in the form $pA^2+qA+rI$.

**Solution.** The characteristic identity gives $A^3=2A^2+5A-6I$. Since $AI=IA$, the binomial expansion is valid for $A+I$:

$$\begin{aligned}(A+I)^3&=A^3+3A^2+3A+I\\&=(2A^2+5A-6I)+3A^2+3A+I\\&=\boxed{5A^2+8A-5I}.\end{aligned}$$

Notice that the expansion of $(A+B)^3$ cannot generally be treated this way when $B$ is an arbitrary matrix.

::: {.keybox title="Stop and Think"}

Can you write $A^2-7A+10=0$ as a matrix identity?

:::

### Your Turn

**2.9-Y1.** Given $A^2-5A+6I=O$ and $A$ invertible, express $A^{-1}$ in terms of $A,I$.

**2.9-Y2.** Given $A^2=3A-2I$, express $A^3$ as a combination of $A$ and $I$.

### Independent Practice

**2.9-P1.** Find the characteristic polynomial of $A=\begin{pmatrix}5&2\\2&5\end{pmatrix}$ and hence find $A^{-1}$.

**2.9-P2.** A nonsingular $3\times3$ matrix has characteristic polynomial $\lambda^3-6\lambda^2+11\lambda-6$. Express its inverse using powers of the matrix.

**2.9-P3.** Given $B^2=5B-4I$, find $B^3$ and $B^4$ in the form $pB+qI$.

**2.9-P4.** The matrix $C$ satisfies $C^3-3C^2+2C=O$. Explain why this identity cannot be rearranged to find $C^{-1}$ by the method in the lesson without additional information.

**2.9-P5.** A matrix has eigenvalues 1,2,5. Find the monic characteristic equation and express $A^3$ in terms of $A^2,A,I$.

**2.9-P6.** The characteristic equation of a $3\times3$ matrix $M$ is $\lambda^3-4\lambda^2-\lambda+4=0$. Find $M^{-1}$ in terms of $M^2,M,I$. Hence express $M^4$ in the form $aM^2+bM+cI$.

**2.9-P7.** Given $A=\begin{pmatrix}2&1\\3&4\end{pmatrix}$, find its characteristic equation. Hence determine constants $p,q$ such that $(A-2I)^3=pA+qI$.

---

## Lesson 2.10: Mixed examination problems

**Learning goals.** Combine system consistency, eigenpairs, diagonalisation and characteristic equations with independent method selection.

Read the command words: if a question says "hence" use the preceding result, and if it asks for a particular method show that method. For systems, determine whether the matrix is singular, then check consistency of the exceptional cases. For eigenpair questions show the determinant, roots and the nonzero vectors. Give the entire requested matrix or vector equation, not merely its entries in isolation.

### Worked Example 2.10.1: Systems, consistency and eigenvalues [11 marks]

The matrix $A=\begin{pmatrix}1&1&0\\1&k&0\\0&0&3\end{pmatrix}$. (a) Determine $k$ for a unique solution of $A\mathbf x=(2,2,6)^T$. (b) For the exceptional value, solve and interpret the system. (c) When $k=2$, find the three eigenvalues.

**Solution.** (a) $\det A=3(k-1)$, unique if $k\ne1$. (b) For $k=1$, the first two equations coincide, $x+y=2$, $z=2$. Common line $(2,0,2)^T+t(-1,1,0)^T$. (c) At $k=2$, $\det(\lambda I-A)=(\lambda-3)(\lambda^2-3\lambda+1)$, roots $3,\frac{3\pm\sqrt5}{2}$. Suggested marks: 3+4+4.

### Worked Example 2.10.2: Eigenpairs and powers [10 marks]

Given $A=\begin{pmatrix}4&1\\2&3\end{pmatrix}$, (a) find eigenvalues and corresponding eigenvectors; (b) find $Q,D$ with $A=QDQ^{-1}$; (c) hence obtain the general form of $A^n$.

**Solution.** (a) $\lambda^2-7\lambda+10=0$, roots 5,2. Vectors $(1,1)^T$, $(1,-2)^T$. (b) $Q=\begin{pmatrix}1&1\\1&-2\end{pmatrix}$, $D=\operatorname{diag}(5,2)$, $Q^{-1}=\frac13\begin{pmatrix}2&1\\1&-1\end{pmatrix}$. (c)

$$A^n=\frac13\begin{pmatrix}2\cdot5^n+2^n&5^n-2^n\\2(5^n-2^n)&5^n+2\cdot2^n\end{pmatrix}.$$

Suggested marks: 5+2+3.

### Worked Example 2.10.3: Characteristic equation and inverse [8 marks]

Let $M=\begin{pmatrix}2&1&0\\0&3&1\\0&0&5\end{pmatrix}$. (a) Find the characteristic equation. (b) Hence determine $M^{-1}$ without cofactor expansion. (c) Check one column by multiplication.

**Solution.** (a) $(\lambda-2)(\lambda-3)(\lambda-5)=\lambda^3-10\lambda^2+31\lambda-30=0$. (b) The matrix satisfies $M^3-10M^2+31M-30I=O$. As $\det M=30\ne0$, $M^{-1}=\frac1{30}(M^2-10M+31I)$. $M^2=\begin{pmatrix}4&5&1\\0&9&8\\0&0&25\end{pmatrix}$, giving $M^{-1}=\frac1{30}\begin{pmatrix}15&-5&1\\0&10&-2\\0&0&6\end{pmatrix}$. (c) Multiply $M(1,-2,6)^T=(0,0,30)^T$; after dividing by 30 this is the third column of $I$. Marks 3+4+1.

::: {.keybox title="Stop and Think"}

Which method is more appropriate if the exam gives the characteristic equation and asks to find the inverse hence?

:::

### Your Turn

**2.10-Y1.** (a) Given eigenvalues 2 and 3 with eigenvectors $(1,1)^T,(1,-1)^T$, reconstruct $A$. (b) Hence find $A^3$.

**2.10-Y2.** For $x+y+z=3$, $x+2y+z=4$, $2x+3y+kz=m$, find the parameters giving infinitely many solutions and state the common line.

### Examination practice

**2.10-P1.** Let $A=\begin{pmatrix}2&1&0\\1&2&0\\0&0&5\end{pmatrix}$. (a) Find eigenvalues and eigenvectors. (b) Construct $Q,D$ and hence find $A^n$. [10 marks]

**2.10-P2.** Let $A=\begin{pmatrix}5&2\\2&5\end{pmatrix}$. (a) Show that $A$ has eigenvalues 3 and 7. (b) Find the corresponding eigenvectors. (c) Hence determine the eigenvalues and eigenvectors of $A^{-1}$ and write its diagonalisation. [9 marks]

**2.10-P3.** The system is $x+y+z=4$, $x+2y+2z=6$, $2x+3y+pz=q$. (a) Find values of $p$ for a unique solution. (b) Find all $p,q$ for infinitely many solutions. (c) Describe the geometry of the inconsistent case. [8 marks]

**2.10-P4.** A matrix $A$ has characteristic equation $\lambda^2-4\lambda+3=0$. (a) Show that $A^3=13A-12I$. (b) Hence express $A^{-1}$ as a linear combination of $A$ and $I$. [6 marks]

**2.10-P5.** Given $A=\begin{pmatrix}p&1\\2&3\end{pmatrix}$ and eigenvalue 4, (a) find $p$ and an eigenvector; (b) find the other eigenvalue and its eigenvector; (c) diagonalise $A$. [8 marks]

**2.10-P6.** The matrix $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ has eigenvalues 3 and 1. (a) Establish its characteristic matrix identity. (b) Use this to calculate $A^{-1}$. (c) Determine the eigenvalues of $A^2-A$ without a new determinant. [7 marks]

**2.10-P7.** A matrix has independent eigenvectors $\mathbf u,\mathbf v$ with eigenvalues 2 and 3. (a) Prove that they are also eigenvectors of $A^2+I$. (b) Given $\mathbf w=4\mathbf u-2\mathbf v$, express $A^5\mathbf w$ in terms of $\mathbf u,\mathbf v$. [6 marks]

**2.10-P8.** Given $A=\begin{pmatrix}3&1&0\\1&3&0\\0&0&5\end{pmatrix}$, find its characteristic equation. Hence express $A^3$ in terms of lower powers. [5 marks]

**2.10-P9.** The matrices $A$ and $B$ share the eigenvectors $\mathbf u=(1,1)^T$ and $\mathbf v=(1,-1)^T$. Their corresponding eigenvalues are $2,5$ for $A$ and $-1,3$ for $B$.

(a) Prove from the definition that $\mathbf u$ and $\mathbf v$ are eigenvectors of $A+2B$. [3]

(b) Find $Q,D$ such that $(A+2B)^4=QDQ^{-1}$. [3]

(c) Determine the actual matrix $(A+2B)^4$, and explain why it is singular. [3]

**2.10-P10.** A system of equations is represented by $\begin{pmatrix}1&1&1\\2&k&2\\1&1&k\end{pmatrix}\mathbf x=\begin{pmatrix}3\\6\\m\end{pmatrix}$.

(a) Find the values of $k$ for which the system has a unique solution. [3]

(b) For $k=1$, determine the condition on $m$ for consistency and give the solution set when consistent. [4]

(c) For $k=2$, give a vector equation of the common points of the planes in terms of $m$. [4]

**2.10-P11.** Given $A=\begin{pmatrix}1&3&-3\\-1&7&-5\\-1&3&-1\end{pmatrix}$, (a) show that its eigenvalues are 1, 2 and 4 by forming its characteristic equation. [4] (b) Determine corresponding eigenvectors. [3] (c) Find matrices $P,E$ such that $(A-I)^3=PEP^{-1}$. [3] (d) Hence deduce whether $A-I$ is invertible, explaining your answer. [1]

**2.10-P12.** The matrix $C=\begin{pmatrix}3&2\\2&3\end{pmatrix}$ is given.

(a) Find the characteristic equation of $C$. [2]

(b) Hence express $C^{-1}$ in terms of $C$ and $I$, and calculate $C^{-1}$. [3]

(c) Without diagonalising $C$, use its characteristic identity to express $(C-2I)^3$ in the form $aC+bI$. [3]

---

## Revision Sheet

### Three simultaneous equations

$$A\mathbf x=\mathbf b,\quad \det A\ne0\Rightarrow\mathbf x=A^{-1}\mathbf b.$$

If $\det A=0$, use the augmented system to determine whether there is a contradiction, a common line or coincident planes. For parameters, check each exceptional value separately. A zero determinant alone does not imply inconsistency.

### Eigenpairs and diagonalisation

$$A\mathbf e=\lambda\mathbf e,\quad\mathbf e\ne\mathbf0,\quad \det(A-\lambda I)=0.$$

Solve $(A-\lambda I)\mathbf e=\mathbf0$ for each eigenvalue. Use the same ordering in the columns of $Q$ and diagonal entries of $D$:

$$AQ=QD\quad\Longrightarrow\quad A=QDQ^{-1},\qquad A^n=QD^nQ^{-1}.$$

For an invertible matrix, $A^{-1}\mathbf e=\lambda^{-1}\mathbf e$. More generally a polynomial $p(A)$ acts on the same eigenvector by the scalar $p(\lambda)$.

### Common eigenvectors and related matrices

For a nonzero common eigenvector $\mathbf e$ with $A\mathbf e=\lambda\mathbf e$ and $B\mathbf e=\mu\mathbf e$,

$$\begin{aligned}(A+B)\mathbf e&=(\lambda+\mu)\mathbf e,\\AB\mathbf e&=\lambda\mu\mathbf e,\\(A+cI)\mathbf e&=(\lambda+c)\mathbf e.\end{aligned}$$

If $A=QDQ^{-1}$, then $p(A)=Qp(D)Q^{-1}$, where a polynomial in a diagonal matrix is evaluated on each diagonal entry. For example, $(A-cI)^n=Q(D-cI)^nQ^{-1}$. Negative powers require the matrix being inverted to be nonsingular.

### Fast method for a three-dimensional eigenvector

Find $A-\lambda I$, take the cross product of two independent rows and verify the result in the remaining equation. Alternatively solve the homogeneous equations directly. Never use the zero vector.

### Characteristic equations

$$\lambda^2+b\lambda+c=0\quad\Longrightarrow\quad A^2+bA+cI=O.$$

$$\lambda^3+b\lambda^2+c\lambda+d=0\quad\Longrightarrow\quad A^3+bA^2+cA+dI=O.$$

When the constant term is nonzero, multiply by $A^{-1}$ to express the inverse in terms of lower powers. Otherwise check invertibility rather than dividing by zero.

### Exam checklist

- Is the matrix equation written with the right coefficient order?
- Have I checked every singular parameter value and stated the complete solution set?
- Have I given a nonzero eigenvector for each eigenvalue?
- Do $Q$ and $D$ match, and is $Q$ invertible?
- Have I used $I$ and $O$ rather than scalar constants in matrix identities?

**MF19:** The matrix rules in this sheet are not listed in the Further Pure formulae section. Learn and understand them. The proofs and calculations required here are those of syllabus section 2.2.

---

## Teacher solutions and self-assessment

Accept equivalent exact expressions, valid alternate methods and equivalent nonzero eigenvectors. Mark reasoning as well as final answers.

### Lesson 2.1: Matrix equations and systems of three equations

**Stop and Think.** $\mathbf b$ is a column, so the product on the right is not defined for a $3\times3$ matrix; multiplication must be on the left.

**2.1-Y1.** $A=\begin{pmatrix}2&1&0\\1&0&1\\0&1&1\end{pmatrix}$, $\mathbf b=(7,4,5)^T$. Then $z=4-x$, $y=1+x$, and $3x=6$. Thus $(2,3,2)$.

**2.1-Y2.** Multiply the matrix by the given column: $(p,q,r)=(0,-5,4)$.

**2.1-P1.** $R_2\to R_2-R_1$, $R_3\to R_3-2R_1$ yield $-3y+z=-7$ and $-3y-3z=-15$. Subtract the former equation from the latter: $-4z=-8$, giving $z=2$. Then $y=3$ and $x=1$.

**2.1-P2.** Every solution of the old equations satisfies the new sum; subtracting three times row 1 reverses the operation, so the implication holds in both directions.

**2.1-P3.** No; $A^{-1}$ exists, giving exactly one solution $\mathbf x=A^{-1}\mathbf b$.

**2.1-P4.** $z=2x$, $y=4-x$, so $4+x=6$, giving $(2,2,4)$.

**2.1-P5.** Subtract the third equation from the first to obtain $2y=2$. Then $x=\frac32$ from the second, and $z=\frac12$ from the first. The solution is unique because all variables are fixed.

**2.1-P6.** The last row gives $z=1$. The second gives $y=2$, and the first gives $x=1$. Each pivot fixes a new variable; there are no free variables. Thus $(1,2,1)$ is the only solution.

**2.1-P7.** $\det A=2\ne0$. The equations give $x+y=5$, $y+z=7$, $x+z=6$. Adding all gives $2(x+y+z)=18$. Subtract each equation from $x+y+z=9$: $x=2,y=3,z=4$. Since $A^{-1}$ exists, $A\mathbf x=\mathbf b$ has the unique solution $A^{-1}\mathbf b$.

### Lesson 2.2: Consistency and geometrical interpretation

**Stop and Think.** No. Singular systems may be consistent with infinitely many solutions or inconsistent. The augmented equations decide.

**2.2-Y1.** Third is the sum of the first two. Set $y=t$; $(x,y,z)=(5-t,t,4-t)$; common line.

**2.2-Y2.** First doubled requires $2x+2y+2z=4$, contradicting 5; inconsistent (parallel distinct first two planes).

**2.2-P1.** All three coincide. Set $y=s,z=t$; $\mathbf r=(1,0,0)^T+s(-1,1,0)^T+t(1,0,1)^T$.

**2.2-P2.** Subtract the second from the first to obtain $x-z=1$, contradicting 0. Normals $(1,1,0),(0,1,1),(1,0,-1)$ are not proportional.

**2.2-P3.** Adding first and third, then subtracting second, gives $2x=6$, so $x=3,y=2,z=4$. All values forced; unique point.

**2.2-P4.** For example $x=1$, $y=2$, $x+y=3$. The third follows from the first two, and $z$ is free; common line $(1,2,t)$.

**2.2-P5.** Adding the first two gives $2x+z=6$, so $c=6$. Let $y=t$, then $x=t+2,z=2-2t$; line $(2,0,2)^T+t(1,1,-2)^T$.

**2.2-P6.** The second equation is exactly twice the first. Adding the first and third gives $3x=6$, so $x=2$; the third gives $y-z=1$. Let $z=t$. The common line is $\mathbf r=\begin{pmatrix}2\\1\\0\end{pmatrix}+t\begin{pmatrix}0\\1\\1\end{pmatrix}$.

**2.2-P7.** For example, $x+y+z=1$, $x+y+z=2$, $x+y+z=3$. The normals are identical and the constant terms differ, so no common point exists. The coefficient rows are equal, hence its determinant is zero.

### Lesson 2.3: Systems with unknown parameters

**Stop and Think.** No; for $a=2$ this equation imposes no restriction on $z$.

**2.3-Y1.** $z=2$, $(p-1)y=0$. Infinitely many only at $p=1$, when $(x,y,z)=(4-t,t,2)$.

**2.3-Y2.** Subtract the sum of equations 1 and 2 from equation 3: $(k-2)z=m-11$. Thus $k=2,m=11$; $x=3$, $y+z=1$.

**2.3-P1.** $y=2$, $(k-1)z=4$; unique if $k\ne1$, inconsistent at 1.

**2.3-P2.** Subtract the first two equations from the third: $(p-1)z=q-5$. Common line exactly when $p=1,q=5$; $(x,y,z)=(2-t,t,3-t)$.

**2.3-P3.** Subtract row 1 from rows 2 and 3: determinant $(a-1)^2$. Unique for $a\ne1$.

**2.3-P4.** All equations are $x+y+z=3$. Solution plane $(3,0,0)^T+s(-1,1,0)^T+t(-1,0,1)^T$.

**2.3-P5.** Unique if $k\ne\pm2$ with $y=0,z=1,x=0$. At $k=-2$, $z=1$, $x+y=0$, common line. At $k=2$, $y=0$, $x+z=1$, common line.

**2.3-P6.** Subtract $2R_1$ from $R_2$ and $R_1$ from $R_3$ to obtain $(a-2)y=0$ and $(a-1)z=b-2$. Thus $\det A=(a-2)(a-1)$, so unique if $a\ne1,2$. At $a=1$, consistency requires $b=2$; $y=0$, $x+z=2$, line $(2-t,0,t)$. At $a=2$, any $b$ is allowed, $z=b-2$, $x+y=4-b$, line $(4-b-t,t,b-2)$.

**2.3-P7.** The second row is twice the first, so $c=2$ is necessary and sufficient. Then $y+z=2$. Let $z=t$, $y=2-t$, $x=1-2(2-t)-3t=-3-t$. Line $\mathbf r=\begin{pmatrix}-3\\2\\0\end{pmatrix}+t\begin{pmatrix}-1\\-1\\1\end{pmatrix}$.

### Lesson 2.4: Eigenvalues and eigenvectors of two-by-two matrices

**Stop and Think.** Yes, it is a nonzero scalar multiple and has the same eigenvalue by linearity.

**2.4-Y1.** Characteristic polynomial $(3-\lambda)^2-4=(\lambda-5)(\lambda-1)$; $5:(1,1)^T$, $1:(1,-1)^T$.

**2.4-Y2.** $A(1,1)^T=(2+p,5)^T$, so $p=3$ and $\lambda=5$.

**2.4-P1.** $(1-\lambda)(2-\lambda)-6=(\lambda-4)(\lambda+1)$. $4:(1,1)^T$; $-1:(3,-2)^T$.

**2.4-P2.** It is false: the product is $(4,-4)^T$, which is not proportional to $(2,-1)^T$. The given vector is not an eigenvector.

**2.4-P3.** $\det(A-4I)=-(a-4)-2=0$, so $a=2$. Then $-2x+y=0$, vector $(1,2)^T$.

**2.4-P4.** Polynomial $\lambda^2-3\lambda+2$; for 1, $2x-y=0$ gives $(1,2)^T$; for 2, $x-y=0$ gives $(1,1)^T$.

**2.4-P5.** The homogeneous system has a nonzero solution, so $A$ is singular and $\det A=0$.

**2.4-P6.** $\det(A-\lambda I)=(4-\lambda)(1-\lambda)+2=\lambda^2-5\lambda+6=(\lambda-2)(\lambda-3)$. At 2, $2x-2y=0$, vector $(1,1)^T$. At 3, $x-2y=0$, vector $(2,1)^T$.

**2.4-P7.** $M(2,1)^T=(2a+2,-2+b)^T=(6,3)^T$ gives $a=2,b=5$. Then $\det(M-\lambda I)=(2-\lambda)(5-\lambda)+2=\lambda^2-7\lambda+12$, so the other eigenvalue is 4. The equation $-2x+2y=0$ gives $(1,1)^T$.

### Lesson 2.5: Eigenvalues and eigenvectors of three-by-three matrices

**Stop and Think.** Some eigendirections force $z=0$. Choose a free component known to be able to be nonzero, then solve the rest.

**2.5-Y1.** $2:(1,0,0)^T$, $3:(1,1,0)^T$, $5:(0,0,1)^T$ by the triangular determinant and substitution.

**2.5-Y2.** $x+y=0$, $2x+y+2z=0$; choose $x=2,y=-2,z=-1$.

**2.5-P1.** Eigenvalues 1,3,5. At 1: $2x+2y=0$, $y+4z=0$ gives $(4,-4,1)^T$. At 3: $x=0$, $y+2z=0$ gives $(0,2,-1)^T$. At 5: $x=y=0$ gives $(0,0,1)^T$.

**2.5-P2.** Roots of $(1-\lambda)[(4-\lambda)^2-1]$ are 1,3,5. At 1: $(0,0,1)^T$. At 3: $y=-x$, $z=y$, so $(1,-1,-1)^T$. At 5: $y=x$, $2y=4z$, so $(2,2,1)^T$.

**2.5-P3.** $A(1,-1,0)^T=2(1,-1,0)^T$. Characteristic polynomial $(5-\lambda)[(3-\lambda)^2-1]$ gives 4 and 5 as the remaining values; vectors $(1,1,0)^T,(0,0,1)^T$.

**2.5-P4.** $-3x+z=0$, $-2y=0$, choose $(1,0,3)^T$; image $(5,0,15)^T$.

**2.5-P5.** Zero is not a root, hence $\det A\ne0$. From $\det(\lambda I-A)=(\lambda-1)(\lambda-2)(\lambda-4)$, put $\lambda=0$ to obtain $-\det A=-8$. Therefore $\det A=8$.

**2.5-P6.** $A(0,1,1)^T=(0,3,3)^T$, giving 3. Expanding the determinant gives $\det(\lambda I-A)=\lambda^3-4\lambda^2+\lambda+6=(\lambda-3)(\lambda^2-\lambda-2)$. Hence the remaining roots are $-1$ and 2. For $-1$, the first equation of $(A+I)\mathbf e=\mathbf0$ gives $y=z$ and the second gives $x=y$; vector $(1,1,1)^T$. For 2, the first equation gives $y=x+z$ and the third then gives $x=z$; vector $(1,2,1)^T$.

**2.5-P7.** $B(1,-1,2)^T=(4,-2,2p)^T$ is NOT proportional for any $p$: the first component requires 4 but the second requires 2. Therefore the stated eigenvector cannot exist. No value of $p$ can repair the inconsistent first two components.

**2.5-P8.** $M(1,0,1)^T=(-2,p+3,q)^T=\lambda(1,0,1)^T$, giving $\lambda=-2$, $p=-3$ and $q=-2$. Expand the determinant along the third row: $\det(M-\lambda I)=(-2-\lambda)(1-\lambda)(4-\lambda)$. For $\lambda=1$, the last equation gives $z=0$ and the second gives $y=x$, so $(1,1,0)^T$. For $\lambda=4$, the third equation gives $z=0$, the first gives $x=0$, and $(0,1,0)^T$ is an eigenvector.

### Lesson 2.6: Properties of eigenvalues and eigenvectors

**Stop and Think.** No, the matrix is singular and its inverse does not exist.

**2.6-Y1.** $2(-2)+5=1$ and $2(3)+5=11$, using $(2A+5I)\mathbf e=(2\lambda+5)\mathbf e$.

**2.6-Y2.** $A^3\mathbf e=A^2(\lambda\mathbf e)=\lambda A^2\mathbf e=\lambda^3\mathbf e$; $\mathbf e\ne0$.

**2.6-P1.** $\frac34-1=-\frac14$ and $-3-1=-4$.

**2.6-P2.** $(4+2c)\mathbf v=0$ with $\mathbf v\ne0$, so $c=-2$.

**2.6-P3.** Polynomial $(\lambda-2)(\lambda-4)$ gives 0,0,8. Thus two eigendirections are mapped to zero and the matrix is singular.

**2.6-P4.** $(A\pm I)\mathbf e=A\mathbf e\pm\mathbf e=(\lambda\pm1)\mathbf e$; the vector is nonzero.

**2.6-P5.** $\lambda^2+1=10$, so $\lambda=\pm3$.

**2.6-P6.** $(A-B)\mathbf e=5\mathbf e$, hence $(A-B)^2\mathbf e=25\mathbf e$. Also $(2AB+A-B)\mathbf e=(2\cdot3\cdot(-2)+3-(-2))\mathbf e=-7\mathbf e$. The eigenvalues are 25 and $-7$ respectively.

**2.6-P7.** On each common eigenvector the eigenvalue is $\lambda^2+2\mu$. The results are 7, 2, 20. Hence the matrix is singular precisely when $c=2,7,20$.

**2.6-P8.** Premultiply $A\mathbf e=\lambda\mathbf e$ by $A^{-1}$ to obtain $A^{-1}\mathbf e=\frac1\lambda\mathbf e$, since $\lambda\ne0$. Hence $(A+A^{-1})\mathbf e=(\lambda+\frac1\lambda)\mathbf e$. The equation $\lambda+\frac1\lambda=\frac52$ becomes $2\lambda^2-5\lambda+2=0$, so $\lambda=2$ or $\frac12$.

### Lesson 2.7: Diagonalisation of matrices

**Stop and Think.** Swap the corresponding diagonal entries of $D$ as well; the eigenvector and eigenvalue order must match.

**2.7-Y1.** Eigenvalues 5,2 with vectors $(2,1)^T,(1,-1)^T$. $Q=\begin{pmatrix}2&1\\1&-1\end{pmatrix}$, $D=\operatorname{diag}(5,2)$, $Q^{-1}=\frac13\begin{pmatrix}1&1\\1&-2\end{pmatrix}$. $AQ=QD$ verifies.

**2.7-Y2.** $Q=\begin{pmatrix}1&1\\0&2\end{pmatrix}$, $D=\operatorname{diag}(3,5)$, $Q^{-1}=\begin{pmatrix}1&-\frac12\\0&\frac12\end{pmatrix}$. Product gives $A=\begin{pmatrix}3&1\\0&5\end{pmatrix}$.

**2.7-P1.** Eigenvalues 3,1, vectors $(1,1)^T,(1,-1)^T$. $Q=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, $D=\operatorname{diag}(3,1)$, $Q^{-1}=\frac12Q$.

**2.7-P2.** Eigenvalues 1,3,4; vectors $(1,0,0)^T$, $(1,1,0)^T$ and $(2,3,3)^T$. $Q=\begin{pmatrix}1&1&2\\0&1&3\\0&0&3\end{pmatrix}$, $D=\operatorname{diag}(1,3,4)$; $Q^{-1}=\begin{pmatrix}1&-1&\frac13\\0&1&-1\\0&0&\frac13\end{pmatrix}$. Verify $TQ=QD$.

**2.7-P3.** The first column corresponds to 3, not 1. Correct $D=\operatorname{diag}(3,1)$, or swap $Q$ columns while retaining the original $D$.

**2.7-P4.** $A=\frac12\begin{pmatrix}4-2&4+2\\4+2&4-2\end{pmatrix}=\begin{pmatrix}1&3\\3&1\end{pmatrix}$.

**2.7-P5.** Multiply by $Q$ on the right to obtain $AQ=QD$. Comparing column $j$ gives $A\mathbf q_j=d_j\mathbf q_j$. Nonzero columns meet the definition.

**2.7-P6.** $\det(A-\lambda I)=(4-\lambda)[(2-\lambda)^2-1]$, giving 1, 3, 4. Vectors $(1,-1,0)^T$, $(1,1,0)^T$ and $(0,0,1)^T$ respectively. Thus $P=\begin{pmatrix}1&1&0\\-1&1&0\\0&0&1\end{pmatrix}$, $E=\operatorname{diag}(1,9,16)$. Since $A=PDP^{-1}$, $A^2=PD^2P^{-1}$.

**2.7-P7.** $Q=\begin{pmatrix}1&1&1\\0&1&1\\0&0&1\end{pmatrix}$, $D=\operatorname{diag}(-1,2,4)$, $Q^{-1}=\begin{pmatrix}1&-1&0\\0&1&-1\\0&0&1\end{pmatrix}$. Hence $A=QDQ^{-1}=\begin{pmatrix}-1&3&2\\0&2&2\\0&0&4\end{pmatrix}$. For example $A(1,1,1)^T=(4,4,4)^T$.

### Lesson 2.8: Matrix powers and applications of diagonalisation

**Stop and Think.** Matrices cannot generally be reordered. The valid cancellation occurs between adjacent $Q^{-1}$ and $Q$ factors; the outer factors stay unchanged.

**2.8-Y1.** $A^n=\frac12\begin{pmatrix}3^n+1&3^n-1\\3^n-1&3^n+1\end{pmatrix}$, so $A^4=\begin{pmatrix}41&40\\40&41\end{pmatrix}$.

**2.8-Y2.** Eigenvalues $\frac14,\frac12$ with the same vectors. $Q D^{-1} Q^{-1}=\frac18\begin{pmatrix}3&-1\\-1&3\end{pmatrix}$.

**2.8-P1.** Eigenpairs $1:(1,0)^T$, $3:(1,1)^T$. $Q=\begin{pmatrix}1&1\\0&1\end{pmatrix}$. Thus $A^n=\begin{pmatrix}1&3^n-1\\0&3^n\end{pmatrix}$.

**2.8-P2.** $3^n-1>100$, i.e. $3^n>101$. Since $3^4=81$ and $3^5=243$, least $n=5$.

**2.8-P3.** $Q=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, $D^6=\operatorname{diag}(64,1)$, giving $\frac12\begin{pmatrix}65&63\\63&65\end{pmatrix}$.

**2.8-P4.** Eigenvectors are $(1,0,0)^T$, $(1,1,0)^T$ and $(0,0,1)^T$.

Multiplying $QD^nQ^{-1}$ gives

$$\begin{pmatrix}2^n&3^n-2^n&0\\0&3^n&0\\0&0&5^n\end{pmatrix}.$$

The required entry is $81-16=65$.

**2.8-P5.** By linearity and the eigenvalue power property, $2\cdot3^4\mathbf e-(-2)^4\mathbf f=162\mathbf e-16\mathbf f$.

**2.8-P6.** $Q=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, $D=\operatorname{diag}(4,2)$, $Q^{-1}=\frac12Q$. Then $(A-I)^n=\frac12\begin{pmatrix}3^n+1&3^n-1\\3^n-1&3^n+1\end{pmatrix}$. At $n=4$ this is $\begin{pmatrix}41&40\\40&41\end{pmatrix}$.

**2.8-P7.** $D=\operatorname{diag}(1,2,5)$ and $E=\operatorname{diag}((-2)^3,1^3,22^3)=\operatorname{diag}(-8,1,10648)$. $A-2I$ has eigenvalue zero on the second column of $P$, so is singular; its inverse does not exist.

### Lesson 2.9: Characteristic equations and the Cayley-Hamilton theorem

**Stop and Think.** No. The constant term must be $10I$, and the right side is the zero matrix $O$.

**2.9-Y1.** Premultiply by $A^{-1}$: $A-5I+6A^{-1}=O$. Hence $A^{-1}=\frac{5I-A}{6}$.

**2.9-Y2.** $A^3=3A^2-2A=7A-6I$.

**2.9-P1.** $(\lambda-5)^2-4=\lambda^2-10\lambda+21$. Hence $A^{-1}=\frac{10I-A}{21}=\frac1{21}\begin{pmatrix}5&-2\\-2&5\end{pmatrix}$.

**2.9-P2.** $A^3-6A^2+11A-6I=O$. Multiply by $A^{-1}$: $A^{-1}=\frac16(A^2-6A+11I)$.

**2.9-P3.** $B^3=5B^2-4B=21B-20I$; $B^4=21B^2-20B=85B-84I$.

**2.9-P4.** There is no nonzero multiple of $I$ in the identity; it does not establish invertibility or give an inverse by division. If this is the characteristic polynomial, zero is an eigenvalue and the inverse does not exist.

**2.9-P5.** $(\lambda-1)(\lambda-2)(\lambda-5)=\lambda^3-8\lambda^2+17\lambda-10$; $A^3=8A^2-17A+10I$.

**2.9-P6.** $M^3-4M^2-M+4I=O$. Since the constant is nonzero, $M^{-1}=\frac14(-M^2+4M+I)$. Also $M^4=4M^3+M^2-4M=17M^2-16I$, so $a=17,b=0,c=-16$.

**2.9-P7.** $\det(A-\lambda I)=(2-\lambda)(4-\lambda)-3=\lambda^2-6\lambda+5$. Thus $A^2=6A-5I$, $A^3=31A-30I$. Expand $(A-2I)^3=A^3-6A^2+12A-8I=(31A-30I)-6(6A-5I)+12A-8I=7A-8I$.

### Lesson 2.10: Mixed examination problems

**Stop and Think.** Use the matrix identity and multiply by $A^{-1}$, justifying its existence. Cofactor calculation alone would not use the preceding result.

**2.10-Y1.** $A=\frac12\begin{pmatrix}5&-1\\-1&5\end{pmatrix}$. $A^3=\frac12\begin{pmatrix}35&-19\\-19&35\end{pmatrix}$.

**2.10-Y2.** $(k-2)z=m-7$. Infinitely many at $k=2,m=7$; $y=1$, $x+z=2$, so $(2,1,0)^T+t(-1,0,1)^T$.

**2.10-P1.** Eigenvalues 1,3,5 with vectors $(1,-1,0)^T$, $(1,1,0)^T$ and $(0,0,1)^T$. Take $Q=\begin{pmatrix}1&1&0\\-1&1&0\\0&0&1\end{pmatrix}$, $D=\operatorname{diag}(1,3,5)$, $Q^{-1}=\begin{pmatrix}\frac12&-\frac12&0\\\frac12&\frac12&0\\0&0&1\end{pmatrix}$. Then $A^n=\begin{pmatrix}\frac{1+3^n}{2}&\frac{3^n-1}{2}&0\\\frac{3^n-1}{2}&\frac{1+3^n}{2}&0\\0&0&5^n\end{pmatrix}$. Marks 6+4.

**2.10-P2.** (a) $(5-\lambda)^2-4=0$. (b) $3:(1,-1)^T$, $7:(1,1)^T$. (c) Values $\frac13,\frac17$ with the same vectors; $Q=\begin{pmatrix}1&1\\-1&1\end{pmatrix}$, $A^{-1}=Q\operatorname{diag}(\frac13,\frac17)Q^{-1}$ where $Q^{-1}=\frac12\begin{pmatrix}1&-1\\1&1\end{pmatrix}$. Marks 2+3+4.

**2.10-P3.** (a) Subtract the sum of the first two from the third to get $(p-3)z=q-10$, so $p\ne3$. (b) $p=3,q=10$; subtract first from second: $y+z=2$, hence $x=2$. Line $(2,2,0)^T+t(0,-1,1)^T$. (c) At $p=3,q\ne10$, no common point; normals not pairwise proportional, so the pairwise intersection lines are parallel and distinct. Marks 3+3+2.

**2.10-P4.** (a) $A^2=4A-3I$; multiply by $A$ and substitute, giving $A^3=13A-12I$. (b) $\det A=3\ne0$. From $A^2-4A+3I=O$, $A^{-1}=\frac{4I-A}{3}$. Marks 3+3.

**2.10-P5.** (a) $-(p-4)-2=0$ gives $p=2$, vector $(1,2)^T$. (b) Characteristic polynomial $\lambda^2-5\lambda+4$, other eigenvalue 1, vector $(1,-1)^T$. (c) $Q=\begin{pmatrix}1&1\\2&-1\end{pmatrix}$, $D=\operatorname{diag}(4,1)$, $Q^{-1}=\frac13\begin{pmatrix}1&1\\2&-1\end{pmatrix}$; check $AQ=QD$. Marks 3+3+2.

**2.10-P6.** (a) $A^2-4A+3I=O$. (b) $A^{-1}=\frac{4I-A}{3}=\frac13\begin{pmatrix}2&-1\\-1&2\end{pmatrix}$. (c) $(A^2-A)\mathbf e=(\lambda^2-\lambda)\mathbf e$, giving 6 and 0. Marks 2+3+2.

**2.10-P7.** (a) $(A^2+I)\mathbf e=(\lambda^2+1)\mathbf e$, eigenvalues 5,10. (b) $4\cdot2^5\mathbf u-2\cdot3^5\mathbf v=128\mathbf u-486\mathbf v$. Marks 3+3.

**2.10-P8.** $(\lambda-5)[(\lambda-3)^2-1]=(\lambda-5)(\lambda-2)(\lambda-4)=\lambda^3-11\lambda^2+38\lambda-40$. Thus $A^3=11A^2-38A+40I$. Marks 3+2.

**2.10-P9.** (a) For a common vector $\mathbf e$, $(A+2B)\mathbf e=(\lambda+2\mu)\mathbf e$. The eigenvalues are 0 and 11 respectively. (b) $Q=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, $D=\operatorname{diag}(0,14641)$. (c) $Q^{-1}=\frac12Q$, so $(A+2B)^4=\frac{14641}{2}\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$. Its determinant is zero, or note the first eigenvalue is zero. [3+3+3]

**2.10-P10.** (a) Eliminate with $R_2-2R_1$ and $R_3-R_1$: $(k-2)y=0$, $(k-1)z=m-3$. The determinant is $(k-2)(k-1)$, unique if $k\ne1,2$. (b) At $k=1$, $y=0$, consistency requires $m=3$. Then $x+z=3$, line $(3,0,0)^T+t(-1,0,1)^T$. (c) At $k=2$, $z=m-3$, $x+y=6-m$. Line $\mathbf r=\begin{pmatrix}6-m\\0\\m-3\end{pmatrix}+t\begin{pmatrix}-1\\1\\0\end{pmatrix}$. Consistent for all $m$. [3+4+4]

**2.10-P11.** (a) Expanding $\det(\lambda I-A)$ gives $\lambda^3-7\lambda^2+14\lambda-8=(\lambda-1)(\lambda-2)(\lambda-4)$. (b) At 1 the first equation gives $y=z$ and the second gives $x=y$, so $(1,1,1)^T$. At 2 subtract the first equation from the second to get $2(y-z)=0$, then $x=0$, so $(0,1,1)^T$. At 4 the first and third equations give $x=z,y=2z$, so $(1,2,1)^T$. (c) $P=\begin{pmatrix}1&0&1\\1&1&2\\1&1&1\end{pmatrix}$, $E=\operatorname{diag}(0,1,27)$. (d) $A-I$ is singular since the eigenvalue corresponding to $(1,1,1)^T$ is zero. [4+3+3+1]

**2.10-P12.** (a) $(3-\lambda)^2-4=\lambda^2-6\lambda+5=0$. (b) $C^2-6C+5I=O$, so $C^{-1}=\frac{6I-C}{5}=\frac15\begin{pmatrix}3&-2\\-2&3\end{pmatrix}$. (c) $C^3=6C^2-5C=31C-30I$. Expand $C^3-6C^2+12C-8I$ and substitute to obtain $7C-8I$. [2+3+3]

