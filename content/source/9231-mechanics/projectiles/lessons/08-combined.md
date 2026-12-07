# 8. Combined mechanics and exam modelling

**Cross-topic · 9231 §3.1, §3.3, §3.6; 9709 Mechanics · Suggested study time: 55–70 min**

**Learning objectives.** Identify changes in constraints, obtain initial conditions from a previous stage, model release from circular motion, and construct a clear multi-part solution.

## Key idea: carry position and velocity across a transition

Write an event table: motion model, starting position, starting velocity, acceleration or forces, ending event. While a particle is constrained to a track or circle, do not use projectile equations. Once the constraint disappears and only gravity acts, resolve the instantaneous tangent velocity and start a new free-flight clock. At a collision, position is continuous but velocity may change abruptly. Cross-topic tasks require the other chapter's methods; unlock them after the relevant prerequisites.

![Release from a vertical circle at zero tension.](assets/08-circle-release.png){ width=85% }

## Worked example 1 — smooth ramp into free flight

A particle moves up a smooth straight ramp of vertical rise 2.5 m at angle $30^\circ$ to horizontal. Its speed at the bottom is 10 m/s. The top is 2.5 m above ground, and the particle leaves the ramp tangentially. Find greatest height above ground and horizontal distance travelled after release before it reaches the ground (assume the ramp ends and no obstacle interferes).

**Method.** Energy gives $v^2=100-2(10)(2.5)=50$, so $v=5\sqrt2$. At release $u_x=5\sqrt6/2$, $u_y=5\sqrt2/2$. Additional rise $=u_y^2/20=5/8$ m, so greatest height is $25/8=3.125$ m. Solve $0=2.5+(5\sqrt2/2)t-5t^2$; the positive root is $(\sqrt2+\sqrt{10})/4=1.144$ s. Horizontal distance is $(5\sqrt6/2)t\approx7.01$ m.

## Worked example 2 — release from a vertical circle

A particle on a light inextensible string of length 2 m moves anticlockwise in a vertical circle, starting at its lowest point with speed $\sqrt{85}\,\mathrm{m\,s^{-1}}$. The lowest point is 1 m above horizontal ground. Find the height at which the string first becomes slack, and the greatest height subsequently attained before landing. Neglect any later interaction with the string; assume it detaches at slackness.

**Method.** Let $\phi$ be the angle from the downward vertical, measured in the direction of motion. The height above the lowest point is $2(1-\cos\phi)$. Energy gives

$$v^2=85-40(1-\cos\phi)=45+40\cos\phi.$$

The inward radial equation is $T-mg\cos\phi=mv^2/2$. At $T=0$, $v^2=-20\cos\phi$. Thus $45+40\cos\phi=-20\cos\phi$, so $\cos\phi=-3/4$. Height above ground is $1+2(1+3/4)=4.5$ m. The release speed squared is 15. The tangent has upward component $v\sin\phi$ with $\sin^2\phi=7/16$, and a leftward horizontal component because $\cos\phi<0$. Additional rise $=15(7/16)/20=21/64$ m. Greatest height is $309/64=4.83$ m.

Check the string is initially taut and the release occurs on the rising half of the circle. The horizontal sign does not affect the greatest height. Do not continue using circular-motion equations after release.

## Worked example 3 — mixed exam technique

A particle from ground has trajectory $y=\tfrac54x-\tfrac1{20}x^2$. It strikes the smooth floor and rebounds with $e=2/5$. Find the first impact speed and the second range measured from the first landing.

**Method.** $u_x=10$, $u_y=12.5$. The first range is 25 m, and impact components are $(10,-12.5)$. Speed $=\sqrt{100+156.25}=5\sqrt{41}/2=16.0\,\mathrm{m\,s^{-1}}$. After rebound $(10,5)$; second flight time $1$ s, second range $10$ m.

**Stop & Think.** A constraint vanishes at a point with downward vertical velocity. Is the maximum height of subsequent free flight greater than the release height? **Reveal:** No; the highest point in the subsequent flight is its start.

**Your Turn 1.** Ramp rise 1.5 m, initial speed 8 m/s, smooth ramp at $30^\circ$. Find the speed at release and the greatest height above the bottom. **Answer:** $\sqrt{34}$ m/s, $77/40=1.925$ m.

**Your Turn 2.** A particle released horizontally at 12 m/s from height 5 m hits a smooth floor with $e=0.5$. Find the distance between first and second impacts. **Answer:** 12 m.

## Exam decision guide

- Given elapsed time: use components. Given position without time: try the trajectory.
- Given height and speed: use the squared-speed or energy relation when suitable.
- Given an unknown angle: try $k=\tan\theta$; given two independent conditions: use coefficients $A,C$ or component equations.
- Given a direction at a point: use the tangent gradient or the component ratio.
- Given an obstacle: impose the appropriate equality/inequality, then check the physical domain.
- Given a new stage: find the incoming state, apply the correct constraint or impact law, and restart the clock.

**Exam tip.** Show the method and the physical interpretation. Mark allocations in this package are author-written practice guidance, not official Cambridge mark schemes.
