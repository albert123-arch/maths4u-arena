# Teacher solutions — Test A

## Question 1

A particle of mass 4 kg moves on a straight line. Its displacement from O at time $t$ seconds is $x=13 t^{3} - 4 t^{2} + 4 t$ m, for $t\geq0$.

**(a)** Find $v(t)$. [3]

**(b)** Find the signed acceleration at $t=3$. [2]

**(c)** Find the signed resultant force at $t=4$. [2]

**(d)** Find the displacement from O at $t=5$. [2]

**Worked solution**

**(a)** Differentiate each term: $v=39 t^{2} - 8 t + 4$.

**Answer:** $39 t^{2} - 8 t + 4$

**(b)** Use $a=78 t - 8$ and substitute the given time.

**Answer:** $226$ m/s²

**(c)** Use $F=312 t - 32$ and evaluate at the requested time.

**Answer:** $1216$ N

**(d)** Substitute into $x=13 t^{3} - 4 t^{2} + 4 t$.

**Answer:** $1545$ m


**Marking guidance**
- (a) M1: Differentiate displacement.
- (a) A1: Differentiate each term: $v=39 t^{2} - 8 t + 4$.
- (a) A1: $39 t^{2} - 8 t + 4$
- (b) M1: Differentiate velocity.
- (b) A1: $226$ m/s²
- (c) M1: Apply Newton’s second law.
- (c) A1: $1216$ N
- (d) M1: Use the given position function.
- (d) A1: $1545$ m

## Question 2

A particle of mass 3 kg moves along the positive $x$-axis from O with speed 15 m/s. The signed force is $F=-15x$ N.

**(a)** Derive $v^2$ as a function of displacement. [3]

**(b)** Find the greatest displacement reached before its first return. [2]

**(c)** Find the speed at half this greatest displacement. [2]

**(d)** Find the signed acceleration at the turning point. [2]

**Worked solution**

**(a)** Using the launch condition gives $v^2=225 - 5 x^{2}$.

**Answer:** $225 - 5 x^{2}$

**(b)** Solve $0=225 - 5 x^{2}$. The positive root is the first turning point.

**Answer:** $3 \sqrt{5}$ m (approximately 6.71 m)

**(c)** At $x=x_{max}/2$, $v^2=u^2-u^2/4$.

**Answer:** $\frac{15 \sqrt{3}}{2}$ m/s (approximately 13 m/s)

**(d)** Use $a=-5x$ at the first turning position.

**Answer:** $- 15 \sqrt{5}$ m/s² (approximately -33.5 m/s²)


**Marking guidance**
- (a) M1: Integrate $v\,dv/dx=-5x$.
- (a) A1: Using the launch condition gives $v^2=225 - 5 x^{2}$.
- (a) A1: $225 - 5 x^{2}$
- (b) M1: Set $v^2=0$ and choose the positive root.
- (b) A1: $3 \sqrt{5}$ m (approximately 6.71 m)
- (c) M1: Substitute half the turning displacement.
- (c) A1: $\frac{15 \sqrt{3}}{2}$ m/s (approximately 13 m/s)
- (d) M1: Acceleration need not vanish at rest.
- (d) A1: $- 15 \sqrt{5}$ m/s² (approximately -33.5 m/s²)

## Question 3

A particle falls from rest at O. Take downward displacement $x$ positive and $g=10$ m/s². Resistance per unit mass is $\frac{10}{289}v^2$ m/s², opposing the fall.

**(a)** Use a separable equation in $v$ and $x$ to derive $v^2(x)$. [5]

**(b)** Find the terminal speed. [2]

**(c)** Find the distance fallen at speed $\frac{3}{4}$ times terminal speed. [2]

**(d)** Find the speed after falling 4 m. [2]

**Worked solution**

**(a)** $v\,dv/dx=10-bv^2$ with $b=\frac{10}{289}$.

Separate $v\,dv/(10-bv^2)=dx$.

Integrate to obtain $-\ln(10-bv^2)/(2b)=x+C$.

Apply $v=0,x=0$ and exponentiate.

$v^2=289 - 289 e^{- \frac{20 x}{289}}$.

$v^2=289 - 289 e^{- \frac{20 x}{289}}$

**(b)** The positive root is $\sqrt{10/b}$.

**Answer:** $17$ m/s

**(c)** Use $e^{-2bx}=1-q^2$ and take logarithms.

**Answer:** $- \frac{289 \ln{\left(\frac{7}{16} \right)}}{20}$ m (approximately 11.9 m)

**(d)** Take the positive square root of $v^2=289 - 289 e^{- \frac{20 x}{289}}$.

**Answer:** $\sqrt{289 - \frac{289}{e^{\frac{80}{289}}}}$ m/s (approximately 8.36 m/s)


**Marking guidance**
- (a) B1: $v\,dv/dx=10-bv^2$ with $b=\frac{10}{289}$.
- (a) M1: Separate $v\,dv/(10-bv^2)=dx$.
- (a) A1: Integrate to obtain $-\ln(10-bv^2)/(2b)=x+C$.
- (a) M1: Apply $v=0,x=0$ and exponentiate.
- (a) A1: $v^2=289 - 289 e^{- \frac{20 x}{289}}$.
- (b) M1: Set $10-bv^2=0$.
- (b) A1: $17$ m/s
- (c) M1: Invert the squared-speed function.
- (c) A1: $- \frac{289 \ln{\left(\frac{7}{16} \right)}}{20}$ m (approximately 11.9 m)
- (d) M1: Substitute the displacement.
- (d) A1: $\sqrt{289 - \frac{289}{e^{\frac{80}{289}}}}$ m/s (approximately 8.36 m/s)

## Question 4

A particle of mass 3 kg is launched vertically upwards at 4 m/s from O. For the first 1 s its upward resultant acceleration is $a=14-3t$ m/s². At $t=1$ the drive ceases and only gravity acts. Take $g=10$ m/s².

**(a)** Find its speed at the end of the driven stage. [2]

**(b)** Find its height at the end of the driven stage. [2]

**(c)** Find the greatest height above O. [2]

**(d)** Find the total time from launch to the highest point. [2]

**Worked solution**

**(a)** $v=u+At-Bt^2/2$ at $t=1$.

**Answer:** $\frac{33}{2}$ m/s (approximately 16.5 m/s)

**(b)** $h=ut+At^2/2-Bt^3/6$ at $t=1$.

**Answer:** $\frac{21}{2}$ m (approximately 10.5 m)

**(c)** At drive cessation $v>0$; the additional height is $v^2/(2g)$.

**Answer:** $\frac{1929}{80}$ m (approximately 24.1 m)

**(d)** After cutoff, time to rest is $v/g$.

**Answer:** $\frac{53}{20}$ s (approximately 2.65 s)


**Marking guidance**
- (a) M1: Integrate acceleration over the first second.
- (a) A1: $\frac{33}{2}$ m/s (approximately 16.5 m/s)
- (b) M1: Integrate the velocity over the first second.
- (b) A1: $\frac{21}{2}$ m (approximately 10.5 m)
- (c) M1: Add the height gained in the gravity-only stage.
- (c) A1: $\frac{1929}{80}$ m (approximately 24.1 m)
- (d) M1: Add the time in both stages.
- (d) A1: $\frac{53}{20}$ s (approximately 2.65 s)
