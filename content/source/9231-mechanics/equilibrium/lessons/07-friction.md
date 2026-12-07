# 7. Contact forces and limiting friction

**Core · 9231 §3.2 · 40–50 min**

**Learning objectives.** Determine actual friction and its direction, find minimum friction coefficients, obtain feasible load ranges and handle simple two-contact equilibrium.

## Key idea — friction adjusts to the required balance

A rough contact has normal reaction $R\geq0$ and tangential friction $F$. In a chosen signed tangential direction,

$$|F|\leq\mu R.$$

Only when sliding is impending at that contact does $|F|=\mu R$. Friction opposes impending relative slip, not necessarily the direction of an applied force. If a solution has negative $F$, the actual force points opposite the assumed positive direction. At a smooth surface $F=0$. A contact must not require a negative normal force.

![Ladder equilibrium: force directions and lever arms.](assets/07-friction.png){ width=71% }

## Worked example 1 — smooth-wall ladder with a load

A uniform 5 m ladder weighs 100 N and rests on a rough horizontal floor against a smooth vertical wall. Its angle to the horizontal has cosine $3/5$ and sine $4/5$. A 200 N load is 2 m along the ladder from the foot. Find the least coefficient of friction at the floor.

Let $S$ be the horizontal wall reaction and $R,F$ the floor normal and friction magnitudes. Resolve: $R=300$ N, $F=S$. Taking moments about the foot, using the wall height 4 m and horizontal weight offsets,

$$4S=100(2.5)(3/5)+200(2)(3/5)=390.$$

So $S=97.5$ N, $\mu\geq97.5/300=0.325$. The minimum coefficient is $0.325$; no statement that the ladder is already sliding is justified.

If $\mu=0.4$ and the load is at distance $s$ instead, then $S=(150+120s)/4$. Require $S\leq120$ and $0\leq s\leq5$, giving $0\leq s\leq2.75$ m.

## Worked example 2 — friction can reverse

A block of weight 100 N rests on a rough horizontal surface, $\mu=0.3$. A horizontal 40 N force acts left, and a variable horizontal force $P\geq0$ acts right. Both forces act at the level of the base, so no extra overturning moment arises. Take rightwards as positive. Then $R=100$, $F=40-P$ and

$$|40-P|\leq30\quad\Longrightarrow\quad10\leq P\leq70\text{ N}.$$

At $P=10$, friction is 30 N rightwards; at $P=70$ it is 30 N leftwards; at $P=40$ it is zero. An equation $F=\mu R$ throughout would miss the entire interval.

## Worked example 3 — two rough contacts (exam application)

A uniform ladder weighs 100 N, rests at $45^\circ$ to the horizontal against a vertical wall to the right. The floor and wall coefficients are $0.5$ and $0.25$. Let $S$ be signed upward wall friction and $N$ the wall normal. The floor reaction has components $R,F$.

Force balance gives $F=N$ towards the wall, $R=100-S$. Moment balance about the foot gives $N+S=50$. Hence $N=50-S$. Both contact limits must hold:

$$50-S\leq\tfrac12(100-S),\qquad |S|\leq\tfrac14(50-S).$$

The first inequality gives $S\geq0$; the second now gives $S\leq10$. The normal forces are positive throughout. A range $0\leq S\leq10$ is feasible under the static model. It does not follow that both contacts are simultaneously limiting. This is an application of the core inequalities; avoid treating two separate bodies or assuming extra force laws.

**Stop & Think.** Can a stationary object have zero friction on a rough surface? **Reveal:** yes, whenever no tangential force is required for balance.

**Your Turn 1.** A uniform ladder with no additional load makes $60^\circ$ with horizontal ground and rests against a smooth vertical wall. Find the minimum floor friction coefficient. **Answer:** $\tfrac12\cot60^\circ=\sqrt3/6$.

**Your Turn 2.** A 60 N block on rough horizontal ground has opposing base-level horizontal forces 20 N left and $P$ right; $\mu=0.25$. Find the range of $P$. **Answer:** $5\leq P\leq35$ N.

**Common mistake.** Using the total weight as the normal reaction when there are also vertical tension or applied-force components.

**Exam tip.** Resolve, take moments, then apply the friction inequality. Only use limiting equalities where the wording warrants them.
