# 4. Banked roads and limiting speeds

**Core application · 9231 §3.3 · 45–55 min**

**Learning objectives.** Derive the friction-free speed, solve for the signed friction at a specified speed, find both possible bounds without assuming the direction of friction.

## Key idea — two independent components

The outer edge of a banked circular road is higher than the inner edge. The bank angle $\alpha$ is measured from the horizontal; $r$ is the horizontal radius of the orbit. Model the vehicle as a particle. With a smooth road, $R\cos\alpha=mg$ and $R\sin\alpha=mv^2/r$, so $v^2=rg\tan\alpha$.

![Low, design and high speeds: friction changes direction.](../assets/04-bank.png){ width=88% }

With friction $F$ signed positive down the bank (inward and downward),

$$R\cos\alpha-F\sin\alpha=mg,$$
$$R\sin\alpha+F\cos\alpha=mv^2/r.$$

Write $q=v^2/(rg)$, $s=\sin\alpha$, $c=\cos\alpha$. Solving gives

$$R=mg(c+qs),\qquad F=mg(qc-s).$$

Check $R>0$ and $|F|\leq\mu R$. Low speed requires friction up the slope; high speed requires friction down the slope. In the usual case $\mu\tan\alpha<1$ the bounds are

$$\max\!\left(0,\frac{\tan\alpha-\mu}{1+\mu\tan\alpha}\right)\leq q\leq\frac{\tan\alpha+\mu}{1-\mu\tan\alpha}.$$

Derive these by expanding the two inequalities, not by memorising them. If $\mu\tan\alpha\geq1$, the upper inequality imposes no finite speed bound in this idealised particle model; do not divide by a nonpositive denominator. If $\mu\geq\tan\alpha$, zero speed satisfies the friction condition. Actual vehicle safety involves constraints beyond this model.

## Worked example 4A — complete speed interval

A road has radius 40 m, $\tan\alpha=1/3$ and $\mu=1/5$. Find the range of speeds. Substitute into the inequalities:

$$q_{\min}=\frac{1/3-1/5}{1+1/15}=\frac18,\quad q_{\max}=\frac{1/3+1/5}{1-1/15}=\frac47.$$

Therefore $5\sqrt2\leq v\leq\sqrt{1600/7}$ m/s (7.07 to 15.1). Friction vanishes at $v=\sqrt{400/3}$ m/s. The limits correspond to opposite directions of limiting friction.

## Worked example 4B — unknown friction coefficient

On the same bank a 900 kg vehicle moves at 10 m/s. Here $q=1/4$, $s=1/\sqrt{10}$, $c=3/\sqrt{10}$. Then $F=-2250/\sqrt{10}$ N and $R=29250/\sqrt{10}$ N. The minimum coefficient is $|F|/R=1/13$. Friction acts up the bank.

**Stop & Think.** At the design speed, is friction at its maximum? No, it is zero. A positive coefficient only tells us the maximum available force.

**Your Turn.** A bank with $r=50$ m, $\tan\alpha=1/2$, $\mu=1/4$. Find the exact bounds on $v^2$. **Answer:** $1000/9\leq v^2\leq3000/7$.

**Exam tip:** resolve vertical forces separately from inward forces. The normal force does not equal $mg$ on a bank. Include the direction of friction and use nonnegative speeds.
