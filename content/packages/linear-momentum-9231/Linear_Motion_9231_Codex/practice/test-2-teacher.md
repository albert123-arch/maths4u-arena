# Teacher solutions — Test B

## Question 1

A particle of mass 1 kg moves from O with speed 1 m/s at $t=0$. Its forward resultant force is $14e^{-1t}$ N.

**(a)** Find $v(t)$. [3]

**(b)** Find $x(t)$. [3]

**(c)** Find the limiting speed. [2]

**(d)** Find the displacement after 1 s. [2]

**Worked solution**

**(a)** Use $a=14e^{-1t}$ and the initial condition: $v=15 - 14 e^{- t}$.

**Answer:** $15 - 14 e^{- t}$

**(b)** Use $x(0)=0$: $x=15 t - 14 + 14 e^{- t}$.

**Answer:** $15 t - 14 + 14 e^{- t}$

**(c)** The exponential term tends to zero.

**Answer:** $15$ m/s

**(d)** Evaluate $x=15 t - 14 + 14 e^{- t}$ at the requested time.

**Answer:** $1 + \frac{14}{e}$ m (approximately 6.15 m)


**Marking guidance**
- (a) M1: Integrate the exponential acceleration.
- (a) A1: Use $a=14e^{-1t}$ and the initial condition: $v=15 - 14 e^{- t}$.
- (a) A1: $15 - 14 e^{- t}$
- (b) M1: Integrate the velocity and fix the constant.
- (b) A1: Use $x(0)=0$: $x=15 t - 14 + 14 e^{- t}$.
- (b) A1: $15 t - 14 + 14 e^{- t}$
- (c) M1: Take the limit as $t\to\infty$.
- (c) A1: $15$ m/s
- (d) M1: Substitute into the displacement function.
- (d) A1: $1 + \frac{14}{e}$ m (approximately 6.15 m)

## Question 2

A particle of mass 1 kg moves from O with speed 17 m/s along a rough horizontal line. Until it first stops, the constant friction is 2 N and air resistance is $\frac{1}{2}v$ N. Both oppose motion.

**(a)** Find its velocity before the first stop. [3]

**(b)** Find the time at which the particle first stops. [2]

**(c)** Find the stopping distance. [2]

**(d)** Find the initial acceleration, signed positive along the initial motion. [2]

**Worked solution**

**(a)** Integrate and apply the initial speed: $v=-4 + 21 e^{- \frac{t}{2}}$.

**Answer:** $-4 + 21 e^{- \frac{t}{2}}$

**(b)** Solve $e^{-bt}=c/(c+bu)$ and take logarithms.

**Answer:** $2 \ln{\left(\frac{21}{4} \right)}$ s (approximately 3.32 s)

**(c)** Use $x=- 4 t + 42 - 42 e^{- \frac{t}{2}}$ and substitute the stop time; simplification gives $u/b-ct_s/b$.

**Answer:** $34 - 8 \ln{\left(\frac{21}{4} \right)}$ m (approximately 20.7 m)

**(d)** At release, $a=-c-bu$.

**Answer:** $- \frac{21}{2}$ m/s² (approximately -10.5 m/s²)


**Marking guidance**
- (a) M1: Separate $dv/(c+bv)=-dt$.
- (a) A1: Integrate and apply the initial speed: $v=-4 + 21 e^{- \frac{t}{2}}$.
- (a) A1: $-4 + 21 e^{- \frac{t}{2}}$
- (b) M1: Set velocity equal to zero.
- (b) A1: $2 \ln{\left(\frac{21}{4} \right)}$ s (approximately 3.32 s)
- (c) M1: Integrate velocity up to the first stop.
- (c) A1: $34 - 8 \ln{\left(\frac{21}{4} \right)}$ m (approximately 20.7 m)
- (d) M1: Sum the two opposing forces.
- (d) A1: $- \frac{21}{2}$ m/s² (approximately -10.5 m/s²)

## Question 3

A particle moves forward with initial speed $6$ m/s. Its acceleration is $a=\frac{324}{5}-\frac{1}{5}v^2$ m/s². Assume the forward model is valid throughout.

**(a)** Separate the variables and derive $v(t)$ using partial fractions. [5]

**(b)** Find the terminal speed. [2]

**(c)** Find the time to reach three-quarters of terminal speed. [2]

**(d)** Find the initial acceleration. [2]

**Worked solution**

**(a)** $dv/dt=b(V^2-v^2)$, where $V=18$.

$1/(V^2-v^2)=(1/(V-v)+1/(V+v))/(2V)$.

Integrate to get $\ln((V+v)/(V-v))/(2bV)=t+C$.

Use $v(0)=V/3$, hence $(V+u)/(V-u)=2$; exponentiate.

$v=\frac{36 e^{\frac{36 t}{5}} - 18}{2 e^{\frac{36 t}{5}} + 1}$.

$v=\frac{36 e^{\frac{36 t}{5}} - 18}{2 e^{\frac{36 t}{5}} + 1}$

**(b)** The positive equilibrium is $V=\sqrt{A/b}$.

**Answer:** $18$ m/s

**(c)** At $v=3V/4$, $(V+v)/(V-v)=7$. Hence $t=\ln(7/2)/(2bV)$.

**Answer:** $\frac{5 \ln{\left(\frac{7}{2} \right)}}{36}$ s (approximately 0.174 s)

**(d)** Use $a=A-bu^2$.

**Answer:** $\frac{288}{5}$ m/s² (approximately 57.6 m/s²)


**Marking guidance**
- (a) B1: $dv/dt=b(V^2-v^2)$, where $V=18$.
- (a) M1: $1/(V^2-v^2)=(1/(V-v)+1/(V+v))/(2V)$.
- (a) A1: Integrate to get $\ln((V+v)/(V-v))/(2bV)=t+C$.
- (a) M1: Use $v(0)=V/3$, hence $(V+u)/(V-u)=2$; exponentiate.
- (a) A1: $v=\frac{36 e^{\frac{36 t}{5}} - 18}{2 e^{\frac{36 t}{5}} + 1}$.
- (b) M1: Balance the acceleration equation.
- (b) A1: $18$ m/s
- (c) M1: Use the logarithmic relation.
- (c) A1: $\frac{5 \ln{\left(\frac{7}{2} \right)}}{36}$ s (approximately 0.174 s)
- (d) M1: Substitute initial speed into the model.
- (d) A1: $\frac{288}{5}$ m/s² (approximately 57.6 m/s²)

## Question 4

A particle of mass 1 kg is launched from O with speed 16 m/s along the positive $x$-axis. The resultant force is $F=2 - x$ N.

**(a)** Find $v^2(x)$ on the outward branch. [3]

**(b)** Find the displacement at maximum outward speed. [2]

**(c)** Find this maximum speed. [2]

**(d)** Find the greatest outward displacement. [2]

**Worked solution**

**(a)** Use $v(0)=u$ to obtain $v^2=- x^{2} + 4 x + 256$.

**Answer:** $- x^{2} + 4 x + 256$

**(b)** $a=A-Bx$ changes from positive to negative.

**Answer:** $2$ m

**(c)** Substitute $x=A/B$ and take the positive square root.

**Answer:** $2 \sqrt{65}$ m/s (approximately 16.1 m/s)

**(d)** Solve $0=- x^{2} + 4 x + 256$. The other root is negative and not on the outward branch.

**Answer:** $2 + 2 \sqrt{65}$ m (approximately 18.1 m)


**Marking guidance**
- (a) M1: Integrate $v\,dv/dx=A-Bx$.
- (a) A1: Use $v(0)=u$ to obtain $v^2=- x^{2} + 4 x + 256$.
- (a) A1: $- x^{2} + 4 x + 256$
- (b) M1: Set acceleration to zero and verify the sign change.
- (b) A1: $2$ m
- (c) M1: Evaluate the squared-speed maximum.
- (c) A1: $2 \sqrt{65}$ m/s (approximately 16.1 m/s)
- (d) M1: Solve $v^2=0$ and choose the positive root.
- (d) A1: $2 + 2 \sqrt{65}$ m (approximately 18.1 m)
