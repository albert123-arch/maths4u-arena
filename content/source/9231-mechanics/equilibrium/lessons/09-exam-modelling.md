# 9. Advanced equilibrium and exam modelling

**Core consolidation · 9231 §3.2 · 45–55 min**

**Learning objectives.** Combine geometry, signed masses, moment equations, suspension and limiting conditions; solve inverse parameters and justify ranges. All problems involve one rigid body under coplanar forces. No rotational dynamics is required.

## Exam strategy — four steps

1. **Geometry:** redraw the body in a useful orientation; define coordinates and all lengths. Determine area, volume, length or mass ratios, including removed pieces.
2. **Equivalent centre:** use symmetry and MF19, then take a signed weighted mean. Convert to the reference requested.
3. **Equilibrium:** draw the external forces. Resolve and take moments about a point that removes unknown reactions. For free suspension use $AG$ vertical.
4. **Interpret:** apply $|F|\leq\mu R$, $R\geq0$ and the support interval; check units, positive dimensions and density, boundary equality and the first limiting event.

![One composite-body problem connects the centroid with the tipping threshold.](assets/09-combined.png){ width=78% }

## Worked exam-style example 1 — composite body, two limits [8]

A uniform cylinder of radius $r$, height $4r$ and a uniform solid hemisphere of radius $r$ are joined by plane faces. They are made of the same material. The body rests on the cylinder's other plane face on a plane whose inclination increases slowly from zero. The coefficient of friction is $0.5$.

(a) Find the height of $G$ from the supporting face. [4]

(b) Find the angle at impending toppling if sliding is prevented. [2]

(c) Determine which limit occurs first, justifying your answer. [2]

**Solution and authored marking guidance.** (a) Relative masses $4$ and $2/3$ after division by $\rho\pi r^3$ [B1]. Centroid coordinates $2r$ and $35r/8$ [B1]. Take weighted moments [M1]:

$$\bar z=\frac{4(2)+\tfrac23(35/8)}{4+\tfrac23}r=\frac{131}{56}r\quad\text{[A1]}.$$

(b) The line of weight passes through the downhill rim [M1], so $\tan\alpha_t=56/131$ and $\alpha_t=23.1^\circ$ [A1].

(c) From $F/R=\tan\alpha$, $\alpha_s=\tan^{-1}(0.5)=26.6^\circ$ [M1]. Since $\alpha_t<\alpha_s$, toppling is the first limiting condition [A1]. The normal force remains positive and friction is sufficient at that angle.

## Worked exam-style example 2 — unknown density [5]

A uniform solid cone of base radius $r$ and height $3r$ is joined coaxially at its base to a solid hemisphere of radius $r$. The cone density is $k\rho$ and the hemisphere density is $\rho$. Find $k$ so that $G$ lies exactly in the common plane face. Explain whether the body could then hang in equilibrium with its axis horizontal from a rim point of that face.

The masses are $k\pi r^3\rho$ and $\tfrac23\pi r^3\rho$ [B1]. Measured from the joint into the cone, the coordinates are $3r/4$ and $-3r/8$ [B1]. Equate opposite moments [M1]:

$$k\left(\frac34\right)=\frac23\left(\frac38\right),\qquad k=\frac13\quad\text{[A1]}.$$

With the axis horizontal, the common plane is vertical. If the rim suspension point is vertically above its centre, $AG$ is vertical and $G$ lies below $A$; equilibrium is possible [B1].

## Worked exam-style example 3 — load interval [6]

A uniform 8 m beam of weight 120 N rests on unilateral supports at $x=2$ and $x=6$ m measured from its left end. A 200 N load is moved along the beam to coordinate $s$. Find the complete range of $s$ for equilibrium.

Taking moments about the left support gives $4R_B=120(2)+200(s-2)$ [M1]. Thus $R_B=50s-40$ [A1]. Resolving vertically gives $R_A=360-50s$ [B1]. Require $R_A,R_B\geq0$ [M1], giving $s\leq7.2$ and $s\geq0.8$. Intersect with $0\leq s\leq8$ [M1]. Answer $0.8\leq s\leq7.2$ m [A1]. At either endpoint one support is just losing contact; do not discard equality.

**Stop & Think.** If a solution says a body would need a normal reaction outside its base but friction is below its maximum, can it stay in equilibrium? **Reveal:** no; the toppling condition fails independently of friction.

**Your Turn 1.** A solid cylinder of radius $r$, height $2r$, is joined to a solid hemisphere of radius $r$ (same density). Find the centre from the free cylinder base, then the toppling angle if sliding is prevented. **Answer:** $43r/32$; $\tan^{-1}(32/43)=36.7^\circ$.

**Your Turn 2.** A uniform square lamina occupies $0\leq x,y\leq4a$ and a square of side $2a$ centred at $(3a,3a)$ is removed. Find its centre and the acute angle its remaining left edge makes with vertical when suspended from $(0,4a)$. **Answer:** $(5a/3,5a/3)$, $\tan^{-1}(5/7)=35.5^\circ$.

**Exam tip.** Cambridge can assess a result in one part and its application in the next. Keep exact expressions, label each step and show reasoning for a 'show that' or 'justify' question. Final-answer checking is not a substitute for method marks.
