import {advancedLessons} from "./public-advanced-lessons";
import type {P3ComplexCartesianModel} from "./public-p3-complex-cartesian-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3ComplexCartesianModel>();
const parts="p3CXParts",move="p3CXMove",multiply="p3CXProduct",reflect="p3CXReflect",divide="p3CXRationalise";
const start=(...v:number[])=>[...v,0];

section("Read both components",undefined,9,[1,3,5],
  "The imaginary unit satisfies ~\\mathrm i^2=-1~. A complex number in Cartesian form is ~z=a+b\\mathrm i~ with a and b real. Then ~\\operatorname{Re}z=a~ and ~\\operatorname{Im}z=b~. Its Argand point is ~(a,b)~, with the real part horizontal. Two numbers are equal exactly when both components agree. In the questions, give a pair as real part first, imaginary part second.",
  ["Compare coefficients","Suppose ~2p-1+(p+q)\\mathrm i=5-4\\mathrm i~ with p and q real. The real parts give ~2p-1=5~, so ~p=3~. The imaginary parts give ~p+q=-4~, so ~q=-7~."]);
ask("Read the imaginary part","For ~z=3-2\\mathrm i~, find ~\\operatorname{Im}z~.",
  parts,start(6,0,1),-2,"Read the signed coefficient of the imaginary unit.",
  "Write ~z=3+(-2)\\mathrm i~. The point is ~(3,-2)~.",
  "The imaginary part is the real number −2.");
ask("A missing component","The point for z is four units below the origin on the imaginary axis. Give ~\\operatorname{Re}z~ and ~\\operatorname{Im}z~.",
  parts,start(3,0,1),[0,-4],"A point on the imaginary axis has horizontal coordinate zero.",
  "Four units below the origin gives vertical coordinate −4.",
  "Thus ~z=-4\\mathrm i~. The components are ~0,-4~.","ordered");
ask("Reduce a power","Find the real and imaginary parts of ~2+3\\mathrm i^3-5\\mathrm i^2~.",
  parts,start(4,1,1),[7,-3],"Use the defining equation for the imaginary unit twice.",
  "We have ~\\mathrm i^3=\\mathrm i^2\\mathrm i=-\\mathrm i~ and ~-5\\mathrm i^2=5~.",
  "Therefore the number is ~2-3\\mathrm i+5=7-3\\mathrm i~, giving ~7,-3~.","ordered");
ask("Compare two expressions","For real x and y, ~x+2y+(x-y)\\mathrm i=8-\\mathrm i~. Find ~x,y~ in this order.",
  parts,start(1,0,0),[2,3],"Equating the two components gives two real equations.",
  "The real parts give ~x+2y=8~. The imaginary parts give ~x-y=-1~.",
  "Subtracting yields ~3y=9~, so ~y=3~ and ~x=2~.","ordered");
ask("Locate a real value","For real t, the number ~z=2t-3+(5-2t)\\mathrm i~ lies on the real axis. Find t and then the real part of z.",
  parts,start(3,1,0),["5/2",2],"A real number has zero imaginary part.",
  "Set ~5-2t=0~ to get ~t=\\frac52~.",
  "Its real part is ~2\\left(\\frac52\\right)-3=2~. Thus the point is ~(2,0)~.","ordered");

section("Add, subtract and translate",undefined,9,[6,7,9,10],
  "Addition combines real parts and imaginary parts separately. Adding ~w=c+d\\mathrm i~ translates an Argand point by c units horizontally and d units vertically, with signs giving the directions. Subtracting w reverses that translation. The displacement from the point for z to the point for w represents ~w-z~.",
  ["A translation through the real axis","Adding ~-3+5\\mathrm i~ to ~2-4\\mathrm i~ gives ~(2-3)+(-4+5)\\mathrm i=-1+\\mathrm i~. On the diagram move three units left and five up, from ~(2,-4)~ to ~(-1,1)~."]);
ask("Cancel the imaginary parts","Give the real and imaginary parts of ~(2-\\mathrm i)+(2+\\mathrm i)~.",
  move,start(5,0,0),[4,0],"Add the two vertical components with their signs.",
  "The horizontal sum is ~2+2=4~. The vertical sum is ~-1+1=0~.",
  "The result is 4 on the real axis, with components ~4,0~.","ordered");
ask("Subtract a negative part","Find the real and imaginary parts of ~(-1+3\\mathrm i)-(4-2\\mathrm i)~.",
  move,start(2,1,1),[-5,5],"Apply the minus sign to both entries of the second bracket.",
  "Expand to ~-1+3\\mathrm i-4+2\\mathrm i~.",
  "The result is ~-5+5\\mathrm i~, so the components are ~-5,5~.","ordered");
ask("Find a missing addend","The numbers z and w satisfy ~z+w=6-3\\mathrm i~ and ~w=-2+4\\mathrm i~. Find the components of z.",
  move,start(1,1,1),[8,-7],"Reverse the translation by w.",
  "Subtract w to obtain ~z=6-3\\mathrm i-(-2+4\\mathrm i)~.",
  "The real part is ~6+2=8~ and the imaginary part is ~-3-4=-7~.","ordered");
ask("Read the direction of a step","Point A represents ~3+2\\mathrm i~ and B represents ~-1+5\\mathrm i~. Give the components of the complex number representing the displacement from A to B.",
  move,start(6,1,1),[-4,3],"Subtract the start from the destination.",
  "The displacement is ~(-1+5\\mathrm i)-(3+2\\mathrm i)~.",
  "It equals ~-4+3\\mathrm i~. This is four units left and three up.","ordered");
ask("A midpoint on the diagram","The ends of a line segment represent ~-3+2\\mathrm i~ and ~5-6\\mathrm i~. Find the components of its midpoint.",
  move,start(0,1,0),[1,-2],"Take the average of the two complex numbers.",
  "The sum is ~(-3+5)+(2-6)\\mathrm i=2-4\\mathrm i~.",
  "Halving gives ~1-2\\mathrm i~. The midpoint is ~(1,-2)~.","ordered");

section("Expand a product",undefined,11,[11,12,14,15],
  "Expand brackets as in ordinary algebra. The product of the two imaginary terms contains ~\\mathrm i^2=-1~ and contributes to the real part. In general ~(a+b\\mathrm i)(c+d\\mathrm i)=(ac-bd)+(ad+bc)\\mathrm i~. Show the expansion. Multiplying by ~\\mathrm i~ takes ~(a,b)~ to ~(-b,a)~, a quarter-turn anticlockwise about the origin.",
  ["A product in four terms","Expand ~(3-2\\mathrm i)(1+4\\mathrm i)=3+12\\mathrm i-2\\mathrm i-8\\mathrm i^2~. Replacing ~\\mathrm i^2~ by −1 gives ~3+8+10\\mathrm i=11+10\\mathrm i~."]);
ask("Rotate a point","Find the components of ~\\mathrm i(2+\\mathrm i)~.",
  multiply,start(5,0,0),[-1,2],"Expand before interpreting the movement.",
  "Multiplication gives ~2\\mathrm i+\\mathrm i^2=2\\mathrm i-1~.",
  "The point ~(2,1)~ moves to ~(-1,2)~ under the anticlockwise quarter-turn.","ordered");
ask("Keep all four terms","Find the real and imaginary parts of ~(2+3\\mathrm i)(4-\\mathrm i)~.",
  multiply,start(5,1,1),[11,10],"The product of the two imaginary terms has two minus signs after simplification.",
  "Expand to ~8-2\\mathrm i+12\\mathrm i-3\\mathrm i^2~.",
  "This is ~8+3+10\\mathrm i=11+10\\mathrm i~, giving ~11,10~.","ordered");
ask("Square the entire number","Find the components of ~(-2+5\\mathrm i)^2~.",
  multiply,start(1,1,0),[-21,-20],"There are two matching cross terms.",
  "The square expands to ~4-20\\mathrm i+25\\mathrm i^2~.",
  "Thus ~4-25-20\\mathrm i=-21-20\\mathrm i~. The components are ~-21,-20~.","ordered");
ask("Make the product real","Find the real value of t for which ~(3+2\\mathrm i)(t-4\\mathrm i)~ is real. Give t and then the real product.",
  multiply,start(4,1,1),[6,26],"Set the combined imaginary coefficient to zero.",
  "Expand to ~3t-12\\mathrm i+2t\\mathrm i-8\\mathrm i^2=(3t+8)+(2t-12)\\mathrm i~.",
  "Then ~2t-12=0~, giving ~t=6~. The product is ~3(6)+8=26~.","ordered");
ask("Apply two turns","The point for ~z=-3+4\\mathrm i~ is multiplied by ~-\\mathrm i~ twice. Find the final components.",
  multiply,start(0,0,1),[3,-4],"Combine the multipliers or work one turn at a time.",
  "The first product is ~3\\mathrm i-4\\mathrm i^2=4+3\\mathrm i~.",
  "The next product is ~-4\\mathrm i-3\\mathrm i^2=3-4\\mathrm i~. The two quarter-turns form a half-turn.","ordered");

section("Use the conjugate",undefined,10,[16,18,20],
  "The conjugate of ~z=a+b\\mathrm i~ is ~z^*=a-b\\mathrm i~. Its point is the reflection of the point for z in the real axis. The sum ~z+z^*=2a~ is real. The product ~zz^*=a^2+b^2~ is the squared distance from the origin. It is positive for every non-zero z.",
  ["A positive product","If ~z=-3+2\\mathrm i~, then ~z^*=-3-2\\mathrm i~. Expanding gives ~zz^*=9+6\\mathrm i-6\\mathrm i-4\\mathrm i^2=13~. It equals ~(-3)^2+2^2~."]);
ask("Reflect across the real axis","Find the components of ~z^*~ for ~z=-2-3\\mathrm i~.",
  reflect,start(1,1,1),[-2,3],"Reflection in the real axis keeps the horizontal coordinate.",
  "The real part stays at −2. Reverse the sign of the imaginary part from −3 to 3.",
  "Thus ~z^*=-2+3\\mathrm i~, at ~(-2,3)~.","ordered");
ask("A number times its reflection","For ~z=4-3\\mathrm i~, calculate ~zz^*~.",
  reflect,start(5,1,1),25,"The two imaginary cross terms cancel.",
  "Multiply ~(4-3\\mathrm i)(4+3\\mathrm i)=16+12\\mathrm i-12\\mathrm i-9\\mathrm i^2~.",
  "The result is ~16+9=25~, the squared distance from the origin.");
ask("Recover z from two pieces","Suppose ~z+z^*=10~ and ~z-z^*=-6\\mathrm i~. Give the real and imaginary parts of z.",
  reflect,start(6,1,1),[5,-3],"Write z in terms of real components a and b.",
  "The sum is ~2a=10~. The difference is ~2b\\mathrm i=-6\\mathrm i~.",
  "Thus ~a=5~, ~b=-3~, giving ~z=5-3\\mathrm i~.","ordered");
ask("Solve a conjugate equation","Given ~2z+z^*=9-4\\mathrm i~, find the components of z.",
  reflect,start(3,1,0),[3,-4],"The real and imaginary parts acquire different multipliers.",
  "For ~z=a+b\\mathrm i~, expand ~2(a+b\\mathrm i)+(a-b\\mathrm i)=3a+b\\mathrm i~.",
  "Hence ~3a=9~ and ~b=-4~. The components are ~3,-4~.","ordered");
ask("Select the lower point","A number z satisfies ~zz^*=29~ and ~\\operatorname{Re}z=2~. Its point is below the real axis. Find its imaginary part.",
  reflect,start(5,1,1),-5,"Use the location to choose a sign.",
  "Write ~z=2+b\\mathrm i~. Then ~(2+b\\mathrm i)(2-b\\mathrm i)=4-b^2\\mathrm i^2=4+b^2=29~.",
  "Thus ~b=\\pm5~. Below the real axis requires ~b=-5~.");

section("Make the denominator real",undefined,14,[21,22,25,27],
  "To divide by a non-zero ~w=c+d\\mathrm i~, multiply both numerator and denominator by ~w^*=c-d\\mathrm i~. The denominator becomes ~c^2+d^2~. Expand the numerator, use ~\\mathrm i^2=-1~ and divide both components by this real number. Multiply back by w to check the quotient.",
  ["A fractional result","For ~\\frac{5+\\mathrm i}{2-\\mathrm i}~, multiply both parts by ~2+\\mathrm i~. The numerator is ~10+5\\mathrm i+2\\mathrm i+\\mathrm i^2=9+7\\mathrm i~ and the denominator is ~4-\\mathrm i^2=5~. The result is ~\\frac95+\\frac75\\mathrm i~."]);
ask("Choose the real denominator","To simplify ~\\frac{3+2\\mathrm i}{2+\\mathrm i}~, multiply both parts by the conjugate of the denominator. Find the new denominator.",
  divide,start(6,1,0),5,"Identify the conjugate of the lower complex number.",
  "Multiply the denominator by ~2-\\mathrm i~ to get ~(2+\\mathrm i)(2-\\mathrm i)~.",
  "It expands to ~4-2\\mathrm i+2\\mathrm i-\\mathrm i^2=4+1=5~.");
ask("Divide by one plus i","Give the real and imaginary parts of ~\\frac{3+2\\mathrm i}{1+\\mathrm i}~.",
  divide,start(6,0,0),["5/2","-1/2"],"Use the conjugate of one plus i.",
  "The numerator becomes ~(3+2\\mathrm i)(1-\\mathrm i)=3-3\\mathrm i+2\\mathrm i-2\\mathrm i^2=5-\\mathrm i~.",
  "The denominator is ~1-\\mathrm i^2=2~. The result is ~\\frac52-\\frac12\\mathrm i~.","ordered");
ask("A purely imaginary quotient","Find the components of ~\\frac{1+2\\mathrm i}{2-\\mathrm i}~.",
  divide,start(4,1,1),[0,1],"Use the conjugate of two minus i.",
  "The numerator becomes ~(1+2\\mathrm i)(2+\\mathrm i)=2+\\mathrm i+4\\mathrm i+2\\mathrm i^2=5\\mathrm i~.",
  "The denominator is ~4-\\mathrm i^2=5~. Dividing gives ~\\mathrm i~, with components ~0,1~.","ordered");
ask("Divide by the imaginary unit","Find the components of ~\\frac{-4+3\\mathrm i}{\\mathrm i}~.",
  multiply,start(1,0,1),[3,4],"The reciprocal of the imaginary unit is its negative.",
  "Multiply both parts by ~-\\mathrm i~. The denominator becomes ~-\\mathrm i^2=1~.",
  "The numerator is ~4\\mathrm i-3\\mathrm i^2=3+4\\mathrm i~. This is a clockwise quarter-turn.","ordered");
ask("Find the unknown factor","Given ~(2+\\mathrm i)z=1-7\\mathrm i~, find the components of z.",
  divide,start(2,1,0),[-1,-3],"Divide the right side by the complete factor multiplying z.",
  "Multiply by ~2-\\mathrm i~ above and below. The numerator becomes ~2-\\mathrm i-14\\mathrm i+7\\mathrm i^2=-5-15\\mathrm i~.",
  "The denominator is ~4-\\mathrm i^2=5~. Thus ~z=-1-3\\mathrm i~.","ordered");
ask("Make a quotient imaginary","For real k the quotient ~\\frac{k+3\\mathrm i}{1-2\\mathrm i}~ has zero real part. Find k.",
  divide,start(5,1,1),6,"After rationalising, set the real numerator to zero.",
  "Multiplying by ~1+2\\mathrm i~ gives numerator ~k+2k\\mathrm i+3\\mathrm i+6\\mathrm i^2=(k-6)+(2k+3)\\mathrm i~.",
  "The denominator is ~1-4\\mathrm i^2=5~. Its real quotient component is ~\\frac{k-6}5~, so ~k=6~.");
ask("Compare z with its conjugate","For ~z=1-2\\mathrm i~, find the exact real and imaginary parts of ~\\frac{z}{z^*}~.",
  divide,start(4,1,0),["-3/5","-4/5"],"The conjugate of the denominator is z itself.",
  "Multiply by ~1-2\\mathrm i~ above and below. The numerator is ~1-4\\mathrm i+4\\mathrm i^2=-3-4\\mathrm i~.",
  "The denominator is ~1-4\\mathrm i^2=5~. Divide both components by 5, giving ~-\\frac35,-\\frac45~.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "Keep the two components in order. Expand products, use the correct conjugate for a quotient and check a claimed answer by multiplication. A point on an Argand diagram is also a quick sign check.",
  ["Check by multiplying back","A proposed quotient is ~2-\\mathrm i~ for ~\\frac{7+\\mathrm i}{3+2\\mathrm i}~. Multiplying back gives ~6+4\\mathrm i-3\\mathrm i-2\\mathrm i^2=8+\\mathrm i~. The real part is wrong, so the proposed quotient fails."]);
ask("Exit · translate after reflection","For ~z=-2+3\\mathrm i~, give the components of ~z^*+4-\\mathrm i~.",
  reflect,start(1,1,0),[2,-4],"Reflect before translating.",
  "The conjugate is ~-2-3\\mathrm i~.",
  "Add ~4-\\mathrm i~ to obtain ~2-4\\mathrm i~, giving ~2,-4~.","ordered");
ask("Exit · expand the brackets","Give the real and imaginary parts of ~(1-4\\mathrm i)(-2+3\\mathrm i)~.",
  multiply,start(4,1,1),[10,11],"Collect the two cross terms before simplifying the square of i.",
  "The expansion is ~-2+3\\mathrm i+8\\mathrm i-12\\mathrm i^2~.",
  "Thus the product is ~-2+12+11\\mathrm i=10+11\\mathrm i~.","ordered");
ask("Exit · show the division","Give the real and imaginary parts of ~\\frac{7-\\mathrm i}{2+\\mathrm i}~.",
  divide,start(6,1,0),["13/5","-9/5"],"Multiply the numerator and denominator by two minus i.",
  "The numerator becomes ~14-7\\mathrm i-2\\mathrm i+\\mathrm i^2=13-9\\mathrm i~.",
  "The denominator becomes ~4-\\mathrm i^2=5~. The answer is ~\\frac{13}5-\\frac95\\mathrm i~.","ordered");

export const p3ComplexCartesianDeck=assemble(advancedLessons.find(l=>l.id==="p3ComplexCartesian")!,groups,cards,{model:multiply,seed:start(5,0,0)},{
  hook:"Multiply a point by the imaginary unit, then reverse the sign of that multiplier. Which way does each point turn about the origin?",
  objective:"Calculate with complex numbers in Cartesian form and explain the corresponding movements in an Argand diagram.",
  success:"I can compare real and imaginary parts, expand a product and use a conjugate to show a division in full.",
  codes:"9709 P3 · 3.9 Complex numbers · Cartesian operations",
  homework:"For ~z=2-3\\mathrm i~, find ~\\mathrm i z^*~ and describe both movements in order. Solve ~3w-w^*=8+12\\mathrm i~. Show the full working for ~\\frac{4-7\\mathrm i}{3-\\mathrm i}~ and check by multiplication.",
  examples,notes:[
    ["Coordinates","The imaginary part is the signed coefficient of i."],
    ["Translation","Add the real and imaginary parts separately."],
    ["Product","Expand first and replace the square of i by −1."],
    ["Conjugate","Reflect in the real axis."],
    ["Division","Multiply both parts by the conjugate of the denominator."]
  ]
});
