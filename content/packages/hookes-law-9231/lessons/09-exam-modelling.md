# Advanced mechanics and exam modelling

**Learning objectives.** Choose methods without prompts, derive symbolic expressions, solve inverse problems and link different physical stages. Use §3.6 only for clearly labelled impacts and §3.5 only in its separate later lesson. SHM and solution of differential equations are not mastery requirements for §3.4.

![Decision map: active forces, energy, event and next model.](../assets/09-roadmap.png){width=85%}

## Worked exam-style A — inverse parameters and proof [8 marks]

A $2$ kg mass is released from rest with a vertical elastic string just at natural length. Its first maximum extension is $0.8$ m. The natural length is $1.2$ m. Show that the modulus is $60$ N; find the maximum speed and the acceleration at maximum extension. Justify each condition.

**Solution and author-created mark guidance.**

- At the first turning point $v=0$; energy gives $20(0.8)=\lambda(0.8)^2/(2\times1.2)$ (M1 energy, B1 turning condition, A1 $\lambda=60$ N).
- $k=50$, and during descent $v^2=20x-25x^2$ (M1). Completing the square gives $v^2=4-25(x-0.4)^2$ (M1). At $x=0.4$, which lies on the first descent, $v_{\max}=2$ m/s (A1).
- At $x=0.8$, $2a=20-50(0.8)=-20$ (M1), hence acceleration $10\,\mathrm{m\,s^{-2}}$ upwards (A1).

## Worked exam-style B — first motion on a rough plane [7 marks]

A $2$ kg particle on a rough plane inclined at $30^\circ$ is attached to a string upslope with natural length $1.5$ m and modulus $60$ N. The particle is initially at distance $2.5$ m from the anchor. It is released from rest. The coefficient is $1/(2\sqrt3)$. Find its initial acceleration, maximum speed and first stopping distance from the anchor.

**Solution.** $k=40$, $x_0=1$. The downhill components opposing uphill motion are $10$ N and $5$ N. Initial tension $40$ N is enough to initiate uphill motion. Initial acceleration $=(40-15)/2=12.5$ m/s² uphill (M1, A1). At the interior maximum of speed $T=15$, so $x=3/8$ m (M1). From energy at extension $x$, $v^2=20(1-x^2)-15(1-x)=5+15x-20x^2$ (M1). At $x=3/8$, $v^2=125/16$, giving $5\sqrt5/4$ m/s (A1). At natural length $v^2=5>0$; in the slack phase $KE=5$ J, with opposing force 15 N, so extra distance $1/3$ m (M1), final distance from anchor $1.5-1/3=7/6$ m (A1). The particle stops but cannot remain at rest, since 10 N downhill exceeds the 5 N static friction limit.

## Worked exam-style C — collision then spring compression [cross-topic §3.6; 7 marks]

A $1$ kg particle moving at $6$ m/s collides with a stationary $2$ kg particle on a smooth horizontal line. They stick together and subsequently contact an initially uncompressed spring of stiffness $120\,\mathrm{N\,m^{-1}}$. Find the shared speed, maximum compression and acceleration just before the first reversal.

**Solution.** Conserve momentum during the impact: $(1)(6)=(1+2)V$ (M1), hence $V=2$ m/s (A1). Kinetic energy is not conserved in a perfectly inelastic collision. After impact (and before compression) speed remains 2 m/s. During compression, $\tfrac12(3)(2)^2=\tfrac12(120)c^2$ (M1), so $c=\sqrt{1/10}$ m (A1). The force at reversal is $120c$ (M1), and acceleration magnitude $40c=4\sqrt{10}$ m/s² away from the spring (A1). State that compression stops at zero speed, not zero force (B1). Mark as cross-topic practice after Momentum.

## Exam checklist

1. Draw and label geometry, the natural lengths and all forces.
2. Choose signs, and determine which elastic elements are active.
3. Use force balance only for zero acceleration; use Newton’s law for instantaneous acceleration.
4. Use the full energy equation for speed or turning points. Do not use constant-acceleration equations through variable-force phases.
5. Check the first attainable event, the force sign, dimensions and any domain constraints.
6. Give exact answers or 3 significant figures; angles in degrees to 1 decimal place unless the question specifies otherwise. Show working for method marks.

**Stop & Think.** Why does the speed usually remain continuous at natural length but change suddenly in a collision? The elastic force remains finite and goes to zero at the natural length, whereas an impact is modelled as an impulse.

**Your Turn.** A mass $m$ is released from rest with an elastic string initially taut at its natural length $l$ and modulus $4mg$. Derive the maximum extension and speed. *Answer:* $x_{\max}=l/2$, $x_{\rm eq}=l/4$, $v_{\max}=\sqrt{gl}/2$.

**Sources and scope.** Original notes and authored practice, based on the supplied Chapter 16 (pp. 380–396) and official Cambridge 9231 syllabus 2026–2027, §3.4 p. 25 and MF19 p. 37. The formula proof is optional. The numerical examples and assessment guidance in this package are not official Cambridge questions or mark schemes.
