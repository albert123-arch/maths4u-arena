# Lesson 2 — Unknown Parameters and Energy Loss



## Learning objectives
- Recover mass ratios, restitution and unknown velocities.
- Derive ranges for reversal, rest and same-direction motion.
- Compare kinetic energies and verify physical parameter domains.

## Key ideas
Solving the two direct-impact equations gives
$$v_A=\frac{m_Au_A+m_Bu_B-m_Be(u_A-u_B)}{m_A+m_B},\qquad v_B=v_A+e(u_A-u_B).$$
For B initially stationary with mass $km_A$ and A moving right at $u>0$,
$$v_A=\frac{1-ke}{1+k}u,\qquad v_B=\frac{1+e}{1+k}u.$$
Since $1+k>0$, A reverses if $ke>1$, comes to rest if $ke=1$, and continues forwards if $ke<1$. Always intersect a parameter condition with $0\le e\le1$ and positive mass. A strict inequality for reversal excludes the zero-velocity endpoint.

Energy loss is $\Delta E=E_{before}-E_{after}$ with $E=\sum \frac12m_i|\mathbf v_i|^2$. An optional algebraic check for direct impacts is
$$\Delta E=\frac12\frac{m_A m_B}{m_A+m_B}(1-e^2)(u_A-u_B)^2.$$
It follows by solving the two equations and expanding the two total energies. Students need not memorise it. It is useful for inverse energy problems: first write the appropriate equation and retain the root in the physical range. Use exact values until rounding.

**Common mistake:** treating a fraction of KE lost as a fraction of speed lost.

**Exam tip:** for an unknown mass use the conservation equation before substituting a measured signed velocity; check positivity and whether separation occurs.

![Lesson 2: Unknown Parameters and Energy Loss (schematic unless axes are numbered).](../assets/lesson-02.png)

## Worked examples

### Example 1. Parameter range for reversal

A small sphere of mass 1 kg strikes a stationary smooth sphere of mass 2 kg directly on a smooth horizontal line. Its initial velocity is 4 m/s to the right. Let $e$ be the coefficient of restitution.

**(a)** Find the signed final velocity of the incident sphere in terms of $e$. [3]

**(b)** Find the signed final velocity of the target sphere in terms of $e$. [3]

**(c)** Find the value of $e$ for which the incident sphere comes to rest. Give an exact answer. [2]

**(d)** State and justify the range of $e$ for which the incident sphere reverses. [2]

**Worked solution**

**(a)** Take rightwards as positive. Momentum: $1v_A+2v_B=4$. Restitution: $v_B-v_A=4 e$. Solving gives $v_A=\frac{4}{3} - \frac{8 e}{3},\ v_B=\frac{4 e}{3} + \frac{4}{3}$.

**Answer:** $\frac{4}{3} - \frac{8 e}{3}$ m/s

**(b)** Take rightwards as positive. Momentum: $1v_A+2v_B=4$. Restitution: $v_B-v_A=4 e$. Solving gives $v_A=\frac{4}{3} - \frac{8 e}{3},\ v_B=\frac{4 e}{3} + \frac{4}{3}$.

**Answer:** $\frac{4 e}{3} + \frac{4}{3}$ m/s

**(c)** The numerator of $v_A$ vanishes, hence $e=m_A/m_B$.

**Answer:** $\frac{1}{2}$

**(d)** Require $v_A<0$ with positive denominator.

Solve the numerator inequality and intersect with $0\leq e\leq1$.

$\frac{1}{2}<e\leq1$.


### Example 2. Energy loss and inverse restitution

A sphere of mass 1 kg collides directly with a stationary sphere of mass 2 kg at speed 4 m/s. The fraction of initial kinetic energy lost is exactly $\frac{16}{25}$.

**(a)** Derive the energy-loss fraction in terms of $e$. [4]

**(b)** Find the coefficient of restitution. Give an exact answer. [2]

**(c)** Find the signed velocity of A after impact. [2]

**(d)** Find the signed velocity of B after impact. [2]

**Worked solution**

**(a)** Solve the momentum and restitution equations for $v_A,v_B$.

$v_A=u(m_A-em_B)/(m_A+m_B)$ and $v_B=u m_A(1+e)/(m_A+m_B)$.

Substitute both into $1-E_{after}/E_{before}$.

Expand and simplify to the stated fraction.

$\frac{m_B}{m_A+m_B}(1-e^2)$.

**(b)** The fraction is $m_B(1-e^2)/(m_A+m_B)$; substitute and take the non-negative root.

**Answer:** $\frac{1}{5}$

**(c)** Take rightwards as positive. Momentum: $1v_A+2v_B=4$. Restitution: $v_B-v_A=\frac{4}{5}$. Solving gives $v_A=\frac{4}{5},\ v_B=\frac{8}{5}$.

**Answer:** $\frac{4}{5}$ m/s (approximately 0.8 m/s)

**(d)** Take rightwards as positive. Momentum: $1v_A+2v_B=4$. Restitution: $v_B-v_A=\frac{4}{5}$. Solving gives $v_A=\frac{4}{5},\ v_B=\frac{8}{5}$.

**Answer:** $\frac{8}{5}$ m/s (approximately 1.6 m/s)


### Example 3. Recover a mass from measured signed velocities

A sphere A of mass 1 kg moves at 6 m/s towards stationary sphere B of unknown mass. Immediately after a direct collision on a smooth line the signed velocities of A and B are $\frac{6}{5}$ and $\frac{12}{5}$ m/s, right positive.

**(a)** Find the mass of B. [2]

**(b)** Find restitution. Give an exact answer. [2]

**(c)** Find total kinetic energy after the impact. [2]

**(d)** Find the loss of kinetic energy. [2]

**Worked solution**

**(a)** $m_B=m_A(u_A-v_A)/v_B$, and $v_B>0$.

**Answer:** $2$ kg

**(b)** $e=(v_B-v_A)/u_A$.

**Answer:** $\frac{1}{5}$

**(c)** $E_f=(m_Av_A^2+m_Bv_B^2)/2$.

**Answer:** $\frac{162}{25}$ J (approximately 6.48 J)

**(d)** $\Delta E=m_Au_A^2/2-E_f$.

**Answer:** $\frac{288}{25}$ J (approximately 11.5 J)


## Stop & Think

Which is a necessary physical check when solving for an unknown mass?

**Reveal:** Mass is strictly positive..

## Your Turn

A sphere A of mass 2 kg moves at 7 m/s towards stationary sphere B of unknown mass. Immediately after a direct collision on a smooth line the signed velocities of A and B are $\frac{28}{25}$ and $\frac{98}{25}$ m/s, right positive.

**(a)** Find the mass of B. [2]

**(b)** Find restitution. Give an exact answer. [2]


**Check your working**

(a) $m_B=m_A(u_A-v_A)/v_B$, and $v_B>0$.

**Answer:** $3$ kg

(b) $e=(v_B-v_A)/u_A$.

**Answer:** $\frac{2}{5}$

## Practice pathway

Start with the MCQ and short-answer items tagged to this lesson; then solve the multipart exam-style questions without opening hints. Use the marking guidance to award method marks.
