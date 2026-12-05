# Matrices 1

**Arena Maths4U · Cambridge International AS & A Level Further Mathematics (9231)**

Further Pure Mathematics 1 / Chapter 04 / Review edition 1

A matrix is both an algebraic object and a rule for transforming the plane. Learn to calculate accurately, recognise the structure of the question, and explain the geometry behind the answer.

| Lesson | Topic | Main examination action |
|---|---|---|
| 4.1 | Matrix operations | Calculate and exploit order |
| 4.2 | Determinants and singularity | Find parameters and prove invertibility |
| 4.3 | Inverse matrices | Calculate and verify an inverse |
| 4.4 | Matrix algebra and equations | Isolate matrices and use Hence |
| 4.5 | Rotations and reflections | Construct and describe transformations |
| 4.6 | Enlargements, stretches and shears | Describe displacement and scale area |
| 4.7 | Combined and inverse transformations | Compose, reconstruct and undo |
| 4.8 | Invariant points | Find fixed sets and conditions |
| 4.9 | Invariant lines | Find directions and establish invariance |
| 4.10 | Mixed examination problems | Choose and link methods |

::: {.keybox title="Before you begin"}
You should be able to solve simultaneous linear equations, factorise quadratics, use exact trigonometric values and work with coordinates. This chapter uses column vectors and exact fractions. The symbols $I$ and $O$ denote the identity and zero matrices of the appropriate orders.
:::

### How to use these notes

Try Stop and Think before looking at the solutions. Work through examples with a pen, then attempt Your Turn and practice. For a 40-minute class, select examples and questions; the full lesson module also supports independent study. In transformation diagrams, dashed grey is the object and blue is its image; orange is used for displacement or special lines. Coordinates and equations, not drawing scale, determine exact answers.

### Scope and references

These explanations, examples and practice questions are independently authored for Maths4U. The supplied coursebook, *Further Pure Mathematics 1*, Chapter 4, pp. 58–92, informed progression and terminology. The [Cambridge 9231 syllabus (2026–2027)](https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf), section 1.4, p. 17, limits matrix calculations to at most three rows and columns and geometric transformations to the plane. The [2027 specimen Paper 1 mark scheme](https://www.cambridgeinternational.org/Images/766384-2027-specimen-mark-scheme-paper-01.pdf), Q5, informs the emphasis on algebraic justification, invariant lines, area and inverses. The two inverse methods are a teaching choice: both are valid. No 3D transformations, volume scale factors, eigenvalues, eigenvectors or matrices of order 4 are included. The matrix rules in this chapter are not provided as a matrix-formula section in MF19; learn them and practise deriving them. Suggested practice marks are not official Cambridge allocations.

---

## Lesson 4.1: Matrix operations

**Learning goals.** Work with compatible dimensions, calculate complete matrix expressions, reason about order and exploit repeating powers.

### 1. Read the order before doing any arithmetic

A matrix is an array of elements in rows and columns. A matrix with $r$ rows and $s$ columns has order $r\times s$. A column vector is a matrix with one column. An entry $a_{ij}$ means row $i$, column $j$.

To add or subtract, the two matrices must have the same order. To multiply by a scalar, multiply every entry. For a product, the inner dimensions must match:

$$\underbrace{(r\times s)}_{A}\underbrace{(s\times t)}_{B}\longrightarrow\underbrace{(r\times t)}_{AB}.$$

The product is not formed by multiplying corresponding entries. Take a row of the left matrix and a column of the right matrix, multiply matching entries, then add.


![The highlighted row and column give the highlighted entry.](diagrams/row_column.svg)

### Worked Example 4.1.1: Multiply rectangular matrices

Let $A=\begin{pmatrix}2 & -1 & 3\\1 & 4 & 0\end{pmatrix}$ and $B=\begin{pmatrix}1 & 2\\3 & -1\\2 & 5\end{pmatrix}$. Calculate $AB$ and $BA$. Both are defined, but their orders are different.

$$AB=\begin{pmatrix}2 & -1 & 3\\1 & 4 & 0\end{pmatrix}\begin{pmatrix}1 & 2\\3 & -1\\2 & 5\end{pmatrix}=\begin{pmatrix}5 & 20\\13 & -2\end{pmatrix}$$

For example, the top right entry is $2(2)+(-1)(-1)+3(5)=20$. Reversing the order gives a $3\times3$ product.

$$BA=\begin{pmatrix}4 & 7 & 3\\5 & -7 & 9\\9 & 18 & 6\end{pmatrix}$$

The matrices cannot be equal because their orders differ. This is a particularly clear example of why matrix multiplication is not commutative.

### 2. Special matrices and algebra

The zero matrix $O$ contains only zeros. The identity matrix $I$ is square, with 1 on its main diagonal and 0 elsewhere. For compatible orders, multiplying by the identity leaves a matrix unchanged. A square matrix can be raised to an integer power by repeated multiplication; $A^2=AA$, not the squares of the individual elements.

$$A(B+C)=AB+AC,\qquad (AB)C=A(BC).$$

Associativity lets us regroup products, but not change their order. For a square matrix, $A^mA^n=A^{m+n}$ for non-negative integers $m,n$ (and for integer powers when $A$ is non-singular). In particular $A^0=I$.
### Worked Example 4.1.2: Use powers in a matrix expression

Let $A=\begin{pmatrix}1 & 2\\-1 & 3\end{pmatrix}$ and $B=\begin{pmatrix}2 & 0\\1 & -2\end{pmatrix}$. Find $A^2-2B+3I$.

$$A^2=\begin{pmatrix}-1 & 8\\-4 & 7\end{pmatrix},\qquad -2B=\begin{pmatrix}-4 & 0\\-2 & 4\end{pmatrix}$$



$$A^2-2B+3I=\begin{pmatrix}-2 & 8\\-6 & 14\end{pmatrix}$$

Add the identity contribution only to the diagonal entries. Write a complete matrix, not a list of four unrelated numbers.

### Worked Example 4.1.3: Use a repeating power to avoid long calculations

Let $A=\begin{pmatrix}0 & -1\\1 & -1\end{pmatrix}$. Show that $A^3=I$. Hence find $A^{20}$.

$$A^2=\begin{pmatrix}-1 & 1\\-1 & 0\end{pmatrix},\qquad A^3=\begin{pmatrix}1 & 0\\0 & 1\end{pmatrix}=I$$

Since $20=6(3)+2$, use the earlier result:

$$A^{20}=(A^3)^6A^2=\begin{pmatrix}-1 & 1\\-1 & 0\end{pmatrix}$$

No repeated multiplication beyond $A^3$ is needed.



::: {.tipbox title="Common mistake"}
$AB$ and $BA$ may differ, even when both exist. Also, $AB=O$ does not imply that $A=O$ or $B=O$. Matrices obey different cancellation rules from ordinary numbers.
:::



::: {.keybox title="Stop and Think"}
A is $2\times3$ and B is $3\times1$. Which products $AB$ and $BA$ exist, and what is the resulting order?
:::



### Your Turn

**YT 4.1.1.** Let $A=\begin{pmatrix}2 & 1\\-1 & 2\end{pmatrix}$ and $B=\begin{pmatrix}3 & -2\\0 & 1\end{pmatrix}$. Find $A^2+AB-B$.

**YT 4.1.2.** Let $A=\begin{pmatrix}1 & k\\0 & 1\end{pmatrix}$ and $B=\begin{pmatrix}1 & 0\\2 & 1\end{pmatrix}$. Determine $k$ such that $AB=BA$.

---

### Lesson 4.1 — Independent practice

Show your working. Give exact answers unless the question states otherwise.

**4.1.1.** Let $A=\begin{pmatrix}2 & 3 & -1\\0 & 1 & 4\end{pmatrix}$ and $B=\begin{pmatrix}1 & -2\\3 & 0\\-1 & 2\end{pmatrix}$. Find $AB$ and $BA$. State their orders.

**4.1.2.** Let $A=\begin{pmatrix}1 & 2\\3 & 4\end{pmatrix}$ and $B=\begin{pmatrix}2 & -1\\1 & 0\end{pmatrix}$. Evaluate $2A-B^2$ and $A(B-I)$.

**4.1.3.** Let $A=\begin{pmatrix}1 & 2\\0 & 1\end{pmatrix}$ and $B=\begin{pmatrix}p & q\\0 & 3\end{pmatrix}$. Given $AB=BA$, find $p$ and state any restriction on $q$.

**4.1.4.** Let $A=\begin{pmatrix}1 & -2\\0 & 1\end{pmatrix}$. Calculate $A^2$ and $A^3$. By recognising a pattern, suggest a formula for $A^n$ for positive integers $n$. You need not prove it.

**4.1.5.** Let $A=\begin{pmatrix}2 & 4\\1 & 2\end{pmatrix}$. Give an example of a non-zero $2\times2$ matrix $B$ for which $AB=O$. Explain why your example works.

**4.1.6.** Let $A=\begin{pmatrix}0 & 1\\-1 & 0\end{pmatrix}$. Show that $A^2=-I$. Hence simplify $A^{37}+A^{38}$.

---

## Lesson 4.2: Determinants and singularity

**Learning goals.** Compute determinants efficiently, find singular parameters, track row operations and prove non-singularity.

### 1. Determinants and invertibility

A determinant is a number associated with a square matrix. For a $2\times2$ matrix,

$$\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc.$$

A square matrix is **singular** if its determinant is zero: it has no inverse. Otherwise it is **non-singular**. This equivalence is essential in questions involving an unknown parameter.

### 2. Expand a determinant of order three

The minor $M_{ij}$ is the determinant of the $2\times2$ matrix obtained by deleting row $i$ and column $j$. The corresponding cofactor is $C_{ij}=(-1)^{i+j}M_{ij}$.

$$\text{Cofactor signs:}\quad\begin{pmatrix}+&-&+\\-&+&-\\+&-&+\end{pmatrix}.$$

For a $3\times3$ matrix $A$, expand along any row or column using its entries and corresponding cofactors. Choose a row or column containing zeros to reduce the work.
### Worked Example 4.2.1: Choose an efficient expansion

Let $A=\begin{pmatrix}2 & 0 & 3\\1 & -2 & 4\\0 & 5 & 1\end{pmatrix}$. Find $\det A$.

$$\begin{aligned}\det A&=2\begin{vmatrix}-2&4\\5&1\end{vmatrix}+3\begin{vmatrix}1&-2\\0&5\end{vmatrix}\\&=2(-22)+3(5)=-29.\end{aligned}$$

The middle entry in the first row is zero, so no minor is needed for it. The last cofactor has a positive sign.

### Worked Example 4.2.2: Find every singular parameter

Let $A=\begin{pmatrix}k & 2 & 1\\1 & k & 0\\2 & 0 & 1\end{pmatrix}$. Determine all real values of $k$ for which $A$ is singular.

$$\det A=k(k)-2(1)-2k=k^2-2k-2$$

Set the determinant equal to zero, then solve the quadratic:

$$(k-1)^2=3\quad\Rightarrow\quad\boxed{k=1\pm\sqrt3}.$$

Both values make the determinant zero. Do not discard a negative value unless the question imposes a restriction.

### 3. Row operations and determinant identities

| Row operation | Effect on determinant |
|---|---|
| $R_i\leftrightarrow R_j$ | Changes the sign |
| $R_i\leftarrow kR_i$ | Multiplies by $k$ |
| $R_i\leftarrow R_i+kR_j$, $i\ne j$ | No change |

A triangular matrix has determinant equal to the product of the diagonal entries. If using row reduction, track every row swap and scaling. Column operations have analogous effects on determinants. For square matrices of the same order,

$$\det(AB)=\det A\det B,\qquad \det(kA)=k^n\det A$$

for an $n\times n$ matrix. In particular, the scalar factor is squared for a $2\times2$ matrix and cubed for a $3\times3$ matrix. This is not the same as multiplying one row by $k$.
### Worked Example 4.2.3: Use row operations to find a determinant

Let $A=\begin{pmatrix}1 & 2 & 1\\2 & 5 & 4\\3 & 5 & 2\end{pmatrix}$. Evaluate $\det A$ using row operations.

$$\begin{pmatrix}1 & 2 & 1\\2 & 5 & 4\\3 & 5 & 2\end{pmatrix}\xrightarrow{\substack{R_2\leftarrow R_2-2R_1\\R_3\leftarrow R_3-3R_1}}\begin{pmatrix}1 & 2 & 1\\0 & 1 & 2\\0 & -1 & -1\end{pmatrix}$$



$$\begin{pmatrix}1 & 2 & 1\\0 & 1 & 2\\0 & -1 & -1\end{pmatrix}\xrightarrow{R_3\leftarrow R_3+R_2}\begin{pmatrix}1 & 2 & 1\\0 & 1 & 2\\0 & 0 & 1\end{pmatrix}$$

All operations add a multiple of another row, so the determinant is unchanged.

$$\det A=1\cdot1\cdot1=1.$$



::: {.keybox title="Exam tip"}
If asked to show a matrix is non-singular for all real parameters, prove its determinant is never zero (for example by completing the square or using a negative discriminant). If asked to show singularity, a zero determinant or a demonstrable row dependence is enough.
:::



::: {.keybox title="Stop and Think"}
A $3\times3$ matrix has determinant $-3$. If every entry is doubled, is the new determinant $-6$, $-12$ or $-24$?
:::



### Your Turn

**YT 4.2.1.** Let $A=\begin{pmatrix}3 & 1 & 0\\2 & -1 & 4\\1 & 0 & 2\end{pmatrix}$. Find $\det A$ by expanding along a column containing a zero.

**YT 4.2.2.** Let $A=\begin{pmatrix}p & -2\\2 & p\end{pmatrix}$. Show that $B$ is non-singular for every real $p$.

---

### Lesson 4.2 — Independent practice

Show your working. Give exact answers unless the question states otherwise.

**4.2.1.** Let $A=\begin{pmatrix}2 & 1\\k & 3 - k\end{pmatrix}$. Find the value of $k$ for which $A$ has no inverse.

**4.2.2.** Let $A=\begin{pmatrix}1 & 0 & 2\\3 & -1 & 4\\0 & 2 & 1\end{pmatrix}$. Obtain $\det B$, showing your expansion.

**4.2.3.** Let $A=\begin{pmatrix}k & 1 & 0\\2 & k & 1\\0 & 0 & 3\end{pmatrix}$. Determine all real $k$ for which $A$ is singular.

**4.2.4.** $A$ and $B$ are $3\times3$ matrices with $\det A=-2$ and $\det B=5$. Without finding any entries, calculate $\det(AB)$ and $\det(2A)$.

**4.2.5.** A $3\times3$ matrix $A$ is converted to an upper triangular matrix with diagonal entries $2,-3,5$, by swapping two rows once and then multiplying a row by 4. Any other operations add multiples of rows. Find $\det A$.

**4.2.6.** Let $A=\begin{pmatrix}1 & 2 & 3\\2 & 5 & 7\\3 & 7 & 10\end{pmatrix}$. Without expanding a determinant, explain why $A$ is singular.

---

## Lesson 4.3: Inverse matrices

**Learning goals.** Find inverses of order 2 and 3, distinguish minors, cofactors and adjugate, use augmented row operations, and verify results.

### 1. What does an inverse do?

For a non-singular square matrix $A$, the inverse is the unique matrix $A^{-1}$ such that

$$AA^{-1}=A^{-1}A=I.$$

It reverses the effect of multiplying by $A$. There is no operation called matrix division. For a $2\times2$ matrix, the following formula is particularly efficient:

$$A=\begin{pmatrix}a&b\\c&d\end{pmatrix},\qquad A^{-1}=\frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}.$$

Swap the diagonal entries, change the signs of the off-diagonal entries, and multiply the whole result by the reciprocal of the determinant. The formula is valid only if $ad-bc\ne0$.
### Worked Example 4.3.1: Find and verify an inverse

Let $A=\begin{pmatrix}3 & -2\\4 & 1\end{pmatrix}$. Find $A^{-1}$, then verify that it is the inverse.

$$\det A=3(1)-(-2)(4)=11$$



$$A^{-1}=\frac{1}{11}\begin{pmatrix}1 & 2\\-4 & 3\end{pmatrix}$$



$$AA^{-1}=\frac1{11}\begin{pmatrix}3 & -2\\4 & 1\end{pmatrix}\begin{pmatrix}1 & 2\\-4 & 3\end{pmatrix}=I$$

The product in either order is the identity; checking one order suffices for square matrices.

### 2. Minors, cofactors and the adjugate

The method for a $3\times3$ matrix is systematic. First evaluate the determinant. If it is non-zero, calculate the nine minors, apply the alternating cofactor signs, then transpose the cofactor matrix. Finally divide by the determinant.

$$M_{ij}=\det(\text{matrix after deleting row }i\text{ and column }j),\quad C_{ij}=(-1)^{i+j}M_{ij}.$$

The transpose $C^T$ interchanges rows and columns. The transpose of the cofactor matrix is the **adjugate** (also called the classical adjoint). For a square matrix $A$,

$$\operatorname{adj}A=C^T,\qquad A^{-1}=\frac1{\det A}\operatorname{adj}A\quad(\det A\ne0).$$

Why does this work? The diagonal entry of $AC^T$ is a cofactor expansion of $\det A$. Each off-diagonal entry is the same expansion with one row replaced by another row, giving two identical rows and determinant zero. Hence $AC^T=(\det A)I$. Dividing by $\det A$ proves the inverse formula.
### Worked Example 4.3.2: Find a general inverse using cofactors

Let $A=\begin{pmatrix}1 & 2 & 0\\0 & 1 & 1\\2 & 0 & 1\end{pmatrix}$. Find the inverse of $A$ using minors and cofactors.

**Step 1.** Evaluate the determinant by the first row.

$$\det A=1\begin{vmatrix}1&1\\0&1\end{vmatrix}-2\begin{vmatrix}0&1\\2&1\end{vmatrix}=1+4=5.$$

**Step 2.** Find the minors. Each calculation is a $2\times2$ determinant. The three highlighted examples below show exactly which entries are retained.


![Cross out the selected row and column; the blue entries form the minor determinant.](diagrams/minors.svg)


$$\begin{aligned}
M_{11}&=1(1)-1(0)=1,& M_{12}&=0(1)-1(2)=-2,& M_{13}&=0(0)-1(2)=-2,\\
M_{21}&=2(1)-0(0)=2,& M_{22}&=1(1)-0(2)=1,& M_{23}&=1(0)-2(2)=-4,\\
M_{31}&=2(1)-0(1)=2,& M_{32}&=1(1)-0(0)=1,& M_{33}&=1(1)-2(0)=1.
\end{aligned}$$

Complete all nine minors (no cofactor signs yet):


$$M=\begin{pmatrix}1 & -2 & -2\\2 & 1 & -4\\2 & 1 & 1\end{pmatrix}$$

**Step 3.** Apply the checkerboard signs to the minors.

$$\begin{pmatrix}+&-&+\\-&+&-\\+&-&+\end{pmatrix}\quad\Longrightarrow\quad C=\begin{pmatrix}1 & 2 & -2\\-2 & 1 & 4\\2 & -1 & 1\end{pmatrix}$$

**Step 4.** Transpose the cofactor matrix. For instance, the entry $C_{12}=2$ becomes entry $(2,1)$ of the adjugate.

$$\operatorname{adj}A=C^T=\begin{pmatrix}1 & -2 & 2\\2 & 1 & -1\\-2 & 4 & 1\end{pmatrix}$$

**Step 5.** Multiply every entry of the adjugate by $\frac15$.

$$\boxed{A^{-1}=\frac{1}{5}\begin{pmatrix}1 & -2 & 2\\2 & 1 & -1\\-2 & 4 & 1\end{pmatrix}}$$



$$A\operatorname{adj}A=\begin{pmatrix}5 & 0 & 0\\0 & 5 & 0\\0 & 0 & 5\end{pmatrix}=5I$$

After multiplication by $\frac15$, the last result is $AA^{-1}=I$.



::: {.tipbox title="Common mistake"}
A matrix of minors is not a cofactor matrix. A cofactor matrix is not yet the adjugate. Do not omit the transpose; for a non-symmetric matrix this usually produces an incorrect inverse.
:::

### 3. Alternative method: elementary row operations

Write the augmented matrix $(A\mid I)$. Perform each row operation on **both** halves. Aim to turn the left-hand side into $I$; the right-hand side then becomes $A^{-1}$.

The permitted operations are exchanging rows, multiplying a row by a non-zero scalar, and adding a multiple of one row to another. These operations are reversible. A zero pivot may be resolved by swapping rows; if reduction produces a zero row on the left, $A$ is singular and has no inverse.

Use one or more row operations at a time, but write enough intermediate matrices that another person can follow the calculation.
### Worked Example 4.3.3: Obtain the same inverse by row reduction

Let $A=\begin{pmatrix}1 & 2 & 0\\0 & 1 & 1\\2 & 0 & 1\end{pmatrix}$. Find $A^{-1}$ by elementary row operations and compare with Example 4.3.2.

$$\left(\begin{array}{ccc|ccc}1&2&0&1&0&0\\0&1&1&0&1&0\\2&0&1&0&0&1\end{array}\right)$$



$$\xrightarrow{R_3\leftarrow R_3-2R_1}\left(\begin{array}{ccc|ccc}1&2&0&1&0&0\\0&1&1&0&1&0\\0&-4&1&-2&0&1\end{array}\right)$$



$$\xrightarrow{R_3\leftarrow R_3+4R_2}\left(\begin{array}{ccc|ccc}1&2&0&1&0&0\\0&1&1&0&1&0\\0&0&5&-2&4&1\end{array}\right)$$



$$\xrightarrow{R_1\leftarrow R_1-2R_2}\left(\begin{array}{ccc|ccc}1&0&-2&1&-2&0\\0&1&1&0&1&0\\0&0&5&-2&4&1\end{array}\right)$$



$$\xrightarrow{R_3\leftarrow\frac15 R_3}\left(\begin{array}{ccc|ccc}1&0&-2&1&-2&0\\0&1&1&0&1&0\\0&0&1&- \frac{2}{5}&\frac{4}{5}&\frac{1}{5}\end{array}\right)$$



$$\xrightarrow{\substack{R_1\leftarrow R_1+2R_3\\R_2\leftarrow R_2-R_3}}\left(\begin{array}{ccc|ccc}1&0&0&\frac{1}{5}&- \frac{2}{5}&\frac{2}{5}\\0&1&0&\frac{2}{5}&\frac{1}{5}&- \frac{1}{5}\\0&0&1&- \frac{2}{5}&\frac{4}{5}&\frac{1}{5}\end{array}\right)$$

The left side is now the identity. The right side is the required inverse:

$$A^{-1}=\frac{1}{5}\begin{pmatrix}1 & -2 & 2\\2 & 1 & -1\\-2 & 4 & 1\end{pmatrix}$$

This agrees with the cofactor method. Choose the shorter method for a particular matrix, unless the question specifies one.



::: {.keybox title="Choosing a method"}
For order 2, use the standard formula. For order 3, cofactors are often efficient if there are zeros; row reduction is equally valid and can be particularly convenient for triangular matrices. If a previous result gives a product equal to a non-zero multiple of $I$, use that identity instead of recalculating. The syllabus does not require one specific inverse method.
:::



::: {.keybox title="Stop and Think"}
A cofactor matrix $C$ has been found for a non-singular matrix $A$. Is $A^{-1}=\frac{C}{\det A}$ always true?
:::



### Your Turn

**YT 4.3.1.** Let $A=\begin{pmatrix}4 & 1\\2 & 3\end{pmatrix}$. Obtain the inverse and check your answer.

**YT 4.3.2.** Let $A=\begin{pmatrix}2 & 1 & 0\\1 & 0 & 1\\0 & 2 & 1\end{pmatrix}$. Find its inverse by cofactors. Show the minor matrix and the transpose step.

---

### Lesson 4.3 — Independent practice

Show your working. Give exact answers unless the question states otherwise.

**4.3.1.** Let $A=\begin{pmatrix}2 & 5\\-1 & 3\end{pmatrix}$. Find the inverse, expressing it as a scalar times an integer matrix.

**4.3.2.** Let $A=\begin{pmatrix}2 & 0 & 1\\0 & 1 & 2\\1 & 0 & 1\end{pmatrix}$. Calculate the matrix of minors, then use it to obtain $B^{-1}$.

**4.3.3.** Let $A=\begin{pmatrix}0 & 1 & 1\\1 & 1 & 0\\2 & 1 & 1\end{pmatrix}$. Use elementary row operations to find the inverse. Start with an appropriate row swap.

**4.3.4.** Let $A=\begin{pmatrix}1 & k\\2 & 3\end{pmatrix}$. Find $A^{-1}$ in terms of $k$, stating the excluded value.

**4.3.5.** Let $A=\begin{pmatrix}1 & 2 & 3\\2 & 4 & 6\\0 & 1 & 2\end{pmatrix}$. Explain why the procedure $(A\mid I)\to(I\mid A^{-1})$ cannot be completed.

**4.3.6.** Let $A=\begin{pmatrix}2 & 1\\1 & 1\end{pmatrix}$. A student claims that $A^{-1}=\begin{pmatrix}1 & -1\\-1 & 2\end{pmatrix}$. Verify or refute the claim without recalculating the inverse formula.

---

## Lesson 4.4: Matrix algebra and equations

**Learning goals.** Solve left, right and two-sided equations, reverse inverse-product order, and use matrix identities to deduce inverses.

### 1. Solve a matrix equation by undoing multiplication

Matrix multiplication is generally non-commutative. To undo a matrix multiplying $X$ on the left, pre-multiply both sides by its inverse. To undo a matrix multiplying on the right, post-multiply both sides by its inverse.

| Equation | Correct result (assuming inverses exist) |
|---|---|
| $AX=B$ | $X=A^{-1}B$ |
| $XA=B$ | $X=BA^{-1}$ |
| $AXB=C$ | $X=A^{-1}CB^{-1}$ |

Show the side on which you multiply. Associativity then removes the adjacent inverse pair. Never treat $A^{-1}$ as an ordinary denominator.
### Worked Example 4.4.1: Isolate an unknown matrix between two factors

Let $A=\begin{pmatrix}2 & 1\\1 & 1\end{pmatrix}$ and $B=\begin{pmatrix}1 & 2\\0 & 1\end{pmatrix}$. Given $C=\begin{pmatrix}3 & 2\\1 & 4\end{pmatrix}$ and $AXB=C$, find $X$.

$$A^{-1}(AXB)B^{-1}=A^{-1}CB^{-1}$$



$$X=\begin{pmatrix}1 & -1\\-1 & 2\end{pmatrix}\begin{pmatrix}3 & 2\\1 & 4\end{pmatrix}\begin{pmatrix}1 & -2\\0 & 1\end{pmatrix}=\begin{pmatrix}2 & -6\\-1 & 8\end{pmatrix}$$

Check by substitution: $AXB=C$.

### 2. Reverse the order when taking an inverse

If $A$ and $B$ are non-singular square matrices of the same order, then

$$(AB)^{-1}=B^{-1}A^{-1}.$$

To justify this, multiply $AB$ by the proposed inverse:

$$AB(B^{-1}A^{-1})=AIA^{-1}=I.$$

Similarly $(ABC)^{-1}=C^{-1}B^{-1}A^{-1}$. The last operation applied is the first one undone. This will also be the key to inverse geometrical transformations.
### Worked Example 4.4.2: Use the inverse of a product

Let $A=\begin{pmatrix}2 & 1\\0 & 1\end{pmatrix}$ and $B=\begin{pmatrix}1 & 0\\3 & 1\end{pmatrix}$. Let $C=\begin{pmatrix}0 & -1\\1 & 0\end{pmatrix}$. Find $D$ such that $ABCD=I$.

$$D=(ABC)^{-1}=C^{-1}B^{-1}A^{-1}$$



$$ABC=\begin{pmatrix}1 & -5\\1 & -3\end{pmatrix}$$



$$D=\frac{1}{2}\begin{pmatrix}-3 & 5\\-1 & 1\end{pmatrix}$$

Here finding a single product and inverting it is efficient. If the three individual inverses were given, the reversed product would be quicker. The two methods agree.

### Worked Example 4.4.3: Use a previous identity to deduce an inverse

Let $A=\begin{pmatrix}2 & 1\\3 & 1\end{pmatrix}$. (a) Show that $A^2-3A=I$. (b) Hence find $A^{-1}$ without using the usual inverse formula.

$$A^2=\begin{pmatrix}7 & 3\\9 & 4\end{pmatrix}$$



$$A^2-3A=\begin{pmatrix}1 & 0\\0 & 1\end{pmatrix}=I$$

Factor the left-hand side in part (a): $A(A-3I)=I$. Thus $A-3I$ must be the inverse.

$$A^{-1}=A-3I=\begin{pmatrix}-1 & 1\\3 & -2\end{pmatrix}$$

The word Hence signals that the identity is the intended starting point, not a new determinant calculation.



::: {.keybox title="Exam tip"}
Look for an expression such as $A^2+pA=qI$ with $q\ne0$. Rearrange it into $A\left(\frac1q(A+pI)\right)=I$, and read off the inverse. Do not use the identity if $q=0$.
:::



::: {.keybox title="Stop and Think"}
If $AX=B$, a student writes $X=BA^{-1}$. What is wrong?
:::



### Your Turn

**YT 4.4.1.** Let $A=\begin{pmatrix}2 & 1\\1 & 2\end{pmatrix}$ and $B=\begin{pmatrix}3 & 1\\0 & 2\end{pmatrix}$. Solve $XA=B$.

**YT 4.4.2.** An invertible matrix $P$ satisfies $P^2+2P=5I$. Express $P^{-1}$ in terms of $P$ and $I$.

---

### Lesson 4.4 — Independent practice

Show your working. Give exact answers unless the question states otherwise.

**4.4.1.** Let $A=\begin{pmatrix}1 & 2\\1 & 3\end{pmatrix}$ and $B=\begin{pmatrix}2 & 0\\1 & 1\end{pmatrix}$. Find $X$ such that $AX=A+B$.

**4.4.2.** Let $A=\begin{pmatrix}3 & 2\\1 & 1\end{pmatrix}$ and $B=\begin{pmatrix}2 & 1\\0 & 2\end{pmatrix}$. Determine $C$ such that $ACB=I$.

**4.4.3.** Let $A=\begin{pmatrix}1 & 1 & 0\\0 & 2 & 1\\0 & 0 & 1\end{pmatrix}$ and $B=\begin{pmatrix}1 & 0 & 2\\0 & 1 & 0\\0 & 0 & 1\end{pmatrix}$. Given $C=\begin{pmatrix}1 & 2 & 0\\2 & 0 & 1\\1 & 1 & 1\end{pmatrix}$, find $X$ such that $AXB=C$.

**4.4.4.** Let $A=\begin{pmatrix}1 & 2\\2 & 1\end{pmatrix}$. Show that $A^2-2A=3I$, and hence find the inverse.

**4.4.5.** $P,Q,R$ are invertible matrices of order 3. Simplify $(PQ)^{-1}P$ and solve $PXR=Q$ for $X$, in terms of the given matrices.

**4.4.6.** Let $A=\begin{pmatrix}1 & 2\\2 & 4\end{pmatrix}$. Explain why there is no matrix $X$ for which $AX=I$.

---

## Lesson 4.5: Rotations and reflections

**Learning goals.** Construct matrices from unit-vector images, transform polygons and give complete geometrical descriptions of rotations and reflections.

### 1. A matrix moves every point by the same rule

For a point $P(x,y)$ and its image $P'(X,Y)$ under the matrix $A$,

$$\begin{pmatrix}X\\Y\end{pmatrix}=\begin{pmatrix}a&b\\c&d\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}ax+by\\cx+dy\end{pmatrix}.$$

Use column vectors. The origin always stays at the origin, so a translation by a non-zero vector is not represented by a $2\times2$ matrix. If $e_1=(1,0)$ and $e_2=(0,1)$, their images are precisely the columns of $A$:

$$Ae_1=\begin{pmatrix}a\\c\end{pmatrix},\quad Ae_2=\begin{pmatrix}b\\d\end{pmatrix}.$$

This is a construction method: work out the images of the two unit vectors and place them in columns, in that order. To transform a polygon, multiply the matrix of its vertices (one column per vertex) on the left by the transformation matrix.

### 2. Rotations about the origin

Positive angles are anticlockwise. Under rotation through $\theta$, the point $(1,0)$ goes to $(\cos\theta,\sin\theta)$, and $(0,1)$ goes to $(-\sin\theta,\cos\theta)$, because the two vectors remain perpendicular and their lengths remain 1.

$$R(\theta)=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}.$$

For clockwise rotation use a negative angle. Rotation preserves lengths, angles and area. Its inverse is $R(-\theta)$ and its determinant is 1.


![Compare the two quarter-turns and the half-turn. All use the origin as centre.](diagrams/rotation_basics.svg)

### Worked Example 4.5.1: Construct a rotation and apply it

The triangle has vertices $P(1,0),Q(2,0),R(1,1)$. Find the matrix of the rotation about the origin through $60^\circ$ anticlockwise and the coordinates of the image vertices.

$$R(60^\circ)=\begin{pmatrix}\frac{1}{2} & - \frac{\sqrt{3}}{2}\\\frac{\sqrt{3}}{2} & \frac{1}{2}\end{pmatrix}$$



$$\begin{pmatrix}\frac{1}{2} & - \frac{\sqrt{3}}{2}\\\frac{\sqrt{3}}{2} & \frac{1}{2}\end{pmatrix}\begin{pmatrix}1 & 2 & 1\\0 & 0 & 1\end{pmatrix}=\begin{pmatrix}\frac{1}{2} & 1 & \frac{1}{2} - \frac{\sqrt{3}}{2}\\\frac{\sqrt{3}}{2} & \sqrt{3} & \frac{1}{2} + \frac{\sqrt{3}}{2}\end{pmatrix}$$

The image vertices, in the same order, are $(\frac{1}{2},\frac{\sqrt{3}}{2})$, $(1,\sqrt{3})$, $(\frac{1}{2} - \frac{\sqrt{3}}{2},\frac{1}{2} + \frac{\sqrt{3}}{2})$.

![Lengths and angles are unchanged; the exact coordinates come from the calculation.](diagrams/rotation_60.svg)

### 3. Reflections in lines through the origin

A reflection reverses orientation but preserves lengths and area. Points on the mirror line remain fixed. Find the images of $(1,0)$ and $(0,1)$ to reconstruct any standard reflection matrix.

| Mirror line | Matrix |
|---|---|
| $y=0$ (the $x$-axis) | $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$ |
| $x=0$ (the $y$-axis) | $\begin{pmatrix}-1&0\\0&1\end{pmatrix}$ |
| $y=x$ | $\begin{pmatrix}0&1\\1&0\end{pmatrix}$ |
| $y=-x$ | $\begin{pmatrix}0&-1\\-1&0\end{pmatrix}$ |

A reflection is its own inverse, because applying it twice restores the original point. Its determinant is $-1$. A general reflection in a line through $O$ at angle $\phi$ to the positive $x$-axis can be constructed by reflecting the unit vectors: their image angles are $2\phi$ and $2\phi-90^\circ$.

$$F(\phi)=\begin{pmatrix}\cos2\phi&\sin2\phi\\\sin2\phi&-\cos2\phi\end{pmatrix}.$$

The angle in this formula is twice the angle of the mirror line, not the angle of rotation.


![The orange mirror lines are fixed point by point.](diagrams/reflection_axes.svg)

### Worked Example 4.5.2: Recognise a reflection from its entries

Let $A=\begin{pmatrix}\frac{1}{2} & \frac{\sqrt{3}}{2}\\\frac{\sqrt{3}}{2} & - \frac{1}{2}\end{pmatrix}$. Describe fully the geometrical transformation. The images of the unit vectors have length 1, are perpendicular and the determinant is $-1$. The matrix matches a reflection with $\cos2\phi=\frac12$ and $\sin2\phi=\frac{\sqrt3}{2}$.

$$2\phi=60^\circ\quad\Rightarrow\quad\phi=30^\circ.$$

The mirror line has gradient $\tan30^\circ=\frac{\sqrt3}{3}$. The full description is reflection in the line $y=\frac{\sqrt3}{3}x$.

![The mirror bisects the angle between a point and its reflected image.](diagrams/reflection30.svg)

### Worked Example 4.5.3: Describe a rotation, rather than merely calculate

Let $A=\begin{pmatrix}- \frac{\sqrt{2}}{2} & \frac{\sqrt{2}}{2}\\- \frac{\sqrt{2}}{2} & - \frac{\sqrt{2}}{2}\end{pmatrix}$. Describe fully the single transformation represented by $A$ and state the matrix of its inverse. The matrix has the rotation form, with $\cos\theta=-\frac{\sqrt2}{2}$ and $\sin\theta=-\frac{\sqrt2}{2}$. Hence it represents a rotation about the origin through $135^\circ$ clockwise (or $225^\circ$ anticlockwise).

$$A^{-1}=R(135^\circ)=\begin{pmatrix}- \frac{\sqrt{2}}{2} & - \frac{\sqrt{2}}{2}\\\frac{\sqrt{2}}{2} & - \frac{\sqrt{2}}{2}\end{pmatrix}$$



![The inverse reverses the signed angle.](diagrams/rotation_inverse.svg)



::: {.keybox title="Exam tip"}
For a full geometrical description, state the centre, angle and direction of a rotation; state the equation of the mirror line for a reflection. The determinant alone does not prove that a general matrix is a rotation or reflection. Check the actual form or the unit-vector images.
:::



::: {.keybox title="Stop and Think"}
A matrix has determinant $-1$. Must it be a reflection?
:::



### Your Turn

**YT 4.5.1.** Find the matrix of the rotation about $O$ through $120^\circ$ clockwise. Find the image of $(2,0)$.

**YT 4.5.2.** The matrix $A=\begin{pmatrix}0 & -1\\-1 & 0\end{pmatrix}$ represents a transformation. Describe it fully, and give the image of $(3,-1)$.

---

### Lesson 4.5 — Independent practice

Show your working. Give exact answers unless the question states otherwise.

**4.5.1.** Write down the rotation matrix for $30^\circ$ anticlockwise about $O$. Find the images of $(0,1),(2,0)$ and $(1,2)$.

**4.5.2.** A rotation about the origin maps $(1,0)$ to $\left(-\frac12,\frac{\sqrt3}{2}\right)$. Find its angle, direction and matrix.

**4.5.3.** Describe fully the matrix $\begin{pmatrix}0 & 1\\1 & 0\end{pmatrix}$. Give the coordinates of the image of the triangle with vertices $(1,1),(3,1),(1,2)$.

**4.5.4.** Obtain the reflection matrix in the line $y=-x$. Verify by multiplication that applying it twice leaves every point unchanged.

**4.5.5.** The matrix $A=\begin{pmatrix}- \frac{\sqrt{3}}{2} & - \frac{1}{2}\\\frac{1}{2} & - \frac{\sqrt{3}}{2}\end{pmatrix}$ represents a rotation. Describe it fully and find $A^{-1}$.

**4.5.6.** For $0^\circ\le\theta<360^\circ$, a rotation $R(\theta)$ about $O$ satisfies $R(\theta)^2=I$. Determine all possible angles.

---

## Lesson 4.6: Enlargements, stretches and shears

**Learning goals.** Construct and recognise scaling and shear matrices, interpret signed displacements and use absolute determinants to calculate areas or unknown parameters.

### 1. Enlargement and stretch

An enlargement with centre $O$ and scale factor $k$ maps $(x,y)$ to $(kx,ky)$. Its matrix is $kI$. A negative scale factor includes a half-turn; the distance from the origin is multiplied by $|k|$. A stretch changes distances in one coordinate direction only.

| Transformation | Matrix | Coordinate rule |
|---|---|---|
| Enlargement, centre $O$, factor $k$ | $\begin{pmatrix}k&0\\0&k\end{pmatrix}$ | $(kx,ky)$ |
| Stretch parallel to $x$-axis, factor $a$ | $\begin{pmatrix}a&0\\0&1\end{pmatrix}$ | $(ax,y)$ |
| Stretch parallel to $y$-axis, factor $b$ | $\begin{pmatrix}1&0\\0&b\end{pmatrix}$ | $(x,by)$ |

For a stretch with positive factor other than 1, the perpendicular axis is fixed pointwise. For a negative diagonal entry, describe the corresponding reflection as well as the positive stretch. A zero scale in a direction collapses a shape and gives a singular matrix.


![The enlargement changes both coordinates; each stretch changes just one.](diagrams/scale_basics.svg)

### Worked Example 4.6.1: Describe a diagonal matrix and find its effect on area

Let $A=\begin{pmatrix}-2 & 0\\0 & 3\end{pmatrix}$. Describe a sequence of standard transformations with matrix $A$. A region has area $7\,\mathrm{cm}^2$. Find its image area. The rule is $X=-2x$, $Y=3y$. One sequence is reflection in the $y$-axis, stretch parallel to the $x$-axis with factor 2, then stretch parallel to the $y$-axis with factor 3. The order of these diagonal matrices does not affect their product.

$$\det A=(-2)(3)=-6,\quad \text{image area}=|-6|\times7=42\,\mathrm{cm}^2.$$



![A negative determinant reverses orientation, not the sign of area.](diagrams/diagonal_negative.svg)

### 2. Shear: slide parallel to a fixed line

A horizontal shear changes $x$ but leaves $y$ unchanged. The displacement in the $x$-direction is proportional to the signed distance from the $x$-axis. A vertical shear works analogously.

$$S_x(k)=\begin{pmatrix}1&k\\0&1\end{pmatrix},\quad (X,Y)=(x+ky,y).$$

$$S_y(k)=\begin{pmatrix}1&0\\k&1\end{pmatrix},\quad (X,Y)=(x,y+kx).$$

For non-zero $k$, the horizontal shear fixes each point of $y=0$; the vertical shear fixes each point of $x=0$. Notice that an entire horizontal line $y=c$ is invariant under a horizontal shear even though points may slide along it. The two shear matrices have determinant 1, so they preserve area.


![The signed shear factor determines the direction of displacement.](diagrams/shears.svg)

### Worked Example 4.6.2: Recognise a shear from the displacement

A transformation sends $(1,0)$ to itself and $(0,1)$ to $(-2,1)$. Find its matrix and describe the transformation fully. Find the image of the rectangle with vertices $(1,1),(3,1),(3,3),(1,3)$.

$$A=\begin{pmatrix}1 & -2\\0 & 1\end{pmatrix}$$

The coordinate rule is $X=x-2y$, $Y=y$. It is a shear parallel to the $x$-axis with the $x$-axis fixed pointwise and shear factor $-2$ (the point $(0,1)$ moves two units left).

$$\begin{pmatrix}1 & -2\\0 & 1\end{pmatrix}\begin{pmatrix}1 & 3 & 3 & 1\\1 & 1 & 3 & 3\end{pmatrix}=\begin{pmatrix}-1 & 1 & -3 & -5\\1 & 1 & 3 & 3\end{pmatrix}$$

The vertices of the image are $(-1,1)$, $(1,1)$, $(-3,3)$, $(-5,3)$.

![Higher points move farther left; horizontal lengths and area are preserved.](diagrams/shear_negative.svg)

### Worked Example 4.6.3: Recognise a shear whose fixed line is not an axis

Let $A=\begin{pmatrix}3 & 2\\-2 & -1\end{pmatrix}$. Describe the transformation by identifying a line of fixed points and the direction of displacement. The coordinate rule is $X=3x+2y$, $Y=-2x-y$. The displacement is

$$\begin{pmatrix}X-x\\Y-y\end{pmatrix}=2(x+y)\begin{pmatrix}1\\-1\end{pmatrix}$$

The displacement is zero on $y=-x$. Every displacement is parallel to that same line and proportional to the signed perpendicular distance from it. This is a shear parallel to $y=-x$, fixing that line pointwise. For example, $(1,0)$ moves to $(3,-2)$. The determinant is 1, consistent with preserved area.

![The displacement arrows are parallel to the orange fixed line.](diagrams/tilted_shear.svg)

### 3. Area scale factor and singular transformations

The unit square is mapped to a parallelogram with adjacent sides equal to the columns of $A$. Its area is the absolute determinant. The same area factor applies to any region under the matrix transformation:

$$\boxed{\text{Area of image}=|\det A|\times\text{area of object}.}$$

The determinant sign records orientation. A zero determinant means all images lie on a line or at the origin, so a region has image area zero. Conversely, a non-zero determinant ensures that the inverse transformation exists.

If an area ratio is specified, use an absolute value equation. Keep both signs unless another condition rules one out.
### Worked Example 4.6.4: Use area to recover an unknown parameter

Let $A=\begin{pmatrix}2 & k\\1 & 3\end{pmatrix}$. A triangle of area $4\,\mathrm{cm}^2$ is transformed to a triangle of area $20\,\mathrm{cm}^2$. Determine the possible values of $k$. The area factor is $\frac{20}{4}=5$. Since $\det A=6-k$, solve

$$|6-k|=5\quad\Rightarrow\quad 6-k=5\ \text{or}\ 6-k=-5.$$

Therefore $k=1$ or $k=11$. Both give a non-singular transformation; one preserves orientation and the other reverses it.



![Determinant magnitude controls area. The last image is a line segment.](diagrams/area_compare.svg)



::: {.tipbox title="Common mistake"}
Do not say the area scale factor is $\det A$ if it is negative. For an enlargement by factor $k$, the area factor is $k^2$, not $k$. For a shear, the area factor is 1, not the shear factor.
:::



::: {.keybox title="Stop and Think"}
An enlargement has scale factor $-3$. Does the image have negative area? What is its area factor?
:::



### Your Turn

**YT 4.6.1.** Describe fully the transformation $\begin{pmatrix}1 & 0\\3 & 1\end{pmatrix}$. Find the image of $(2,-1)$.

**YT 4.6.2.** A region of area $12\,\mathrm{cm}^2$ is mapped by $\begin{pmatrix}k & 2\\1 & 1\end{pmatrix}$ to a region of area $36\,\mathrm{cm}^2$. Find $k$.

---

### Lesson 4.6 — Independent practice

Show your working. Give exact answers unless the question states otherwise.

**4.6.1.** Find the matrix for a stretch parallel to the $x$-axis with factor 3. Sketch the image of the triangle $(1,0),(3,0),(1,2)$ and find its area.

**4.6.2.** Describe fully $\begin{pmatrix}-2 & 0\\0 & -2\end{pmatrix}$ as a single transformation. State the area scale factor.

**4.6.3.** A shear fixes every point on the $x$-axis and maps $(2,3)$ to $(8,3)$. Determine its matrix and the image of $(1,-2)$.

**4.6.4.** The matrix $\begin{pmatrix}k & 1\\2 & 4\end{pmatrix}$ has area scale factor 10. Find the possible values of $k$.

**4.6.5.** A triangle has vertices $(0,0),(4,0),(0,3)$. It is transformed by $\begin{pmatrix}2 & -1\\1 & 1\end{pmatrix}$. Calculate its original and image areas, then verify using the image vertices.

**4.6.6.** Show that $A=\begin{pmatrix}2 & 4\\1 & 2\end{pmatrix}$ sends every point to the line $y=\frac12x$. Explain what happens to the area of a region.

---

## Lesson 4.7: Combined and inverse transformations

**Learning goals.** Construct ordered products, reconstruct matrices from two independent images and recover original points and areas.

### 1. Composition: the first transformation is on the right

Suppose a point with column vector $v$ is transformed first by $A$, then by $B$. Its intermediate image is $Av$. The final image is $B(Av)=(BA)v$.

$$\boxed{\text{First }A\text{, then }B\quad\Longrightarrow\quad BA.}$$

For three transformations first $A$, then $B$, then $C$, the single matrix is $CBA$. Do not confuse the order of events with the written order of matrix multiplication.


![The two final images differ; the order of transformations matters.](diagrams/composition.svg)

### Worked Example 4.7.1: Build a composite from a verbal description

A transformation consists of a shear parallel to the $x$-axis with shear factor 1 followed by a rotation about the origin through $90^\circ$ anticlockwise. Obtain its matrix. Find the image of $(2,1)$.

$$A=\begin{pmatrix}1 & 1\\0 & 1\end{pmatrix},\quad B=\begin{pmatrix}0 & -1\\1 & 0\end{pmatrix}$$



$$BA=\begin{pmatrix}0 & -1\\1 & 0\end{pmatrix}\begin{pmatrix}1 & 1\\0 & 1\end{pmatrix}=\begin{pmatrix}0 & -1\\1 & 1\end{pmatrix}$$



$$\begin{pmatrix}0 & -1\\1 & 1\end{pmatrix}\begin{pmatrix}2\\1\end{pmatrix}=\begin{pmatrix}-1\\3\end{pmatrix}$$

The intermediate image is $(3,1)$; the final image is $(-1,3)$. Reversing the order instead gives $(1,2)$, illustrating non-commutativity.

### 2. Find a transformation from point-image information

If the given points are the unit vectors, the answer is simply the matrix whose columns are their images. Otherwise choose two independent position vectors and put them into the columns of a matrix $P$. Their images form a matrix $Q$. Since $TP=Q$,

$$T=QP^{-1}.$$

The two source vectors must not be scalar multiples of each other; equivalently, $\det P\ne0$. A third point can be used to check the result.
### Worked Example 4.7.2: Recover a transformation from two pairs of points

A matrix transformation maps $(1,1)$ to $(1,2)$ and $(2,-1)$ to $(5,1)$. Determine the matrix, and hence find the image of $(3,0)$.

$$TP=Q,\quad P=\begin{pmatrix}1 & 2\\1 & -1\end{pmatrix},\quad Q=\begin{pmatrix}1 & 5\\2 & 1\end{pmatrix}$$



$$T=QP^{-1}=\begin{pmatrix}1 & 5\\2 & 1\end{pmatrix}\frac{1}{3}\begin{pmatrix}1 & 2\\1 & -1\end{pmatrix}=\begin{pmatrix}2 & -1\\1 & 1\end{pmatrix}$$



$$T\begin{pmatrix}3\\0\end{pmatrix}=\begin{pmatrix}6\\3\end{pmatrix}$$



![Two independent vector images determine the transformation.](diagrams/recover_map.svg)

### 3. Undo a transformation and describe the inverse

For an invertible transformation $T$, a known image $w$ came from $v=T^{-1}w$. For a composite $BA$, its inverse is $A^{-1}B^{-1}$: undo $B$, then undo $A$. If the determinant is zero, there is no unique general inverse.
### Worked Example 4.7.3: Find the original shape from the image

Let $A=\begin{pmatrix}2 & 1\\-1 & 1\end{pmatrix}$. The image triangle has vertices $(2,-1),(5,-1),(2,2)$. Find the vertices of the original triangle and its area.

$$\det A=3,\quad A^{-1}=\frac{1}{3}\begin{pmatrix}1 & -1\\1 & 2\end{pmatrix}$$



$$A^{-1}\begin{pmatrix}2 & 5 & 2\\-1 & -1 & 2\end{pmatrix}=\begin{pmatrix}1 & 2 & 0\\0 & 1 & 2\end{pmatrix}$$

The original vertices are $(1,0),(2,1),(0,2)$. The image area, computed from side vectors $(3,0)$ and $(0,3)$, is $\frac92$. Divide by the area factor 3: the original area is $\frac32$.

![The dashed triangle is recovered by applying the inverse to the blue triangle.](diagrams/undo_triangle.svg)



::: {.keybox title="Exam tip"}
Use the wording carefully: a transformation followed by another means reverse the written order of matrices. For an unknown matrix from two point images, check that the original vectors are independent. To recover a shape, divide image area by $|\det T|$ rather than multiplying again.
:::



::: {.keybox title="Stop and Think"}
Which matrix represents reflection in $y=x$ followed by rotation $R$ about $O$: $FR$ or $RF$?
:::



### Your Turn

**YT 4.7.1.** Find the single matrix for reflection in $y=x$ followed by a stretch parallel to the $x$-axis with factor 3.

**YT 4.7.2.** A matrix transformation maps $(2,0)$ to $(4,2)$ and $(0,3)$ to $(-3,6)$. Find its matrix.

---

### Lesson 4.7 — Independent practice

Show your working. Give exact answers unless the question states otherwise.

**4.7.1.** A rotation about $O$ through $90^\circ$ clockwise is followed by reflection in the $x$-axis. Find the single matrix and describe the resulting single transformation.

**4.7.2.** An enlargement of factor 2 about $O$ is followed by a shear parallel to the $y$-axis with factor $-1$, then a reflection in $y=x$. Obtain the single matrix and the area scale factor.

**4.7.3.** A transformation maps $(1,2)$ to $(5,-1)$ and $(2,1)$ to $(7,1)$. Determine its matrix. Hence find the image of $(3,3)$.

**4.7.4.** Let $A=\begin{pmatrix}1 & 2\\1 & -1\end{pmatrix}$. A triangle has image vertices $(0,0)$, $(5,-1)$, $(5,2)$. Find the original vertices.

**4.7.5.** A matrix $T$ represents a rotation through $90^\circ$ anticlockwise followed by a shear parallel to the $x$-axis with factor $k$. Given that the image of $(1,0)$ is $(3,1)$, determine $k$ and $T$.

**4.7.6.** The composite transformation represented by $BA$ is known, where $A$ is invertible. Express $B$ in terms of $BA$ and $A^{-1}$. Explain geometrically why your order is correct.

---

## Lesson 4.8: Invariant points

**Learning goals.** Solve fixed-point equations, distinguish a fixed line from an invariant line, and determine parameter conditions for non-zero invariant points.

### 1. A point is invariant only if it does not move

A point $P(x,y)$ is an invariant (fixed) point of the transformation $A$ when its image is the same point. Write

$$A\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}x\\y\end{pmatrix}.$$

For $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$, this gives two homogeneous equations:

$$(a-1)x+by=0,\qquad cx+(d-1)y=0.$$

The origin is always a solution. There may be no other solution, a line of fixed points through the origin, or (for $A=I$) the entire plane. Solve both equations; do not assume one equation is sufficient until you have checked the other.

An invariant line is a different concept: its points can move along the line. A line of invariant points is fixed point by point.
### Worked Example 4.8.1: Find all the invariant points

Let $A=\begin{pmatrix}4 & -3\\2 & -1\end{pmatrix}$. Find the set of points invariant under the transformation.

$$\begin{pmatrix}4 & -3\\2 & -1\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}x\\y\end{pmatrix}$$



$$\begin{aligned}4x-3y&=x,\\2x-y&=y.\end{aligned}$$

Both equations simplify to $x=y$. Thus every point of the line $y=x$ is fixed. There are no fixed points outside this line.

![The orange line is fixed pointwise. The vertices off it move.](diagrams/fixed_diagonal.svg)

### Worked Example 4.8.2: Prove that the origin is the only fixed point

Let $A=\begin{pmatrix}2 & 1\\-1 & 2\end{pmatrix}$. Show that the origin is the only invariant point.

$$2x+y=x,\qquad -x+2y=y$$



$$x+y=0,\qquad -x+y=0$$

Adding gives $2y=0$ and then $x=0$. The only solution is $(0,0)$.

![The point-image rule changes every non-zero position vector.](diagrams/fixed_origin.svg)

### 2. Parameter conditions for a line of fixed points

Write $(A-I)v=0$. If $A-I$ is non-singular, multiplying by $(A-I)^{-1}$ shows that $v=0$ is the only solution. If $A-I$ is singular, there is a non-zero solution. For a $2\times2$ matrix other than $I$, a zero determinant of $A-I$ gives one line of fixed points. If $A=I$, every point is fixed.

The determinant here is that of $A-I$, **not** that of $A$.
### Worked Example 4.8.3: Find the parameter that gives a line of fixed points

Let $A=\begin{pmatrix}k & 2\\3 & 4\end{pmatrix}$. Find the value of $k$ for which there are non-zero invariant points. For this value, give the equation of the line of invariant points.

$$A-I=\begin{pmatrix}k - 1 & 2\\3 & 3\end{pmatrix}$$



$$\det(A-I)=3(k-1)-6=3k-9=0$$

Hence $k=3$. Substitute this value into the original fixed-point equations:

$$2x+2y=0,\qquad3x+3y=0$$

The set of invariant points is the line $y=-x$. Verify by substituting $(x,-x)$ into the transformation.

$$\begin{pmatrix}3 & 2\\3 & 4\end{pmatrix}\begin{pmatrix}x\\-x\end{pmatrix}=\begin{pmatrix}x\\-x\end{pmatrix}$$



![The parameter condition produces a whole line of fixed points.](diagrams/fixed_param.svg)



::: {.tipbox title="Common mistake"}
$\det A=0$ tests whether $A$ is singular; $\det(A-I)=0$ tests whether there is a non-zero fixed point. A non-singular transformation can have a line of fixed points (a reflection is a familiar example).
:::



::: {.keybox title="Stop and Think"}
A horizontal shear with non-zero factor fixes the line $y=0$. Does it also fix every point on the line $y=2$?
:::



### Your Turn

**YT 4.8.1.** Let $A=\begin{pmatrix}3 & 4\\1 & 3\end{pmatrix}$. Find the invariant points.

**YT 4.8.2.** Let $A=\begin{pmatrix}2 & k\\1 & 3\end{pmatrix}$. Find $k$ so that non-zero invariant points exist and find their locus.

---

### Lesson 4.8 — Independent practice

Show your working. Give exact answers unless the question states otherwise.

**4.8.1.** Let $A=\begin{pmatrix}1 & 3\\0 & 1\end{pmatrix}$. Find all invariant points and give a geometric explanation.

**4.8.2.** Let $A=\begin{pmatrix}2 & -1\\1 & 2\end{pmatrix}$. Show that there are no invariant points other than the origin.

**4.8.3.** Let $A=\begin{pmatrix}k & 1\\2 & k\end{pmatrix}$. Determine all real values of $k$ for which there is a non-zero fixed point.

**4.8.4.** Let $A=\begin{pmatrix}2 & k\\3 & 7\end{pmatrix}$. Can any non-zero point on $y=-x$ be fixed by $A$? Determine $k$ if possible, or explain why no such value exists.

**4.8.5.** A transformation has matrix $R(\theta)$ for $0^\circ\le\theta<360^\circ$. Find the value of $\theta$ for which it fixes a non-zero point.

**4.8.6.** Let $A=\begin{pmatrix}2 & 1\\-2 & -1\end{pmatrix}$. Show that $A$ is singular but has non-zero invariant points. Give their equation.

**4.8.7.** A reflection in the $x$-axis is followed by a rotation through $\theta$ anticlockwise about $O$, where $0^\circ\le\theta<360^\circ$. Find $\theta$ if every point on the line $y=x$ is invariant under the composite.

---

## Lesson 4.9: Invariant lines

**Learning goals.** Find invariant directions algebraically, check vertical lines and collapsed directions, and establish invariance of offset lines and families.

### 1. A line may stay the same while its points move

A line $L$ is invariant when the image of the entire line is the same line. Individual points need not be fixed. For a non-singular matrix, checking that all image points lie on $L$ is sufficient, since the transformation maps lines to lines without collapsing them.

For example, the enlargement $2I$ sends $(1,1)$ to $(2,2)$, so the point is not fixed, but the line $y=x$ is invariant. In fact every line through $O$ is invariant under any non-zero enlargement about $O$.


![A point can move along an invariant line. On a mirror line, each point is fixed.](diagrams/line_vs_point.svg)

### 2. Invariant lines through the origin

For a non-vertical line $y=mx$, take a general point $(x,mx)$. The image is

$$X=(a+bm)x,\qquad Y=(c+dm)x.$$

The image must be on the same line: $Y=mX$. For non-zero $x$ this gives

$$c+dm=m(a+bm)\quad\Longrightarrow\quad\boxed{bm^2+(a-d)m-c=0}.$$

Solve for every real gradient $m$; write the equations of the lines, not only the gradients. The formula does not include the vertical line. Check $x=0$ separately: the image of $(0,y)$ is $(by,dy)$. The $y$-axis is invariant if $b=0$ and $d\ne0$.

If the matrix is singular, also check that the image of a non-zero direction vector is non-zero. A whole line collapsing to a point is not mapped onto itself. Avoid dividing by $a+bm$: cross-multiplication in $Y=mX$ handles the algebra without silently losing cases.
### Worked Example 4.9.1: Find two invariant lines through the origin

Let $A=\begin{pmatrix}3 & 2\\1 & 2\end{pmatrix}$. Find the equations of the invariant lines through $O$.

$$\begin{pmatrix}X\\Y\end{pmatrix}=\begin{pmatrix}3 & 2\\1 & 2\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}3x+2y\\x+2y\end{pmatrix}$$

Let $y=mx$ and require $Y=mX$:

$$x+2mx=m(3x+2mx)$$



$$2m^2+m-1=0\quad\Rightarrow\quad (2m-1)(m+1)=0.$$

Thus $m=\frac12$ or $m=-1$. The line $x=0$ is not invariant because $X=2y$ when $x=0$. Since $\det A=4\ne0$, the two directions do not collapse.

$$\boxed{y=\frac12x\quad\text{or}\quad y=-x}.$$

On $y=-x$, $(x,-x)$ is fixed. On $y=\frac12x$, the image is $(4x,2x)$, so points move along that line.

![The two orange lines are invariant; points on one line may change position.](diagrams/two_lines.svg)

### Worked Example 4.9.2: Do not miss the vertical line

Let $A=\begin{pmatrix}2 & 0\\3 & 5\end{pmatrix}$. Find all invariant lines through the origin.

$$X=2x,\quad Y=3x+5y$$

For $y=mx$, require $3x+5mx=2mx$, so $3+3m=0$, giving $m=-1$. Now test the vertical line: if $x=0$, then $(X,Y)=(0,5y)$, which ranges over the entire $y$-axis.

$$\boxed{y=-x\quad\text{and}\quad x=0}.$$



![The gradient calculation finds only the non-vertical line.](diagrams/vertical_invariant.svg)

### 3. Lines not necessarily passing through the origin

Cambridge also expects you to recognise simple families of invariant lines. For a non-vertical line $y=mx+c_0$, substitute into the coordinate rules:

$$X=(a+bm)x+bc_0,\qquad Y=(c+dm)x+dc_0.$$

Requiring $Y=mX+c_0$ for every $x$ gives two conditions, obtained by equating coefficients of $x$ and the constant term:

$$bm^2+(a-d)m-c=0,\qquad (d-bm-1)c_0=0.$$

For a non-singular matrix these conditions are sufficient. If the direction is not collapsed, the image covers the whole line. For a vertical line $x=c_0$, require $X=ac_0+by=c_0$ for every $y$, which gives $b=0$ and $(a-1)c_0=0$; check that $Y$ can vary along the line.

A quick way to **test** a given line is to substitute its equation into the image coordinates, rather than finding every possible invariant line.
### Worked Example 4.9.3: Prove that a family of parallel lines is invariant

Let $A=\begin{pmatrix}3 & 0\\2 & 1\end{pmatrix}$. Show that every line with gradient 1 is invariant under $A$, and determine which points of the plane are fixed. Let $y=x+c_0$, where $c_0$ is any real constant. Then

$$X=3x,\qquad Y=2x+y=3x+c_0=X+c_0.$$

The image lies on the same line $Y=X+c_0$. Since $X=3x$ ranges over all real values, it covers the whole line. This holds for every $c_0$. For fixed points, require $3x=x$ and $2x+y=y$, which both give $x=0$. The $y$-axis is fixed pointwise.

![Parallel orange lines map onto themselves; the vertical axis stays fixed point by point.](diagrams/parallel_invariant.svg)



::: {.keybox title="Exam tip"}
When asked to show a line is invariant, use a general point, not just one convenient point. When finding all lines through the origin, check the vertical direction and any collapsed direction. When the gradient equation has no real roots, there is no non-vertical invariant line; still check the vertical case.
:::



::: {.keybox title="Stop and Think"}
The transformation $2I$ maps every line through $O$ onto itself. Does it fix every point of those lines?
:::



### Your Turn

**YT 4.9.1.** Let $A=\begin{pmatrix}4 & 1\\2 & 3\end{pmatrix}$. Find the invariant lines through $O$.

**YT 4.9.2.** Let $A=\begin{pmatrix}1 & 0\\2 & 3\end{pmatrix}$. Show that every vertical line $x=c_0$ is invariant.

---

### Lesson 4.9 — Independent practice

Show your working. Give exact answers unless the question states otherwise.

**4.9.1.** Let $A=\begin{pmatrix}2 & 3\\1 & 4\end{pmatrix}$. Find all invariant lines through $O$.

**4.9.2.** Let $A=\begin{pmatrix}0 & -1\\1 & 0\end{pmatrix}$. Show that there is no invariant straight line through $O$.

**4.9.3.** Let $A=\begin{pmatrix}3 & 0\\0 & 1\end{pmatrix}$. Find all invariant lines, including those not through $O$.

**4.9.4.** Let $A=\begin{pmatrix}1 & 2\\0 & 1\end{pmatrix}$. Explain why the $x$-axis consists of fixed points but $y=3$ is invariant without being fixed pointwise.

**4.9.5.** Let $A=\begin{pmatrix}k & 2\\3 & 1\end{pmatrix}$. Given that the line $y=2x$ is invariant, determine $k$.

**4.9.6.** Let $A=\begin{pmatrix}2 & 4\\1 & 2\end{pmatrix}$. Find the invariant lines through $O$. Explain why one candidate direction is rejected.

**4.9.7.** Let $A=\begin{pmatrix}1 & 3\\-1 & 5\end{pmatrix}$. Find the two invariant lines through $O$ and determine the acute angle between them, to one decimal place.

---

## Lesson 4.10: Mixed examination problems

**Learning goals.** Select appropriate methods independently, connect algebra and geometry, and show reasoning for multi-part examination questions.

### 1. Select the method from the question, not the chapter heading

A structured examination question can move between algebra and geometry. Use earlier results when the next part begins with Hence or Deduce. A full answer must state what the calculation means: a value of a parameter, a matrix, an equation of a line, a description of a transformation, or an area.

| If the question asks you to ... | Useful starting point |
|---|---|
| establish singularity | $\det A=0$ |
| find non-zero invariant points | $\det(A-I)=0$ and fixed-point equations |
| find invariant lines | $y=mx$, $Y=mX$; check vertical lines |
| prove a given line is invariant | substitute a general point, show the image lies on the line |
| obtain an inverse | use a given identity if available; otherwise choose a valid inverse method |
| reverse a composite | reverse the order and invert each factor |
| determine area or an area ratio | use $|\det A|$ |
| determine a matrix from images | form columns or solve $TP=Q$ |

The questions below are original and the suggested marks are for teaching, not an official Cambridge mark scheme. Write enough intermediate algebra to make your reasoning clear; a scale drawing alone is not a proof.
### Worked Example 4.10.1: Link determinants, invariant lines and area

Let $A=\begin{pmatrix}2 & k\\1 & 3\end{pmatrix}$.

(a) Determine the value of $k$ for which $A$ is singular. [2]

(b) When $k=2$, find the invariant lines through the origin. [5]

(c) A triangle of area $9\,\mathrm{cm}^2$ is mapped by this matrix with $k=2$. Calculate its image area and state the matrix of the inverse transformation. [4]

**Solution (a).** $\det A=6-k$. Thus the singular value is $k=6$. [M1 A1]

**Solution (b).** For $k=2$, $X=2x+2y$ and $Y=x+3y$. Set $y=mx$ and $Y=mX$.

$$1+3m=m(2+2m)\quad\Rightarrow\quad 2m^2-m-1=0.$$

$$ (2m+1)(m-1)=0\quad\Rightarrow\quad m=-\frac12\text{ or }1.$$

The lines are $y=-\frac12x$ and $y=x$. The vertical line is not invariant, since $X=2y$ there. [M1 M1 A1 A1 A1]

**Solution (c).** The determinant is 4, so the area is $4(9)=36\,\mathrm{cm}^2$. Use the inverse formula. [M1 A1 M1 A1]


$$A^{-1}=\frac{1}{4}\begin{pmatrix}3 & -2\\-1 & 2\end{pmatrix}$$



![The lines are preserved; the triangle need not be.](diagrams/mixed_invariants.svg)

### Worked Example 4.10.2: An inverse obtained from an identity

Let $A=\begin{pmatrix}0 & 1\\2 & 1\end{pmatrix}$.

(a) Find $A^2$ and show that $A^2-A=2I$. [3]

(b) Hence find $A^{-1}$. [2]

(c) Find $B$ such that $AB=A+I$. [2]

**Solution (a).** Multiply the matrix by itself and subtract $A$.


$$A^2=\begin{pmatrix}2 & 1\\2 & 3\end{pmatrix},\quad A^2-A=\begin{pmatrix}2 & 0\\0 & 2\end{pmatrix}=2I$$

**Solution (b).** $A(A-I)=2I$, so

$$A^{-1}=\frac12(A-I)=\frac{1}{2}\begin{pmatrix}-1 & 1\\2 & 0\end{pmatrix}$$

**Solution (c).** Pre-multiply by the inverse; simplify using the earlier result.

$$B=A^{-1}(A+I)=I+A^{-1}=\begin{pmatrix}\frac{1}{2} & \frac{1}{2}\\1 & 1\end{pmatrix}$$

Practice marking: (a) M1 A1 A1 for the product and identity; (b) M1 A1 for factorising and the inverse; (c) M1 A1 for correct isolation and result.

### Worked Example 4.10.3: Connect a composite with a parameter condition

A rotation through $90^\circ$ anticlockwise about the origin is followed by a shear parallel to the $x$-axis, with shear factor $k$.

(a) Obtain the matrix of the composite. [3]

(b) Find the value of $k$ for which the composite has a line of invariant points. Give the equation of the line. [4]

(c) For this value, find the matrix of the inverse transformation and describe a sequence of standard transformations represented by the inverse. [3]

**Solution (a).** The rotation is applied first. Thus

$$T=\begin{pmatrix}1&k\\0&1\end{pmatrix}\begin{pmatrix}0&-1\\1&0\end{pmatrix}=\begin{pmatrix}k&-1\\1&0\end{pmatrix}.$$

**Solution (b).** A non-zero fixed point requires $\det(T-I)=0$.

$$\det\begin{pmatrix}k-1&-1\\1&-1\end{pmatrix}=2-k=0.$$

Hence $k=2$. The equations $X=x$, $Y=y$ give $2x-y=x$ and $x=y$, so the fixed line is $y=x$.

**Solution (c).** The determinant is 1. The inverse matrix is


$$T^{-1}=\begin{pmatrix}0 & 1\\-1 & 2\end{pmatrix}$$

It is the horizontal shear of factor $-2$ (with the $x$-axis fixed), followed by a $90^\circ$ clockwise rotation about $O$. Undo the two operations in reverse order.

![The composite fixes the orange diagonal pointwise.](diagrams/mixed_composite_fixed.svg)

Practice marking: (a) B1 B1 A1; (b) M1 A1 M1 A1; (c) A1 for inverse, B1 B1 for the two inverse transformations in the correct order.



::: {.keybox title="Before moving to the practice"}
In full examination questions, some parts are deliberately short. Do not turn a two-mark area calculation into a long coordinate exercise. Save your working time for proof, matrix algebra and the determination of invariant lines.
:::



::: {.keybox title="Stop and Think"}
Which determinant should you calculate to test for a line of invariant points: $\det A$ or $\det(A-I)$?
:::



### Your Turn

**YT 4.10.1.** Let $A=\begin{pmatrix}2 & 3\\0 & 1\end{pmatrix}$. (a) Find the inverse. (b) Find all the invariant lines through $O$. (c) A shape of area 5 maps to what area?

**YT 4.10.2.** Let $A=\begin{pmatrix}1&k\\2&4\end{pmatrix}$. Determine $k$ for which $A$ has a non-zero invariant point. For this value give the fixed line and the area scale factor.

---

### Lesson 4.10 — Mixed examination practice

Show your working. Suggested marks are for practice only.

**4.10.1.** Let $A=\begin{pmatrix}k & 1 & 2\\0 & 2 & 1\\1 & 0 & k\end{pmatrix}$.

(a) Show that $\det A=2k^2-3$. [3]

(b) Find the values of $k$ for which $A$ is singular. [2]

(c) Find $A^{-1}$ when $k=2$. [4]

**4.10.2.** Let $A=\begin{pmatrix}1 & 2 & 0\\0 & 1 & 1\\1 & 0 & 1\end{pmatrix}$ and $B=\begin{pmatrix}1 & 0 & 1\\0 & 1 & 0\\0 & 0 & 1\end{pmatrix}$.

(a) Find $AB$. [2]

(b) Determine $X$ such that $ABX=I$. [4]

(c) Explain why $X=B^{-1}A^{-1}$, without evaluating the separate inverses. [2]

**4.10.3.** Let $A=\begin{pmatrix}3 & 1\\2 & 2\end{pmatrix}$.

(a) Show that $A$ is non-singular. [1]

(b) Find all invariant lines through $O$. [5]

(c) Determine the invariant points. [2]

(d) A triangle has image area $20\,\mathrm{cm}^2$. Find its original area. [2]

**4.10.4.** A rotation through $90^\circ$ anticlockwise about $O$ is followed by reflection in $y=x$.

(a) Find the matrix of the composite. [3]

(b) Describe fully the single transformation represented by it. [2]

(c) Reverse the order of the original operations; find the new matrix and describe it fully. [3]

**4.10.5.** Let $A=\begin{pmatrix}2 & k\\3 & 4\end{pmatrix}$.

(a) Given that the area of every image is twice the area of its object, find the possible values of $k$. [3]

(b) For the smaller value, find the inverse. [2]

(c) For the smaller value, determine whether there are any non-zero invariant points. [2]

**4.10.6.** A transformation maps $(1,1)$ to $(3,0)$ and $(3,1)$ to $(7,-2)$.

(a) Find its matrix. [4]

(b) Find the image of $(1,3)$ and the area of the image triangle. [3]

(c) Given the point $(4,1)$ in the image plane, find its pre-image. [2]

**4.10.7.** Let $A=\begin{pmatrix}k & 2\\1 & 2\end{pmatrix}$.

(a) Find the value of $k$ such that the line $y=x$ is invariant. [3]

(b) With this value of $k$, find the other invariant line through $O$. [3]

(c) State whether the invariant line $y=x$ is fixed pointwise, giving a reason. [2]

**4.10.8.** Let $A=\begin{pmatrix}2 & 0\\2 & 1\end{pmatrix}$.

(a) Show that every line of gradient 2 is invariant. [3]

(b) Find all invariant points. [2]

(c) Find the image of the line $y=3x+1$ and decide whether it is invariant. [3]

**4.10.9.** Let $A=\begin{pmatrix}2 & 1\\1 & 2\end{pmatrix}$.

(a) Show that $A^2-4A+3I=O$. [3]

(b) Hence obtain $A^{-1}$ without using the determinant formula. [2]

(c) Find a matrix $B$ satisfying $BA=2I-A$. [2]

(d) Show that $AB=BA$. [2]

**4.10.10.** Let $B=\begin{pmatrix}2 & 1 & 0\\0 & 3 & 2\end{pmatrix}$ and $C=\begin{pmatrix}1 & 0\\2 & 1\\1 & 3\end{pmatrix}$.

(a) Find $BC$ and $CB$, stating their orders. [4]

(b) Show that $CB$ is singular. [2]

(c) Determine the inverse of $BC$. [2]

(d) A student claims that $B^{-1}C^{-1}=(CB)^{-1}$. Explain why the claim cannot be used here. [1]

---

## Revision sheet — matrices

These are study rules, **not formulas supplied in MF19**. Learn the operations, and be able to justify and apply them.

### 1. Algebra and inverses

For compatible orders $A(B+C)=AB+AC$, $(AB)C=A(BC)$, and $AI=IA=A$. In general $AB\ne BA$. The product entry is the dot product of the corresponding row and column.

$$\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc,\qquad A^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}.$$

For order 3: $M_{ij}$ is the minor, $C_{ij}=(-1)^{i+j}M_{ij}$ is the cofactor, $\operatorname{adj}A=C^T$. Expand along any row or column to obtain $\det A$. For $\det A\ne0$,

$$A^{-1}=\frac{\operatorname{adj}A}{\det A},\qquad (A\mid I)\longrightarrow(I\mid A^{-1}).$$

$$\det(AB)=\det A\det B,\quad \det(kA)=k^n\det A\quad(n\times n).$$

$$ (AB)^{-1}=B^{-1}A^{-1},\qquad (ABC)^{-1}=C^{-1}B^{-1}A^{-1}.$$

| Equation | Result if the inverses exist |
|---|---|
| $AX=B$ | $X=A^{-1}B$ |
| $XA=B$ | $X=BA^{-1}$ |
| $AXB=C$ | $X=A^{-1}CB^{-1}$ |

Row swap changes determinant sign; row scaling by $k$ multiplies the determinant by $k$; adding a multiple of another row leaves it unchanged.

### 2. Plane transformations

The columns are the images of $(1,0)$ and $(0,1)$. For $A$ followed by $B$, use $BA$. Inverse maps reverse the original effect. Image area is $|\det A|$ times object area.

| Transformation | Matrix |
|---|---|
| Rotation $\theta$ anticlockwise about $O$ | $\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$ |
| Reflection in $y=0$ | $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$ |
| Reflection in $x=0$ | $\begin{pmatrix}-1&0\\0&1\end{pmatrix}$ |
| Reflection in $y=x$ | $\begin{pmatrix}0&1\\1&0\end{pmatrix}$ |
| Reflection in $y=-x$ | $\begin{pmatrix}0&-1\\-1&0\end{pmatrix}$ |
| Reflection in a line at angle $\phi$ to the $x$-axis | $\begin{pmatrix}\cos2\phi&\sin2\phi\\\sin2\phi&-\cos2\phi\end{pmatrix}$ |
| Enlargement, centre $O$, factor $k$ | $\begin{pmatrix}k&0\\0&k\end{pmatrix}$ |
| Stretch parallel to $x$-axis, factor $k$ | $\begin{pmatrix}k&0\\0&1\end{pmatrix}$ |
| Stretch parallel to $y$-axis, factor $k$ | $\begin{pmatrix}1&0\\0&k\end{pmatrix}$ |
| Horizontal shear, factor $k$, $y=0$ fixed | $\begin{pmatrix}1&k\\0&1\end{pmatrix}$ |
| Vertical shear, factor $k$, $x=0$ fixed | $\begin{pmatrix}1&0\\k&1\end{pmatrix}$ |

### 3. Invariant points and lines

For $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$, write $X=ax+by$, $Y=cx+dy$.

- Fixed points: solve $X=x$, $Y=y$, equivalently $(A-I)v=0$.
- Non-zero fixed point exists exactly when $\det(A-I)=0$.
- Non-vertical invariant line through $O$: let $y=mx$, require $Y=mX$, obtain $bm^2+(a-d)m-c=0$.
- Check $x=0$ separately: it is invariant if $b=0$ and $d\ne0$.
- To test $y=mx+h$, require $Y=mX+h$ for all points. This gives the same gradient condition and $(d-bm-1)h=0$. For a vertical offset $x=h$, require $b=0$, $(a-1)h=0$, and $d\ne0$.
- In singular cases, exclude a line if it collapses to one point. An invariant line must map onto itself.

::: {.keybox title="Final examination checklist"}
Can you explain why multiplication order matters? Can you find a full inverse of order 3 with all cofactor signs and the transpose? Can you use a given identity to obtain an inverse? Can you describe a transformation completely, reverse a composite, and calculate the area? Can you distinguish invariant points from invariant lines, check vertical lines and prove a whole family is invariant? Write down equations and conclusions, not just numbers.
:::

---

## Teacher solutions

These solutions give the essential reasoning and exact results. Equivalent forms and valid alternative methods are accepted unless a method is specified. The suggested mixed-question marks indicate an approximate allocation, not official Cambridge marks.

---

### Solutions 4.1 — Matrix operations

**Stop and Think.** Only $AB$ exists, with order $2\times1$. The inner dimensions of $BA$ are 1 and 2, so it is undefined.

#### Your Turn solutions

**YT 4.1.1.** $$A^2=\begin{pmatrix}3 & 4\\-4 & 3\end{pmatrix},\quad AB=\begin{pmatrix}6 & -3\\-3 & 4\end{pmatrix}$$



$$A^2+AB-B=\begin{pmatrix}6 & 3\\-7 & 6\end{pmatrix}$$

**YT 4.1.2.** $$AB=\begin{pmatrix}2 k + 1 & k\\2 & 1\end{pmatrix},\quad BA=\begin{pmatrix}1 & k\\2 & 2 k + 1\end{pmatrix}$$

Equating the top left entries gives $2k=0$, so $k=0$. This also makes the remaining entries equal.

#### Practice solutions

**4.1.1.** $$AB=\begin{pmatrix}12 & -6\\-1 & 8\end{pmatrix},\quad BA=\begin{pmatrix}2 & 1 & -9\\6 & 9 & -3\\-2 & -1 & 9\end{pmatrix}$$

Orders $2\times2$ and $3\times3$, respectively.

**4.1.2.** $$B^2=\begin{pmatrix}3 & -2\\2 & -1\end{pmatrix}$$



$$2A-B^2=\begin{pmatrix}-1 & 6\\4 & 9\end{pmatrix},\quad A(B-I)=\begin{pmatrix}3 & -3\\7 & -7\end{pmatrix}$$

**4.1.3.** $$AB=\begin{pmatrix}p & q + 6\\0 & 3\end{pmatrix},\quad BA=\begin{pmatrix}p & 2 p + q\\0 & 3\end{pmatrix}$$

Equate top right: $q+6=2p+q$, so $p=3$. There is no restriction on $q$.

**4.1.4.** $$A^2=\begin{pmatrix}1 & -4\\0 & 1\end{pmatrix},\quad A^3=\begin{pmatrix}1 & -6\\0 & 1\end{pmatrix}$$

The suggested result is $A^n=\begin{pmatrix}1&-2n\\0&1\end{pmatrix}$.

**4.1.5.** $$B=\begin{pmatrix}-2 & 4\\1 & -2\end{pmatrix}$$

Both columns are multiples of $\begin{pmatrix}-2\\1\end{pmatrix}$, which $A$ maps to the zero vector. Therefore $AB=O$.

**4.1.6.** $$A^2=\begin{pmatrix}-1 & 0\\0 & -1\end{pmatrix}=-I$$

$A^4=I$, so $A^{37}=A$, $A^{38}=-I$.

$$A^{37}+A^{38}=\begin{pmatrix}-1 & 1\\-1 & -1\end{pmatrix}$$

---

### Solutions 4.2 — Determinants and singularity

**Stop and Think.** $-24$, since $\det(2A)=2^3\det A$. A single doubled row would instead give $-6$.

#### Your Turn solutions

**YT 4.2.1.** $$\det A=-\begin{vmatrix}2&4\\1&2\end{vmatrix}-\begin{vmatrix}3&0\\1&2\end{vmatrix}=-6$$

The expansion uses column 2.

**YT 4.2.2.** $\det B=p^2+4\ge4>0$, so no real value makes it singular.

#### Practice solutions

**4.2.1.** $\det A=6-3k=0$, so $k=2$.

**4.2.2.** $$\det B=1(-1-8)+2(6)=3$$

**4.2.3.** $$\det A=3(k^2-2)=0\quad\Rightarrow\quad k=\pm\sqrt2.$$

**4.2.4.** $\det(AB)=(-2)(5)=-10$. Also $\det(2A)=2^3(-2)=-16$.

**4.2.5.** The final determinant is $2(-3)(5)=-30=-4\det A$, hence $\det A=\frac{15}{2}$.

**4.2.6.** The third row equals the sum of the first two. Subtracting those rows creates a zero row without changing the determinant, so $\det A=0$.

---

### Solutions 4.3 — Inverse matrices

**Stop and Think.** No. Transpose first: $A^{-1}=\frac{1}{\det A}C^T$. The proposed expression works only when the cofactor matrix equals its transpose.

#### Your Turn solutions

**YT 4.3.1.** $$\det A=10,\qquad A^{-1}=\frac{1}{10}\begin{pmatrix}3 & -1\\-2 & 4\end{pmatrix}$$

$AA^{-1}=I$ by multiplication.

**YT 4.3.2.** $$\det B=-5$$



$$M=\begin{pmatrix}-2 & 1 & 2\\1 & 2 & 4\\1 & 2 & -1\end{pmatrix}$$



$$C=\begin{pmatrix}-2 & -1 & 2\\-1 & 2 & -4\\1 & -2 & -1\end{pmatrix}$$



$$\operatorname{adj}B=\begin{pmatrix}-2 & -1 & 1\\-1 & 2 & -2\\2 & -4 & -1\end{pmatrix},\quad B^{-1}=\frac{1}{5}\begin{pmatrix}2 & 1 & -1\\1 & -2 & 2\\-2 & 4 & 1\end{pmatrix}$$

#### Practice solutions

**4.3.1.** $$\det A=11,\quad A^{-1}=\frac{1}{11}\begin{pmatrix}3 & -5\\1 & 2\end{pmatrix}$$

**4.3.2.** $$M=\begin{pmatrix}1 & -2 & -1\\0 & 1 & 0\\-1 & 4 & 2\end{pmatrix}$$



$$C=\begin{pmatrix}1 & 2 & -1\\0 & 1 & 0\\-1 & -4 & 2\end{pmatrix},\quad\det B=1$$



$$\operatorname{adj}B=\begin{pmatrix}1 & 0 & -1\\2 & 1 & -4\\-1 & 0 & 2\end{pmatrix},\quad B^{-1}=\begin{pmatrix}1 & 0 & -1\\2 & 1 & -4\\-1 & 0 & 2\end{pmatrix}$$

**4.3.3.** $$\left(\begin{array}{ccc|ccc}0&1&1&1&0&0\\1&1&0&0&1&0\\2&1&1&0&0&1\end{array}\right)$$



$$\xrightarrow{R_1\leftrightarrow R_2}\left(\begin{array}{ccc|ccc}1&1&0&0&1&0\\0&1&1&1&0&0\\2&1&1&0&0&1\end{array}\right)$$



$$\xrightarrow{\substack{R_3\leftarrow R_3-2R_1\\R_3\leftarrow R_3+R_2}}\left(\begin{array}{ccc|ccc}1&1&0&0&1&0\\0&1&1&1&0&0\\0&0&2&1&-2&1\end{array}\right)$$



$$\xrightarrow{\substack{R_3\leftarrow\frac12R_3\\R_2\leftarrow R_2-R_3\\R_1\leftarrow R_1-R_2}}\left(\begin{array}{ccc|ccc}1&0&0&- \frac{1}{2}&0&\frac{1}{2}\\0&1&0&\frac{1}{2}&1&- \frac{1}{2}\\0&0&1&\frac{1}{2}&-1&\frac{1}{2}\end{array}\right)$$



$$A^{-1}=\frac{1}{2}\begin{pmatrix}-1 & 0 & 1\\1 & 2 & -1\\1 & -2 & 1\end{pmatrix}$$

**4.3.4.** $$A^{-1}=\frac1{3-2k}\begin{pmatrix}3 & - k\\-2 & 1\end{pmatrix},\quad k\ne\frac32.$$

**4.3.5.** $R_2\leftarrow R_2-2R_1$ gives a zero row on the left. The determinant is zero; a singular matrix cannot be reduced to the identity.

**4.3.6.** $$\begin{pmatrix}2 & 1\\1 & 1\end{pmatrix}\begin{pmatrix}1 & -1\\-1 & 2\end{pmatrix}=\begin{pmatrix}1 & 0\\0 & 1\end{pmatrix}=I$$

The claim is true.

---

### Solutions 4.4 — Matrix algebra and equations

**Stop and Think.** The inverse must be on the left: $A^{-1}AX=A^{-1}B$, so $X=A^{-1}B$. The student has reversed the order.

#### Your Turn solutions

**YT 4.4.1.** $$X=BA^{-1}=\begin{pmatrix}\frac{5}{3} & - \frac{1}{3}\\- \frac{2}{3} & \frac{4}{3}\end{pmatrix}$$

**YT 4.4.2.** $P(P+2I)=5I$. Thus $P^{-1}=\frac15(P+2I)$.

#### Practice solutions

**4.4.1.** $$X=A^{-1}(A+B)=\begin{pmatrix}5 & -2\\-1 & 2\end{pmatrix}$$

**4.4.2.** $$C=A^{-1}B^{-1}=\begin{pmatrix}\frac{1}{2} & - \frac{5}{4}\\- \frac{1}{2} & \frac{7}{4}\end{pmatrix}$$

Notice that $(BA)^{-1}$ is the same expression; $(AB)^{-1}$ would not be correct.

**4.4.3.** $$X=A^{-1}CB^{-1}=\begin{pmatrix}\frac{1}{2} & \frac{5}{2} & -1\\\frac{1}{2} & - \frac{1}{2} & -1\\1 & 1 & -1\end{pmatrix}$$

**4.4.4.** $$A^2=\begin{pmatrix}5 & 4\\4 & 5\end{pmatrix}$$

$A^2-2A=3I$, so $A(A-2I)=3I$.

$$A^{-1}=\frac{1}{3}\begin{pmatrix}-1 & 2\\2 & -1\end{pmatrix}$$

**4.4.5.** $(PQ)^{-1}P=Q^{-1}P^{-1}P=Q^{-1}$. Pre-multiply by $P^{-1}$ and post-multiply by $R^{-1}$ to get $X=P^{-1}QR^{-1}$.

**4.4.6.** $\det A=0$. If $AX=I$, then $\det A\det X=\det I=1$, but the left side is zero, a contradiction.

---

### Solutions 4.5 — Rotations and reflections

**Stop and Think.** No. For example $\begin{pmatrix}2&0\\0&-\frac12\end{pmatrix}$ has determinant $-1$ but changes lengths. Check the form and action of the matrix.

#### Your Turn solutions

**YT 4.5.1.** $$R(-120^\circ)=\begin{pmatrix}- \frac{1}{2} & \frac{\sqrt{3}}{2}\\- \frac{\sqrt{3}}{2} & - \frac{1}{2}\end{pmatrix}$$

Image: $(-1,- \sqrt{3})$.

**YT 4.5.2.** $X=-y$, $Y=-x$. Reflection in $y=-x$; image $(1,-3)$.

#### Practice solutions

**4.5.1.** $$R=\begin{pmatrix}\frac{\sqrt{3}}{2} & - \frac{1}{2}\\\frac{1}{2} & \frac{\sqrt{3}}{2}\end{pmatrix}$$

Images: $(- \frac{1}{2},\frac{\sqrt{3}}{2})$, $(\sqrt{3},1)$, $(-1 + \frac{\sqrt{3}}{2},\frac{1}{2} + \sqrt{3})$.

**4.5.2.** The image has angle $120^\circ$ anticlockwise, so

$$R=\begin{pmatrix}- \frac{1}{2} & - \frac{\sqrt{3}}{2}\\\frac{\sqrt{3}}{2} & - \frac{1}{2}\end{pmatrix}$$

**4.5.3.** Reflection in $y=x$. Images: $(1,1)$, $(1,3)$, $(2,1)$.

![Solution sketch.](diagrams/sol_reflection_diag.svg)

**4.5.4.** $$F=\begin{pmatrix}0 & -1\\-1 & 0\end{pmatrix},\quad F^2=\begin{pmatrix}1 & 0\\0 & 1\end{pmatrix}=I$$

The unit vectors go to $(0,-1)$ and $(-1,0)$.

**4.5.5.** Rotation about $O$ through $150^\circ$ anticlockwise.

$$A^{-1}=\begin{pmatrix}- \frac{\sqrt{3}}{2} & \frac{1}{2}\\- \frac{1}{2} & - \frac{\sqrt{3}}{2}\end{pmatrix}$$

**4.5.6.** Two applications rotate through $2\theta$. To be the identity, $2\theta$ must be a multiple of $360^\circ$. Hence $\theta=0^\circ$ or $180^\circ$.

---

### Solutions 4.6 — Enlargements, stretches and shears

**Stop and Think.** No. The determinant is $(-3)^2=9$, so area increases by factor 9. The negative scale changes direction from the centre.

#### Your Turn solutions

**YT 4.6.1.** Shear parallel to the $y$-axis, $x=0$ fixed pointwise, shear factor 3. $(X,Y)=(x,y+3x)$; image $(2,5)$.

**YT 4.6.2.** $|k-2|=3$, so $k=5$ or $k=-1$.

#### Practice solutions

**4.6.1.** $$A=\begin{pmatrix}3 & 0\\0 & 1\end{pmatrix}$$

Image: $(3,0)$, $(9,0)$, $(3,2)$. Original area $2$; image area $6$.

![Solution sketch.](diagrams/sol_stretch.svg)

**4.6.2.** Enlargement with centre $O$ and scale factor $-2$; area factor $4$.

**4.6.3.** $X=x+ky$. Thus $8=2+3k$, giving $k=2$.

$$S=\begin{pmatrix}1 & 2\\0 & 1\end{pmatrix}$$

Image $( -3,-2)$.

![Solution sketch.](diagrams/sol_shear.svg)

**4.6.4.** $|4k-2|=10$, hence $4k-2=10$ or $-10$. Thus $k=3$ or $k=-2$.

**4.6.5.** Original area $6$. Determinant $3$, so image area $18$. Image vertices $(0,0),(8,4),(-3,3)$. Half the absolute determinant of the last two position vectors is $\frac12|8(3)-4(-3)|=18$.

![Solution sketch.](diagrams/sol_area.svg)

**4.6.6.** $X=2x+4y$ and $Y=x+2y$, hence $Y=\frac12X$. Its determinant is zero. The image has area zero because it is contained in a straight line.

---

### Solutions 4.7 — Combined and inverse transformations

**Stop and Think.** $RF$, since $v\mapsto Fv\mapsto R(Fv)$. The first transformation is the rightmost factor.

#### Your Turn solutions

**YT 4.7.1.** $$T=\begin{pmatrix}3 & 0\\0 & 1\end{pmatrix}\begin{pmatrix}0 & 1\\1 & 0\end{pmatrix}=\begin{pmatrix}0 & 3\\1 & 0\end{pmatrix}$$

**YT 4.7.2.** Divide the first image by 2 and the second image by 3 to obtain the unit-vector images.

$$T=\begin{pmatrix}2 & -1\\1 & 2\end{pmatrix}$$

#### Practice solutions

**4.7.1.** $$T=\begin{pmatrix}1 & 0\\0 & -1\end{pmatrix}\begin{pmatrix}0 & 1\\-1 & 0\end{pmatrix}=\begin{pmatrix}0 & 1\\1 & 0\end{pmatrix}$$

Reflection in $y=x$.

**4.7.2.** $$T=\begin{pmatrix}0 & 1\\1 & 0\end{pmatrix}\begin{pmatrix}1 & 0\\-1 & 1\end{pmatrix}(2I)=\begin{pmatrix}-2 & 2\\2 & 0\end{pmatrix}$$

The area factor is $4$ (determinant $-4$).

**4.7.3.** $$T=\begin{pmatrix}5 & 7\\-1 & 1\end{pmatrix}\begin{pmatrix}- \frac{1}{3} & \frac{2}{3}\\\frac{2}{3} & - \frac{1}{3}\end{pmatrix}=\begin{pmatrix}3 & 1\\1 & -1\end{pmatrix}$$

Image $(12,0)$.

**4.7.4.** $$A^{-1}=\frac{1}{3}\begin{pmatrix}1 & 2\\1 & -1\end{pmatrix}$$

Applying this to the three image columns gives $(0,0),(1,2),(3,1)$.

![Solution sketch.](diagrams/sol_recover.svg)

**4.7.5.** The rotation sends $(1,0)$ to $(0,1)$; the shear sends it to $(k,1)$. Hence $k=3$.

$$T=\begin{pmatrix}3 & -1\\1 & 0\end{pmatrix}$$

**4.7.6.** If $T=BA$, then $B=TA^{-1}$. First undo $A$, then apply the full composite; the net effect is $B$.

---

### Solutions 4.8 — Invariant points

**Stop and Think.** No. A point $(x,2)$ moves to $(x+2k,2)$. The line $y=2$ is invariant as a set but its points are not fixed.

#### Your Turn solutions

**YT 4.8.1.** $2x+4y=0$, $x+2y=0$, so all points on $x+2y=0$ are fixed.

**YT 4.8.2.** $\det(A-I)=2-k=0$, giving $k=2$. Equations $x+2y=0$ and $x+2y=0$ give the fixed line $x+2y=0$.

#### Practice solutions

**4.8.1.** $x+3y=x$, so $y=0$, with $x$ arbitrary. This is a horizontal shear fixing the $x$-axis pointwise.

**4.8.2.** $x-y=0$ and $x+y=0$ imply $x=y=0$.

**4.8.3.** $\det(A-I)=(k-1)^2-2=0$, so $k=1\pm\sqrt2$. For either value the matrix $A-I$ has a non-zero row and zero determinant, so a line of fixed points exists.

**4.8.4.** For $(x,-x)$, the image is $((2-k)x,-4x)$. Fixed requires $2-k=1$ and $-4=-1$ for $x\ne0$. The latter is impossible. No such real $k$ exists.

**4.8.5.** A rotation about the origin fixes a non-zero point only when its angle is a multiple of $360^\circ$. Thus $\theta=0^\circ$.

**4.8.6.** $\det A=-2+2=0$. Fixed equations are $x+y=0$ and $-2x-2y=0$, giving $y=-x$. Every point on this line is fixed even though the full plane transformation is not invertible.

**4.8.7.** The reflection maps $(1,1)$ to $(1,-1)$, at angle $-45^\circ$. To return to $(1,1)$, the rotation must be $90^\circ$ anticlockwise, hence $\theta=90^\circ$. The product is $\begin{pmatrix}0 & 1\\1 & 0\end{pmatrix}$, which fixes every $(x,x)$.

---

### Solutions 4.9 — Invariant lines

**Stop and Think.** No. It sends $v$ to $2v$. Only $v=0$ is fixed, while every line through $O$ remains invariant.

#### Your Turn solutions

**YT 4.9.1.** $X=4 x + y$, $Y=2 x + 3 y$. Set $y=mx$ and $Y=mX$ to obtain $\left(m - 1\right) \left(m + 2\right)=0$. The vertical line $x=0$ is not invariant. The invariant lines through the origin are $y=- 2 x$, $y=x$.

**YT 4.9.2.** For $(c_0,y)$ the image is $(c_0,2c_0+3y)$. As $y$ varies over the reals, so does $2c_0+3y$, hence the whole vertical line maps onto itself. Only the points satisfying $2c_0+3y=y$, or $y=-c_0$, are fixed.

#### Practice solutions

**4.9.1.** $X=2 x + 3 y$, $Y=x + 4 y$. Set $y=mx$ and $Y=mX$ to obtain $\left(m - 1\right) \left(3 m + 1\right)=0$. The vertical line $x=0$ is not invariant. The invariant lines through the origin are $y=- \frac{x}{3}$, $y=x$.

**4.9.2.** The coordinate rule is $X=-y$, $Y=x$. For $y=mx$, $x=-m^2x$, so $m^2=-1$, which has no real solutions. The vertical axis maps to the horizontal axis, so it is not invariant.

**4.9.3.** $X=3x$, $Y=y$. The finite-gradient condition gives $2m=0$, so $m=0$; every horizontal line $y=c_0$ is invariant. For $x=c_0$, $X=3c_0$ equals $c_0$ only if $c_0=0$, so the $y$-axis is also invariant (fixed pointwise).

![Solution sketch.](diagrams/sol_parallel_lines.svg)

**4.9.4.** $X=x+2y$, $Y=y$. If $y=0$ both coordinates are unchanged. If $y=3$, $X=x+6$, $Y=3$, so all points move horizontally by 6 and the line maps onto itself.

**4.9.5.** $X=(k+4)x$, $Y=5x$. Require $5x=2(k+4)x$, giving $k=-\frac32$. The image direction has non-zero $X=\frac52x$, so it is not collapsed.

**4.9.6.** $X=2x+4y$, $Y=x+2y$. For $y=mx$, the equation is $4m^2=1$, giving $m=\pm\frac12$. At $m=-\frac12$ the entire line maps to the origin, so it is not invariant as a line. At $m=\frac12$ the image is $(4x,2x)$ and covers the whole line. The $y$-axis is not invariant. Thus only $y=\frac12x$ is invariant.

**4.9.7.** $X=x + 3 y$, $Y=- x + 5 y$. Set $y=mx$ and $Y=mX$ to obtain $\left(m - 1\right) \left(3 m - 1\right)=0$. The vertical line $x=0$ is not invariant. The invariant lines through the origin are $y=\frac{x}{3}$, $y=x$. Their gradients are 1 and $\frac13$. Their inclinations to the positive $x$-axis are $45^\circ$ and $\tan^{-1}(\frac13)$. The acute angle is $45^\circ-\tan^{-1}(\frac13)=26.6^\circ$ (1 d.p.).

![Solution sketch.](diagrams/sol_angle.svg)

---

### Solutions 4.10 — Mixed examination problems

**Stop and Think.** Use $\det(A-I)$, since a non-zero solution of $(A-I)v=0$ is required. Use $\det A$ to test invertibility.

#### Your Turn solutions

**YT 4.10.1.** $$A^{-1}=\frac{1}{2}\begin{pmatrix}1 & -3\\0 & 2\end{pmatrix}$$

$X=2 x + 3 y$, $Y=y$. Set $y=mx$ and $Y=mX$ to obtain $m \left(3 m + 1\right)=0$. The vertical line $x=0$ is not invariant. The invariant lines through the origin are $y=- \frac{x}{3}$, $y=0$. The area factor is 2, giving image area 10.

**YT 4.10.2.** $\det(A-I)=-2k=0$ gives $k=0$. The fixed equations reduce to $2x+3y=0$. The determinant of $A$ is 4, so area scale factor 4.

#### Practice solutions

**4.10.1.** (a) Expand along the first row: $2k^2+1-4=2k^2-3$. (b) $k^2=\frac32$, hence $k=\pm\frac{\sqrt6}{2}$. (c) At $k=2$, the determinant is 5.

$$C=\begin{pmatrix}4 & 1 & -2\\-2 & 2 & 1\\-3 & -2 & 4\end{pmatrix}$$



$$\operatorname{adj}A=\begin{pmatrix}4 & -2 & -3\\1 & 2 & -2\\-2 & 1 & 4\end{pmatrix}$$



$$A^{-1}=\frac{1}{5}\begin{pmatrix}4 & -2 & -3\\1 & 2 & -2\\-2 & 1 & 4\end{pmatrix}$$

[3+2+4; credit the expansion, both roots, cofactors, transpose and determinant factor.]

**4.10.2.** $$AB=\begin{pmatrix}1 & 2 & 1\\0 & 1 & 1\\1 & 0 & 2\end{pmatrix}$$

(b) $X=(AB)^{-1}$. The determinant of $AB$ is $3$.

$$C_{AB}=\begin{pmatrix}2 & 1 & -1\\-4 & 1 & 2\\1 & -1 & 1\end{pmatrix}$$



$$X=\frac{1}{3}\begin{pmatrix}2 & -4 & 1\\1 & 1 & -1\\-1 & 2 & 1\end{pmatrix}$$

(c) $AB(B^{-1}A^{-1})=AIA^{-1}=I$, so the proposed matrix is the unique inverse. [2+4+2.]

**4.10.3.** (a) $\det A=6-2=4\ne0$. (b) $X=3 x + y$, $Y=2 \left(x + y\right)$. Set $y=mx$ and $Y=mX$ to obtain $\left(m - 1\right) \left(m + 2\right)=0$. The vertical line $x=0$ is not invariant. The invariant lines through the origin are $y=- 2 x$, $y=x$. (c) $2x+y=0$ and $2x+y=0$, so the line $y=-2x$ consists of fixed points. (d) $\frac{20}{4}=5\,\mathrm{cm}^2$. [1+5+2+2.]

![Solution sketch.](diagrams/sol_exam_lines.svg)

**4.10.4.** $$(a)\quad T=\begin{pmatrix}0 & 1\\1 & 0\end{pmatrix}\begin{pmatrix}0 & -1\\1 & 0\end{pmatrix}=\begin{pmatrix}1 & 0\\0 & -1\end{pmatrix}$$

(b) Reflection in the $x$-axis. (c) Reversing gives

$$R F=\begin{pmatrix}-1 & 0\\0 & 1\end{pmatrix}$$

which is reflection in the $y$-axis. [3+2+3.]

![Solution sketch.](diagrams/sol_exam_comp.svg)

**4.10.5.** (a) $|8-3k|=2$, so $8-3k=2$ or $-2$. Hence $k=2$ or $\frac{10}{3}$. (b) For $k=2$, $\det A=2$.

$$A^{-1}=\frac{1}{2}\begin{pmatrix}4 & -2\\-3 & 2\end{pmatrix}$$

(c) $\det(A-I)=3-6=-3\ne0$. Only the origin is fixed. [3+2+2.]

**4.10.6.** (a) Form the two-column matrices $P$ and $Q$ and solve $TP=Q$.

$$T=\begin{pmatrix}3 & 7\\0 & -2\end{pmatrix}\begin{pmatrix}- \frac{1}{2} & \frac{3}{2}\\\frac{1}{2} & - \frac{1}{2}\end{pmatrix}=\begin{pmatrix}2 & 1\\-1 & 1\end{pmatrix}$$

(b) $(1,3)\mapsto(5,2)$. The original triangle has area 2; the determinant is 3, so image area 6.

$$(c)\quad T^{-1}\begin{pmatrix}4\\1\end{pmatrix}=\begin{pmatrix}1\\2\end{pmatrix}$$

[4+3+2.]

![Solution sketch.](diagrams/sol_exam_recover.svg)

**4.10.7.** (a) For $y=x$, $X=(k+2)x$ and $Y=3x$. Thus $k+2=3$ and $k=1$. (b) With $k=1$, $2m^2-m-1=0$, giving $m=1$ or $-\frac12$. The other invariant line is $y=-\frac12x$; no vertical direction is preserved. (c) No: $(x,x)$ maps to $(3x,3x)$; only the origin is fixed on that line. [3+3+2.]

**4.10.8.** (a) Take $y=2x+h$. Then $X=2x$ and $Y=2x+y=4x+h=2X+h$. Because $X$ runs over all real numbers, each line $y=2x+h$ maps onto itself. (b) $2x=x$ implies $x=0$, and the second coordinate is unchanged for $x=0$. The $y$-axis is fixed pointwise. (c) For $y=3x+1$, $Y=5x+1=\frac52X+1$. Its image is $y=\frac52x+1$, not the original line. [3+2+3.]

![Solution sketch.](diagrams/sol_exam_offset.svg)

**4.10.9.** $$A^2=\begin{pmatrix}5 & 4\\4 & 5\end{pmatrix}$$

(a) Substituting gives the zero matrix. (b) $A(4I-A)=3I$, so

$$A^{-1}=\frac13(4I-A)=\frac{1}{3}\begin{pmatrix}2 & -1\\-1 & 2\end{pmatrix}$$

(c) $B=(2I-A)A^{-1}=2A^{-1}-I$.

$$B=\begin{pmatrix}\frac{1}{3} & - \frac{2}{3}\\- \frac{2}{3} & \frac{1}{3}\end{pmatrix}$$

(d) $AB=2AA^{-1}-A=2I-A=BA$. [3+2+2+2.]

**4.10.10.** $$BC=\begin{pmatrix}4 & 1\\8 & 9\end{pmatrix},\qquad CB=\begin{pmatrix}2 & 1 & 0\\4 & 5 & 2\\2 & 10 & 6\end{pmatrix}$$

(a) Orders $2\times2$ and $3\times3$. (b) The determinant of $CB$ is zero; its third row is 3 times its second row minus 5 times its first row. (c)

$$(BC)^{-1}=\frac{1}{28}\begin{pmatrix}9 & -1\\-8 & 4\end{pmatrix}$$

(d) The original matrices $B,C$ are not square and have no ordinary two-sided inverse. Moreover $CB$ is singular. [4+2+2+1.]
