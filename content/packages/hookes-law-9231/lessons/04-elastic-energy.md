# Elastic potential energy and work

**Learning objectives.** Calculate EPE in a string or spring, work done between deformed states and total energy for systems with multiple elastic elements.

The stored elastic energy is $E=\tfrac12kx^2=\lambda x^2/(2l)$ for a spring or a taut string. For a slack string use zero. The energy graph is quadratic, not linear. From the area beneath the tension–extension graph, the work done by a quasistatic stretching agent between extensions $x_1$ and $x_2$ equals $\tfrac12 k(x_2^2-x_1^2)$. Work done by the elastic force has the opposite sign.

![Force–extension graph: shaded trapezium represents change of EPE.](../assets/04-energy.png){width=83%}

Optional insight (not required for the MF19 formula): $E=\int_0^x ks\,ds=\tfrac12kx^2$. A compressed spring stores the same EPE as an equally extended spring. The formula must not be extended into the slack region for a string.

For a fixed system of particles and elastic elements, with gravity and elastic forces included through potentials, use

$$KE_i+GPE_i+EPE_i+W_{\rm external}=KE_f+GPE_f+EPE_f+W_{\rm resistance}.$$

Here $W_{\rm resistance}$ is the positive energy dissipated by friction or other resistance. Do not also count gravity or the elastic force as external work if their potential changes are already included. For multiple moving particles include each kinetic energy; for multiple elements include each EPE. Use one GPE datum and distinguish distance travelled from vertical displacement.

## Worked example 1 — work between two states

A string of natural length $1.5$ m and modulus $90$ N is slowly stretched from length $1.8$ m to $2.3$ m. Find the work done against the elastic force.

**Solution.** $k=60$, $x_1=0.3$, $x_2=0.8$. The work is $30(0.8^2-0.3^2)=16.5$ J, not $30(0.5)^2$.

## Worked example 2 — two hanging masses

The upper string has natural length $1$ m and modulus $60$ N and supports masses $1$ kg and $2$ kg in a vertical chain. The lower string has natural length $0.8$ m and modulus $40$ N and supports only the $2$ kg mass. Find the stored elastic energy and the distance from the upper support to the lower mass.

**Solution.** Upper tension $30$ N, lower tension $20$ N. Extensions $0.5$ m and $0.4$ m. Total EPE $\tfrac12(60)(0.5)^2+\tfrac12(50)(0.4)^2=11.5$ J. Total length $1+0.5+0.8+0.4=2.7$ m.

## Worked example 3 — energy of a midpoint system

Use Example 2 from Lesson 3. The particle is released from rest at $M$. Find its speed when it reaches the equilibrium depth $4a$.

**Solution.** At $M$ each half has extension $a$; at depth $4a$, each has extension $3a$. Total increase in EPE is $2\{\lambda[(3a)^2-a^2]/(4a)\}=4\lambda a=5mga/3$. Gravity supplies $4mga$; $\tfrac12mv^2=4mga-5mga/3=7mga/3$. Thus $v=\sqrt{14ga/3}$. The upward elastic resultant increases with depth, so this is the maximum speed in the first descent.

**Stop & Think.** If a string doubles its extension, its tension doubles but its EPE quadruples.

**Your Turn.** A spring has stiffness $50\,\mathrm{N\,m^{-1}}$. It is slowly changed from compression $0.4$ m to extension $0.2$ m. Find the net work done against its elastic force. *Answer:* $25(0.2^2-0.4^2)=-3$ J. It releases more energy than it gains.

**Exam tip.** Show separate initial and final energy expressions. A change in EPE is not generally the EPE of the change in extension.
