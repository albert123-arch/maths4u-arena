# 2. Horizontal circles and friction

**Core · 9231 §3.3 · 45–55 min**

**Learning objectives.** Calculate the friction needed for co-rotation; model two particles independently; derive feasible ranges, including a reversal of friction.

## Key idea — friction supplies only what is required

For a particle on a horizontal rotating disc, $R=mg$. With no other horizontal forces and constant angular speed, static friction provides $F=mr\omega^2$. Thus $\omega\leq\sqrt{\mu g/r}$. This model assumes no tangential acceleration and no relative slipping. The inequality is essential; equality occurs only at the limiting speed.

On the inside of an upright rotating cylinder (no floor support), the normal reaction is inward, $R=mr\omega^2$; vertical friction balances weight. So $mg\leq\mu R$, giving $\omega\geq\sqrt{g/(\mu r)}$ when $\mu>0$. Here increasing speed helps maintain contact against gravity.

![Connected particle on a rough disc and hanging counterweight.](../assets/02-disc.png){ width=48% }

## Worked example 2A — two directions of friction

A particle $P$ of mass 2 kg rotates on a rough horizontal disc at radius 1.5 m. A light inextensible string passes through a smooth central hole and supports a hanging 3 kg particle $Q$ that remains at rest. The coefficient of friction is 0.4. Find the feasible angular speeds and the speed at which friction vanishes.

For $Q$, $T=30$ N. For $P$, $R=20$ N. Let $F$ be positive inward. Then

$$T+F=mr\omega^2,\quad F=3\omega^2-30.$$

As $|F|\leq8$, $22\leq3\omega^2\leq38$. Therefore

$$\sqrt{22/3}\leq\omega\leq\sqrt{38/3}\quad(2.71\text{ to }3.56\ \mathrm{rad\,s^{-1}}).$$

At the lower bound friction is outward, opposing inward relative slip; at the upper bound it is inward. Friction is zero at $\omega=\sqrt{10}$. If $M<\mu m$, the lower bound on $\omega^2$ is negative; replace it by zero, not an imaginary speed.

## Worked example 2B — two rotating particles

Two particles of masses 1 kg and 2 kg lie on the same radius of a smooth horizontal disc at 0.5 m and 1.5 m from the centre. The inner particle is joined to the centre by one string; another joins the particles. Both rotate with $\omega=2$. Find the tensions. Outer: $T_2=2(1.5)2^2=12$ N. Inner: $T_1-T_2=1(0.5)2^2=2$ N, so $T_1=14$ N. Do not use the total mass with a single radius.

**Stop & Think.** If the disc in example 2A is turning below the no-friction speed, does friction act inward? No: the tension alone is too large, so friction acts outward.

**Your Turn.** A 2 kg particle at radius 0.8 m supports a stationary 1 kg hanging mass, with $\mu=0.2$. Find its angular speed range. **Answer:** $\sqrt{15/4}\leq\omega\leq\sqrt{35/4}$.

**Exam tip:** draw a separate free-body diagram for each particle, then link tensions only across smooth guides on the same light string. State the inequality and both limits before rounding.
