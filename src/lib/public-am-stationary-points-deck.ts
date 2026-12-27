import {additionalLessons} from "./public-additional-lessons";
import type {AmStationaryPointsModel} from "./public-am-stationary-points-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmStationaryPointsModel>();
const vertex="amVertexProbe",many="amSeveralZeros",domain="amRestrictedStops",wave="amStationaryWaves",mix="amStationaryMix";
const start=(...v:number[])=>[...v,0];

section("Find a point from a zero gradient",undefined,10,[1,2,3,5],
  "At a stationary point the tangent is horizontal. Solve ~f'(x)=0~ for x, check that the input is allowed and use ~f(x)~ to find the height. In the model a dot on the horizontal axis of the lower panel signals a stationary point in the upper panel.",
  ["Read the two graphs","For ~f(x)=x^2+2x+3~, the gradient is ~2x+2~. Its zero is ~x=-1~. The original curve has height ~1-2+3=2~ there. Report ~(-1,2)~, even though the lower dot has height zero."]);
ask("Give the full coordinate pair","Find the stationary point of ~y=x^2-4x+3~. Give x and y in order.",vertex,start(0,-4,3),[2,-1],
  "A root of the original function locates an axis crossing. You need a root of its derivative.","The gradient is ~2x-4~. Solving ~2x-4=0~ gives ~x=2~.",
  "The height is ~2^2-4(2)+3=-1~. The point is ~(2,-1)~.","ordered");
ask("Keep a fractional input exact","Give the x and y coordinates of the stationary point of ~y=x^2+3x-1~ in order.",vertex,start(-3,3,-1),["-3/2","-13/4"],
  "Keep the negative input in brackets when squaring.","From ~2x+3=0~ we obtain ~x=-3/2~.",
  "Then ~y=9/4-9/2-1=-13/4~. The point is ~(-3/2,-13/4)~.","ordered");
ask("Slide the curve upwards","A constant of 1 is added to ~f(x)=x^2-4x+3~. What happens to the stationary point?",vertex,start(4,-4,3),"Its x coordinate stays fixed and its height increases by 1.",
  "Use the constant control while following the two dots.","Both curves have derivative ~2x-4~. Their stationary input is 2.",
  "The original height is −1 and the new height is zero. The stationary point moves up one unit.",
  ["Its x coordinate increases by 1.","Its x coordinate stays fixed and its height increases by 1.","Both coordinates stay fixed."]);
ask("Repair the linear coefficient","The curve ~y=x^2+bx+4~ is stationary at ~x=1/2~. What is b?",vertex,start(1,2,4),-1,
  "Use the given input in the derivative.","The gradient is ~2x+b~. It must be zero when ~x=1/2~.",
  "Thus ~1+b=0~, so ~b=-1~.");
ask("Recover the constant","The stationary point of ~y=x^2-2x+c~ has height −3. Find c.",vertex,start(2,-2,0),-2,
  "The gradient will locate the point. The original formula will determine c.","The equation ~2x-2=0~ gives ~x=1~ independently of c.",
  "At 1 the height is ~1-2+c=c-1~. Hence ~c-1=-3~ and ~c=-2~.");

section("Find every root of the derivative",undefined,12,[6,8,10,11],
  "A cubic has a quadratic derivative. Factorise it or solve the quadratic exactly. Keep all distinct real answers that satisfy the domain. If the derivative has no real zero, there are no stationary points.",
  ["Do not lose zero","For ~y=x^3+3x^2-2~ the gradient is ~3x(x+2)~. The two inputs are 0 and −2. Dividing straight away by x would lose the first. The full points are ~(0,-2)~ and ~(-2,2)~."]);
ask("Keep both square roots","Find both stationary x coordinates of ~y=x^3-3x+1~. Enter them in either order.",many,start(0,1),[-1,1],
  "The equation for the gradient involves a square.","Set ~3x^2-3=0~ to obtain ~x^2=1~.",
  "Both −1 and 1 are real solutions. Check both against the lower graph.");
ask("Match each input with its height","For ~y=x^3-3x+1~, give the heights of the stationary points from left to right.",many,start(-2,1),[3,-1],
  "Substitute the smaller input into the original cubic first.","The stationary inputs solve ~3(x-1)(x+1)=0~. At −1 the height is ~-1+3+1=3~.",
  "At 1 the height is ~1-3+1=-1~. The points are ~(-1,3)~ and ~(1,-1)~.","ordered");
ask("Find a discarded solution","A learner solves ~3x^2-6x=0~ by dividing by x and obtains 2. For ~y=x^3-3x^2+4~, give the missing stationary point as x then y.",many,start(4,3),[0,4],
  "Factorise before dividing by a variable.","The equation is ~3x(x-2)=0~. The missing root is zero.",
  "At zero the original function equals 4, so the missed point is ~(0,4)~.","ordered");
ask("Sort the coordinate pairs","Which are stationary points of ~y=x^3-3x^2+4~? Select all that apply.",many,start(0,3),"(0, 4)|(2, 0)",
  "A proposed point must satisfy both the zero gradient condition and the original equation.","The gradient is ~3x(x-2)~, giving only 0 and 2 as inputs.",
  "The corresponding heights are 4 and 0. The point ~(-1,0)~ is an axis crossing with non-zero gradient.",
  ["(0, 0)","(0, 4)","(−1, 0)","(2, 0)"]);
ask("Choose the point farther right","For ~y=2x^3-3x^2-12x+5~, give the x and y coordinates of the right-hand stationary point in order.",many,start(0,2),[2,-15],
  "Remove the common numerical factor from the derivative.","The gradient is ~6(x^2-x-2)=6(x-2)(x+1)~. The inputs are −1 and 2.",
  "Use the greater input. The height is ~16-12-24+5=-15~.","ordered");
ask("Check whether a point exists","How many real stationary points does ~y=x^3+3x~ have?",many,start(0,5),0,
  "Consider how small the derivative can be.","Here ~y'=3x^2+3~. Since ~x^2\\ge0~, the gradient is at least 3.",
  "It cannot equal zero, so the number of stationary points is zero.");

section("Keep all factors and restrictions",undefined,12,[12,14,16,17],
  "A higher power can give several stationary points. A fraction may also exclude an apparent solution. After finding the zeros of the derivative, check them against the original expression and any interval in the question.",
  ["A domain can remove a root","For ~y=x+1/x~ on ~x<0~, the equation ~1-1/x^2=0~ gives ~x=\\pm1~. Only −1 is allowed. It gives height −2 and the single stationary point ~(-1,-2)~."]);
ask("Count three factors","How many distinct stationary points does ~y=x^4-8x^2+2~ have?",many,start(0,4),3,
  "Factorise the derivative completely, including the difference of squares.","The gradient is ~4x^3-16x=4x(x-2)(x+2)~.",
  "Its three distinct zeros are −2, 0 and 2. All three inputs are allowed.");
ask("Read the middle point","Give the middle stationary point of ~y=x^4-8x^2+2~ in order of x then y.",many,start(-4,4),[0,2],
  "Order the roots of the derivative by their x coordinates.","Solving ~4x(x^2-4)=0~ gives −2, 0 and 2.",
  "The middle input is 0. Substituting in the quartic gives the point ~(0,2)~.","ordered");
ask("Add the three heights","Find the sum of the y coordinates of all stationary points on ~y=x^4-8x^2+2~.",many,start(4,4),-26,
  "Opposite inputs give equal heights for this even function.","The zeros of ~4x(x^2-4)~ are −2, 0 and 2. At both outer inputs the height is ~16-32+2=-14~.",
  "The middle height is 2, so the sum is ~-14+2-14=-26~.");
ask("Check both branches","On ~y=x+\\frac4x~ for ~x\\ne0~, give the heights of the stationary points from left to right.",domain,start(-4,1),[-4,4],
  "Use the negative power rule and keep the two allowed roots.","From ~1-4/x^2=0~ we obtain ~x^2=4~. Neither root is excluded.",
  "The values at −2 and 2 are ~-2-2=-4~ and ~2+2=4~.","ordered");
ask("Restrict the same formula","A model uses ~y=x+\\frac4x~ only for ~x>0~. Find its stationary point. Give x and y in order.",domain,start(0,2),[2,4],
  "Check which branch remains available.","The equation ~1-4/x^2=0~ gives the candidates −2 and 2. Only 2 lies in the given domain.",
  "The height is ~2+4/2=4~, giving ~(2,4)~.","ordered");
ask("Test a missing point","How many stationary points belong to the original curve ~y=\\frac{(x-1)^3}{x-1}~?",domain,start(2,3),0,
  "Record the excluded input before cancelling.","For ~x\\ne1~ the formula reduces to ~(x-1)^2~ and its derivative is ~2(x-1)~.",
  "The only possible zero is 1. The original quotient is undefined there, so there are no stationary points.");

section("Choose the factors that can vanish",undefined,11,[18,20,22],
  "A fraction with a non-zero denominator is zero precisely when its numerator is zero. An exponential factor with base e is positive for every real exponent. Use these facts to reduce the gradient equation, then substitute back.",
  ["A product with one possible zero","For ~y=(x+2)e^x~, the derivative is ~e^x+(x+2)e^x=(x+3)e^x~. Only ~x+3~ can vanish. The input is −3 and the point is ~(-3,-e^{-3})~."]);
ask("Use the numerator of a derivative","For ~y=\\frac{x}{1+x^2}~, give the stationary point with positive x as x then y.",domain,start(0,4),[1,"1/2"],
  "The squared denominator of the derivative stays positive.","The quotient rule gives ~y'=\\frac{1+x^2-2x^2}{(1+x^2)^2}=\\frac{1-x^2}{(1+x^2)^2}~.",
  "The roots are −1 and 1. The positive input gives ~y=1/(1+1)=1/2~.","ordered");
ask("Clear a square denominator","For ~x>0~, find the stationary point of ~y=x^2+\\frac{16}{x}~. Give x then y.",domain,start(2,5),[2,12],
  "Multiply the gradient equation by the positive quantity ~x^2~.","The gradient is ~2x-16/x^2~. Setting it to zero gives ~2x^3=16~, hence ~x=2~.",
  "The original height is ~4+16/2=12~, giving ~(2,12)~.","ordered");
ask("Keep an exact exponential height","The stationary point of ~y=(x-2)e^x~ is ~(a,be)~. Find a and b in order.",mix,start(0,1),[1,-1],
  "Factor out the common exponential in the derivative.","The derivative is ~(x-1)e^x~, so the only stationary input is 1.",
  "At 1 the height is ~-e~. The required coefficients are 1 and −1.","ordered");
ask("Include the inner rate","For ~x>0~ the stationary point of ~y=xe^{-2x}~ is ~(a,b/e)~. Give a and b in that order.",mix,start(2,2),["1/2","1/2"],
  "The derivative of the exponential contributes a factor of −2.","The gradient is ~(1-2x)e^{-2x}~. Solving ~1-2x=0~ gives ~x=1/2~.",
  "The height is ~\\frac12e^{-1}=\\frac1{2e}~, so both coefficients are one half.","ordered");
ask("Test a logarithmic input","Find the stationary point of ~y=x-\\ln x~ for positive x. Give x and y in order.",mix,start(3,3),[1,1],
  "Use the reciprocal rule for the logarithm.","The equation ~1-1/x=0~ gives ~x=1~, which is allowed.",
  "The height is ~1-\\ln1=1~, so the point is ~(1,1)~.","ordered");
ask("Check a curved argument","For ~y=\\ln(4-x^2)~, which statement about stationary points is correct?",mix,start(0,4),"Only the input 0 is stationary.",
  "Check the argument first and then the numerator of the derivative.","The argument is positive only for ~-2<x<2~. The derivative is ~-2x/(4-x^2)~.",
  "The numerator vanishes only at zero, giving the point ~(0,\\ln4)~. The endpoints do not belong to the curve.",
  ["Only the endpoints are stationary.","Only the input 0 is stationary.","All three inputs −2, 0 and 2 are stationary."]);

section("Search a full interval in radians",undefined,9,[24,25,27],
  "Use ~0<x<2\\pi~ for this investigation. Work with the angle inside the trigonometric function, then convert back to x. Check the endpoint signs in the inequalities. Use the original function to recover each height.",
  ["Follow a double angle","For ~y=\\sin(2x)~, solve ~2\\cos(2x)=0~ over ~0<2x<4\\pi~. The first two allowed angles are ~\\pi/2~ and ~3\\pi/2~. The next two are ~5\\pi/2~ and ~7\\pi/2~. Halving gives four inputs with heights 1, −1, 1 and −1."]);
ask("Order the heights on a wave","For ~y=\\sin x~ on ~0<x<2\\pi~, give the heights of the two stationary points from left to right.",wave,start(0,1),[1,-1],
  "Solve the cosine equation first.","The gradient is ~\\cos x~, with zeros at ~\\pi/2~ and ~3\\pi/2~ in the interval.",
  "The corresponding sine values are 1 and −1.","ordered");
ask("Remove the two endpoints","How many stationary points does ~y=\\cos(2x)~ have on ~0<x<2\\pi~?",wave,start(6,2),3,
  "The new angle runs from 0 to ~4\\pi~ with neither endpoint included.","Solve ~-2\\sin(2x)=0~. The allowed angles are ~\\pi,2\\pi,3\\pi~.",
  "They give ~x=\\pi/2,\\pi,3\\pi/2~. The count is three.");
ask("Find an exact pair of angles","The stationary inputs for ~y=\\sin x+\\cos x~ on ~0<x<2\\pi~ are ~a\\pi~ and ~b\\pi~, with ~a<b~. Give a and b in order.",wave,start(3,3),["1/4","5/4"],
  "Find where sine and cosine are equal.","The equation ~\\cos x-\\sin x=0~ gives ~\\tan x=1~. When cosine is zero, sine is non-zero, so no solution is lost.",
  "The two inputs are ~\\pi/4~ and ~5\\pi/4~, giving the coefficients ~1/4~ and ~5/4~.","ordered");
ask("Combine a line and a wave","For ~y=2\\sin x-x~ on ~0<x<2\\pi~, the larger stationary input is ~k\\pi~. Find k.",wave,start(4,4),"5/3",
  "Set the two contributions to the gradient equal in size.","From ~2\\cos x-1=0~ we obtain ~\\cos x=1/2~.",
  "The two values are ~\\pi/3~ and ~5\\pi/3~. The larger coefficient is ~5/3~.");

section("Exit check",undefined,6,[28,29,30],
  "Check that each reported point lies on the original graph and has zero gradient. If several points qualify, follow the requested order. A graph helps locate candidates. The derivative equation justifies the full list.",
  ["A quick rejection","A proposed stationary point of ~y=x^2-2x~ is ~(0,0)~. It lies on the curve, but ~y'=2x-2~ has value −2 there. The actual stationary point is ~(1,-1)~."]);
ask("Exit · take the other root","Give the left-hand stationary point of ~y=2x^3-3x^2-12x+5~ as x then y.",many,start(4,2),[-1,12],
  "Use the smaller of the two zeros of the derivative.","The derivative is ~6(x+1)(x-2)~. The smaller root is −1.",
  "Its height is ~-2-3+12+5=12~.","ordered");
ask("Exit · solve an exponential equation","Give the stationary point of ~y=e^x-x~ as x then y.",mix,start(0,5),[0,1],
  "Find the input where the exponential equals 1.","The gradient is ~e^x-1~, which vanishes only at zero.",
  "The original function gives ~e^0-0=1~. The point is ~(0,1)~.","ordered");
ask("Exit · include both factors","For ~y=\\sin^2x~ on ~0<x<2\\pi~, give the number of stationary points and then the sum of their heights.",wave,start(12,5),[3,2],
  "The chain rule produces a product. Keep the zeros of both factors.","The derivative is ~2\\sin x\\cos x~. Its interior zeros are ~\\pi/2,\\pi,3\\pi/2~.",
  "The heights are 1, 0 and 1. There are three points and the sum is 2.","ordered");

export const amStationaryPointsDeck=assemble(additionalLessons[98],groups,cards,{model:vertex,seed:start(0,2,3)},{
  hook:"Two dots share the same input. If the lower dot has height zero, what can you say about the tangent at the upper dot?",
  objective:"Solve a zero gradient equation, apply the original domain and find all requested stationary coordinates.",
  success:"I can retain every valid root, reject excluded inputs and match each stationary input to its correct height.",
  codes:"0606 · 14.6 · Finding stationary points",
  homework:"Find both stationary points of ~y=x^3-12x+1~. Find the stationary point of ~y=x+9/x~ for positive x. List the stationary points of ~y=\\cos x~ on ~0<x<2\\pi~.",
  examples,notes:[
    ["Condition","Set the derivative equal to zero."],
    ["Factors","Keep every factor that can vanish."],
    ["Domain","Reject missing inputs before reporting coordinates."],
    ["Height","Substitute into the original function."],
    ["Angles","Solve over the full interval in radians."]
  ]
});
