# 5. Multiple strings and elastic constraints

**Core + cross-topic §3.4 · 45–55 min**

**Learning objectives.** Find tensions in unequal strings, detect slackening, and use actual stretched length in Hooke's law problems.

## Key idea — draw the geometry before resolving

![Two taut strings with different lengths and vertical components.](../assets/05-strings.png){ width=48% }

Suppose a particle moves at horizontal radius $r$, with its upper and lower fixed attachments at vertical distances $h_1$ above and $h_2$ below it. The taut lengths are $L_1=\sqrt{r^2+h_1^2}$ and $L_2=\sqrt{r^2+h_2^2}$. Define $c_i=h_i/L_i$ and $s_i=r/L_i$. If the particle lies between attachment levels,

$$c_1T_1-c_2T_2=mg,\qquad s_1T_1+s_2T_2=mr\omega^2.$$

Solve and require both tensions nonnegative. When a calculated tension would be negative, that two-taut-string configuration is infeasible; do not simply put zero into all the old equations and keep the same geometry.

## Worked example 5A — asymmetric strings

Let $r=3$ m, $h_1=4$ m, $h_2=\sqrt7$ m and $m=2$ kg. At $\omega=3$ the two equations are

$$\frac45T_1-\frac{\sqrt7}{4}T_2=20,\qquad \frac35T_1+\frac34T_2=54.$$

Equivalently set $A=T_1/5$, $B=T_2/4$. Then $4A-\sqrt7B=20$ and $A+B=18$. Hence $B=52/(4+\sqrt7)$, $A=18-B$. Thus $T_1\approx50.9$ N, $T_2\approx31.3$ N. Both are positive. At the limiting speed with lower string just slack, $B=0$, $A=5$, so $\omega^2=5/2$.

## Worked example 5B — elastic conical pendulum (cross-topic §3.4)

An elastic string has natural length 1 m and modulus 60 N. A 2 kg particle moves in a horizontal circle with the stretched string at angle $60^\circ$ to the vertical. Find the extension, orbit radius and angular speed.

$$T=mg/\cos60^\circ=40,\qquad T=60x/1\quad\Rightarrow\quad x=2/3.$$

The stretched length is $L=5/3$, not $2/3$. Hence $r=5\sqrt3/6$ m and $\omega^2=T/(mL)=12$. A further mixed application is a particle on a rough disc attached by a horizontal elastic string to the centre: the extension is $r-l>0$, $T=\lambda(r-l)/l$, and $|mr\omega^2-T|\leq\mu mg$.

**Stop & Think.** Two strings join a particle to different fixed points. Must their tensions match? No. A single light string passing freely through a smooth guide has equal tension along it; a particle attached at a knot can separate two different tensions.

**Your Turn.** Equal strings of length 5 m attach to points 8 m apart vertically; a 1 kg particle rotates midway between their levels with $\omega=2$. Find both tensions. **Answer:** $T_1=65/4$ N, $T_2=15/4$ N.

**Exam tip:** use separate symbols for natural length, extension, stretched length and orbit radius. Mark elastic questions as cross-topic and review Hooke's law first.
