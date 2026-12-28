import {advancedLessons} from "./public-advanced-lessons";
import type {P3PolarCalculationsModel} from "./public-p3-polar-calculations-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3PolarCalculationsModel>();
const notation="p3CXPolar",product="p3CXMultiply",quotient="p3CXDivide",turn="p3CXFullTurn",roots="p3CXHalfAngle";
const start=(...v:number[])=>[...v,0];

section("Read the exponential form",undefined,9,[1,3,5],
  "For ~z\\ne0~, write ~z=re^{\\mathrm i\\theta}=r(\\cos\\theta+\\mathrm i\\sin\\theta)~. The positive number r is the modulus and the angle is in radians. To go back, use the horizontal component ~r\\cos\\theta~ and vertical component ~r\\sin\\theta~. A principal argument satisfies ~-\\pi<\\theta\\le\\pi~.",
  ["Read the signs first","For ~z=-2\\sqrt3+2\\mathrm i~, the modulus is ~\\sqrt{12+4}=4~. The point is in the second quadrant with reference angle ~\\frac{\\pi}{6}~. Thus ~z=4e^{5\\pi\\mathrm i/6}~. The sine is positive and the cosine is negative, as required."]);
ask("Project a radius","Write ~6e^{-\\mathrm i\\pi/2}~ in Cartesian form. Enter its real and imaginary parts in that order.",
  notation,start(3,0,0),[0,-6],"The radius points straight down.",
  "The cosine of ~-\\frac{\\pi}{2}~ is zero and its sine is ~-1~.",
  "The real part is zero and the imaginary part is ~6(-1)=-6~.","ordered");
ask("Extract a coefficient","Find the imaginary part of ~14e^{5\\pi\\mathrm i/6}~.",
  notation,start(11,1,1),7,"Choose the vertical component.",
  "The angle is in quadrant two, with sine ~\\frac12~.",
  "The coefficient of ~\\mathrm i~ is ~14\\times\\frac12=7~.");
ask("Recover both parameters","Write ~-4-4\\mathrm i=re^{\\mathrm i k\\pi}~ with ~r>0~ and ~-1<k\\le1~. Enter ~r^2~ and then k.",
  notation,start(2,1,0),[32,"-3/4"],"Find the squared distance first and then choose the direction in quadrant three.",
  "Squaring the two components gives ~r^2=16+16=32~.",
  "The ray is a quarter of pi below the negative real axis. Its principal angle is ~-\\frac{3\\pi}{4}~, so ~k=-\\frac34~.","ordered");
ask("Sign outside the exponential","For ~z=-9e^{\\mathrm i\\pi/3}~, find k if ~z=9e^{\\mathrm i k\\pi}~ and ~-1<k\\le1~.",
  notation,start(8,0,1),"-2/3","The external minus sign reverses the direction of the radius.",
  "Adding half a turn gives ~\\frac{\\pi}{3}+\\pi=\\frac{4\\pi}{3}~.",
  "Subtracting ~2\\pi~ gives ~-\\frac{2\\pi}{3}~, hence ~k=-\\frac23~.");
ask("Test equivalent notation","Which expressions represent ~3e^{-\\mathrm i\\pi/3}~? Select all that apply.",
  notation,start(4,0,0),"~3e^{5\\pi\\mathrm i/3}~|~3(\\cos\\tfrac{\\pi}{3}-\\mathrm i\\sin\\tfrac{\\pi}{3})~",
  "Check the radius and use the parity of sine and cosine.",
  "Adding ~2\\pi~ changes the angle to ~\\frac{5\\pi}{3}~ without moving the point.",
  "Cosine is even and sine odd, so the negative sine term is correct. The positive angle alone reflects the point and a radius of 9 changes its distance.",
  ["~3e^{\\mathrm i\\pi/3}~","~3e^{5\\pi\\mathrm i/3}~","~9e^{-\\mathrm i\\pi/3}~","~3(\\cos\\tfrac{\\pi}{3}-\\mathrm i\\sin\\tfrac{\\pi}{3})~"]);

section("Multiply lengths and add angles",undefined,11,[6,7,9,10],
  "Multiplying ~re^{\\mathrm i\\alpha}~ by ~se^{\\mathrm i\\beta}~ gives ~rse^{\\mathrm i(\\alpha+\\beta)}~. The exponent law combines the angles. On the Argand diagram each radius turns through ~\\beta~ about the origin and its length is multiplied by s. Positive turns are anticlockwise.",
  ["A product on an axis","Multiply ~2e^{\\mathrm i\\pi/6}~ by ~7e^{\\mathrm i\\pi/3}~. The modulus is ~2\\times7=14~ and the angle is ~\\frac{\\pi}{6}+\\frac{\\pi}{3}=\\frac{\\pi}{2}~. The result is ~14\\mathrm i~."]);
ask("Track a moving point","A point of modulus 5 is multiplied by ~\\frac32e^{-\\mathrm i\\pi/3}~. Find its new distance from the origin.",
  product,start(9,0,0),"15/2","Separate the change of direction from the change in length.",
  "The modulus of the multiplier is ~\\frac32~ because the exponential has modulus 1.",
  "Multiply the original distance by this factor to get ~5\\times\\frac32=\\frac{15}{2}~.");
ask("Meet on the negative axis","Multiply ~3e^{\\mathrm i\\pi/4}~ and ~4e^{3\\pi\\mathrm i/4}~. Enter the real and imaginary parts.",
  product,start(10,1,0),[-12,0],"Add the angles before finding the components.",
  "The modulus is 12 and the sum of the angles is ~\\pi~.",
  "So the product is ~12(\\cos\\pi+\\mathrm i\\sin\\pi)=-12~.","ordered");
ask("Cancel a rotation","For ~z=8e^{\\mathrm i\\pi/5}~, let ~w=\\frac14e^{-\\mathrm i\\pi/5}~. Find the real number ~zw~.",
  product,start(8,1,1),2,"Look for opposite directions of turn.",
  "The product angle is ~\\frac{\\pi}{5}-\\frac{\\pi}{5}=0~.",
  "The modulus is ~8\\times\\frac14=2~, so the product is the positive real number 2.");
ask("Point below the axis","For ~z=2e^{-\\mathrm i\\pi/6}~ and ~w=9e^{-\\mathrm i\\pi/3}~, find ~\\operatorname{Im}(zw)~.",
  product,start(5,0,1),-18,"Use signed angles when turning clockwise.",
  "The product has modulus 18 and angle ~-\\frac{\\pi}{6}-\\frac{\\pi}{3}=-\\frac{\\pi}{2}~.",
  "Thus ~zw=-18\\mathrm i~ and its imaginary part is ~-18~.");
ask("Design a multiplier","Multiplying ~3e^{-\\mathrm i\\pi/4}~ by ~se^{\\mathrm i k\\pi}~ gives ~15e^{\\mathrm i\\pi/6}~. Enter s and k for ~s>0~ and ~-1<k\\le1~.",
  product,start(4,1,0),[5,"5/12"],"Solve for the missing scale and turn separately.",
  "The moduli give ~3s=15~, so ~s=5~.",
  "The required turn is ~\\frac{\\pi}{6}-(-\\frac{\\pi}{4})=\\frac{5\\pi}{12}~. Hence ~k=\\frac5{12}~.","ordered");

section("Reverse a transformation by division",undefined,11,[11,12,14,15],
  "For ~s>0~, the reciprocal of ~se^{\\mathrm i\\beta}~ is ~\\frac1s e^{-\\mathrm i\\beta}~. The product of these two numbers has modulus 1 and angle 0. Division by the original number ~se^{\\mathrm i\\beta}~ therefore divides the modulus by s and subtracts the divisor’s angle from the starting angle.",
  ["Subtract a negative angle","Divide ~18e^{\\mathrm i\\pi/4}~ by ~3e^{-\\mathrm i\\pi/4}~. The length becomes ~\\frac{18}{3}=6~. The angle becomes ~\\frac{\\pi}{4}-(-\\frac{\\pi}{4})=\\frac{\\pi}{2}~. Thus the quotient is ~6\\mathrm i~."]);
ask("Divide by a fraction","A number of modulus 6 is divided by ~\\frac25e^{\\mathrm i\\pi/2}~. Find the modulus of the quotient.",
  quotient,start(6,0,0),15,"A divisor inside the unit circle increases the length.",
  "Divide the initial modulus by ~\\frac25~.",
  "The result is ~6\\times\\frac52=15~.");
ask("Keep the order of the angles","Let ~z=8e^{\\mathrm i\\pi/6}~ and ~w=4e^{2\\pi\\mathrm i/3}~. Give the real and imaginary parts of ~\\frac zw~.",
  quotient,start(7,1,0),[0,-2],"Begin with the angle of the numerator.",
  "The modulus is ~\\frac84=2~ and the angle is ~\\frac{\\pi}{6}-\\frac{2\\pi}{3}=-\\frac{\\pi}{2}~.",
  "The quotient points vertically down, giving ~-2\\mathrm i~.","ordered");
ask("Undo a clockwise turn","A point at argument ~\\frac{\\pi}{8}~ is divided by ~5e^{-3\\pi\\mathrm i/8}~. Find the principal argument of the result in degrees.",
  quotient,start(7,1,1),90,"Subtract the whole signed angle.",
  "The resulting angle is ~\\frac{\\pi}{8}-(-\\frac{3\\pi}{8})=\\frac{\\pi}{2}~.",
  "A quarter turn anticlockwise gives ~90^\\circ~.");
ask("Recover the divisor","Suppose ~\\frac{12e^{-\\mathrm i\\pi/3}}{w}=3e^{\\mathrm i\\pi/6}~ and ~w=se^{\\mathrm i k\\pi}~. Enter s and k for ~s>0~ and ~-1<k\\le1~.",
  quotient,start(4,0,1),[4,"-1/2"],"Multiply by w before isolating it.",
  "Divide the numerator by the given quotient. Its modulus becomes ~\\frac{12}{3}=4~.",
  "The angle of w is ~-\\frac{\\pi}{3}-\\frac{\\pi}{6}=-\\frac{\\pi}{2}~, so ~k=-\\frac12~.","ordered");
ask("Divide by the reflection","Let ~z=7e^{\\mathrm i\\pi/8}~. Write ~\\frac{z}{z^*}=re^{\\mathrm i k\\pi}~ with ~r>0~ and ~-1<k\\le1~. Give r and k.",
  quotient,start(8,0,1),[1,"1/4"],"Reflection in the real axis negates the angle.",
  "Since ~z^*=7e^{-\\mathrm i\\pi/8}~, the quotient has modulus ~\\frac77=1~.",
  "Subtracting the reflected angle gives ~\\frac{\\pi}{8}-(-\\frac{\\pi}{8})=\\frac{\\pi}{4}~, so ~k=\\frac14~.","ordered");

section("Choose the required interval",undefined,10,[16,18,20],
  "Two angles specify the same direction if they differ by an integer multiple of ~2\\pi~. First do the signed addition or subtraction. Then add or subtract complete turns until the result lies in the requested interval. The negative real axis uses ~\\pi~ in the principal interval. Zero has no argument.",
  ["Cross the lower boundary","For ~2e^{-5\\pi\\mathrm i/6}~ divided by ~4e^{\\mathrm i\\pi/2}~, the modulus is ~\\frac12~ and the raw angle is ~-\\frac{4\\pi}{3}~. Add ~2\\pi~ to give the principal angle ~\\frac{2\\pi}{3}~."]);
ask("A product beyond pi","Two non-zero numbers have arguments ~\\frac{5\\pi}{6}~ and ~\\frac{2\\pi}{3}~. Find k if the principal argument of their product is ~k\\pi~.",
  turn,start(3,0,0),"-1/2","Check the upper limit after adding.",
  "The sum is ~\\frac{9\\pi}{6}=\\frac{3\\pi}{2}~, which exceeds ~\\pi~.",
  "Subtracting ~2\\pi~ gives ~-\\frac{\\pi}{2}~. Thus ~k=-\\frac12~.");
ask("An endpoint in a quotient","Divide ~4e^{-2\\pi\\mathrm i/3}~ by ~2e^{\\mathrm i\\pi/3}~. Express its principal argument as ~k\\pi~ and give k.",
  turn,start(12,1,1),1,"One endpoint of the principal interval is excluded.",
  "Subtracting the two angles gives ~-\\pi~.",
  "The interval excludes ~-\\pi~ and includes ~\\pi~, so ~k=1~.");
ask("A non-negative heading","A rotor turns a ray at ~\\frac{\\pi}{12}~ clockwise through ~\\frac{5\\pi}{6}~. Find k for its final angle ~k\\pi~ in ~0\\le k<2~.",
  turn,start(2,1,0),"5/4","Clockwise means subtract.",
  "The angle in twelfths of pi is ~1-10=-9~, giving ~-\\frac{3\\pi}{4}~.",
  "Add ~2\\pi~ to get ~\\frac{5\\pi}{4}~, so ~k=\\frac54~.");
ask("Remove several turns","Find k if the principal argument of ~7e^{19\\pi\\mathrm i/4}~ is ~k\\pi~.",
  turn,start(10,0,0),"3/4","One complete turn accounts for eight quarters of pi.",
  "Subtract two full turns, equivalent to ~\\frac{16\\pi}{4}~.",
  "The remaining ~\\frac{3\\pi}{4}~ lies in the principal interval, so ~k=\\frac34~.");
ask("Guard a zero factor","The multiplier is ~3e^{\\mathrm i\\pi/6}~ and the starting point is the origin. What is the argument of the product?",
  turn,start(6,0,1),"It is undefined","Find the position of the product before using any angle rule.",
  "Multiplying zero by any complex number gives zero.",
  "The origin lies at the centre of rotation and has no direction from itself. The argument rule requires non-zero factors.",
  ["Zero","One sixth of pi","It is undefined"]);

section("Trace both square roots",undefined,12,[21,22,25,27],
  "If ~w^2=re^{\\mathrm i\\theta}~ with ~r>0~, squaring w squares its modulus and doubles its angle. Both roots have modulus ~\\sqrt r~. Halving ~\\theta~ and ~\\theta+2\\pi~ gives two directions separated by ~\\pi~. Further full turns before halving repeat these same two roots.",
  ["Why two directions survive","For ~w^2=16e^{2\\pi\\mathrm i/3}~, both roots have modulus 4. Their angles are ~\\frac{\\pi}{3}~ and ~\\frac{4\\pi}{3}~. The latter reduces to ~-\\frac{2\\pi}{3}~. Squaring either root doubles its angle to one equivalent to ~\\frac{2\\pi}{3}~."]);
ask("Scale of a square root","If ~w^2=49e^{-\\mathrm i\\pi/3}~, what is the modulus of either possible value of w?",
  roots,start(4,1,0),7,"Write the product of two copies of w.",
  "By the product rule, ~|w|^2=49~.",
  "Moduli are non-negative, so both roots have modulus 7.");
ask("Both principal directions","For ~w^2=9e^{\\mathrm i\\pi/2}~, find both values of k for which ~k\\pi~ is a principal argument of a root.",
  roots,start(9,1,0),["-3/4","1/4"],"Halve the given angle, then use the opposite direction.",
  "One direction is ~\\frac{\\pi}{4}~. Adding ~\\pi~ gives ~\\frac{5\\pi}{4}~.",
  "Subtracting a full turn from the second angle gives ~-\\frac{3\\pi}{4}~. Thus the coefficients are ~\\frac14~ and ~-\\frac34~.");
ask("A negative real target","Solve ~w^2=-36~. Enter both possible imaginary parts of w.",
  roots,start(12,1,1),[-6,6],"The negative real direction makes an angle of pi.",
  "The roots have modulus 6 with angles ~\\frac{\\pi}{2}~ and ~-\\frac{\\pi}{2}~.",
  "Thus they are ~6\\mathrm i~ and ~-6\\mathrm i~, with imaginary parts 6 and ~-6~.");
ask("Select the lower half-plane","Let ~w^2=25e^{-2\\pi\\mathrm i/3}~ and ~\\operatorname{Im}w<0~. Give the real part of w.",
  roots,start(2,1,0),"5/2","Choose which of the opposite rays lies below the real axis.",
  "The two principal angles are ~-\\frac{\\pi}{3}~ and ~\\frac{2\\pi}{3}~. Only the first has negative sine.",
  "The modulus is 5, so the required real part is ~5\\cos(-\\frac{\\pi}{3})=\\frac52~.");
ask("Find a Cartesian root","Given ~w^2=-18\\mathrm i~, find the real and imaginary parts of the root with positive real part.",
  roots,start(3,0,0),[3,-3],"The target points down. Choose the root to the right of the imaginary axis.",
  "The modulus is ~\\sqrt{18}=3\\sqrt2~ and the angle with positive cosine is ~-\\frac{\\pi}{4}~.",
  "Multiplying the cosine and sine by ~3\\sqrt2~ gives ~3-3\\mathrm i~. Its square is ~9-18\\mathrm i-9=-18\\mathrm i~.","ordered");
ask("Separate opposite roots","The two roots of ~w^2=81e^{\\mathrm i\\pi/9}~ are plotted. What is the distance between them?",
  roots,start(7,1,0),18,"The segment joining them passes through the origin.",
  "Each root is 9 units from the origin.",
  "The roots lie on opposite rays, so their separation is the diameter ~2\\times9=18~.");
ask("A transformation applied twice","The same complex multiplier w is used twice. The combined effect triples every distance from the origin and turns rays anticlockwise by ~\\frac{\\pi}{3}~. Give both possible principal angles of w in degrees.",
  roots,start(8,1,1),[-150,30],"The scale factor affects length only. Find both turns that double to the required direction.",
  "The combined turn is ~60^\\circ~. Half of this is ~30^\\circ~.",
  "The other turn is ~210^\\circ~, equivalent to ~-150^\\circ~. Twice this is ~-300^\\circ~, the same direction as ~60^\\circ~.");

section("Check transformations in reverse",undefined,7,[28,29,30],
  "Check a quotient by multiplying it by the divisor. Check a root by squaring it. In either case compare both the length and the final direction. Test the requested angle interval separately.",
  ["Reverse the operation","If ~z=6e^{-\\mathrm i\\pi/4}~ and ~w=2e^{3\\pi\\mathrm i/4}~, then ~\\frac zw=3e^{-\\mathrm i\\pi}=-3~. Multiplying by w restores length 6 and angle ~\\pi+\\frac{3\\pi}{4}=\\frac{7\\pi}{4}~, equivalent to ~-\\frac{\\pi}{4}~."]);
ask("Exit · combine two rotations","Express ~2e^{3\\pi\\mathrm i/4}\\times 5e^{7\\pi\\mathrm i/12}~ as ~re^{\\mathrm i k\\pi}~. Give r and k with ~r>0~ and ~-1<k\\le1~.",
  product,start(10,1,0),[10,"-2/3"],"Use twelfths of pi for both angles.",
  "The modulus is 10 and the sum is ~\\frac{16\\pi}{12}=\\frac{4\\pi}{3}~.",
  "Subtract ~2\\pi~ to get ~-\\frac{2\\pi}{3}~. Hence ~r=10~ and ~k=-\\frac23~.","ordered");
ask("Exit · undo the scale","Divide ~15e^{\\mathrm i\\pi/3}~ by ~\\frac52e^{-\\mathrm i\\pi/6}~. Enter the real and imaginary parts.",
  quotient,start(8,1,1),[0,6],"Divide by the scale and reverse the signed turn.",
  "The modulus is ~15\\times\\frac25=6~ and the angle is ~\\frac{\\pi}{3}+\\frac{\\pi}{6}=\\frac{\\pi}{2}~.",
  "The quotient is ~6\\mathrm i~, with components 0 and 6.","ordered");
ask("Exit · choose a root","The equation ~w^2=64e^{-\\mathrm i\\pi/3}~ has a root in quadrant two. Give its modulus and its principal argument in degrees.",
  roots,start(4,1,1),[8,150],"Choose the opposite direction if halving lands in the wrong quadrant.",
  "Both moduli are ~\\sqrt{64}=8~. One direction is ~-30^\\circ~ in quadrant four.",
  "Adding ~180^\\circ~ gives ~150^\\circ~ in quadrant two. Doubling produces ~300^\\circ~, equivalent to ~-60^\\circ~.","ordered");

export const p3PolarCalculationsDeck=assemble(advancedLessons.find(l=>l.id==="p3PolarCalculations")!,groups,cards,{model:product,seed:start(8,1,0)},{
  hook:"Multiplication turns a point as well as changing its distance. How could one multiplication reverse both changes?",
  objective:"Calculate with non-zero complex numbers in polar and exponential forms and explain the effect of each calculation on the Argand diagram.",
  success:"I can combine moduli and angles, adjust a result to a specified interval and check both square roots.",
  codes:"9709 P3 · 3.9 Complex numbers · Polar and exponential forms",
  homework:"Express ~-3+3\\sqrt3\\mathrm i~ in exponential form. For ~z=9e^{3\\pi\\mathrm i/4}~ and ~w=3e^{-\\mathrm i\\pi/4}~, find the product and quotient in Cartesian form. Find both principal directions and the common modulus of the roots of ~u^2=36e^{\\mathrm i\\pi/6}~.",
  examples,notes:[
    ["Components","Project the radius using cosine and sine."],
    ["Product","Multiply the moduli and add the angles."],
    ["Quotient","Divide the moduli and subtract the divisor’s angle."],
    ["Interval","Adjust by whole turns."],
    ["Roots","Take the square root of the modulus and find two opposite directions."]
  ]
});
