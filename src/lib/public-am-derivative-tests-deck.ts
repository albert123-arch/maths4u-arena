import {additionalLessons} from "./public-additional-lessons";
import type {AmDerivativeTestsModel} from "./public-am-derivative-tests-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmDerivativeTestsModel>();
const signs="amGradientTest",bend="amBendTest",flat="amFlatTest",mixed="amMixedTest",wave="amWaveTest";
const start=(...v:number[])=>[...v,0];

section("Read the sign of the gradient",undefined,10,[1,2,4,5],
  "At a stationary input c, ~f'(c)=0~. Study the sign of the derivative immediately to the left and right. Positive then negative means f rises then falls, giving a local maximum. Negative then positive gives a local minimum. Label the gradient and the behaviour of f separately in a sign table. Justify each sign over an interval.",
  ["A gradient with two factors","Let ~f(x)=x^3-12x~. Near 2, ~f'(x)=3(x-2)(x+2)~ has a positive factor ~3(x+2)~. The remaining factor is negative just before 2 and positive just after. Hence f falls then rises, with a local minimum at ~(2,-16)~."]);
ask("Match signs to a turn","For ~f(x)=x^3-3x+2~, which row correctly describes the sign of the gradient just before, at and just after ~x=-1~?",signs,start(-2,1,1),"Positive, zero, negative",
  "Only one factor changes sign at −1.","Factor ~f'(x)=3(x+1)(x-1)~. Near −1 the second factor remains negative.",
  "The first factor changes from negative to positive. Their product changes from positive through zero to negative, giving a local maximum.",
  ["Negative, zero, positive","Positive, zero, negative","Positive, zero, positive"]);
ask("Give the local minimum","Use a first derivative test on ~f(x)=x^3-3x+2~. Give the coordinates of the local minimum in the order x, y.",signs,start(1,2,1),[1,0],
  "There are two stationary points. Compare the sign changes.","The derivative ~3(x+1)(x-1)~ has signs positive, negative, positive on the intervals separated by −1 and 1.",
  "Only at 1 does the gradient change from negative to positive. Substitution gives ~1-3+2=0~, so the minimum point is ~(1,0)~.","ordered");
ask("Repair an unlabelled sign row","A student writes negative, zero, positive near zero for ~f(x)=3x^2-x^3~. What can that row correctly describe?",signs,start(-1,3,1),"The sign of the first derivative",
  "Compare the signs of the function and its derivative.","Near zero, ~x^2(3-x)~ is positive on both sides, while ~f'(x)=3x(2-x)~ changes from negative to positive.",
  "The row describes the sign of the first derivative. The function falls then rises, giving a local minimum.",
  ["The sign of the function","The sign of the first derivative","The sign of the second derivative"]);
ask("Use the second zero of a product","Let ~f(x)=3x^2-x^3~. At its positive stationary input, give the input and the local maximum value in order.",signs,start(2,4,1),[2,4],
  "Check the factor that stays positive near the second zero.","The derivative ~3x(2-x)~ is positive for ~0<x<2~ and negative for ~x>2~.",
  "The change from rising to falling proves a local maximum at 2, where ~3(4)-8=4~.","ordered");
ask("Keep the turns in the requested order","For ~f(x)=2x^3+3x^2-12x~, give the local maximum value followed by the local minimum value.",signs,start(0,5,1),[20,-7],
  "The requested answers are heights.","The derivative ~6(x+2)(x-1)~ has signs positive, negative, positive as x crosses −2 then 1. This gives a maximum at −2 and a minimum at 1.",
  "Evaluate the function at the two inputs. The values are ~-16+12+24=20~ and ~2+3-12=-7~.","ordered");

section("Use the second derivative at a stationary input",undefined,11,[6,9,10],
  "First establish ~f'(c)=0~. If ~f''(c)>0~, the gradient passes upwards through zero and f has a local minimum. If ~f''(c)<0~, the gradient passes downwards through zero and f has a local maximum. A test at a non-stationary input cannot establish a stationary maximum or minimum.",
  ["A maximum below the axis","For ~f(x)=-2(x-3)^2-5~, the gradient is ~-4(x-3)~ and vanishes at 3. The second derivative is −4, so the stationary point ~(3,-5)~ is a maximum. The negative height does not decide its type."]);
ask("Check both derivatives","For ~f(x)=2x^2-8x+3~, give the stationary input, then the second derivative there.",bend,start(0,1,2),[2,4],
  "The first derivative locates the point and the second classifies it.","Solve ~4x-8=0~ to get ~x=2~.",
  "The second derivative is 4 everywhere. It is positive at 2, so the point is a minimum.","ordered");
ask("Reject a premature conclusion","For ~f(x)=2x^2-8x+3~, someone claims ~x=3~ is a stationary minimum because ~f''(3)>0~. Which fact rules this out?",bend,start(4,1,2),"The gradient at 3 is 4.",
  "Test stationarity at the proposed point.","Here ~f'(3)=4(3)-8=4~.",
  "The gradient is non-zero, so 3 is not a stationary input. The positive second derivative alone cannot establish the claim.",
  ["The second derivative is 4.","The value at 3 is negative.","The gradient at 3 is 4."]);
ask("Recover a maximum from a negative second derivative","Use the second derivative test for ~f(x)=5-3(x+1)^2~. Give the coordinates of its maximum in the order x, y.",bend,start(-1,2,2),[-1,5],
  "Differentiate the shifted square.","The gradient ~-6(x+1)~ vanishes at −1. Since ~f''(-1)=-6<0~, this is a maximum.",
  "The squared term vanishes at −1, so the maximum point is ~(-1,5)~.","ordered");
ask("Classify the centre of a quartic","For ~f(x)=x^4-8x^2+2~, give the second derivative at zero and the height of the stationary point there, in order.",bend,start(0,4,2),[-16,2],
  "Check the coefficient of x in the first derivative.","We have ~f'(x)=4x^3-16x~, so ~f'(0)=0~. Then ~f''(x)=12x^2-16~.",
  "The second derivative at zero is −16, establishing a local maximum. The height is ~f(0)=2~.","ordered");
ask("Locate both minima","Find the two inputs at which ~f(x)=x^4-8x^2+2~ has local minima.",bend,start(0,3,2),[-2,2],
  "Use the same second derivative at each zero of the gradient.","Solve ~4x(x-2)(x+2)=0~. The second derivative ~12x^2-16~ is −16 at zero, so reject that maximum.",
  "It is 32 at both −2 and 2. Both are local minimum inputs.");

section("Resolve a zero second derivative",undefined,9,[11,12,14],
  "When ~f'(c)=f''(c)=0~, the second derivative test is inconclusive. Switch to the sign of the first derivative on either side. Use the graph to suggest a result and a factorisation to justify it.",
  ["A flat bottom","For ~f(x)=4+(x-3)^4~, both ~4(x-3)^3~ and ~12(x-3)^2~ vanish at 3. The first derivative is negative below 3 and positive above 3. This proves a minimum at ~(3,4)~."]);
ask("Say what the second test tells you","At ~x=2~ on ~f(x)=(x-2)^4+1~, what does the second derivative test alone establish?",flat,start(0,1,2),"It is inconclusive.",
  "Evaluate the second derivative at the exact input.","Both ~f'(2)=0~ and ~f''(2)=12(2-2)^2=0~.",
  "The second test is inconclusive. A separate sign check on ~4(x-2)^3~ gives negative then positive, establishing a minimum.",
  ["It proves a maximum.","It proves a minimum.","It is inconclusive."]);
ask("Compare gradients around a flat turn","For ~f(x)=3-(x+1)^4~, find the gradients at −2 and 0 in that order. Use them to check your sign argument near −1.",flat,start(-4,2,1),[4,-4],
  "Keep the negative multiplier outside the cube.","From ~f'(x)=-4(x+1)^3~ we obtain ~f'(-2)=4~ and ~f'(0)=-4~.",
  "The factorisation confirms a positive gradient for every input below −1 and a negative one above. The point is a maximum despite its zero second derivative.","ordered");
ask("State the flat maximum","Use a first derivative test for ~f(x)=3-(x+1)^4~. Give the local maximum coordinates in order.",flat,start(0,2,1),[-1,3],
  "Set the cubic gradient to zero and test both sides.","The derivative ~-4(x+1)^3~ changes from positive to negative at −1. That gives a local maximum.",
  "At −1 the fourth power vanishes. The coordinates are ~(-1,3)~.","ordered");
ask("Compare two flat turns","At zero, ~f(x)=2x^6-4~ and ~g(x)=7-x^6~ both have zero first and second derivatives. Which classification is correct?",flat,start(0,3,2),"f has a minimum and g has a maximum.",
  "Switch to the gradient graph and compare the next point.","The first derivative ~12x^5~ is negative then positive, giving f a minimum.",
  "The derivative ~-6x^5~ is positive then negative, giving g a maximum. The two second derivatives at zero cannot distinguish them.",
  ["Both are minima.","f has a maximum and g has a minimum.","f has a minimum and g has a maximum."]);
ask("Select every valid reason","For ~f(x)=7-x^6~ at zero, select every statement that independently proves a maximum.",flat,start(1,4,1),"The gradient changes from positive to negative.|Every non-zero input gives a value below 7.",
  "A direct comparison of heights can also prove the claim.","The gradient ~-6x^5~ changes from positive to negative. Also ~x^6>0~ for every non-zero input, so every other height is smaller.",
  "Either argument proves the maximum. A zero gradient or a zero second derivative alone does not.",
  ["The gradient is zero.","The gradient changes from positive to negative.","The second derivative is zero.","Every non-zero input gives a value below 7."]);

section("Use a factor of known sign",undefined,12,[16,18,19,21],
  "A real exponential factor is always positive. A positive denominator also leaves the numerator in control of the sign. Use the original domain and test both sides of each permitted stationary input. Keep exact exponential and logarithmic values until the end.",
  ["An exponential product","For ~f(x)=(3-x)e^x~, product differentiation gives ~f'(x)=(2-x)e^x~. The factor ~2-x~ changes from positive to negative at 2, while ~e^x~ stays positive. The maximum is at ~(2,e^2)~."]);
ask("Remove a positive factor","For ~f(x)=(x+1)e^x~, which conclusion follows from the first derivative?",mixed,start(-2,1,1),"A minimum at x = −2",
  "Use both terms from the product rule.","The derivative is ~e^x+(x+1)e^x=(x+2)e^x~.",
  "The exponential stays positive. The gradient changes from negative to positive at −2, so this is a minimum.",
  ["A maximum at x = −2","A minimum at x = −2","A minimum at x = −1"]);
ask("Scale the second derivative","Let ~f(x)=(x+1)e^x~. At the stationary input c, give the exact value of ~e^{-c}f''(c)~.",mixed,start(0,1,2),1,
  "The scale factor cancels the exponential.","The first derivative ~(x+2)e^x~ vanishes at ~c=-2~. The second is ~(x+3)e^x~.",
  "Thus ~e^{-c}f''(c)=c+3=1~. The scale factor is positive, confirming a minimum.");
ask("Differentiate a decaying product","For ~f(x)=(x+2)e^{-x}~, give the stationary input c and the coefficient of e in the maximum value, in order.",mixed,start(0,2,1),[-1,1],
  "The derivative of the exponential has a negative sign.","The first derivative ~-(x+1)e^{-x}~ changes from positive to negative at −1, giving a maximum.",
  "Substitution gives ~f(-1)=(-1+2)e=e~. The coefficient is 1.","ordered");
ask("Confirm a logarithmic minimum","For ~f(x)=x-2\\ln x~, give the stationary input and the second derivative there, in order.",mixed,start(1,3,2),[2,"1/2"],
  "Work on positive inputs only.","For ~x>0~, solve ~1-2/x=0~ to get 2.",
  "Since ~f''(x)=2/x^2~, its value at 2 is ~1/2~. This is positive, proving a minimum.","ordered");
ask("Classify a log difference","Find the coordinates of the maximum of ~f(x)=\\ln x-x~ for ~x>0~. Give x then y.",mixed,start(-1,4,1),[1,-1],
  "Write the derivative as one fraction.","We have ~f'(x)=(1-x)/x~ on the positive domain. The sign is positive below 1 and negative above.",
  "The maximum is at ~x=1~, with height ~\\ln1-1=-1~.","ordered");
ask("Reject an input outside the domain","For ~f(x)=x+9/x~ on ~x>0~, find the input and value at the minimum, in order.",mixed,start(0,5,2),[3,6],
  "One root of the gradient equation is unavailable.","The derivative ~1-9/x^2~ vanishes at 3 and −3. Only 3 is positive.",
  "On the permitted domain the derivative is negative below 3 and positive above. The minimum value is ~3+9/3=6~.","ordered");

section("Test turns on a wave",undefined,12,[22,24,25,27],
  "Use radians. Locate all zeros of the gradient inside the stated interval. Test the sign of the second derivative at each angle. For repeated waves, check that the argument has run through the whole interval before counting the points.",
  ["An inverted wave","For ~f(x)=-2\\cos x~ on ~0<x<2\\pi~, the only interior zero of ~2\\sin x~ is ~\\pi~. The second derivative ~2\\cos x~ equals −2 there, so the point ~(\\pi,2)~ is a maximum."]);
ask("Read a crest","For ~f(x)=1+2\\sin x~ at ~x=\\pi/2~, give the second derivative, then the height.",wave,start(0,1,2),[-2,3],
  "The vertical shift changes the height but not the derivatives.","The gradient ~2\\cos x~ is zero there. The second derivative ~-2\\sin x~ gives −2, so the point is a maximum.",
  "The value of the function is ~1+2(1)=3~.","ordered");
ask("Read a trough","For ~f(x)=1+2\\sin x~ on ~0<x<2\\pi~, give the coefficient of ~\\pi~ in the minimum input, then the minimum height.",wave,start(0,2,1),["3/2",-1],
  "Choose the zero of cosine at which sine is negative.","The zeros of ~2\\cos x~ are ~\\pi/2~ and ~3\\pi/2~. The second derivative ~-2\\sin x~ is positive at the latter only.",
  "The minimum occurs at ~3\\pi/2~ and has height ~1-2=-1~.","ordered");
ask("Treat the endpoints carefully","On ~0<x<2\\pi~ for ~f(x)=3\\cos x~, how many stationary points are there and what is the second derivative at the first one? Give the count, then the derivative.",wave,start(1,3,2),[1,3],
  "Only count angles in the open interval.","The gradient ~-3\\sin x~ vanishes only at ~\\pi~ inside the interval.",
  "The second derivative ~-3\\cos x~ equals 3 there, proving a minimum.","ordered");
ask("Find both crests of a double wave","For ~f(x)=\\sin(2x)~ on ~0<x<2\\pi~, give both coefficients of ~\\pi~ in the inputs at local maxima.",wave,start(-1,4,2),["1/4","5/4"],
  "The angle inside the sine runs from 0 to ~4\\pi~.","The gradient is ~2\\cos(2x)~. Its zeros occur at odd multiples of ~\\pi/4~ in x.",
  "The second derivative ~-4\\sin(2x)~ is negative at ~\\pi/4~ and ~5\\pi/4~. These are the two maxima.");
ask("Test a second chain factor","At the stationary input ~3\\pi/4~ for ~f(x)=\\sin(2x)~, find the second derivative.",wave,start(0,5,2),4,
  "Include a factor of 2 at each differentiation.","The first derivative ~2\\cos(2x)~ is zero there. Its derivative is ~-4\\sin(2x)~.",
  "Since ~\\sin(3\\pi/2)=-1~, the result is 4, so the stationary point is a local minimum.");
ask("Identify justified minima","For ~f(x)=\\sin(2x)~ on ~0<x<2\\pi~, select all stationary inputs at which the gradient changes from negative to positive.",wave,start(0,7,1),"~3\\pi/4~|~7\\pi/4~",
  "Follow the gradient through zero at each successive turn.","The gradient ~2\\cos(2x)~ changes sign at the four odd multiples of ~\\pi/4~ inside the interval.",
  "It starts positive. Thus the second and fourth changes are negative to positive, giving minima at ~3\\pi/4~ and ~7\\pi/4~.",
  ["~\\pi/4~","~3\\pi/4~","~5\\pi/4~","~7\\pi/4~"]);

section("Exit check",undefined,6,[28,29,30],
  "State the stationary input, give the evidence for the turn, and distinguish the coordinate, the height and the gradient. If a test is inconclusive, use another valid argument.",
  ["A labelled conclusion","If ~f'(x)=(x+4)(x-1)~ near −4, the second factor stays negative there. The gradient changes from positive to negative as x crosses −4. Thus f has a local maximum at −4. A value of f is needed to state its height."]);
ask("Compare curvature readings","For ~f(x)=2x^3+3x^2-12x~, give the second derivative at the local maximum followed by its value at the local minimum.",signs,start(0,6,2),[-18,18],
  "Use both stationary inputs, then put the results in the required order.","The derivative ~6(x+2)(x-1)~ vanishes at −2 and 1.",
  "The second derivative ~12x+6~ is −18 at −2, so this is the maximum. It is 18 at 1, the minimum.","ordered");
ask("Settle a flat case","For ~f(x)=2x^6-4~, select the statement that justifies its stationary minimum.",flat,start(0,3,1),"The first derivative is negative before zero and positive after zero.",
  "Identify the sign of the odd power in the gradient.","The first derivative ~12x^5~ is negative on the left of zero and positive on the right.",
  "This is sufficient to prove a minimum. The zero second derivative at zero is inconclusive.",
  ["The height at zero is negative.","The first derivative is negative before zero and positive after zero.","The second derivative vanishes at zero."]);
ask("Give exact exponential evidence","For ~f(x)=(x+2)e^{-x}~, give the stationary input and then the coefficient of e in the second derivative there.",mixed,start(0,2,2),[-1,-1],
  "Differentiate the product twice and test the sign.","The derivative ~-(x+1)e^{-x}~ vanishes at −1. Another differentiation gives ~xe^{-x}~.",
  "At −1 the second derivative is ~-e~, so the coefficient is −1. The negative sign proves a maximum.","ordered");

export const amDerivativeTestsDeck=assemble(additionalLessons[102],groups,cards,{model:signs,seed:start(-2,1,1)},{
  hook:"Two curves have zero gradient and zero second derivative at the centre. Can one have a maximum and the other a minimum?",
  objective:"Distinguish maxima and minima with a labelled first derivative sign table or a second derivative test.",
  success:"I can explain each sign, use an exact stationary input and recognise when a second derivative test is inconclusive.",
  codes:"0606 · 14.9 · First and second derivative tests",
  homework:"Classify both turns of ~x^3-27x~ with a sign table. Find the minimum of ~x-4\\ln x~ for positive x. Classify the stationary point of ~6-(x-2)^6~ and explain why a second derivative test alone is insufficient.",
  examples,notes:[
    ["Start","Set the first derivative to zero and check the domain."],
    ["Signs","Label the sign of the gradient separately from the behaviour of the function."],
    ["Second test","Positive at a stationary input means a minimum. Negative means a maximum."],
    ["Zero","If the second derivative is zero, inspect the first derivative on both sides."],
    ["Conclusion","Name the turn and use the original function for its height."]
  ]
});
