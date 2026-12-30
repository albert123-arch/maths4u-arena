import {advancedLessons} from "./public-advanced-lessons";
import type {FP1PolarEquationsModel} from "./public-fp1-polar-cartesian-equations-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1PolarEquationsModel>();
const a="fp1PolarLine",b="fp1PolarCircle",c="fp1PolarDifference",d="fp1PolarProduct",e="fp1PolarArc";
const start=(...v:number[])=>[...v,0];

section("Match a projection",undefined,10,[1,2,4],
  "Read ~r\\cos\\theta~ and ~r\\sin\\theta~ as Cartesian coordinates. Use radians and ~r\\ge0~ throughout.",
  ["Place a straight track","A track satisfies ~r(2\\cos\\theta-\\sin\\theta)=6~. The projections give ~2x-y=6~, so the intercepts are ~(3,0)~ and ~(0,-6)~. On the ray ~\\theta=\\pi/4~ the radial equation gives ~r=6\\sqrt2~. Substitution gives ~(6,6)~, a point on the line."]);
ask("Which coordinate is fixed?","A point moves on ~r\\cos\\theta=2~. Find its constant Cartesian x-coordinate.",
  a,start(3,0),2,"Follow the horizontal projection.",
  "The conversion rule is ~x=r\\cos\\theta~.",
  "Substitution gives ~x=2~ for every permitted angle.");
ask("Reach a fixed height","A ray at ~\\theta=\\pi/3~ meets the line ~r\\sin\\theta=3\\sqrt3~. Find r.",
  a,start(-2,1),6,"Use the exact sine of the angle.",
  "Substitution gives ~r\\sqrt3/2=3\\sqrt3~.",
  "Divide by ~\\sqrt3/2~ to get ~r=6~.");
ask("Distance along a sloping ray","How far from O is the point where ~\\theta=\\pi/3~ meets ~x=2~?",
  a,start(4,0),4,"Substitute for the fixed component.",
  "The equation becomes ~r\\cos(\\pi/3)=2~.",
  "Since the cosine is one half, the distance is four.");
ask("Reverse the substitution","Which equation describes the whole line ~y=-3~ with non-negative radius?",
  a,start(0,1),"~r\\sin\\theta=-3~","The line is horizontal.",
  "The vertical component of a radial displacement is ~r\\sin\\theta~.",
  "Set it equal to ~-3~. Only directions below the horizontal axis can work.",["~r\\cos\\theta=-3~","~r\\sin\\theta=-3~","~r=-3~","~\\theta=-3~"]);
ask("An impossible direction","How many points on ~r\\cos\\theta=2~ lie on the ray ~\\theta=2\\pi/3~?",
  a,start(-4,0),0,"Test the sign of the projection.",
  "Substitution requires ~-r/2=2~, so ~r=-4~.",
  "The convention ~r\\ge0~ excludes that candidate.");

section("Complete a square",undefined,10,[6,7,9,10],
  "Multiply by r to create ~r^2=x^2+y^2~. Check the pole before deciding whether two equations represent the same locus.",
  ["A displaced circle","For ~r=6\\sin\\theta~, multiplying by r gives ~x^2+y^2=6y~. Complete the square to obtain ~x^2+(y-3)^2=9~. This is a circle with centre ~(0,3)~ and radius 3. Its point O is valid in the original at ~\\theta=0~."]);
ask("Distinguish the two radii","Find the geometric radius of the circle ~r=4\\cos\\theta~.",
  b,start(2,0),2,"Create a squared radius on the left.",
  "Multiplication gives ~x^2+y^2=4x~.",
  "Thus ~(x-2)^2+y^2=4~, a circle of radius 2.");
ask("Find the centre","Give the Cartesian centre of ~r=10\\sin\\theta~ in the order ~x,y~.",
  b,start(-3,1),[0,5],"Convert the linear projection first.",
  "The Cartesian equation is ~x^2+y^2=10y~.",
  "Completing the square gives ~x^2+(y-5)^2=25~ and centre ~(0,5)~.","ordered");
ask("Recover the sign","The circle ~(x+4)^2+y^2=16~ is written ~r=k\\cos\\theta~. Find k.",
  b,start(-2,0),-8,"Expand the square before substituting.",
  "The equation is ~x^2+y^2=-8x~, so ~r^2=-8r\\cos\\theta~.",
  "Away from the pole divide by r to get ~k=-8~. The reduced curve also reaches the pole at ~\\pi/2~.");
ask("Check a division by r","In converting ~x^2+y^2=4x~ to ~r=4\\cos\\theta~, which input radius must be checked separately after division?",
  b,start(6,0),0,"Ask when the divisor vanishes.",
  "The intermediate equation is ~r(r-4\\cos\\theta)=0~.",
  "Division assumes ~r\\ne0~. At ~r=0~ the pole is recovered in the reduced form by choosing ~\\theta=\\pi/2~.");
ask("Identify a two-term circle","For ~r=6\\cos\\theta+8\\sin\\theta~, give the centre coordinates followed by the circle radius.",
  b,start(3,1),[3,4,5],"Complete one square for each coordinate.",
  "The equation ~x^2+y^2=6x+8y~ becomes ~(x-3)^2+(y-4)^2=25~.",
  "Read off centre ~(3,4)~ and radius 5. The circle includes O since the two projections can cancel.","ordered");

section("Use the cosine double angle",undefined,11,[11,12,14,15],
  "Recognise the difference of two squares and retain both branches.",
  ["A quadratic curve in either system","In ~x^2-y^2=9~, substitute ~x=r\\cos\\theta~ and ~y=r\\sin\\theta~ to obtain ~r^2\\cos(2\\theta)=9~. The cosine must be positive. At ~\\theta=\\pi/6~, ~r^2=18~, giving ~r=3\\sqrt2~. On the opposite ray the square and radius are unchanged."]);
ask("Choose the identity","Which expression equals ~r^2\\cos(2\\theta)~?",
  c,start(2,0),"~x^2-y^2~","Expand the cosine before converting.",
  "Use ~\\cos(2\\theta)=\\cos^2\\theta-\\sin^2\\theta~.",
  "Multiplication by ~r^2~ gives ~x^2-y^2~.",["~x^2+y^2~","~2xy~","~x^2-y^2~","~y^2-x^2~"]);
ask("Locate the vertices","For ~r^2\\cos(2\\theta)=4~, list the x-intercepts from left to right as x-values.",
  c,start(0,1),[-2,2],"Set the vertical coordinate to zero.",
  "The Cartesian equation becomes ~x^2-0=4~.",
  "The points are ~(-2,0)~ and ~(2,0)~ on opposite rays.","ordered");
ask("Calculate a square","A point on ~r^2\\cos(2\\theta)=4~ has ~y=3~. Find ~x^2~.",
  c,start(3,0),13,"Use the difference of the squares.",
  "The condition is ~x^2-9=4~.",
  "Adding nine gives ~x^2=13~. Either sign of x is possible.");
ask("A ray parallel to an asymptote","How many finite intersections are there between ~r^2\\cos(2\\theta)=4~ and ~\\theta=\\pi/4~?",
  c,start(1,0),0,"Evaluate the cosine of twice the angle.",
  "The left side becomes ~r^2\\cos(\\pi/2)=0~.",
  "It cannot equal four for a finite radius.");
ask("Convert a sum with unequal weights","The curve ~3x^2+y^2=12~ has form ~r^2(a+b\\cos(2\\theta))=12~. Give ~a,b~.",
  c,start(-2,1),[2,1],"Separate a sum of squares and a difference of squares.",
  "Write ~3x^2+y^2=2(x^2+y^2)+(x^2-y^2)~.",
  "The polar expression is ~r^2(2+\\cos(2\\theta))~, giving 2 and 1.","ordered");

section("Use the sine double angle",undefined,10,[16,17,19],
  "Track the factor of two in a product and use it to find the admissible quadrants.",
  ["Convert a rectangular hyperbola","For ~xy=-6~, substitution gives ~r^2\\sin\\theta\\cos\\theta=-6~. Therefore ~r^2\\sin(2\\theta)=-12~. The product is negative, so the two branches lie in quadrants II and IV. At ~\\theta=-\\pi/4~, the radius is ~\\sqrt{12}~."]);
ask("Find the product","For ~r^2\\sin(2\\theta)=4~, what is the value of ~xy~?",
  d,start(4,0),2,"Replace the sine of twice the angle.",
  "The left side is ~2r^2\\sin\\theta\\cos\\theta=2xy~.",
  "Solving ~2xy=4~ gives ~xy=2~.");
ask("Keep the coefficient","Write ~xy=-7~ as ~r^2\\sin(2\\theta)=k~. Find k.",
  d,start(3,1),-14,"Multiply the product equation by two.",
  "The left side of the requested equation is ~2xy~.",
  "Its value is ~2(-7)=-14~.");
ask("Test a diagonal ray","Find r where ~r^2\\sin(2\\theta)=18~ meets ~\\theta=\\pi/4~. Give the answer as the positive coefficient of ~\\sqrt2~.",
  d,start(2,0),3,"The double angle is a right angle.",
  "The equation gives ~r^2=18~.",
  "Hence ~r=3\\sqrt2~, with coefficient 3.");
ask("Predict the branch","On ~r^2\\sin(2\\theta)=-4~, find y when ~x=1~.",
  d,start(2,1),-2,"Decide the sign using the product.",
  "Since ~2xy=-4~, the product is ~-2~.",
  "Substituting ~x=1~ gives ~y=-2~ in quadrant IV.");
ask("Combine two identities","For ~r^2(1+\\sin(2\\theta))=25~, what is the positive possible value of ~x+y~?",
  d,start(1,0),5,"Look for a perfect square.",
  "The expression becomes ~x^2+y^2+2xy=(x+y)^2~.",
  "Thus ~x+y=\\pm5~. The positive value is five.");

section("Keep the exact locus",undefined,12,[21,22,24,26],
  "A Cartesian equation may give too much of the graph. Transfer the angle interval and any sign conditions.",
  ["Part of a circle","With ~r=6\\cos\\theta~ for ~0\\le\\theta\\le\\pi/4~, the circle is ~(x-3)^2+y^2=9~. The endpoints are ~(6,0)~ and ~(3,3)~. Since ~x=6\\cos^2\\theta~ falls from 6 to 3 and y is non-negative, retain only ~x\\ge3~, ~y\\ge0~ on the circle."]);
ask("End of a restricted arc","For ~r=4\\cos\\theta~ on ~[0,\\pi/4]~, find the Cartesian endpoint at the larger angle. Give ~x,y~.",
  e,start(6,0),[2,2],"The radial distance at the endpoint is not its x-coordinate.",
  "At ~\\pi/4~, ~r=2\\sqrt2~.",
  "Multiplying by the sine and cosine gives ~(2,2)~.","ordered");
ask("Bound the horizontal projection","Find the smallest x-coordinate on ~r=4\\cos\\theta~, ~0\\le\\theta\\le\\pi/4~.",
  e,start(3,0),2,"Use ~x=4\\cos^2\\theta~.",
  "Cosine is positive and decreasing on this interval.",
  "The minimum at ~\\pi/4~ is ~4(1/2)=2~.");
ask("Widen the interval","What fraction of the circle ~r=4\\cos\\theta~ is traced as ~\\theta~ ranges from 0 to ~\\pi/2~?",
  e,start(6,1),"1/2","Track both endpoints and the sign of y.",
  "The curve starts at ~(4,0)~ and ends at O, remaining above the axis in between.",
  "Its x-coordinate decreases continuously along the whole upper semicircle, which is half the circle.");
ask("Detect an added point","Converting ~r=4\\cos\\theta~ on ~[0,\\pi/4]~ by multiplying by r can suggest an additional point at which radius?",
  e,start(0,0),0,"When can the multiplier vanish?",
  "The Cartesian circle contains O. The original interval has ~\\cos\\theta\\ge1/\\sqrt2~.",
  "Thus the original radius stays positive, so ~r=0~ must be excluded.");
ask("Restrict a vertical line","In ~r\\cos\\theta=3~ with ~-\\pi/4\\le\\theta\\le\\pi/4~, give the lower and upper limits on y in order.",
  a,start(4,0),[-3,3],"Write y using the fixed value of x.",
  "Here ~x=3~ and ~y=3\\tan\\theta~.",
  "Tangent increases from ~-1~ to 1, so ~-3\\le y\\le3~.","ordered");
ask("Guard a squared equation","For ~r=5-2x~, squaring gives ~x^2+y^2=(5-2x)^2~. What upper bound on x must also hold because ~r\\ge0~?",
  b,start(0,0),"5/2","Check the original right-hand side.",
  "Squaring does not retain the sign of ~5-2x~.",
  "The inequality ~5-2x\\ge0~ gives ~x\\le5/2~.");
ask("Ray or full line?","With ~\\theta=\\pi/4~ and ~r\\ge0~, what condition completes the Cartesian description ~y=x~?",
  a,start(0,0),"~x\\ge0~","The initial direction is fixed.",
  "Both projections equal ~r/\\sqrt2~.",
  "They are non-negative, so only the ray with ~x\\ge0~ is included.",["~x\\ge0~","~x<0~","~x\\le0~","No extra condition"]);

section("Exit check",undefined,7,[28,29,30],
  "Choose a substitution, verify a coefficient and explain a domain restriction.",
  ["Reverse a translation","A circle with centre ~(-2,1)~ and radius ~\\sqrt5~ satisfies ~(x+2)^2+(y-1)^2=5~. Expanding gives ~r^2=-4x+2y~. Away from O divide by r to obtain ~r=-4\\cos\\theta+2\\sin\\theta~. The pole occurs when ~\\tan\\theta=2~, so it is retained."]);
ask("Exit · read a centre","Give the Cartesian centre of the circle ~r=8\\cos\\theta-6\\sin\\theta~ in the order ~x,y~.",
  b,start(1,0),[4,-3],"Multiply by r and group the linear terms.",
  "The equation is ~x^2-8x+y^2+6y=0~.",
  "Completing both squares gives ~(x-4)^2+(y+3)^2=25~.","ordered");
ask("Exit · combine projections","A polar curve has ~r^2(1-\\sin(2\\theta))=36~. Find the positive possible value of ~x-y~.",
  d,start(4,1),6,"Use ~r^2=x^2+y^2~ and ~r^2\\sin(2\\theta)=2xy~.",
  "The Cartesian form is ~(x-y)^2=36~.",
  "Taking the positive root gives 6.");
ask("Exit · restrict a line","For ~r\\sin\\theta=4~, ~\\pi/4\\le\\theta\\le3\\pi/4~, give the smallest and largest x-coordinates in order.",
  e,start(0,1),[-4,4],"Use the cotangent of the angle.",
  "On ~y=4~, ~x=4\\cos\\theta/\\sin\\theta~ decreases across this interval.",
  "The endpoint values are 4 then ~-4~, giving the ordered bounds ~-4,4~.","ordered");

export const fp1PolarEquationsDeck=assemble(advancedLessons.find(l=>l.id==="fp1PolarEquations")!,groups,cards,{model:a,seed:start(3,0)},{
  hook:"How can the same Cartesian circle describe several different polar arcs?",
  objective:"Convert lines and curves in both directions and keep precisely the part described by the original equation.",
  success:"I can identify projections and double angles, complete a square and explain whether the pole is included.",
  codes:"9231 Further Pure Mathematics 1 · 1.5 Polar coordinates · Polar and Cartesian equations",
  homework:"Convert ~r=8\\sin\\theta~ for ~0\\le\\theta\\le\\pi/4~ to Cartesian form. State both endpoints and give inequalities selecting the correct arc. Convert ~2xy=9~ to polar form and find the radius on the ray ~\\theta=\\pi/4~.",
  examples,notes:[
    ["Project","Replace ~r\\cos\\theta~ by x and ~r\\sin\\theta~ by y."],
    ["Multiply","Creating ~r^2~ gives a sum of squares. Check ~r=0~ separately."],
    ["Double angle","Use ~r^2\\cos(2\\theta)=x^2-y^2~ and ~r^2\\sin(2\\theta)=2xy~."],
    ["Signs","Retain the original sign condition when squaring."],
    ["Restrictions","Convert endpoints and keep the correct ray, segment or arc."]
  ]
});
