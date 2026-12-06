# Proof by Induction

**Arena Maths4U · Cambridge International AS & A Level Further Mathematics (9231)**

Further Pure Mathematics 1 / Chapter 07 / Review edition 2 — Paper 1 focus

The aim is to establish a general mathematical statement by a valid chain of reasoning, not simply to find an answer. You will practise proofs of given results and discover conjectures from initial cases before proving them.


| Lesson | Topic | Examination action |
|--------|----------------------------------|--------------------------------------------|
| 7.1 | The principle of mathematical induction | State a proposition, establish a valid starting case, use an arbitrary hypothesis and write a complete conclusion |
| 7.2 | Induction for summations | Prove supplied summation identities, manage lower limits and factor the inductive step into the required form |
| 7.3 | Induction for divisibility | Translate divisibility into an integer multiple; select subtraction or a scaled inductive bridge |
| 7.4 | Induction for recurrence relations | Prove explicit formulae for recursively defined sequences, use the initial index and connect trial cases to a conjecture |
| 7.5 | Bounds and monotonicity of sequences | Prove recurrence bounds using sign-safe algebra; deduce monotonicity; practise one elementary exponential inequality |
| 7.6 | Induction for matrix powers | Calculate initial powers, conjecture a general matrix formula and prove it by ordered multiplication |
| 7.7 | Induction for higher derivatives | Prove general derivative formulae using chain and product rules; recognise the number of differentiations in each step |
| 7.8 | Conjectures and mixed examination problems | Choose the appropriate inductive bridge, derive a conjecture when needed and write logically complete multi-part proofs |


::: {.keybox title="Before you begin"}


Recall summation notation, factorials, elementary algebra, matrix multiplication, recurrence relations and differentiation rules. All index variables are integers in the stated domain. The convention $A^0=I$ and $f^{(0)}=f$ applies where the zero case is included.


:::


### How to use these notes

Work on paper before revealing each solution. Stop and Think checks reasoning; Your Turn rehearses the method; Independent Practice gradually removes scaffolding. The mixed problems require independent method selection. For a 40-minute lesson choose a subset of questions; the complete module supports self-study. All practice solutions are at the end.


### Scope and references

Based on the supplied Cambridge coursebook, Chapter 7, printed pp. 140–151, and the [Cambridge 9231 syllabus 2026–2027](https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf), section 1.7, p. 19. Both official outcomes are covered: proving given results and forming conjectures from a limited trial before proving them. Examples use sums, divisibility, recurrences, matrices and repeated differentiation. Inequalities are restricted to typical Paper 1 applications: sequence bounds, monotonicity and one elementary exponential inequality. No university-level strong-induction extension or FP2 diagonalisation is required. Earlier Arena review identified a need for complete conjecture-and-proof tasks; these are embedded throughout and in the final lesson.

All instructional prose and questions are independently authored. Suggested marks are teaching estimates, not official Cambridge mark schemes.


---


## Lesson 7.1: The principle of mathematical induction

**Learning goals.** State a proposition, establish a valid starting case, use an arbitrary hypothesis and write a complete conclusion.


### 1. Why checking a pattern is not enough
A proposition $P_n$ is a mathematical statement indexed by an integer $n$. Checking several cases can suggest a conjecture, but a conjecture may fail later. Induction proves infinitely many statements by establishing a starting case and a rule that carries any established case to the next one.


![The base case starts the chain; a general implication transfers truth from each case to the next.](diagrams/01_chain.svg)


::: {.keybox title="Four necessary steps"}


**Base case:** verify $P_{n_0}$ directly. The starting integer $n_0$ is dictated by the question.

**Inductive hypothesis:** assume $P_k$ is true for an arbitrary integer $k\geq n_0$.

**Inductive step:** use that assumption to prove $P_{k+1}$. Show the algebra or logic that connects the two statements.

**Conclusion:** since $P_{n_0}$ is true and $P_k\Rightarrow P_{k+1}$ for every $k\geq n_0$, the result is true for all integers $n\geq n_0$.


:::


Do not assume the statement is already true for all integers, or assume the conclusion you intend to prove. When the claim starts at $n=0$ or $n=3$, the proof must start there, unless a stronger result is deliberately proved.


### Worked Example 7.1.1: A first proof, starting at zero

Let $u_0=3$ and $u_{n+1}=2u_n$. Prove that $u_n=3\times2^n$ for non-negative integers $n$.

**Solution.** At $n=0$, $3\times2^0=3=u_0$. Assume $u_k=3\times2^k$ for an arbitrary non-negative integer $k$. Then $u_{k+1}=2u_k=2(3\times2^k)=3\times2^{k+1}$. The implication holds, so the formula is true for all integers $n\geq0$ by induction.


### Worked Example 7.1.2: Start at the index in the question

The sequence is defined by $a_2=5$ and $a_{n+1}=2a_n+1$ for integers $n\geq2$. Prove that $a_n=3\times2^{n-1}-1$ for all integers $n\geq2$.

**Solution.** Base case: at $n=2$, $3\times2-1=5=a_2$. Assume $a_k=3\times2^{k-1}-1$ for an arbitrary integer $k\geq2$. Then


$$a_{k+1}=2(3\times2^{k-1}-1)+1=3\times2^k-1.$$


This is the proposed expression at $n=k+1$. Since $P_2$ holds and $P_k\Rightarrow P_{k+1}$ for all $k\geq2$, the formula holds for every integer $n\geq2$.


### Worked Example 7.1.3: Diagnose an invalid argument

A student claims that every positive integer satisfies $n^2+n+1$ is even. They show that the difference between consecutive values is $2(n+1)$ and conclude by induction. Explain the mistake and state a true claim.

**Solution.** The difference calculation is correct: $(k+1)^2+(k+1)+1-(k^2+k+1)=2k+2$. But the base case fails: $1^2+1+1=3$ is odd. The valid conjecture is that the expression is odd for every positive integer. Base case: 3 is odd. If the expression is odd at $k$, adding the even integer $2(k+1)$ gives an odd expression at $k+1$. By induction it is always odd.


::: {.tipbox title="Common mistake / Exam tip"}


A true base case without a forward implication is not a proof. A true implication without a true base case is not a proof either.


:::


::: {.keybox title="Stop and Think"}


A proof establishes $P_3$ and the implication $P_k\Rightarrow P_{k+1}$ for every integer $k\geq3$. Can the author conclude $P_2$?


:::


### Your Turn


**7.1-Y1.** The sequence is defined by $u_0=2$ and $u_{n+1}=3 u_n$. Prove by induction that $u_n=2 \cdot 3^{n}$ for all integers $n\geq 0$.


**7.1-Y2.** An argument verifies a proposition at $n=1,2,3,4,5$. Explain why this is not an inductive proof.


### Independent Practice


**7.1-P1.** The sequence satisfies $u_0=4$, $u_{n+1}=u_n+3$. Show by induction that $u_n=4+3n$ for all non-negative integers $n$.


**7.1-P2.** A student writes “Assume $P_{k+1}$ is true; then $P_k$ is true.” Why is this not the induction step needed to prove $P_n$ for all $n\geq1$?


**7.1-P3.** It is given that $S_n=\sum_{r=2}^{n}(2r-1)$. State the first valid index and prove by induction that $S_n=n^2-1$ for integers $n\geq2$.


**7.1-P4.** A sequence satisfies $a_2=7$ and $a_{n+1}=a_n+4$ for $n\geq2$. Show that $a_n=4n-1$ for $n\geq2$.


**7.1-P5.** The polynomial $n^2+n+17$ is prime at $n=0,1,2,3$. Give a non-negative integer for which it is not prime. What does this illustrate?


**7.1-P6.** Write a correct final conclusion for a proof that establishes $P_0$ and shows $P_k\Rightarrow P_{k+1}$ for all integers $k\geq0$.


---


## Lesson 7.2: Induction for summations

**Learning goals.** Prove supplied summation identities, manage lower limits and factor the inductive step into the required form.


### 1. Isolate the new term
Write $S_n=\sum_{r=a}^n u_r$. The key identity is


$$S_{k+1}=S_k+u_{k+1}.$$


If the proposed result is $S_n=F(n)$, substitute the assumed value $F(k)$ and show that $F(k)+u_{k+1}=F(k+1)$. The actual next term depends on the summand, not the formula for the whole sum.


![Induction for a finite sum connects the assumed partial sum to the target by adding exactly one new term.](diagrams/02_bridge.svg)


::: {.keybox title="An efficient way to plan the algebra"}


Write down the desired form $F(k+1)$ before expanding. Keep common factors wherever possible. When proving a supplied result, the argument must use induction even if a standard summation formula is available. Three standard sums of powers are provided in MF19; they do not replace the proof requested by the question.


:::


### Worked Example 7.2.1: Build a factorised identity

Prove by mathematical induction that $\sum_{r=1}^{n}\left(r \left(r + 2\right)\right)=\frac{n \left(n + 1\right) \left(2 n + 7\right)}{6}$ for integers $n\geq 1$.

**Solution.** Let $P_n$ be the assertion $\sum_{r=1}^{n}\left(r \left(r + 2\right)\right)=\frac{n \left(n + 1\right) \left(2 n + 7\right)}{6}$.

**Base case.** At $n=1$ the sum is $3$, and the proposed right-hand side is $3$. Therefore $P_1$ is true.

**Inductive hypothesis.** Assume $P_k$ is true for some integer $k\geq 1$, so $S_k=\frac{k \left(k + 1\right) \left(2 k + 7\right)}{6}$.

**Inductive step.** Add the next term, with index $r=k+1$:


$$\begin{aligned}S_{k+1}&=S_k+\left(k + 1\right) \left(k + 3\right)\\&=\frac{k \left(k + 1\right) \left(2 k + 7\right)}{6}+\left(k + 1\right) \left(k + 3\right)\\&=\frac{\left(k + 1\right) \left(k + 2\right) \left(2 k + 9\right)}{6}.\end{aligned}$$


This is precisely the asserted formula with $n=k+1$. Thus $P_k\Rightarrow P_{k+1}$.

**Conclusion.** Since $P_1$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 1$, the result follows by mathematical induction for every integer $n\geq 1$.


### Worked Example 7.2.2: Respect the lower limit

Prove by mathematical induction that $\sum_{r=3}^{n}\left(2 r - 1\right)=\left(n - 2\right) \left(n + 2\right)$ for integers $n\geq 3$.

**Solution.** Let $P_n$ be the assertion $\sum_{r=3}^{n}\left(2 r - 1\right)=\left(n - 2\right) \left(n + 2\right)$.

**Base case.** At $n=3$ the sum is $5$, and the proposed right-hand side is $5$. Therefore $P_3$ is true.

**Inductive hypothesis.** Assume $P_k$ is true for some integer $k\geq 3$, so $S_k=k^{2} - 4$.

**Inductive step.** Add the next term, with index $r=k+1$:


$$\begin{aligned}S_{k+1}&=S_k+2 k + 1\\&=k^{2} - 4+2 k + 1\\&=\left(k - 1\right) \left(k + 3\right).\end{aligned}$$


This is precisely the asserted formula with $n=k+1$. Thus $P_k\Rightarrow P_{k+1}$.

**Conclusion.** Since $P_3$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 3$, the result follows by mathematical induction for every integer $n\geq 3$.


### Worked Example 7.2.3: A factorial pattern

Let $S_n=\sum_{r=1}^n r\,r!$. Find $S_1,S_2,S_3$, conjecture an expression for $S_n$, then prove it by induction.

**Solution.** The first three sums are $S_1=1$, $S_2=5$, $S_3=23$. A conjecture consistent with these values and the pattern of terms is $S_n=\left(n + 1\right)! - 1$. This is not yet a proof.

Let $P_n$ be the assertion $\sum_{r=1}^{n}\left(r r!\right)=\left(n + 1\right)! - 1$.

**Base case.** At $n=1$ the sum is $1$, and the proposed right-hand side is $1$. Therefore $P_1$ is true.

**Inductive hypothesis.** Assume $P_k$ is true for some integer $k\geq 1$, so $S_k=k k! + k! - 1$.

**Inductive step.** Add the next term, with index $r=k+1$:


$$\begin{aligned}S_{k+1}&=S_k+\left(k + 1\right) \left(k + 1\right)!\\&=k k! + k! - 1+\left(k + 1\right) \left(k + 1\right)!\\&=\left(k + 2\right)! - 1.\end{aligned}$$


This is precisely the asserted formula with $n=k+1$. Thus $P_k\Rightarrow P_{k+1}$.

**Conclusion.** Since $P_1$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 1$, the result follows by mathematical induction for every integer $n\geq 1$.


::: {.tipbox title="Common mistake / Exam tip"}


Do not add the formula for the entire sum at $k+1$. Add only the new summand. Match the required factorisation with $k$ replaced by $k+1$.


:::


::: {.keybox title="Stop and Think"}


In an induction proof of $\sum_{r=1}^n(2r+1)$, a student adds $2k+1$ when passing from $k$ to $k+1$. Correct the step.


:::


### Your Turn


**7.2-Y1.** Prove by mathematical induction that $\sum_{r=1}^{n}\left(3 r - 2\right)=\frac{n \left(3 n - 1\right)}{2}$ for integers $n\geq 1$.


**7.2-Y2.** Prove by mathematical induction that $\sum_{r=1}^{n}\left(r^{2} - r\right)=\frac{n \left(n - 1\right) \left(n + 1\right)}{3}$ for integers $n\geq 1$.


### Independent Practice


**7.2-P1.** Prove by mathematical induction that $\sum_{r=1}^{n}\left(r \left(r + 3\right)\right)=\frac{n \left(n + 1\right) \left(n + 5\right)}{3}$ for integers $n\geq 1$.


**7.2-P2.** Prove by mathematical induction that $\sum_{r=1}^{n}\left(\left(2 r - 1\right)^{2}\right)=\frac{n \left(2 n - 1\right) \left(2 n + 1\right)}{3}$ for integers $n\geq 1$.


**7.2-P3.** Prove by mathematical induction that $\sum_{r=1}^{n}\left(r^{3}\right)=\frac{n^{2} \left(n + 1\right)^{2}}{4}$ for integers $n\geq 1$.


**7.2-P4.** Prove by mathematical induction that $\sum_{r=1}^{n}\left(r \left(r - 1\right) \left(r + 1\right)\right)=\frac{n \left(n - 1\right) \left(n + 1\right) \left(n + 2\right)}{4}$ for integers $n\geq 1$.


**7.2-P5.** Explain why the expression for $\sum_{r=3}^n r$ must differ from $\sum_{r=1}^n r$. Prove the expression $\frac{n(n+1)}2-3$ by induction for $n\geq3$.


**7.2-P6.** Find the first three partial sums of $2+4+8+\cdots+2^n$. Conjecture a formula and prove it by induction.


---


## Lesson 7.3: Induction for divisibility

**Learning goals.** Translate divisibility into an integer multiple; select subtraction or a scaled inductive bridge.


### 1. What the claim means
To say $d$ divides $f(n)$ means $f(n)=dm$ for some integer $m$. In the hypothesis the integer $m$ may depend on $k$. We must show $f(k+1)$ is another integer multiple of $d$.


::: {.keybox title="Two useful bridges"}


**Difference method:** if $f(k+1)-f(k)=d\,g(k)$ and $g(k)$ is an integer, the divisibility transfers from $f(k)$ to $f(k+1)$.

**Scaled method:** sometimes it is easier to write $f(k+1)=c f(k)+d\,g(k)$, where $c$ and $g(k)$ are integers. This is particularly useful with powers. Substitute $f(k)=dm$ to expose the factor $d$.


:::


### Worked Example 7.3.1: Polynomial difference

Prove by induction that $n^{3} - n$ is divisible by $6$ for every integer $n\geq 1$.

**Solution.** Write $f(n)=n^{3} - n$.

**Base case.** $f(1)=0=6\times 0$ is divisible by 6.

**Inductive hypothesis.** Assume $f(k)=6m$ for an integer $m$, where $k\geq 1$ is arbitrary.

**Inductive step.** Relate the new expression to the old one.


$$\begin{aligned}f(k+1)-f(k)&=3 k \left(k + 1\right)\\&=6\left(\frac{k \left(k + 1\right)}{2}\right).\end{aligned}$$


Thus $f(k+1)=f(k)+3 k \left(k + 1\right)$. Substituting the assumption gives $f(k+1)=6\left(m+\frac{k \left(k + 1\right)}{2}\right)$. The expression in parentheses is an integer: $k(k+1)$ is even because $k$ and $k+1$ are consecutive integers. Hence the new value is divisible by 6.

**Conclusion.** Since $P_1$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 1$, the result follows by mathematical induction for every integer $n\geq 1$.


### Worked Example 7.3.2: Use a scaled bridge

Prove by induction that $7^{n} - 1$ is divisible by $6$ for every integer $n\geq 0$.

**Solution.** Write $f(n)=7^{n} - 1$.

**Base case.** $f(0)=0=6\times 0$ is divisible by 6.

**Inductive hypothesis.** Assume $f(k)=6m$ for an integer $m$, where $k\geq 0$ is arbitrary.

**Inductive step.** Relate the new expression to the old one.


$$\begin{aligned}f(k+1)-7f(k)&=6\\&=6\left(1\right).\end{aligned}$$


Thus $f(k+1)=7f(k)+6$. Substituting the assumption gives $f(k+1)=6\left(7m+1\right)$. The expression in parentheses is an integer: $k(k+1)$ is even because $k$ and $k+1$ are consecutive integers. Hence the new value is divisible by 6.

**Conclusion.** Since $P_0$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 0$, the result follows by mathematical induction for every integer $n\geq 0$.


### Worked Example 7.3.3: Two exponential terms

A student conjectures that $4^n+5^{n+1}$ is divisible by 3 for every positive odd integer $n$. Test the claim, correct it if necessary, and prove the corrected statement.

**Solution.** Write $n=2j+1$ with integer $j\geq0$. Let $f(j)=4^{2j+1}+5^{2j+2}$. This is actually **not** divisible by 3: $f(0)=4+25=29$. The assertion is false, so no induction proof exists. A correct related assertion is that $4^n+5^{n+1}$ is divisible by 3 when $n$ is even. For $n=2j$, $g(j)=4^{2j}+5^{2j+1}$ has $g(0)=6$. Moreover $g(j+1)-16g(j)=9\times5^{2j+1}$, a multiple of 3. Thus the corrected assertion follows by induction for $j\geq0$.


::: {.tipbox title="Common mistake / Exam tip"}


A factor must multiply an integer. Do not argue that an arbitrary real multiple of the divisor establishes divisibility. If the base case fails, investigate the statement rather than continuing a false proof.


:::


::: {.keybox title="Stop and Think"}


If $8\mid f(k)$ and $f(k+1)=3f(k)+16k$, must $8\mid f(k+1)$? Explain.


:::


### Your Turn


**7.3-Y1.** Prove by induction that $5^{n} - 1$ is divisible by $4$ for every integer $n\geq 1$.


**7.3-Y2.** Prove by induction that $3^{2 n} - 1$ is divisible by $8$ for every integer $n\geq 0$.


### Independent Practice


**7.3-P1.** Prove by induction that $n^{2} + n$ is divisible by $2$ for every integer $n\geq 0$.


**7.3-P2.** Prove by induction that $11^{n} - 4^{n}$ is divisible by $7$ for every integer $n\geq 1$.


**7.3-P3.** The expression $2^{3n}-1$ is divisible by 7. Prove this for all integers $n\geq0$ using $f(k+1)=8f(k)+7$.


**7.3-P4.** Prove by induction that $n^{3} + 5 n$ is divisible by $6$ for every integer $n\geq 1$.


**7.3-P5.** Prove by induction that $3^{n} + 2 \cdot 5^{n} - 3$ is divisible by $2$ for every integer $n\geq 0$.


**7.3-P6.** Find the remainder when $9^n$ is divided by 8, for all integers $n\geq0$. Prove your claim by induction.


---


## Lesson 7.4: Induction for recurrence relations

**Learning goals.** Prove explicit formulae for recursively defined sequences, use the initial index and connect trial cases to a conjecture.


### 1. From a recurrence to an explicit formula
A recurrence gives the next value in terms of a previous value. An explicit formula gives $u_n$ directly. The proof bridge is the recurrence itself: assume $u_k=F(k)$ and evaluate $u_{k+1}=g(F(k))$. The goal is $F(k+1)$.

For a recurrence $u_{n+1}=au_n+b$, a fixed value $L$ satisfies $L=aL+b$. Subtracting $L$ often reveals a geometric sequence: $u_{n+1}-L=a(u_n-L)$. This can help formulate the conjecture, but induction is used to verify it.


::: {.keybox title="The initial value matters"}


The same recurrence can produce different sequences with different initial values. Use the stated $u_0$, $u_1$ or another specified starting value. For rational recurrences, also check that denominators are non-zero in the relevant domain.


:::


### Worked Example 7.4.1: Use the given recurrence

The sequence is defined by $u_1=3$ and $u_{n+1}=3 u_n - 4$. Prove by induction that $u_n=3^{n - 1} + 2$ for all integers $n\geq 1$.

**Solution.** **Base case.** The formula gives $u_1=3$, which is the stated initial value.

**Inductive hypothesis.** Assume that $u_k=\frac{3^{k} + 6}{3}$ for some integer $k\geq 1$.

**Inductive step.** The recurrence gives


$$\begin{aligned}u_{k+1}&=3 u_k - 4\\&=3^{k} + 2\\&=3^{k} + 2.\end{aligned}$$


This is the formula at $n=k+1$, so $P_k\Rightarrow P_{k+1}$.

**Conclusion.** Since $P_1$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 1$, the result follows by mathematical induction for every integer $n\geq 1$.


### Worked Example 7.4.2: Make a conjecture from initial values

The sequence is defined by $u_0=1$, $u_{n+1}=2u_n+3$. Calculate $u_1,u_2,u_3$, conjecture an explicit formula and prove it by induction.

**Solution.** Successive use of the recurrence gives $u_0=1$, $u_1=5$, $u_2=13$, $u_3=29$. Conjecture $u_n=4 \cdot 2^{n} - 3$.

**Base case.** The formula gives $u_0=1$, which is the stated initial value.

**Inductive hypothesis.** Assume that $u_k=4 \cdot 2^{k} - 3$ for some integer $k\geq 0$.

**Inductive step.** The recurrence gives


$$\begin{aligned}u_{k+1}&=2 u_k + 3\\&=8 \cdot 2^{k} - 3\\&=8 \cdot 2^{k} - 3.\end{aligned}$$


This is the formula at $n=k+1$, so $P_k\Rightarrow P_{k+1}$.

**Conclusion.** Since $P_0$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 0$, the result follows by mathematical induction for every integer $n\geq 0$.


### Worked Example 7.4.3: Handle a rational recurrence

Let $u_0=1$ and $u_{n+1}=\frac{u_n}{1+u_n}$. Prove that $u_n=\frac1{n+1}$ for all non-negative integers $n$. Justify why the denominator is non-zero.

**Solution.** **Base case.** $u_0=1=\frac1{0+1}$.

**Inductive hypothesis.** Assume $u_k=\frac1{k+1}$ for some integer $k\geq0$. Then $u_k>0$, so the denominator $1+u_k$ is non-zero.

**Inductive step.** Substitute the assumed expression into the recurrence:


$$\begin{aligned}u_{k+1}&=\frac{u_k}{1+u_k}\\&=\frac{\frac1{k+1}}{1+\frac1{k+1}}\\&=\frac1{k+2}=\frac1{(k+1)+1}.\end{aligned}$$


This is the stated formula at $n=k+1$. The base case and implication prove both the result and the required non-zero denominators for every $n\geq0$.


::: {.tipbox title="Common mistake / Exam tip"}


In a rational recurrence the induction assumption must justify any denominator or inequality manipulation. For $u_k=\frac1{k+1}$ with $k\geq0$, $1+u_k>0$.


:::


::: {.keybox title="Stop and Think"}


Why is it insufficient to check that $F(k+1)=g(F(k))$ if $u_1$ is given?


:::


### Your Turn


**7.4-Y1.** The sequence is defined by $u_0=2$ and $u_{n+1}=2 u_n - 1$. Prove by induction that $u_n=2^{n} + 1$ for all integers $n\geq 0$.


**7.4-Y2.** The sequence is defined by $u_1=1$ and $u_{n+1}=\frac{u_n}{3} + 2$. Prove by induction that $u_n=3 - 2 \cdot 3^{1 - n}$ for all integers $n\geq 1$.


### Independent Practice


**7.4-P1.** The sequence is defined by $u_1=1$ and $u_{n+1}=4 u_n + 3$. Prove by induction that $u_n=2 \cdot 4^{n - 1} - 1$ for all integers $n\geq 1$.


**7.4-P2.** Given $u_0=5$, $u_{n+1}=2u_n-6$, calculate the first four terms. Conjecture and prove a formula for $u_n$.


**7.4-P3.** The sequence is defined by $u_0=1$ and $u_{n+1}=\frac{u_n}{2 u_n + 1}$. Prove by induction that $u_n=\frac{1}{2 n + 1}$ for all integers $n\geq 0$.


**7.4-P4.** The sequence is defined by $u_0=3$ and $u_{n+1}=4 - u_n$. Prove by induction that $u_n=\left(-1\right)^{n} + 2$ for all integers $n\geq 0$.


**7.4-P5.** A sequence satisfies $u_1=4$ and $u_{n+1}=u_n+2n+1$. Prove that $u_n=n^2+3$ for every positive integer $n$.


**7.4-P6.** For $u_1=5$, $u_{n+1}=2u_n-3$, a student conjectures $u_n=2^n+2$. Find the first failed case and correct the conjecture. Prove it.


---


## Lesson 7.5: Bounds and monotonicity of sequences

**Learning goals.** Prove recurrence bounds using sign-safe algebra; deduce monotonicity; practise one elementary exponential inequality.


### 1. Prove the bound before using it
To prove $u_n<L$, a useful step is to express $L-u_{k+1}$ in terms of $L-u_k$. To prove that a sequence increases, study $u_{k+1}-u_k$; to prove it decreases, study $u_k-u_{k+1}$. Do not multiply an inequality by an expression of unknown sign.


![A bounded increasing sequence: the graph suggests a claim, but the inequalities below supply the proof.](diagrams/05_bounded.svg)


::: {.keybox title="Two different assertions"}


A sequence is bounded above by $L$ if $u_n\leq L$ for every allowed $n$. It is increasing if $u_{n+1}>u_n$ at every step. A bound alone does not imply monotonicity. In many examination questions the first part establishes the bound, and the second uses it to determine the sign of a difference.


:::


### Worked Example 7.5.1: Show boundedness, then deduce monotonicity

Let $u_1=1$ and $u_{n+1}=\frac{u_n+4}{3}$. (a) Prove by induction that $u_n<2$ for all positive integers $n$. (b) Hence show that $u_n$ is strictly increasing.

**Solution.** **(a) Base:** $1<2$. Assume $u_k<2$ for arbitrary $k\geq1$. Then $2-u_{k+1}=2-\frac{u_k+4}{3}=\frac{2-u_k}{3}>0$. Hence $u_{k+1}<2$. By induction, $u_n<2$ for all $n\geq1$. **(b)** $u_{n+1}-u_n=\frac{4-2u_n}{3}=\frac{2(2-u_n)}3>0$ by (a); the sequence is strictly increasing.


### Worked Example 7.5.2: Prove a two-sided bound

Let $v_1=2$ and $v_{n+1}=\frac{v_n+3}{v_n+1}$. Prove by induction that $1<v_n\leq2$ for all positive integers $n$.

**Solution.** Base: $1<2\leq2$. Assume $1<v_k\leq2$. The denominator $v_k+1>0$. Now $v_{k+1}-1=\frac2{v_k+1}>0$, while $2-v_{k+1}=\frac{v_k-1}{v_k+1}>0$. So $1<v_{k+1}<2$, which implies the required bound. By induction $1<v_n\leq2$ for every $n\geq1$.


### Worked Example 7.5.3: An algebraic inequality

Prove by induction that $5^n\geq1+4n$ for all non-negative integers $n$. State when equality occurs.

**Solution.** Base: $5^0=1$. Assume $5^k\geq1+4k$. Multiply by 5, a positive number: $5^{k+1}\geq5+20k=1+4(k+1)+16k\geq1+4(k+1)$. Induction proves the inequality. Equality holds at $n=0,1$; for $k\geq1$, the extra $16k$ is positive, so all $n\geq2$ give strict inequality.


::: {.tipbox title="Common mistake / Exam tip"}


If using a bound such as $u_k>3$ to infer a positive denominator, state it. Do not write $u_{k+1}>u_k$ merely because both values are below the same upper bound.


:::


::: {.keybox title="Stop and Think"}


If $u_k>2$ and $u_{k+1}=\frac{5u_k-2}{u_k+2}$, what must be checked before using the sign of $u_{k+1}-2$?


:::


### Your Turn


**7.5-Y1.** Let $u_1=7$ and $u_{n+1}=\frac{u_n+10}{3}$. Prove $u_n>5$, and hence show that it decreases.


**7.5-Y2.** The sequence satisfies $u_1=3$ and $u_{n+1}=\frac{2u_n+3}{u_n+2}$. Prove by induction that $1<u_n\leq3$ for every positive integer $n$.


### Independent Practice


**7.5-P1.** Let $u_1=3$ and $u_{n+1}=\frac{2u_n+8}{3}$. Prove that $3\leq u_n<8$ and then decide whether it is increasing or decreasing.


**7.5-P2.** Given $w_1=4$ and $w_{n+1}=\frac{4w_n}{w_n+1}$, prove that $w_n>3$ and hence show that it is decreasing.


**7.5-P3.** Let $u_1=2$ and $u_{n+1}=\frac{3u_n+4}{u_n+2}$. Show by induction that $2\leq u_n<4$. Explain why the recurrence is defined for every positive integer $n$.


**7.5-P4.** Using mathematical induction, show that $\left(\frac32\right)^n\geq1+\frac n2$ for all non-negative integers $n$. Determine when equality holds.


---


## Lesson 7.6: Induction for matrix powers

**Learning goals.** Calculate initial powers, conjecture a general matrix formula and prove it by ordered multiplication.


### 1. The bridge is multiplication
For a square matrix $A$, $A^{k+1}=A^kA$. In an induction proof, replace $A^k$ by the hypothesised matrix and perform the full multiplication. Do not raise individual entries to the power $k$.

For upper triangular matrices, compute the first few powers to identify a pattern in the off-diagonal entry. For non-triangular matrices, look for a common scalar factor or a matrix identity that simplifies the powers. Matrix multiplication is generally not commutative; maintain the order in the problem.


::: {.keybox title="Base and conclusion"}


If the question starts at $n=0$, use $A^0=I$. For positive integers, compare the claimed matrix at $n=1$ with $A$. The inductive step must establish equality of every entry, not merely one entry or the determinant.


:::


### Worked Example 7.6.1: A linear off-diagonal term

Let $A=\begin{pmatrix}1&3\\0&1\end{pmatrix}$. Find $A^2,A^3$, conjecture a formula for $A^n$, and prove it for all positive integers $n$.

**Solution.** Calculate the first powers:


$$A^2=\begin{pmatrix}1 & 6\\0 & 1\end{pmatrix},\qquad A^3=\begin{pmatrix}1 & 9\\0 & 1\end{pmatrix}.$$


Together with $A$ these suggest the formula $A^n=\begin{pmatrix}1 & 3 n\\0 & 1\end{pmatrix}$.

**Base case.** $A^1=\begin{pmatrix}1 & 3\\0 & 1\end{pmatrix}$, equal to the claimed expression at $n=1$.

**Inductive hypothesis.** Assume $A^k=\begin{pmatrix}1 & 3 k\\0 & 1\end{pmatrix}$ for some integer $k\geq 1$.

**Inductive step.** Use $A^{k+1}=A^kA$ and multiply in this order.


$$\begin{aligned}A^{k+1}&=\begin{pmatrix}1 & 3 k\\0 & 1\end{pmatrix}\begin{pmatrix}1 & 3\\0 & 1\end{pmatrix}\\&=\begin{pmatrix}1 & 3 k + 3\\0 & 1\end{pmatrix}\\&=\begin{pmatrix}1 & 3 k + 3\\0 & 1\end{pmatrix}.\end{aligned}$$


This matches the claimed formula at $k+1$.

**Conclusion.** Since $P_1$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 1$, the result follows by mathematical induction for every integer $n\geq 1$.


### Worked Example 7.6.2: Different diagonal powers

Let $A=\begin{pmatrix}2 & 1\\0 & 3\end{pmatrix}$. Prove that $A^n=\begin{pmatrix}2^{n} & - 2^{n} + 3^{n}\\0 & 3^{n}\end{pmatrix}$ for all integers $n\geq 1$.

**Solution.** **Base case.** $A^1=\begin{pmatrix}2 & 1\\0 & 3\end{pmatrix}$, equal to the claimed expression at $n=1$.

**Inductive hypothesis.** Assume $A^k=\begin{pmatrix}2^{k} & - 2^{k} + 3^{k}\\0 & 3^{k}\end{pmatrix}$ for some integer $k\geq 1$.

**Inductive step.** Use $A^{k+1}=A^kA$ and multiply in this order.


$$\begin{aligned}A^{k+1}&=\begin{pmatrix}2^{k} & - 2^{k} + 3^{k}\\0 & 3^{k}\end{pmatrix}\begin{pmatrix}2 & 1\\0 & 3\end{pmatrix}\\&=\begin{pmatrix}2^{k + 1} & - 2^{k + 1} + 3^{k + 1}\\0 & 3^{k + 1}\end{pmatrix}\\&=\begin{pmatrix}2^{k + 1} & - 2^{k + 1} + 3^{k + 1}\\0 & 3^{k + 1}\end{pmatrix}.\end{aligned}$$


This matches the claimed formula at $k+1$.

**Conclusion.** Since $P_1$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 1$, the result follows by mathematical induction for every integer $n\geq 1$.


### Worked Example 7.6.3: A non-triangular matrix

Let $A=\begin{pmatrix}2 & 1\\1 & 2\end{pmatrix}$. Prove that $A^n=\begin{pmatrix}\frac{3^{n}}{2} + \frac{1}{2} & \frac{3^{n}}{2} - \frac{1}{2}\\\frac{3^{n}}{2} - \frac{1}{2} & \frac{3^{n}}{2} + \frac{1}{2}\end{pmatrix}$ for all integers $n\geq 0$.

**Solution.** **Base case.** $A^0=\begin{pmatrix}1 & 0\\0 & 1\end{pmatrix}$, equal to the claimed expression at $n=0$.

**Inductive hypothesis.** Assume $A^k=\begin{pmatrix}\frac{3^{k}}{2} + \frac{1}{2} & \frac{3^{k}}{2} - \frac{1}{2}\\\frac{3^{k}}{2} - \frac{1}{2} & \frac{3^{k}}{2} + \frac{1}{2}\end{pmatrix}$ for some integer $k\geq 0$.

**Inductive step.** Use $A^{k+1}=A^kA$ and multiply in this order.


$$\begin{aligned}A^{k+1}&=\begin{pmatrix}\frac{3^{k}}{2} + \frac{1}{2} & \frac{3^{k}}{2} - \frac{1}{2}\\\frac{3^{k}}{2} - \frac{1}{2} & \frac{3^{k}}{2} + \frac{1}{2}\end{pmatrix}\begin{pmatrix}2 & 1\\1 & 2\end{pmatrix}\\&=\begin{pmatrix}\frac{3 \cdot 3^{k}}{2} + \frac{1}{2} & \frac{3 \cdot 3^{k}}{2} - \frac{1}{2}\\\frac{3 \cdot 3^{k}}{2} - \frac{1}{2} & \frac{3 \cdot 3^{k}}{2} + \frac{1}{2}\end{pmatrix}\\&=\begin{pmatrix}\frac{3^{k + 1}}{2} + \frac{1}{2} & \frac{3^{k + 1}}{2} - \frac{1}{2}\\\frac{3^{k + 1}}{2} - \frac{1}{2} & \frac{3^{k + 1}}{2} + \frac{1}{2}\end{pmatrix}.\end{aligned}$$


This matches the claimed formula at $k+1$.

**Conclusion.** Since $P_0$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 0$, the result follows by mathematical induction for every integer $n\geq 0$.


::: {.tipbox title="Common mistake / Exam tip"}


The power of a matrix is a repeated matrix product. Never take entry-by-entry powers. Avoid switching to eigenvalues or diagonalisation; that is unnecessary for these FP1 induction questions.


:::


::: {.keybox title="Stop and Think"}


If $A^2=I$, what are the possible values of $A^n$ for positive integers $n$? Is $A^n=I$ always correct?


:::


### Your Turn


**7.6-Y1.** Let $A=\begin{pmatrix}1 & 0\\2 & 1\end{pmatrix}$. Prove that $A^n=\begin{pmatrix}1 & 0\\2 n & 1\end{pmatrix}$ for all integers $n\geq 1$.


**7.6-Y2.** Let $A=\begin{pmatrix}3 & 2\\0 & 3\end{pmatrix}$. Prove that $A^n=\begin{pmatrix}3^{n} & 2 \cdot 3^{n - 1} n\\0 & 3^{n}\end{pmatrix}$ for all integers $n\geq 1$.


### Independent Practice


**7.6-P1.** Let $A=\begin{pmatrix}1 & 2\\0 & 2\end{pmatrix}$. Prove that $A^n=\begin{pmatrix}1 & 2 \cdot 2^{n} - 2\\0 & 2^{n}\end{pmatrix}$ for all integers $n\geq 0$.


**7.6-P2.** Let $A=\begin{pmatrix}2 & 0\\1 & 1\end{pmatrix}$. Prove that $A^n=\begin{pmatrix}2^{n} & 0\\2^{n} - 1 & 1\end{pmatrix}$ for all integers $n\geq 1$.


**7.6-P3.** The matrix $A=\begin{pmatrix}0&1\\1&0\end{pmatrix}$. Show $A^2=I$. Conjecture a single formula involving $(-1)^n$ for $A^n$ and prove it by induction for all non-negative integers.


**7.6-P4.** Let $A=\begin{pmatrix}1 & 1 & 0\\0 & 1 & 1\\0 & 0 & 1\end{pmatrix}$. Prove that $A^n=\begin{pmatrix}1 & n & \frac{n \left(n - 1\right)}{2}\\0 & 1 & n\\0 & 0 & 1\end{pmatrix}$ for all integers $n\geq 1$.


**7.6-P5.** Let $A=\begin{pmatrix}3 & 1\\1 & 3\end{pmatrix}$. Prove that $A^n=\begin{pmatrix}\frac{2^{n}}{2} + \frac{4^{n}}{2} & - \frac{2^{n}}{2} + \frac{4^{n}}{2}\\- \frac{2^{n}}{2} + \frac{4^{n}}{2} & \frac{2^{n}}{2} + \frac{4^{n}}{2}\end{pmatrix}$ for all integers $n\geq 1$.


**7.6-P6.** A matrix $B=\begin{pmatrix}2&1\\0&2\end{pmatrix}$ has $B^2=\begin{pmatrix}4&4\\0&4\end{pmatrix}$. Find $B^3$ and conjecture a formula for $B^n$. Prove it by induction.


---


## Lesson 7.7: Induction for higher derivatives

**Learning goals.** Prove general derivative formulae using chain and product rules; recognise the number of differentiations in each step.


### 1. Differentiate the hypothesis
Write $f^{(n)}$ for the $n$th derivative; $f^{(0)}=f$. If the claim concerns $f^{(n)}$, differentiate the assumed formula once to obtain $f^{(k+1)}$. If it concerns $f^{(2n)}$, differentiate it twice; for $f^{(4n)}$, four times. In the base case perform the required number of differentiations.

The chain rule contributes a factor at each step; the product rule may change both a polynomial factor and an exponential factor. For trigonometric functions, note the cycle of signs. Keep factorials in a form that makes $(k+1)!=(k+1)k!$ visible.


::: {.keybox title="Prove a derivative identity"}


Assume $f^{(k)}(x)=G_k(x)$ as an identity in $x$ on its domain. Then $f^{(k+1)}(x)=\frac{\mathrm d}{\mathrm dx}G_k(x)$. Use the ordinary rules of differentiation to show that this is $G_{k+1}(x)$.


:::


### Worked Example 7.7.1: Find a pattern using the product rule

Let $f(x)=(3x+2)e^x$. Find its first three derivatives. Conjecture $f^{(n)}(x)$ and prove the result by induction.

**Solution.** The first three derivatives are


$$\begin{aligned}f^{\prime}(x)&=\left(3 x + 2\right) e^{x} + 3 e^{x}\\f^{\prime\prime}(x)&=\left(3 x + 8\right) e^{x}\\f^{\prime\prime\prime}(x)&=\left(3 x + 11\right) e^{x}.\end{aligned}$$


The coefficient pattern suggests $f^{(n)}(x)=\left(3 n + 3 x + 2\right) e^{x}$.

**Base case.** Differentiating 1 time(s) gives $f^{(1)}(x)=\left(3 x + 2\right) e^{x} + 3 e^{x}$, equal to the formula at $n=1$.

**Inductive hypothesis.** For arbitrary integer $k\geq 1$, assume $f^{(k)}(x)=\left(3 k + 3 x + 2\right) e^{x}$.

**Inductive step.** Differentiate the assumed identity 1 more time(s).


$$\begin{aligned}f^{(k+1)}(x)&=\frac{\mathrm d}{\mathrm dx}\left(\left(3 k + 3 x + 2\right) e^{x}\right)\\&=\left(3 k + 3 x + 2\right) e^{x} + 3 e^{x}\\&=\left(3 k + 3 x + 5\right) e^{x}.\end{aligned}$$


The last expression is the formula for $n=k+1$.

**Conclusion.** Since $P_1$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 1$, the result follows by mathematical induction for every integer $n\geq 1$.


### Worked Example 7.7.2: A factorial and a chain factor

For $x\ne-\frac12$, let $f(x)=\frac1{2x+1}$. Prove that $f^{(n)}(x)=\frac{(-2)^n n!}{(2x+1)^{n+1}}$ for all non-negative integers $n$.

**Solution.** **Base case.** Differentiating 0 time(s) gives $f^{(0)}(x)=\frac{1}{2 x + 1}$, equal to the formula at $n=0$.

**Inductive hypothesis.** For arbitrary integer $k\geq 0$, assume $f^{(k)}(x)=\left(-2\right)^{k} \left(2 x + 1\right)^{- k - 1} k!$.

**Inductive step.** Differentiate the assumed identity 1 more time(s).


$$\begin{aligned}f^{(k+1)}(x)&=\frac{\mathrm d}{\mathrm dx}\left(\left(-2\right)^{k} \left(2 x + 1\right)^{- k - 1} k!\right)\\&=\frac{\left(-2\right)^{k} \left(- 2 k - 2\right) \left(2 x + 1\right)^{- k - 1} k!}{2 x + 1}\\&=\left(-2\right)^{k + 1} \left(2 x + 1\right)^{- k - 2} \left(k + 1\right)!.\end{aligned}$$


The last expression is the formula for $n=k+1$.

**Conclusion.** Since $P_0$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 0$, the result follows by mathematical induction for every integer $n\geq 0$.


### Worked Example 7.7.3: Two differentiations per step

For $f(x)=\sin{\left(3 x \right)}$, prove by mathematical induction that $f^{(2n)}(x)=\left(-9\right)^{n} \sin{\left(3 x \right)}$ for every integer $n\geq 1$.

**Solution.** **Base case.** Differentiating 2 time(s) gives $f^{(2)}(x)=- 9 \sin{\left(3 x \right)}$, equal to the formula at $n=1$.

**Inductive hypothesis.** For arbitrary integer $k\geq 1$, assume $f^{(2k)}(x)=\left(-9\right)^{k} \sin{\left(3 x \right)}$.

**Inductive step.** Differentiate the assumed identity 2 more time(s).


$$\begin{aligned}f^{(2(k+1))}(x)&=\frac{\mathrm d^2}{\mathrm dx^2}\left(\left(-9\right)^{k} \sin{\left(3 x \right)}\right)\\&=- 9 \left(-9\right)^{k} \sin{\left(3 x \right)}\\&=\left(-9\right)^{k + 1} \sin{\left(3 x \right)}.\end{aligned}$$


The last expression is the formula for $n=k+1$.

**Conclusion.** Since $P_1$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 1$, the result follows by mathematical induction for every integer $n\geq 1$.


::: {.tipbox title="Common mistake / Exam tip"}


Check the derivative order in the target. A chain factor, a sign or the term arising from the product rule must be carried through the step.


:::


::: {.keybox title="Stop and Think"}


In a proof about $f^{(2n)}(x)$ a student differentiates $f^{(2k)}$ once and calls the result $f^{(2k+2)}$. Correct the mistake.


:::


### Your Turn


**7.7-Y1.** For $f(x)=e^{4 x}$, prove by mathematical induction that $f^{(n)}(x)=4^{n} e^{4 x}$ for every integer $n\geq 1$.


**7.7-Y2.** For $f(x)=x e^{2 x}$, prove by mathematical induction that $f^{(n)}(x)=2^{n - 1} \left(n + 2 x\right) e^{2 x}$ for every integer $n\geq 1$.


### Independent Practice


**7.7-P1.** For $f(x)=\frac{1}{x + 3}$, with $x\ne-3$, prove by mathematical induction that $f^{(n)}(x)=\left(-1\right)^{n} \left(x + 3\right)^{- n - 1} n!$ for every integer $n\geq 0$.


**7.7-P2.** For $f(x)=\cos{\left(2 x \right)}$, prove by mathematical induction that $f^{(2n)}(x)=\left(-4\right)^{n} \cos{\left(2 x \right)}$ for every integer $n\geq 0$.


**7.7-P3.** For $f(x)=\sin{\left(x \right)}$, prove by mathematical induction that $f^{(n)}(x)=\sin{\left(\frac{\pi n}{2} + x \right)}$ for every integer $n\geq 0$.


**7.7-P4.** For $f(x)=\left(2 x - 1\right) e^{- x}$, prove by mathematical induction that


$$f^{(n)}(x)=\left(-1\right)^{n} \left(- 2 n + 2 x - 1\right) e^{- x}$$


for every integer $n\geq 0$.


**7.7-P5.** For $x>0$ calculate the first three derivatives of $\ln x$. Conjecture the $n$th derivative and prove the result for all positive integers $n$.


**7.7-P6.** Show by induction that $\frac{\mathrm d^n}{\mathrm dx^n}(x^2e^x)=e^x\big[x^2+2nx+n(n-1)\big]$ for non-negative integers $n$.


---


## Lesson 7.8: Conjectures and mixed examination problems

**Learning goals.** Choose the appropriate inductive bridge, derive a conjecture when needed and write logically complete multi-part proofs.


### 1. Plan the proof before doing algebra
Ask: What is indexed by $n$? Where does the assertion start? What does $P_{k+1}$ look like? Which operation turns $P_k$ into the next case? For a sum add one term; for a recurrence apply its update; for powers of a matrix multiply by the matrix; for derivatives differentiate the assumed identity; for divisibility isolate a multiple; for an inequality preserve signs.

### 2. Formulate a conjecture without mistaking it for proof
Compute a small number of meaningful cases. Seek a structural pattern in the factors, signs, powers or coefficients rather than guessing from decimal approximations alone. A candidate formula must be established for the whole domain by a valid argument. When a question says **hence**, use the preceding result, even if another approach would eventually give the same answer.


### Worked Example 7.8.1: Conjecture a finite sum

Let $S_n=\sum_{r=1}^n r(r+1)$. Calculate $S_1,S_2,S_3$. Suggest a factorised expression for $S_n$ and prove it. Hence find $\sum_{r=11}^{20}r(r+1)$.

**Solution.** The first three sums are $S_1=2$, $S_2=8$, $S_3=20$. A conjecture consistent with these values and the pattern of terms is $S_n=\frac{n \left(n + 1\right) \left(n + 2\right)}{3}$. This is not yet a proof.

Let $P_n$ be the assertion $\sum_{r=1}^{n}\left(r \left(r + 1\right)\right)=\frac{n \left(n + 1\right) \left(n + 2\right)}{3}$.

**Base case.** At $n=1$ the sum is $2$, and the proposed right-hand side is $2$. Therefore $P_1$ is true.

**Inductive hypothesis.** Assume $P_k$ is true for some integer $k\geq 1$, so $S_k=\frac{k \left(k + 1\right) \left(k + 2\right)}{3}$.

**Inductive step.** Add the next term, with index $r=k+1$:


$$\begin{aligned}S_{k+1}&=S_k+\left(k + 1\right) \left(k + 2\right)\\&=\frac{k \left(k + 1\right) \left(k + 2\right)}{3}+\left(k + 1\right) \left(k + 2\right)\\&=\frac{\left(k + 1\right) \left(k + 2\right) \left(k + 3\right)}{3}.\end{aligned}$$


This is precisely the asserted formula with $n=k+1$. Thus $P_k\Rightarrow P_{k+1}$.

**Conclusion.** Since $P_1$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 1$, the result follows by mathematical induction for every integer $n\geq 1$. **Hence** $\sum_{r=11}^{20}r(r+1)=S_{20}-S_{10}=\frac{20\cdot21\cdot22}{3}-\frac{10\cdot11\cdot12}{3}=3080-440=2640$.


### Worked Example 7.8.2: Link a bound to a recurrence

Let $a_1=6$, $a_{n+1}=\frac{3a_n+5}{4}$. (a) Prove $a_n>5$ for all positive integers. (b) Deduce that $a_n$ is decreasing. (c) Conjecture an explicit expression and verify it by induction.

**Solution.** **(a)** $a_1=6>5$. If $a_k>5$, then $a_{k+1}-5=\frac34(a_k-5)>0$. Hence $a_n>5$ by induction. **(b)** $a_{n+1}-a_n=\frac{5-a_n}4<0$. **(c)** Since $a_{n+1}-5=\frac34(a_n-5)$ and $a_1-5=1$, conjecture $a_n=5+(\frac34)^{n-1}$. This matches $a_1$. Assuming it at $k$, $a_{k+1}=5+\frac34(a_k-5)=5+(\frac34)^k$, the result at $k+1$. By induction the expression holds for all positive integers.


### Worked Example 7.8.3: Discover and verify a matrix pattern

Let $A=\begin{pmatrix}1&2\\2&1\end{pmatrix}$. Calculate $A^2,A^3$. Conjecture a formula for $A^n$ in terms of $3^n$ and $(-1)^n$, and prove it by induction.

**Solution.** Calculate the first powers:


$$A^2=\begin{pmatrix}5 & 4\\4 & 5\end{pmatrix},\qquad A^3=\begin{pmatrix}13 & 14\\14 & 13\end{pmatrix}.$$


Together with $A$ these suggest the formula $A^n=\begin{pmatrix}\frac{\left(-1\right)^{n}}{2} + \frac{3^{n}}{2} & - \frac{\left(-1\right)^{n}}{2} + \frac{3^{n}}{2}\\- \frac{\left(-1\right)^{n}}{2} + \frac{3^{n}}{2} & \frac{\left(-1\right)^{n}}{2} + \frac{3^{n}}{2}\end{pmatrix}$.

**Base case.** $A^1=\begin{pmatrix}1 & 2\\2 & 1\end{pmatrix}$, equal to the claimed expression at $n=1$.

**Inductive hypothesis.** Assume $A^k=\begin{pmatrix}\frac{\left(-1\right)^{k}}{2} + \frac{3^{k}}{2} & - \frac{\left(-1\right)^{k}}{2} + \frac{3^{k}}{2}\\- \frac{\left(-1\right)^{k}}{2} + \frac{3^{k}}{2} & \frac{\left(-1\right)^{k}}{2} + \frac{3^{k}}{2}\end{pmatrix}$ for some integer $k\geq 1$.

**Inductive step.** Use $A^{k+1}=A^kA$ and multiply in this order.


$$\begin{aligned}A^{k+1}&=\begin{pmatrix}\frac{\left(-1\right)^{k}}{2} + \frac{3^{k}}{2} & - \frac{\left(-1\right)^{k}}{2} + \frac{3^{k}}{2}\\- \frac{\left(-1\right)^{k}}{2} + \frac{3^{k}}{2} & \frac{\left(-1\right)^{k}}{2} + \frac{3^{k}}{2}\end{pmatrix}\begin{pmatrix}1 & 2\\2 & 1\end{pmatrix}\\&=\begin{pmatrix}- \frac{\left(-1\right)^{k}}{2} + \frac{3 \cdot 3^{k}}{2} & \frac{\left(-1\right)^{k}}{2} + \frac{3 \cdot 3^{k}}{2}\\\frac{\left(-1\right)^{k}}{2} + \frac{3 \cdot 3^{k}}{2} & - \frac{\left(-1\right)^{k}}{2} + \frac{3 \cdot 3^{k}}{2}\end{pmatrix}\\&=\begin{pmatrix}\frac{\left(-1\right)^{k + 1}}{2} + \frac{3^{k + 1}}{2} & - \frac{\left(-1\right)^{k + 1}}{2} + \frac{3^{k + 1}}{2}\\- \frac{\left(-1\right)^{k + 1}}{2} + \frac{3^{k + 1}}{2} & \frac{\left(-1\right)^{k + 1}}{2} + \frac{3^{k + 1}}{2}\end{pmatrix}.\end{aligned}$$


This matches the claimed formula at $k+1$.

**Conclusion.** Since $P_1$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 1$, the result follows by mathematical induction for every integer $n\geq 1$.


::: {.tipbox title="Common mistake / Exam tip"}


Do not stop at a guessed expression. Present the base case, the exact hypothesis, a logically valid forward implication and the conclusion on the stated domain.


:::


::: {.keybox title="Stop and Think"}


A candidate formula matches $n=1,2,3$. Which statement is justified: it has been proved, it is a plausible conjecture, or it must be false?


:::


### Your Turn


**7.8-Y1.** Prove by induction that $13^{n} - 1$ is divisible by $12$ for every integer $n\geq 0$.


**7.8-Y2.** Find $f^{\prime},f^{\prime\prime},f^{\prime\prime\prime}$ for $f(x)=(x-1)e^x$. Formulate a conjecture and prove it for $n\geq0$.


### Examination practice


**7.8-P1.** Prove by mathematical induction that $\sum_{r=1}^n r(2r+1)=\frac{n(n+1)(4n+5)}6$ for all positive integers $n$. **[6 marks]**


**7.8-P2.** Show, using induction, that $5^{2n}-1$ is divisible by 24 for every non-negative integer $n$. **[6 marks]**


**7.8-P3.** The sequence $u_1=1$, $u_{n+1}=\frac{u_n+4}{2}$ is given. (a) Find $u_2,u_3,u_4$. (b) Conjecture a formula for $u_n$ and prove it by induction. **[7 marks]**


**7.8-P4.** Let $u_1=8$ and $u_{n+1}=\frac{5u_n}{u_n+1}$. (a) Prove by induction that $u_n>4$ for all positive integers $n$. (b) Hence prove that $u_{n+1}<u_n$ for all positive integers $n$. **[8 marks]**


**7.8-P5.** For $A=\begin{pmatrix}4&3\\0&1\end{pmatrix}$, calculate $A^2$ and $A^3$, conjecture $A^n$ and prove the conjecture by induction. **[8 marks]**


**7.8-P6.** For $f(x)=(x+2)e^{3x}$, find $f^{\prime}(x),f^{\prime\prime}(x)$ and $f^{\prime\prime\prime}(x)$. Conjecture an expression for $f^{(n)}(x)$ and establish it by mathematical induction. **[8 marks]**


**7.8-P7.** It is given that $T_n=\sum_{r=1}^n(r+1)(r+1)!$. (a) Calculate $T_1,T_2,T_3$. (b) Conjecture a formula for $T_n$. (c) Prove it by induction. (d) Deduce the value of $\sum_{r=5}^{8}(r+1)(r+1)!$. **[9 marks]**


**7.8-P8.** A student wants to prove that $n^3+2n$ is divisible by 3 for every positive integer. Their proof assumes that $(k+1)^3+2(k+1)=3m$ and deduces $k^3+2k=3m-3(k^2+k+1)$. Explain the logical error. Give a corrected proof. **[7 marks]**


**7.8-P9.** Let $B=\begin{pmatrix}1&2\\0&1\end{pmatrix}$. (a) Prove by induction that $B^n=\begin{pmatrix}1&2n\\0&1\end{pmatrix}$ for non-negative integers $n$. (b) Given $B^p\begin{pmatrix}3\\2\end{pmatrix}=\begin{pmatrix}31\\2\end{pmatrix}$, determine the non-negative integer $p$. **[7 marks]**


**7.8-P10.** The sequence satisfies $a_1=2$ and $a_{n+1}=3a_n+4$. (a) Find $a_2,a_3,a_4$ and conjecture a formula for $a_n$. (b) Prove your conjecture by induction. (c) Deduce a simplified formula for $\sum_{r=1}^n(a_r+2)$. **[8 marks]**


---


## Revision Sheet


### The proof structure
**Base case:** verify the first allowed integer $n=n_0$. **Hypothesis:** assume the precise claim $P_k$ for arbitrary integer $k\geq n_0$. **Step:** use the hypothesis to prove $P_{k+1}$. **Conclusion:** state that the claim follows for every integer $n\geq n_0$.

| Context | Inductive bridge |
|---|---|
| Finite sum | $S_{k+1}=S_k+u_{k+1}$ |
| Divisibility | $f(k+1)=cf(k)+d\,g(k)$ with integer coefficients and $g(k)$ integer |
| Recurrence | Substitute the assumed value or bound into the next-term rule |
| Inequality | Preserve order; justify the signs of multipliers and denominators |
| Matrix powers | $A^{k+1}=A^kA$ |
| Derivatives | Differentiate the assumed identity the required number of times |

### Self-assessment checklist
- Have I used the correct starting integer, including any restrictions?
- Have I explicitly stated the inductive hypothesis at arbitrary $k$?
- Have I shown the algebra or reasoning connecting $P_k$ to $P_{k+1}$?
- Did I avoid assuming the conclusion, or merely checking numerical cases?
- For a divisibility proof, have I established that the remaining factor is an integer?
- For a recurrence, have I checked required domains and denominator signs?
- For a matrix, have I justified all entries and used actual matrix multiplication?
- Have I concluded for exactly the integer domain in the question?

**MF19 note.** The three standard power-sum formulae are provided. Mathematical induction is a method of proof, not a supplied formula. If a question expressly requires induction, a formula quoted from MF19 or a correct answer alone is not sufficient.


---


## Teacher solutions and self-assessment

Do not assess mastery solely from a final answer. Accept equivalent vector equations, alternative valid methods and logically complete proofs. The explanations below indicate essential reasoning; mark allocations are suggested, not official.


### Lesson 7.1: The principle of mathematical induction


**Stop and Think.** No. The implication only carries truth forward from 3. The conclusion is all integers $n\geq3$; no claim about $n=2$ is justified.


**7.1-Y1.** **Base case.** The formula gives $u_0=2$, which is the stated initial value.

**Inductive hypothesis.** Assume that $u_k=2 \cdot 3^{k}$ for some integer $k\geq 0$.

**Inductive step.** The recurrence gives


$$\begin{aligned}u_{k+1}&=3 u_k\\&=6 \cdot 3^{k}\\&=2 \cdot 3^{k + 1}.\end{aligned}$$


This is the formula at $n=k+1$, so $P_k\Rightarrow P_{k+1}$.

**Conclusion.** Since $P_0$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 0$, the result follows by mathematical induction for every integer $n\geq 0$.


**7.1-Y2.** It establishes only five cases. A proof needs a valid base case and a general implication from any allowed $k$ to $k+1$. A counterexample may occur after 5.


**7.1-P1.** Base: $u_0=4=4+3(0)$. Assume $u_k=4+3k$ for arbitrary $k\geq0$. Then $u_{k+1}=4+3k+3=4+3(k+1)$. Hence $P_k\Rightarrow P_{k+1}$, and induction establishes the claim for every integer $n\geq0$.


**7.1-P2.** The direction of implication is reversed. To carry truth forward from $P_1$, prove $P_k\Rightarrow P_{k+1}$ for every $k\geq1$, not its converse.


**7.1-P3.** At $n=2$, $S_2=3=2^2-1$. Assume $S_k=k^2-1$ for arbitrary $k\geq2$. Then $S_{k+1}=k^2-1+2(k+1)-1=(k+1)^2-1$. Thus the result follows by induction for all integers $n\geq2$.


**7.1-P4.** Base: $4(2)-1=7$. Assume $a_k=4k-1$ for $k\geq2$. Then $a_{k+1}=4k-1+4=4(k+1)-1$. Conclusion: the identity is true for all integers $n\geq2$.


**7.1-P5.** At $n=17$, $17^2+17+17=17\times19$. A finite list of successful tests cannot prove a universal claim.


**7.1-P6.** Since $P_0$ is true and $P_k\Rightarrow P_{k+1}$ for every non-negative integer $k$, by mathematical induction $P_n$ is true for all non-negative integers $n$.


### Lesson 7.2: Induction for summations


**Stop and Think.** Add $2(k+1)+1=2k+3$. The term $2k+1$ is already included in $S_k$.


**7.2-Y1.** Let $P_n$ be the assertion $\sum_{r=1}^{n}\left(3 r - 2\right)=\frac{n \left(3 n - 1\right)}{2}$.

**Base case.** At $n=1$ the sum is $1$, and the proposed right-hand side is $1$. Therefore $P_1$ is true.

**Inductive hypothesis.** Assume $P_k$ is true for some integer $k\geq 1$, so $S_k=\frac{k \left(3 k - 1\right)}{2}$.

**Inductive step.** Add the next term, with index $r=k+1$:


$$\begin{aligned}S_{k+1}&=S_k+3 k + 1\\&=\frac{k \left(3 k - 1\right)}{2}+3 k + 1\\&=\frac{\left(k + 1\right) \left(3 k + 2\right)}{2}.\end{aligned}$$


This is precisely the asserted formula with $n=k+1$. Thus $P_k\Rightarrow P_{k+1}$.

**Conclusion.** Since $P_1$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 1$, the result follows by mathematical induction for every integer $n\geq 1$.


**7.2-Y2.** Let $P_n$ be the assertion $\sum_{r=1}^{n}\left(r^{2} - r\right)=\frac{n \left(n - 1\right) \left(n + 1\right)}{3}$.

**Base case.** At $n=1$ the sum is $0$, and the proposed right-hand side is $0$. Therefore $P_1$ is true.

**Inductive hypothesis.** Assume $P_k$ is true for some integer $k\geq 1$, so $S_k=\frac{k \left(k^{2} - 1\right)}{3}$.

**Inductive step.** Add the next term, with index $r=k+1$:


$$\begin{aligned}S_{k+1}&=S_k+k \left(k + 1\right)\\&=\frac{k \left(k^{2} - 1\right)}{3}+k \left(k + 1\right)\\&=\frac{k \left(k + 1\right) \left(k + 2\right)}{3}.\end{aligned}$$


This is precisely the asserted formula with $n=k+1$. Thus $P_k\Rightarrow P_{k+1}$.

**Conclusion.** Since $P_1$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 1$, the result follows by mathematical induction for every integer $n\geq 1$.


**7.2-P1.** Let $P_n$ be the assertion $\sum_{r=1}^{n}\left(r \left(r + 3\right)\right)=\frac{n \left(n + 1\right) \left(n + 5\right)}{3}$.

**Base case.** At $n=1$ the sum is $4$, and the proposed right-hand side is $4$. Therefore $P_1$ is true.

**Inductive hypothesis.** Assume $P_k$ is true for some integer $k\geq 1$, so $S_k=\frac{k \left(k + 1\right) \left(k + 5\right)}{3}$.

**Inductive step.** Add the next term, with index $r=k+1$:


$$\begin{aligned}S_{k+1}&=S_k+\left(k + 1\right) \left(k + 4\right)\\&=\frac{k \left(k + 1\right) \left(k + 5\right)}{3}+\left(k + 1\right) \left(k + 4\right)\\&=\frac{\left(k + 1\right) \left(k + 2\right) \left(k + 6\right)}{3}.\end{aligned}$$


This is precisely the asserted formula with $n=k+1$. Thus $P_k\Rightarrow P_{k+1}$.

**Conclusion.** Since $P_1$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 1$, the result follows by mathematical induction for every integer $n\geq 1$.


**7.2-P2.** Let $P_n$ be the assertion $\sum_{r=1}^{n}\left(\left(2 r - 1\right)^{2}\right)=\frac{n \left(2 n - 1\right) \left(2 n + 1\right)}{3}$.

**Base case.** At $n=1$ the sum is $1$, and the proposed right-hand side is $1$. Therefore $P_1$ is true.

**Inductive hypothesis.** Assume $P_k$ is true for some integer $k\geq 1$, so $S_k=\frac{k \left(4 k^{2} - 1\right)}{3}$.

**Inductive step.** Add the next term, with index $r=k+1$:


$$\begin{aligned}S_{k+1}&=S_k+\left(2 k + 1\right)^{2}\\&=\frac{k \left(4 k^{2} - 1\right)}{3}+\left(2 k + 1\right)^{2}\\&=\frac{\left(k + 1\right) \left(2 k + 1\right) \left(2 k + 3\right)}{3}.\end{aligned}$$


This is precisely the asserted formula with $n=k+1$. Thus $P_k\Rightarrow P_{k+1}$.

**Conclusion.** Since $P_1$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 1$, the result follows by mathematical induction for every integer $n\geq 1$.


**7.2-P3.** Let $P_n$ be the assertion $\sum_{r=1}^{n}\left(r^{3}\right)=\frac{n^{2} \left(n + 1\right)^{2}}{4}$.

**Base case.** At $n=1$ the sum is $1$, and the proposed right-hand side is $1$. Therefore $P_1$ is true.

**Inductive hypothesis.** Assume $P_k$ is true for some integer $k\geq 1$, so $S_k=\frac{k^{2} \left(k + 1\right)^{2}}{4}$.

**Inductive step.** Add the next term, with index $r=k+1$:


$$\begin{aligned}S_{k+1}&=S_k+\left(k + 1\right)^{3}\\&=\frac{k^{2} \left(k + 1\right)^{2}}{4}+\left(k + 1\right)^{3}\\&=\frac{\left(k + 1\right)^{2} \left(k + 2\right)^{2}}{4}.\end{aligned}$$


This is precisely the asserted formula with $n=k+1$. Thus $P_k\Rightarrow P_{k+1}$.

**Conclusion.** Since $P_1$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 1$, the result follows by mathematical induction for every integer $n\geq 1$.


**7.2-P4.** Let $P_n$ be the assertion $\sum_{r=1}^{n}\left(r \left(r - 1\right) \left(r + 1\right)\right)=\frac{n \left(n - 1\right) \left(n + 1\right) \left(n + 2\right)}{4}$.

**Base case.** At $n=1$ the sum is $0$, and the proposed right-hand side is $0$. Therefore $P_1$ is true.

**Inductive hypothesis.** Assume $P_k$ is true for some integer $k\geq 1$, so $S_k=\frac{k \left(k - 1\right) \left(k + 1\right) \left(k + 2\right)}{4}$.

**Inductive step.** Add the next term, with index $r=k+1$:


$$\begin{aligned}S_{k+1}&=S_k+k \left(k + 1\right) \left(k + 2\right)\\&=\frac{k \left(k - 1\right) \left(k + 1\right) \left(k + 2\right)}{4}+k \left(k + 1\right) \left(k + 2\right)\\&=\frac{k \left(k + 1\right) \left(k + 2\right) \left(k + 3\right)}{4}.\end{aligned}$$


This is precisely the asserted formula with $n=k+1$. Thus $P_k\Rightarrow P_{k+1}$.

**Conclusion.** Since $P_1$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 1$, the result follows by mathematical induction for every integer $n\geq 1$.


**7.2-P5.** Let $P_n$ be the assertion $\sum_{r=3}^{n}\left(r\right)=\frac{\left(n - 2\right) \left(n + 3\right)}{2}$.

**Base case.** At $n=3$ the sum is $3$, and the proposed right-hand side is $3$. Therefore $P_3$ is true.

**Inductive hypothesis.** Assume $P_k$ is true for some integer $k\geq 3$, so $S_k=\frac{k \left(k + 1\right)}{2} - 3$.

**Inductive step.** Add the next term, with index $r=k+1$:


$$\begin{aligned}S_{k+1}&=S_k+k + 1\\&=\frac{k \left(k + 1\right)}{2} - 3+k + 1\\&=\frac{\left(k - 1\right) \left(k + 4\right)}{2}.\end{aligned}$$


This is precisely the asserted formula with $n=k+1$. Thus $P_k\Rightarrow P_{k+1}$.

**Conclusion.** Since $P_3$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 3$, the result follows by mathematical induction for every integer $n\geq 3$.


**7.2-P6.** The first three sums are $S_1=2$, $S_2=6$, $S_3=14$. A conjecture consistent with these values and the pattern of terms is $S_n=2 \left(2^{n} - 1\right)$. This is not yet a proof.

Let $P_n$ be the assertion $\sum_{r=1}^{n}\left(2^{r}\right)=2 \left(2^{n} - 1\right)$.

**Base case.** At $n=1$ the sum is $2$, and the proposed right-hand side is $2$. Therefore $P_1$ is true.

**Inductive hypothesis.** Assume $P_k$ is true for some integer $k\geq 1$, so $S_k=2 \cdot 2^{k} - 2$.

**Inductive step.** Add the next term, with index $r=k+1$:


$$\begin{aligned}S_{k+1}&=S_k+2^{k + 1}\\&=2 \cdot 2^{k} - 2+2^{k + 1}\\&=2 \left(2 \cdot 2^{k} - 1\right).\end{aligned}$$


This is precisely the asserted formula with $n=k+1$. Thus $P_k\Rightarrow P_{k+1}$.

**Conclusion.** Since $P_1$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 1$, the result follows by mathematical induction for every integer $n\geq 1$.


### Lesson 7.3: Induction for divisibility


**Stop and Think.** Yes. Write $f(k)=8m$; then $f(k+1)=8(3m+2k)$, an integer multiple of 8.


**7.3-Y1.** Write $f(n)=5^{n} - 1$.

**Base case.** $f(1)=4=4\times 1$ is divisible by 4.

**Inductive hypothesis.** Assume $f(k)=4m$ for an integer $m$, where $k\geq 1$ is arbitrary.

**Inductive step.** Relate the new expression to the old one.


$$\begin{aligned}f(k+1)-5f(k)&=4\\&=4\left(1\right).\end{aligned}$$


Thus $f(k+1)=5f(k)+4$. Substituting the assumption gives $f(k+1)=4\left(5m+1\right)$. The expression in parentheses is an integer, since $k$ and $m$ are integers. Hence the new value is divisible by 4.

**Conclusion.** Since $P_1$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 1$, the result follows by mathematical induction for every integer $n\geq 1$.


**7.3-Y2.** Write $f(n)=3^{2 n} - 1$.

**Base case.** $f(0)=0=8\times 0$ is divisible by 8.

**Inductive hypothesis.** Assume $f(k)=8m$ for an integer $m$, where $k\geq 0$ is arbitrary.

**Inductive step.** Relate the new expression to the old one.


$$\begin{aligned}f(k+1)-9f(k)&=8\\&=8\left(1\right).\end{aligned}$$


Thus $f(k+1)=9f(k)+8$. Substituting the assumption gives $f(k+1)=8\left(9m+1\right)$. The expression in parentheses is an integer, since $k$ and $m$ are integers. Hence the new value is divisible by 8.

**Conclusion.** Since $P_0$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 0$, the result follows by mathematical induction for every integer $n\geq 0$.


**7.3-P1.** Write $f(n)=n^{2} + n$.

**Base case.** $f(0)=0=2\times 0$ is divisible by 2.

**Inductive hypothesis.** Assume $f(k)=2m$ for an integer $m$, where $k\geq 0$ is arbitrary.

**Inductive step.** Relate the new expression to the old one.


$$\begin{aligned}f(k+1)-f(k)&=2 \left(k + 1\right)\\&=2\left(k + 1\right).\end{aligned}$$


Thus $f(k+1)=f(k)+2 \left(k + 1\right)$. Substituting the assumption gives $f(k+1)=2\left(m+k + 1\right)$. The expression in parentheses is an integer, since $k$ and $m$ are integers. Hence the new value is divisible by 2.

**Conclusion.** Since $P_0$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 0$, the result follows by mathematical induction for every integer $n\geq 0$.


**7.3-P2.** Write $f(n)=11^{n} - 4^{n}$.

**Base case.** $f(1)=7=7\times 1$ is divisible by 7.

**Inductive hypothesis.** Assume $f(k)=7m$ for an integer $m$, where $k\geq 1$ is arbitrary.

**Inductive step.** Relate the new expression to the old one.


$$\begin{aligned}f(k+1)-11f(k)&=7 \cdot 4^{k}\\&=7\left(4^{k}\right).\end{aligned}$$


Thus $f(k+1)=11f(k)+7 \cdot 4^{k}$. Substituting the assumption gives $f(k+1)=7\left(11m+4^{k}\right)$. The expression in parentheses is an integer, since $k$ and $m$ are integers. Hence the new value is divisible by 7.

**Conclusion.** Since $P_1$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 1$, the result follows by mathematical induction for every integer $n\geq 1$.


**7.3-P3.** Base: $2^0-1=0$. Assume $f(k)=7m$ for integer $m$. Then $f(k+1)=8(2^{3k})-1=8(f(k)+1)-1=8f(k)+7=7(8m+1)$. Therefore the result holds for all integers $n\geq0$ by induction.


**7.3-P4.** Write $f(n)=n^{3} + 5 n$.

**Base case.** $f(1)=6=6\times 1$ is divisible by 6.

**Inductive hypothesis.** Assume $f(k)=6m$ for an integer $m$, where $k\geq 1$ is arbitrary.

**Inductive step.** Relate the new expression to the old one.


$$\begin{aligned}f(k+1)-f(k)&=3 \left(k^{2} + k + 2\right)\\&=6\left(\frac{k^{2}}{2} + \frac{k}{2} + 1\right).\end{aligned}$$


Thus $f(k+1)=f(k)+3 \left(k^{2} + k + 2\right)$. Substituting the assumption gives $f(k+1)=6\left(m+\frac{k^{2}}{2} + \frac{k}{2} + 1\right)$. The expression in parentheses is an integer: $k(k+1)$ is even because $k$ and $k+1$ are consecutive integers. Hence the new value is divisible by 6.

**Conclusion.** Since $P_1$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 1$, the result follows by mathematical induction for every integer $n\geq 1$.


**7.3-P5.** Write $f(n)=3^{n} + 2 \cdot 5^{n} - 3$.

**Base case.** $f(0)=0=2\times 0$ is divisible by 2.

**Inductive hypothesis.** Assume $f(k)=2m$ for an integer $m$, where $k\geq 0$ is arbitrary.

**Inductive step.** Relate the new expression to the old one.


$$\begin{aligned}f(k+1)-3f(k)&=2 \left(2 \cdot 5^{k} + 3\right)\\&=2\left(2 \cdot 5^{k} + 3\right).\end{aligned}$$


Thus $f(k+1)=3f(k)+2 \left(2 \cdot 5^{k} + 3\right)$. Substituting the assumption gives $f(k+1)=2\left(3m+2 \cdot 5^{k} + 3\right)$. The expression in parentheses is an integer, since $k$ and $m$ are integers. Hence the new value is divisible by 2.

**Conclusion.** Since $P_0$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 0$, the result follows by mathematical induction for every integer $n\geq 0$.


**7.3-P6.** Conjecture remainder 1, equivalent to $9^n-1$ divisible by 8. Base: $9^0-1=0$. If $9^k=8m+1$, then $9^{k+1}=9(8m+1)=8(9m+1)+1$. The expression in parentheses is an integer. Hence the remainder is 1 for all $n\geq0$.


### Lesson 7.4: Induction for recurrence relations


**Stop and Think.** The recurrence may have many solutions with different initial values. The base case must confirm that $F(1)=u_1$.


**7.4-Y1.** **Base case.** The formula gives $u_0=2$, which is the stated initial value.

**Inductive hypothesis.** Assume that $u_k=2^{k} + 1$ for some integer $k\geq 0$.

**Inductive step.** The recurrence gives


$$\begin{aligned}u_{k+1}&=2 u_k - 1\\&=2 \cdot 2^{k} + 1\\&=2 \cdot 2^{k} + 1.\end{aligned}$$


This is the formula at $n=k+1$, so $P_k\Rightarrow P_{k+1}$.

**Conclusion.** Since $P_0$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 0$, the result follows by mathematical induction for every integer $n\geq 0$.


**7.4-Y2.** **Base case.** The formula gives $u_1=1$, which is the stated initial value.

**Inductive hypothesis.** Assume that $u_k=- 3 \left(-1 + 2 \cdot 3^{- k}\right)$ for some integer $k\geq 1$.

**Inductive step.** The recurrence gives


$$\begin{aligned}u_{k+1}&=\frac{u_k}{3} + 2\\&=2 - \left(-1 + 2 \cdot 3^{- k}\right)\\&=3^{- k} \left(3 \cdot 3^{k} - 2\right).\end{aligned}$$


This is the formula at $n=k+1$, so $P_k\Rightarrow P_{k+1}$.

**Conclusion.** Since $P_1$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 1$, the result follows by mathematical induction for every integer $n\geq 1$.


**7.4-P1.** **Base case.** The formula gives $u_1=1$, which is the stated initial value.

**Inductive hypothesis.** Assume that $u_k=\frac{4^{k} - 2}{2}$ for some integer $k\geq 1$.

**Inductive step.** The recurrence gives


$$\begin{aligned}u_{k+1}&=4 u_k + 3\\&=2 \left(4^{k} - 2\right) + 3\\&=2 \cdot 4^{k} - 1.\end{aligned}$$


This is the formula at $n=k+1$, so $P_k\Rightarrow P_{k+1}$.

**Conclusion.** Since $P_1$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 1$, the result follows by mathematical induction for every integer $n\geq 1$.


**7.4-P2.** Successive use of the recurrence gives $u_0=5$, $u_1=4$, $u_2=2$, $u_3=-2$. Conjecture $u_n=6 - 2^{n}$.

**Base case.** The formula gives $u_0=5$, which is the stated initial value.

**Inductive hypothesis.** Assume that $u_k=6 - 2^{k}$ for some integer $k\geq 0$.

**Inductive step.** The recurrence gives


$$\begin{aligned}u_{k+1}&=2 u_k - 6\\&=6 - 2 \cdot 2^{k}\\&=- 2 \left(2^{k} - 3\right).\end{aligned}$$


This is the formula at $n=k+1$, so $P_k\Rightarrow P_{k+1}$.

**Conclusion.** Since $P_0$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 0$, the result follows by mathematical induction for every integer $n\geq 0$.


**7.4-P3.** **Base case.** The formula gives $u_0=1$, which is the stated initial value.

**Inductive hypothesis.** Assume that $u_k=\frac{1}{2 k + 1}$ for some integer $k\geq 0$. Then $u_k>0$, so $2u_k+1>0$ and the recurrence is defined at the next step.

**Inductive step.** The recurrence gives


$$\begin{aligned}u_{k+1}&=\frac{u_k}{2 u_k + 1}\\&=\frac{1}{\left(1 + \frac{2}{2 k + 1}\right) \left(2 k + 1\right)}\\&=\frac{1}{2 k + 3}.\end{aligned}$$


This is the formula at $n=k+1$, so $P_k\Rightarrow P_{k+1}$.

**Conclusion.** Since $P_0$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 0$, the result follows by mathematical induction for every integer $n\geq 0$.


**7.4-P4.** **Base case.** The formula gives $u_0=3$, which is the stated initial value.

**Inductive hypothesis.** Assume that $u_k=\left(-1\right)^{k} + 2$ for some integer $k\geq 0$.

**Inductive step.** The recurrence gives


$$\begin{aligned}u_{k+1}&=4 - u_k\\&=2 - \left(-1\right)^{k}\\&=2 - \left(-1\right)^{k}.\end{aligned}$$


This is the formula at $n=k+1$, so $P_k\Rightarrow P_{k+1}$.

**Conclusion.** Since $P_0$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 0$, the result follows by mathematical induction for every integer $n\geq 0$.


**7.4-P5.** Base: $1^2+3=4$. Assume $u_k=k^2+3$ for arbitrary $k\geq1$. Then $u_{k+1}=k^2+3+2k+1=(k+1)^2+3$. The formula holds for all positive integers by induction.


**7.4-P6.** The proposed formula gives 4 at $n=1$, not 5. In fact $u_n=3+2^n$. Base: $3+2=5$. If $u_k=3+2^k$, then $u_{k+1}=2(3+2^k)-3=3+2^{k+1}$. By induction the corrected expression holds for $n\geq1$.


### Lesson 7.5: Bounds and monotonicity of sequences


**Stop and Think.** The denominator is positive since $u_k+2>4$. Then $u_{k+1}-2=\frac{3(u_k-2)}{u_k+2}>0$.


**7.5-Y1.** Base $7>5$. If $u_k>5$, then $u_{k+1}-5=\frac{u_k-5}3>0$. Induction gives $u_n>5$. Now $u_{n+1}-u_n=\frac{10-2u_n}3<0$; it decreases.


**7.5-Y2.** Base: $1<3\leq3$. Assume $1<u_k\leq3$ for arbitrary $k\geq1$, so $u_k+2>0$. Then $u_{k+1}-1=\frac{u_k+1}{u_k+2}>0$ and $3-u_{k+1}=\frac{u_k+3}{u_k+2}>0$. Hence $1<u_{k+1}\leq3$ and induction establishes the bound for all positive integers.


**7.5-P1.** Base: $3\leq3<8$. Assume $3\leq u_k<8$. Then $8-u_{k+1}=\frac{2(8-u_k)}3>0$; also $u_{k+1}\geq\frac{6+8}3>3$. Hence the bound holds by induction. $u_{n+1}-u_n=\frac{8-u_n}3>0$, so it increases.


**7.5-P2.** Base $4>3$. Assume $w_k>3$, so $w_k+1>0$. Then $w_{k+1}-3=\frac{w_k-3}{w_k+1}>0$. Thus the bound holds by induction. $w_{n+1}-w_n=\frac{w_n(3-w_n)}{w_n+1}<0$ since $w_n>3$.


**7.5-P3.** Base: $2\leq2<4$. Assume $2\leq u_k<4$. Then $u_k+2>0$, $u_{k+1}-2=\frac{u_k}{u_k+2}>0$ and $4-u_{k+1}=\frac{u_k+4}{u_k+2}>0$. Thus $2\leq u_{k+1}<4$. Induction proves the claim and the denominator is always positive.


**7.5-P4.** Base: both sides are 1 at $n=0$. Assume the result for arbitrary $k\geq0$. Multiplying by $\frac32>0$ gives $\left(\frac32\right)^{k+1}\geq\frac32+\frac{3k}{4}=1+\frac{k+1}{2}+\frac k4\geq1+\frac{k+1}{2}$. Induction proves the result. Equality at $n=0,1$ only, as $\frac k4>0$ for $k\geq1$.


### Lesson 7.6: Induction for matrix powers


**Stop and Think.** For even $n$, $A^n=I$; for odd $n$, $A^n=A$. The latter is not necessarily $I$.


**7.6-Y1.** **Base case.** $A^1=\begin{pmatrix}1 & 0\\2 & 1\end{pmatrix}$, equal to the claimed expression at $n=1$.

**Inductive hypothesis.** Assume $A^k=\begin{pmatrix}1 & 0\\2 k & 1\end{pmatrix}$ for some integer $k\geq 1$.

**Inductive step.** Use $A^{k+1}=A^kA$ and multiply in this order.


$$\begin{aligned}A^{k+1}&=\begin{pmatrix}1 & 0\\2 k & 1\end{pmatrix}\begin{pmatrix}1 & 0\\2 & 1\end{pmatrix}\\&=\begin{pmatrix}1 & 0\\2 k + 2 & 1\end{pmatrix}\\&=\begin{pmatrix}1 & 0\\2 k + 2 & 1\end{pmatrix}.\end{aligned}$$


This matches the claimed formula at $k+1$.

**Conclusion.** Since $P_1$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 1$, the result follows by mathematical induction for every integer $n\geq 1$.


**7.6-Y2.** **Base case.** $A^1=\begin{pmatrix}3 & 2\\0 & 3\end{pmatrix}$, equal to the claimed expression at $n=1$.

**Inductive hypothesis.** Assume $A^k=\begin{pmatrix}3^{k} & 2 \cdot 3^{k - 1} k\\0 & 3^{k}\end{pmatrix}$ for some integer $k\geq 1$.

**Inductive step.** Use $A^{k+1}=A^kA$ and multiply in this order.


$$\begin{aligned}A^{k+1}&=\begin{pmatrix}3^{k} & 2 \cdot 3^{k - 1} k\\0 & 3^{k}\end{pmatrix}\begin{pmatrix}3 & 2\\0 & 3\end{pmatrix}\\&=\begin{pmatrix}3^{k + 1} & 2 \cdot 3^{k} \left(k + 1\right)\\0 & 3^{k + 1}\end{pmatrix}\\&=\begin{pmatrix}3^{k + 1} & 2 \cdot 3^{k} \left(k + 1\right)\\0 & 3^{k + 1}\end{pmatrix}.\end{aligned}$$


This matches the claimed formula at $k+1$.

**Conclusion.** Since $P_1$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 1$, the result follows by mathematical induction for every integer $n\geq 1$.


**7.6-P1.** **Base case.** $A^0=\begin{pmatrix}1 & 0\\0 & 1\end{pmatrix}$, equal to the claimed expression at $n=0$.

**Inductive hypothesis.** Assume $A^k=\begin{pmatrix}1 & 2 \cdot 2^{k} - 2\\0 & 2^{k}\end{pmatrix}$ for some integer $k\geq 0$.

**Inductive step.** Use $A^{k+1}=A^kA$ and multiply in this order.


$$\begin{aligned}A^{k+1}&=\begin{pmatrix}1 & 2 \cdot 2^{k} - 2\\0 & 2^{k}\end{pmatrix}\begin{pmatrix}1 & 2\\0 & 2\end{pmatrix}\\&=\begin{pmatrix}1 & 4 \cdot 2^{k} - 2\\0 & 2^{k + 1}\end{pmatrix}\\&=\begin{pmatrix}1 & 2 \cdot 2^{k + 1} - 2\\0 & 2^{k + 1}\end{pmatrix}.\end{aligned}$$


This matches the claimed formula at $k+1$.

**Conclusion.** Since $P_0$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 0$, the result follows by mathematical induction for every integer $n\geq 0$.


**7.6-P2.** **Base case.** $A^1=\begin{pmatrix}2 & 0\\1 & 1\end{pmatrix}$, equal to the claimed expression at $n=1$.

**Inductive hypothesis.** Assume $A^k=\begin{pmatrix}2^{k} & 0\\2^{k} - 1 & 1\end{pmatrix}$ for some integer $k\geq 1$.

**Inductive step.** Use $A^{k+1}=A^kA$ and multiply in this order.


$$\begin{aligned}A^{k+1}&=\begin{pmatrix}2^{k} & 0\\2^{k} - 1 & 1\end{pmatrix}\begin{pmatrix}2 & 0\\1 & 1\end{pmatrix}\\&=\begin{pmatrix}2^{k + 1} & 0\\2^{k + 1} - 1 & 1\end{pmatrix}\\&=\begin{pmatrix}2^{k + 1} & 0\\2^{k + 1} - 1 & 1\end{pmatrix}.\end{aligned}$$


This matches the claimed formula at $k+1$.

**Conclusion.** Since $P_1$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 1$, the result follows by mathematical induction for every integer $n\geq 1$.


**7.6-P3.** Direct multiplication gives $A^2=I$. The even powers are $I$ and the odd powers are $A$, suggesting the following formula. **Base case.** $A^0=\begin{pmatrix}1 & 0\\0 & 1\end{pmatrix}$, equal to the claimed expression at $n=0$.

**Inductive hypothesis.** Assume $A^k=\begin{pmatrix}\frac{\left(-1\right)^{k}}{2} + \frac{1}{2} & \frac{1}{2} - \frac{\left(-1\right)^{k}}{2}\\\frac{1}{2} - \frac{\left(-1\right)^{k}}{2} & \frac{\left(-1\right)^{k}}{2} + \frac{1}{2}\end{pmatrix}$ for some integer $k\geq 0$.

**Inductive step.** Use $A^{k+1}=A^kA$ and multiply in this order.


$$\begin{aligned}A^{k+1}&=\begin{pmatrix}\frac{\left(-1\right)^{k}}{2} + \frac{1}{2} & \frac{1}{2} - \frac{\left(-1\right)^{k}}{2}\\\frac{1}{2} - \frac{\left(-1\right)^{k}}{2} & \frac{\left(-1\right)^{k}}{2} + \frac{1}{2}\end{pmatrix}\begin{pmatrix}0 & 1\\1 & 0\end{pmatrix}\\&=\begin{pmatrix}\frac{1}{2} - \frac{\left(-1\right)^{k}}{2} & \frac{\left(-1\right)^{k}}{2} + \frac{1}{2}\\\frac{\left(-1\right)^{k}}{2} + \frac{1}{2} & \frac{1}{2} - \frac{\left(-1\right)^{k}}{2}\end{pmatrix}\\&=\begin{pmatrix}\frac{\left(-1\right)^{k + 1}}{2} + \frac{1}{2} & \frac{1}{2} - \frac{\left(-1\right)^{k + 1}}{2}\\\frac{1}{2} - \frac{\left(-1\right)^{k + 1}}{2} & \frac{\left(-1\right)^{k + 1}}{2} + \frac{1}{2}\end{pmatrix}.\end{aligned}$$


This matches the claimed formula at $k+1$.

**Conclusion.** Since $P_0$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 0$, the result follows by mathematical induction for every integer $n\geq 0$.


**7.6-P4.** **Base case.** $A^1=\begin{pmatrix}1 & 1 & 0\\0 & 1 & 1\\0 & 0 & 1\end{pmatrix}$, equal to the claimed expression at $n=1$.

**Inductive hypothesis.** Assume $A^k=\begin{pmatrix}1 & k & \frac{k \left(k - 1\right)}{2}\\0 & 1 & k\\0 & 0 & 1\end{pmatrix}$ for some integer $k\geq 1$.

**Inductive step.** Use $A^{k+1}=A^kA$ and multiply in this order.


$$\begin{aligned}A^{k+1}&=\begin{pmatrix}1 & k & \frac{k \left(k - 1\right)}{2}\\0 & 1 & k\\0 & 0 & 1\end{pmatrix}\begin{pmatrix}1 & 1 & 0\\0 & 1 & 1\\0 & 0 & 1\end{pmatrix}\\&=\begin{pmatrix}1 & k + 1 & \frac{k \left(k + 1\right)}{2}\\0 & 1 & k + 1\\0 & 0 & 1\end{pmatrix}\\&=\begin{pmatrix}1 & k + 1 & \frac{k \left(k + 1\right)}{2}\\0 & 1 & k + 1\\0 & 0 & 1\end{pmatrix}.\end{aligned}$$


This matches the claimed formula at $k+1$.

**Conclusion.** Since $P_1$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 1$, the result follows by mathematical induction for every integer $n\geq 1$.


**7.6-P5.** **Base case.** $A^1=\begin{pmatrix}3 & 1\\1 & 3\end{pmatrix}$, equal to the claimed expression at $n=1$.

**Inductive hypothesis.** Assume $A^k=\begin{pmatrix}\frac{2^{k}}{2} + \frac{4^{k}}{2} & - \frac{2^{k}}{2} + \frac{4^{k}}{2}\\- \frac{2^{k}}{2} + \frac{4^{k}}{2} & \frac{2^{k}}{2} + \frac{4^{k}}{2}\end{pmatrix}$ for some integer $k\geq 1$.

**Inductive step.** Use $A^{k+1}=A^kA$ and multiply in this order.


$$\begin{aligned}A^{k+1}&=\begin{pmatrix}\frac{2^{k}}{2} + \frac{4^{k}}{2} & - \frac{2^{k}}{2} + \frac{4^{k}}{2}\\- \frac{2^{k}}{2} + \frac{4^{k}}{2} & \frac{2^{k}}{2} + \frac{4^{k}}{2}\end{pmatrix}\begin{pmatrix}3 & 1\\1 & 3\end{pmatrix}\\&=\begin{pmatrix}2^{k} \left(2^{k + 1} + 1\right) & 2^{k} \left(2^{k + 1} - 1\right)\\2^{k} \left(2^{k + 1} - 1\right) & 2^{k} \left(2^{k + 1} + 1\right)\end{pmatrix}\\&=\begin{pmatrix}\frac{2^{k + 1}}{2} + \frac{4^{k + 1}}{2} & - \frac{2^{k + 1}}{2} + \frac{4^{k + 1}}{2}\\- \frac{2^{k + 1}}{2} + \frac{4^{k + 1}}{2} & \frac{2^{k + 1}}{2} + \frac{4^{k + 1}}{2}\end{pmatrix}.\end{aligned}$$


This matches the claimed formula at $k+1$.

**Conclusion.** Since $P_1$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 1$, the result follows by mathematical induction for every integer $n\geq 1$.


**7.6-P6.** Calculate the first powers:


$$B^2=\begin{pmatrix}4 & 4\\0 & 4\end{pmatrix},\qquad B^3=\begin{pmatrix}8 & 12\\0 & 8\end{pmatrix}.$$


Together with $B$ these suggest the formula $B^n=\begin{pmatrix}2^{n} & 2^{n - 1} n\\0 & 2^{n}\end{pmatrix}$.

**Base case.** $B^1=\begin{pmatrix}2 & 1\\0 & 2\end{pmatrix}$, equal to the claimed expression at $n=1$.

**Inductive hypothesis.** Assume $B^k=\begin{pmatrix}2^{k} & 2^{k - 1} k\\0 & 2^{k}\end{pmatrix}$ for some integer $k\geq 1$.

**Inductive step.** Use $B^{k+1}=B^kA$ and multiply in this order.


$$\begin{aligned}B^{k+1}&=\begin{pmatrix}2^{k} & 2^{k - 1} k\\0 & 2^{k}\end{pmatrix}\begin{pmatrix}2 & 1\\0 & 2\end{pmatrix}\\&=\begin{pmatrix}2^{k + 1} & 2^{k} \left(k + 1\right)\\0 & 2^{k + 1}\end{pmatrix}\\&=\begin{pmatrix}2^{k + 1} & 2^{k} \left(k + 1\right)\\0 & 2^{k + 1}\end{pmatrix}.\end{aligned}$$


This matches the claimed formula at $k+1$.

**Conclusion.** Since $P_1$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 1$, the result follows by mathematical induction for every integer $n\geq 1$.


### Lesson 7.7: Induction for higher derivatives


**Stop and Think.** One differentiation produces $f^{(2k+1)}$. To reach $f^{(2(k+1))}=f^{(2k+2)}$, differentiate twice.


**7.7-Y1.** **Base case.** Differentiating 1 time(s) gives $f^{(1)}(x)=4 e^{4 x}$, equal to the formula at $n=1$.

**Inductive hypothesis.** For arbitrary integer $k\geq 1$, assume $f^{(k)}(x)=4^{k} e^{4 x}$.

**Inductive step.** Differentiate the assumed identity 1 more time(s).


$$\begin{aligned}f^{(k+1)}(x)&=\frac{\mathrm d}{\mathrm dx}\left(4^{k} e^{4 x}\right)\\&=4 \cdot 4^{k} e^{4 x}\\&=4^{k + 1} e^{4 x}.\end{aligned}$$


The last expression is the formula for $n=k+1$.

**Conclusion.** Since $P_1$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 1$, the result follows by mathematical induction for every integer $n\geq 1$.


**7.7-Y2.** **Base case.** Differentiating 1 time(s) gives $f^{(1)}(x)=2 x e^{2 x} + e^{2 x}$, equal to the formula at $n=1$.

**Inductive hypothesis.** For arbitrary integer $k\geq 1$, assume $f^{(k)}(x)=2^{k - 1} \left(k + 2 x\right) e^{2 x}$.

**Inductive step.** Differentiate the assumed identity 1 more time(s).


$$\begin{aligned}f^{(k+1)}(x)&=\frac{\mathrm d}{\mathrm dx}\left(2^{k - 1} \left(k + 2 x\right) e^{2 x}\right)\\&=2 \cdot 2^{k - 1} \left(k + 2 x\right) e^{2 x} + 2 \cdot 2^{k - 1} e^{2 x}\\&=2^{k} \left(k + 2 x + 1\right) e^{2 x}.\end{aligned}$$


The last expression is the formula for $n=k+1$.

**Conclusion.** Since $P_1$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 1$, the result follows by mathematical induction for every integer $n\geq 1$.


**7.7-P1.** **Base case.** Differentiating 0 time(s) gives $f^{(0)}(x)=\frac{1}{x + 3}$, equal to the formula at $n=0$.

**Inductive hypothesis.** For arbitrary integer $k\geq 0$, assume $f^{(k)}(x)=\left(-1\right)^{k} \left(x + 3\right)^{- k - 1} k!$.

**Inductive step.** Differentiate the assumed identity 1 more time(s).


$$\begin{aligned}f^{(k+1)}(x)&=\frac{\mathrm d}{\mathrm dx}\left(\left(-1\right)^{k} \left(x + 3\right)^{- k - 1} k!\right)\\&=\frac{\left(-1\right)^{k} \left(- k - 1\right) \left(x + 3\right)^{- k - 1} k!}{x + 3}\\&=\left(-1\right)^{k + 1} \left(x + 3\right)^{- k - 2} \left(k + 1\right)!.\end{aligned}$$


The last expression is the formula for $n=k+1$.

**Conclusion.** Since $P_0$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 0$, the result follows by mathematical induction for every integer $n\geq 0$.


**7.7-P2.** **Base case.** Differentiating 0 time(s) gives $f^{(0)}(x)=\cos{\left(2 x \right)}$, equal to the formula at $n=0$.

**Inductive hypothesis.** For arbitrary integer $k\geq 0$, assume $f^{(2k)}(x)=\left(-4\right)^{k} \cos{\left(2 x \right)}$.

**Inductive step.** Differentiate the assumed identity 2 more time(s).


$$\begin{aligned}f^{(2(k+1))}(x)&=\frac{\mathrm d^2}{\mathrm dx^2}\left(\left(-4\right)^{k} \cos{\left(2 x \right)}\right)\\&=- 4 \left(-4\right)^{k} \cos{\left(2 x \right)}\\&=\left(-4\right)^{k + 1} \cos{\left(2 x \right)}.\end{aligned}$$


The last expression is the formula for $n=k+1$.

**Conclusion.** Since $P_0$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 0$, the result follows by mathematical induction for every integer $n\geq 0$.


**7.7-P3.** **Base case.** Differentiating 0 time(s) gives $f^{(0)}(x)=\sin{\left(x \right)}$, equal to the formula at $n=0$.

**Inductive hypothesis.** For arbitrary integer $k\geq 0$, assume $f^{(k)}(x)=\sin{\left(\frac{\pi k}{2} + x \right)}$.

**Inductive step.** Differentiate the assumed identity 1 more time(s).


$$\begin{aligned}f^{(k+1)}(x)&=\frac{\mathrm d}{\mathrm dx}\left(\sin{\left(\frac{\pi k}{2} + x \right)}\right)\\&=\cos{\left(\frac{\pi k}{2} + x \right)}\\&=\sin{\left(x + \frac{\pi \left(k + 1\right)}{2} \right)}.\end{aligned}$$


The last expression is the formula for $n=k+1$.

**Conclusion.** Since $P_0$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 0$, the result follows by mathematical induction for every integer $n\geq 0$.


**7.7-P4.** **Base case.** Differentiating 0 time(s) gives $f^{(0)}(x)=\left(2 x - 1\right) e^{- x}$, equal to the formula at $n=0$.

**Inductive hypothesis.** For arbitrary integer $k\geq 0$, assume $f^{(k)}(x)=\left(-1\right)^{k} \left(- 2 k + 2 x - 1\right) e^{- x}$.

**Inductive step.** Differentiate the assumed identity 1 more time(s).


$$\begin{aligned}f^{(k+1)}(x)&=\frac{\mathrm d}{\mathrm dx}\left(\left(-1\right)^{k} \left(- 2 k + 2 x - 1\right) e^{- x}\right)\\&=- \left(-1\right)^{k} \left(- 2 k + 2 x - 1\right) e^{- x} + 2 \left(-1\right)^{k} e^{- x}\\&=\left(-1\right)^{k + 1} \left(- 2 k + 2 x - 3\right) e^{- x}.\end{aligned}$$


The last expression is the formula for $n=k+1$.

**Conclusion.** Since $P_0$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 0$, the result follows by mathematical induction for every integer $n\geq 0$.


**7.7-P5.** The first three derivatives are


$$\begin{aligned}f^{\prime}(x)&=\frac{1}{x}\\f^{\prime\prime}(x)&=- \frac{1}{x^{2}}\\f^{\prime\prime\prime}(x)&=\frac{2}{x^{3}}.\end{aligned}$$


The coefficient pattern suggests $f^{(n)}(x)=\left(-1\right)^{n - 1} x^{- n} \left(n - 1\right)!$.

**Base case.** Differentiating 1 time(s) gives $f^{(1)}(x)=\frac{1}{x}$, equal to the formula at $n=1$.

**Inductive hypothesis.** For arbitrary integer $k\geq 1$, assume $f^{(k)}(x)=\left(-1\right)^{k - 1} x^{- k} \left(k - 1\right)!$.

**Inductive step.** Differentiate the assumed identity 1 more time(s).


$$\begin{aligned}f^{(k+1)}(x)&=\frac{\mathrm d}{\mathrm dx}\left(\left(-1\right)^{k - 1} x^{- k} \left(k - 1\right)!\right)\\&=- \frac{\left(-1\right)^{k - 1} k x^{- k} \left(k - 1\right)!}{x}\\&=\left(-1\right)^{k} x^{- k - 1} k!.\end{aligned}$$


The last expression is the formula for $n=k+1$.

**Conclusion.** Since $P_1$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 1$, the result follows by mathematical induction for every integer $n\geq 1$.


**7.7-P6.** **Base case.** Differentiating 0 time(s) gives $f^{(0)}(x)=x^{2} e^{x}$, equal to the formula at $n=0$.

**Inductive hypothesis.** For arbitrary integer $k\geq 0$, assume $f^{(k)}(x)=\left(2 k x + k \left(k - 1\right) + x^{2}\right) e^{x}$.

**Inductive step.** Differentiate the assumed identity 1 more time(s).


$$\begin{aligned}f^{(k+1)}(x)&=\frac{\mathrm d}{\mathrm dx}\left(\left(2 k x + k \left(k - 1\right) + x^{2}\right) e^{x}\right)\\&=\left(2 k + 2 x\right) e^{x} + \left(2 k x + k \left(k - 1\right) + x^{2}\right) e^{x}\\&=\left(k \left(k + 1\right) + x^{2} + 2 x \left(k + 1\right)\right) e^{x}.\end{aligned}$$


The last expression is the formula for $n=k+1$.

**Conclusion.** Since $P_0$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 0$, the result follows by mathematical induction for every integer $n\geq 0$.


### Lesson 7.8: Conjectures and mixed examination problems


**Stop and Think.** Only that it is a plausible conjecture. Establish the base case and a valid general step before claiming it for every $n$.


**7.8-Y1.** Write $f(n)=13^{n} - 1$.

**Base case.** $f(0)=0=12\times 0$ is divisible by 12.

**Inductive hypothesis.** Assume $f(k)=12m$ for an integer $m$, where $k\geq 0$ is arbitrary.

**Inductive step.** Relate the new expression to the old one.


$$\begin{aligned}f(k+1)-13f(k)&=12\\&=12\left(1\right).\end{aligned}$$


Thus $f(k+1)=13f(k)+12$. Substituting the assumption gives $f(k+1)=12\left(13m+1\right)$. The expression in parentheses is an integer, since $k$ and $m$ are integers. Hence the new value is divisible by 12.

**Conclusion.** Since $P_0$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 0$, the result follows by mathematical induction for every integer $n\geq 0$.


**7.8-Y2.** The first three derivatives are


$$\begin{aligned}f^{\prime}(x)&=\left(x - 1\right) e^{x} + e^{x}\\f^{\prime\prime}(x)&=\left(x + 1\right) e^{x}\\f^{\prime\prime\prime}(x)&=\left(x + 2\right) e^{x}.\end{aligned}$$


The coefficient pattern suggests $f^{(n)}(x)=\left(n + x - 1\right) e^{x}$.

**Base case.** Differentiating 0 time(s) gives $f^{(0)}(x)=\left(x - 1\right) e^{x}$, equal to the formula at $n=0$.

**Inductive hypothesis.** For arbitrary integer $k\geq 0$, assume $f^{(k)}(x)=\left(k + x - 1\right) e^{x}$.

**Inductive step.** Differentiate the assumed identity 1 more time(s).


$$\begin{aligned}f^{(k+1)}(x)&=\frac{\mathrm d}{\mathrm dx}\left(\left(k + x - 1\right) e^{x}\right)\\&=\left(k + x - 1\right) e^{x} + e^{x}\\&=\left(k + x\right) e^{x}.\end{aligned}$$


The last expression is the formula for $n=k+1$.

**Conclusion.** Since $P_0$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 0$, the result follows by mathematical induction for every integer $n\geq 0$.


**7.8-P1.** Let $P_n$ be the assertion $\sum_{r=1}^{n}\left(r \left(2 r + 1\right)\right)=\frac{n \left(n + 1\right) \left(4 n + 5\right)}{6}$.

**Base case.** At $n=1$ the sum is $3$, and the proposed right-hand side is $3$. Therefore $P_1$ is true.

**Inductive hypothesis.** Assume $P_k$ is true for some integer $k\geq 1$, so $S_k=\frac{k \left(k + 1\right) \left(4 k + 5\right)}{6}$.

**Inductive step.** Add the next term, with index $r=k+1$:


$$\begin{aligned}S_{k+1}&=S_k+\left(k + 1\right) \left(2 k + 3\right)\\&=\frac{k \left(k + 1\right) \left(4 k + 5\right)}{6}+\left(k + 1\right) \left(2 k + 3\right)\\&=\frac{\left(k + 1\right) \left(k + 2\right) \left(4 k + 9\right)}{6}.\end{aligned}$$


This is precisely the asserted formula with $n=k+1$. Thus $P_k\Rightarrow P_{k+1}$.

**Conclusion.** Since $P_1$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 1$, the result follows by mathematical induction for every integer $n\geq 1$.


**7.8-P2.** Write $f(n)=5^{2 n} - 1$.

**Base case.** $f(0)=0=24\times 0$ is divisible by 24.

**Inductive hypothesis.** Assume $f(k)=24m$ for an integer $m$, where $k\geq 0$ is arbitrary.

**Inductive step.** Relate the new expression to the old one.


$$\begin{aligned}f(k+1)-25f(k)&=24\\&=24\left(1\right).\end{aligned}$$


Thus $f(k+1)=25f(k)+24$. Substituting the assumption gives $f(k+1)=24\left(25m+1\right)$. The expression in parentheses is an integer, since $k$ and $m$ are integers. Hence the new value is divisible by 24.

**Conclusion.** Since $P_0$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 0$, the result follows by mathematical induction for every integer $n\geq 0$.


**7.8-P3.** Successive use of the recurrence gives $u_1=1$, $u_2=\frac{5}{2}$, $u_3=\frac{13}{4}$, $u_4=\frac{29}{8}$. Conjecture $u_n=4 - 3 \cdot 2^{1 - n}$.

**Base case.** The formula gives $u_1=1$, which is the stated initial value.

**Inductive hypothesis.** Assume that $u_k=- 2 \left(-2 + 3 \cdot 2^{- k}\right)$ for some integer $k\geq 1$.

**Inductive step.** The recurrence gives


$$\begin{aligned}u_{k+1}&=\frac{u_k}{2} + 2\\&=2 - \left(-2 + 3 \cdot 2^{- k}\right)\\&=2^{- k} \left(4 \cdot 2^{k} - 3\right).\end{aligned}$$


This is the formula at $n=k+1$, so $P_k\Rightarrow P_{k+1}$.

**Conclusion.** Since $P_1$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 1$, the result follows by mathematical induction for every integer $n\geq 1$.


**7.8-P4.** **(a)** Base $8>4$. Assume $u_k>4$; the denominator is positive. Then $u_{k+1}-4=\frac{u_k-4}{u_k+1}>0$, proving the implication and the bound by induction. **(b)** From (a), $u_{n+1}-u_n=\frac{u_n(4-u_n)}{u_n+1}<0$. Hence the sequence decreases. Suggested marks: bound 5; monotonicity 3.


**7.8-P5.** Calculate the first powers:


$$A^2=\begin{pmatrix}16 & 15\\0 & 1\end{pmatrix},\qquad A^3=\begin{pmatrix}64 & 63\\0 & 1\end{pmatrix}.$$


Together with $A$ these suggest the formula $A^n=\begin{pmatrix}4^{n} & 4^{n} - 1\\0 & 1\end{pmatrix}$.

**Base case.** $A^1=\begin{pmatrix}4 & 3\\0 & 1\end{pmatrix}$, equal to the claimed expression at $n=1$.

**Inductive hypothesis.** Assume $A^k=\begin{pmatrix}4^{k} & 4^{k} - 1\\0 & 1\end{pmatrix}$ for some integer $k\geq 1$.

**Inductive step.** Use $A^{k+1}=A^kA$ and multiply in this order.


$$\begin{aligned}A^{k+1}&=\begin{pmatrix}4^{k} & 4^{k} - 1\\0 & 1\end{pmatrix}\begin{pmatrix}4 & 3\\0 & 1\end{pmatrix}\\&=\begin{pmatrix}2^{2 k + 2} & 2^{2 k + 2} - 1\\0 & 1\end{pmatrix}\\&=\begin{pmatrix}4^{k + 1} & 4^{k + 1} - 1\\0 & 1\end{pmatrix}.\end{aligned}$$


This matches the claimed formula at $k+1$.

**Conclusion.** Since $P_1$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 1$, the result follows by mathematical induction for every integer $n\geq 1$.


**7.8-P6.** The first three derivatives are


$$\begin{aligned}f^{\prime}(x)&=3 \left(x + 2\right) e^{3 x} + e^{3 x}\\f^{\prime\prime}(x)&=3 \left(3 x + 8\right) e^{3 x}\\f^{\prime\prime\prime}(x)&=27 \left(x + 3\right) e^{3 x}.\end{aligned}$$


The coefficient pattern suggests $f^{(n)}(x)=3^{n - 1} \left(n + 3 x + 6\right) e^{3 x}$.

**Base case.** Differentiating 1 time(s) gives $f^{(1)}(x)=3 \left(x + 2\right) e^{3 x} + e^{3 x}$, equal to the formula at $n=1$.

**Inductive hypothesis.** For arbitrary integer $k\geq 1$, assume $f^{(k)}(x)=3^{k - 1} \left(k + 3 x + 6\right) e^{3 x}$.

**Inductive step.** Differentiate the assumed identity 1 more time(s).


$$\begin{aligned}f^{(k+1)}(x)&=\frac{\mathrm d}{\mathrm dx}\left(3^{k - 1} \left(k + 3 x + 6\right) e^{3 x}\right)\\&=3 \cdot 3^{k - 1} \left(k + 3 x + 6\right) e^{3 x} + 3 \cdot 3^{k - 1} e^{3 x}\\&=3^{k} \left(k + 3 x + 7\right) e^{3 x}.\end{aligned}$$


The last expression is the formula for $n=k+1$.

**Conclusion.** Since $P_1$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 1$, the result follows by mathematical induction for every integer $n\geq 1$.


**7.8-P7.** **(a)** $T_1=4$, $T_2=22$, $T_3=118$. **(b)** These equal $3!-2$, $4!-2$, $5!-2$; conjecture $T_n=(n+2)!-2$. **(c)** At $n=1$, $3!-2=4$. Assume $T_k=(k+2)!-2$. Then $T_{k+1}=T_k+(k+2)(k+2)!=(k+3)(k+2)!-2=(k+3)!-2$. By induction the formula holds for all positive integers. **(d)** $T_8-T_4=(10!-2)-(6!-2)=10!-6!=3628080$. Suggested marks: 2+1+4+2.


**7.8-P8.** The student assumes the next case and proves the previous one; this is the converse of the necessary implication. Base $1^3+2=3$. Assume $k^3+2k=3m$ for integer $m$. Then $(k+1)^3+2(k+1)=k^3+2k+3(k^2+k+1)=3[m+k^2+k+1]$. Since the bracket is an integer, divisibility holds at $k+1$. By induction it holds for all positive integers. Suggested marks: explanation 1; base 1; hypothesis 1; bridge 3; conclusion 1.


**7.8-P9.** **Base case.** $A^0=\begin{pmatrix}1 & 0\\0 & 1\end{pmatrix}$, equal to the claimed expression at $n=0$.

**Inductive hypothesis.** Assume $A^k=\begin{pmatrix}1 & 2 k\\0 & 1\end{pmatrix}$ for some integer $k\geq 0$.

**Inductive step.** Use $A^{k+1}=A^kA$ and multiply in this order.


$$\begin{aligned}A^{k+1}&=\begin{pmatrix}1 & 2 k\\0 & 1\end{pmatrix}\begin{pmatrix}1 & 2\\0 & 1\end{pmatrix}\\&=\begin{pmatrix}1 & 2 k + 2\\0 & 1\end{pmatrix}\\&=\begin{pmatrix}1 & 2 k + 2\\0 & 1\end{pmatrix}.\end{aligned}$$


This matches the claimed formula at $k+1$.

**Conclusion.** Since $P_0$ is true and $P_k\Rightarrow P_{k+1}$ for every integer $k\geq 0$, the result follows by mathematical induction for every integer $n\geq 0$. **(b)** The first component is $3+4p=31$, hence $p=7$. Suggested marks: proof 5; application 2.


**7.8-P10.** (a) $a_2=10$, $a_3=34$, $a_4=106$. Adding 2 gives $4,12,36,108$, so conjecture $a_n=4\times3^{n-1}-2$. (b) At $n=1$ the formula gives 2. Assume $a_k=4\times3^{k-1}-2$ for arbitrary $k\geq1$. Then $a_{k+1}=3(4\times3^{k-1}-2)+4=4\times3^k-2$. Induction proves the conjecture. (c) The requested sum is geometric: $\sum_{r=1}^n4\times3^{r-1}=2(3^n-1)$. Suggested marks: trial and conjecture 3; proof 3; sum 2.
