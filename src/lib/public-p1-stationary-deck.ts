import {advancedLessons} from "./public-advanced-lessons";
import type {P1StationaryModel} from "./public-p1-stationary-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1StationaryModel>();
const signs="p1GradientIntervals",points="p1StationarySet",test="p1TurningTest",gap="p1DomainBreak",range="p1EndpointRange";
const start=(...v:number[])=>[...v,0];


section("Make a sign chart for the derivative",undefined,9,[1,2,4],
  "Start with the domain. Mark every zero of ~f'~ and any excluded input. In a region where the derivative is continuous with no zeros, one test value determines its sign. A positive derivative means the curve rises as x increases. A negative one means it falls. For a strict inequality on the derivative, leave out its zeros.",
  ["Read a sign change","For ~f(x)=x^2+6x+1~, the derivative is ~2(x+3)~. The gradient at ~-4~ is ~-2~ and at ~-2~ it is 2. The curve falls to the left of ~-3~ and rises to its right. The height at the turn is ~f(-3)=-8~."]);
ask("Mark the dividing inputs","Find all the zeros of the derivative of ~f(x)=x^3-3x+1~.",
  signs,start(0,1,1),[-1,1],"Set the slope function equal to zero and factor the result.",
  "Differentiate to obtain ~f'(x)=3x^2-3=3(x-1)(x+1)~.",
  "The two factors vanish at 1 and ~-1~. These are the dividing inputs for the sign chart.");
ask("Locate the falling section","For ~y=x^3-3x+1~, on which complete interval is ~dy/dx<0~?",
  signs,start(0,1,0),"~-1<x<1~","A point between the two zeros tells you the sign inside. Test both outer intervals as well.",
  "Since ~dy/dx=3(x-1)(x+1)~, the signs at ~-2,0,2~ are positive, negative and positive respectively.",
  "The product is negative exactly between the zeros, so ~-1<x<1~. Neither endpoint satisfies a strict inequality.",
  ["~x<-1~","~-1<x<1~","~-1\\le x\\le1~","~x>1~"]);
ask("Read two slope values","For ~f(x)=2x^3-3x^2-12x+4~, give ~f'(0)~ followed by ~f'(3)~.",
  signs,start(0,2,1),[-12,24],"Factor out 6 to see where the sign can change.",
  "Differentiate to get ~6x^2-6x-12=6(x+1)(x-2)~.",
  "The first value is ~6(1)(-2)=-12~. The second is ~6(4)(1)=24~. The curve falls at 0 and rises at 3.","ordered");
ask("Check the direction on either side","Select all inputs where ~f(x)=3+4x-x^2~ has a positive derivative.",
  signs,start(4,3,1),"~-2~|~0~|~1~","Solve the strict inequality before testing the given list.",
  "The derivative is ~4-2x~. Solving ~4-2x>0~ gives ~x<2~.",
  "The listed values below 2 are ~-2,0,1~. At 2 the slope vanishes, and at 3 it is negative.",
  ["~-2~","~0~","~1~","~2~","~3~"]);
ask("A flat point inside a rising curve","How many distinct real inputs give a negative derivative for ~f(x)=(x-1)^3+2~?",
  signs,start(2,4,1),0,"The derivative contains a repeated factor. Compare both sides of its zero.",
  "The derivative is ~3(x-1)^2~. It is non-negative for every real x.",
  "The only zero is at 1. The slope is positive on both sides, so there are no inputs with a negative derivative.");

section("Recover complete stationary points",undefined,10,[6,7,9],
  "A stationary point is a point on the graph where the derivative is zero. Solve ~f'(x)=0~ for every allowed x, then recover each height from f. For a sketch, place the points in increasing order of x, draw the horizontal tangent directions and use the slope signs between them.",
  ["Separate coordinates from inputs","For ~y=x^3-12x+5~, solve ~3(x-2)(x+2)=0~. The inputs are ~-2,2~. The heights are ~-8+24+5=21~ and ~8-24+5=-11~. Mark ~(-2,21)~ and ~(2,-11)~ and sketch in the order rise, fall, rise."]);
ask("Return to the original function","The stationary inputs of ~y=x^3-3x+1~ are ~-1~ and 1. Give the two heights in that order.",
  points,start(-2,1,0),[3,-1],"The derivative is zero at both inputs. It cannot provide the two heights.",
  "At ~x=-1~ the original expression gives ~-1+3+1=3~.",
  "At ~x=1~ it gives ~1-3+1=-1~. The points are ~(-1,3)~ and ~(1,-1)~.","ordered");
ask("Find every coordinate","For ~y=2x^3-3x^2-12x+4~, give both stationary points as ~x_1,y_1,x_2,y_2~ with ~x_1<x_2~.",
  points,start(4,2,0),[-1,11,2,-16],"Solve the factored derivative first. Substitute each root into the cubic.",
  "The derivative is ~6(x+1)(x-2)~. The stationary inputs are ~-1~ and 2.",
  "The heights are ~-2-3+12+4=11~ and ~16-12-24+4=-16~. The coordinate list is ~-1,11,2,-16~.","ordered");
ask("Shift a curve vertically","The graph of ~y=x^3-3x+1~ is translated upwards by 3. Give the new stationary heights in increasing order of the contact inputs.",
  points,start(-2,1,3),[6,2],"A constant shift disappears when differentiated.",
  "The derivative stays ~3x^2-3~. Thus the stationary inputs remain ~-1~ and 1.",
  "Their original heights 3 and ~-1~ each increase by 3, giving 6 and 2 respectively.","ordered");
ask("Recover the root at zero","Give every stationary input for ~y=x^4-8x^2+7~.",
  points,start(0,5,0),[-2,0,2],"Keep the common factor x when solving the equation.",
  "The derivative is ~4x^3-16x=4x(x-2)(x+2)~.",
  "The zeros are ~-2,0,2~. Dividing by x at the outset would lose the stationary point at zero.");
ask("Sketch without a turn","How many stationary points does ~f(x)=x^3+3x-2~ have on the real line?",
  points,start(0,6,0),0,"Check whether the derivative can ever be zero.",
  "The derivative is ~3x^2+3=3(x^2+1)~.",
  "Since ~x^2+1\\ge1~, its gradient is at least 3. The graph rises everywhere and has no stationary point.");

section("Decide whether a stationary point turns",undefined,12,[11,12,14,15],
  "At a stationary point a, ~f''(a)>0~ establishes a local minimum and ~f''(a)<0~ establishes a local maximum. When ~f''(a)=0~, use the sign of ~f'~ on either side. A change from positive to negative gives a maximum. Negative to positive gives a minimum. With the same non-zero sign on both sides, the graph continues in the same direction.",
  ["A test that gives no decision","For ~f(x)=(x-2)^4-3~, both ~f'(2)~ and ~f''(2)~ are zero. But ~f'(x)=4(x-2)^3~ is negative before 2 and positive after 2. The graph has a minimum at ~(2,-3)~."]);
ask("Apply the second derivative test","At the stationary inputs ~-1~ and 2 of ~f(x)=2x^3-3x^2-12x+4~, give the two second derivative values, in that order.",
  test,start(-2,2,2),[-18,18],"Differentiate the quadratic gradient function once more.",
  "The first derivative is ~6x^2-6x-12~, so ~f''(x)=12x-6~.",
  "At ~-1~ the result is ~-18~, confirming a local maximum. At 2 the result is 18, confirming a local minimum.","ordered");
ask("Classify all three points","For ~y=x^4-8x^2+7~, select every correct classification.",
  test,start(0,5,3),"Local minimum at ~x=-2~.|Local maximum at ~x=0~.|Local minimum at ~x=2~.","Use the second derivative at all three zeros of the first derivative.",
  "From ~y'=4x(x^2-4)~ obtain ~x=-2,0,2~. The second derivative is ~12x^2-16~.",
  "The second derivative values are 32, ~-16~ and 32 respectively. Thus the outer points are minima and the central one is a maximum.",
  ["Local minimum at ~x=-2~.","Local maximum at ~x=0~.","Local minimum at ~x=2~.","Local minimum at ~x=0~."]);
ask("When the second derivative vanishes","For ~f(x)=5-x^4~, what type of stationary point occurs at zero?",
  test,start(0,8,2),"A maximum","Inspect the sign of the first derivative near zero.",
  "Here ~f'(x)=-4x^3~ and ~f''(x)=-12x^2~, so both vanish at zero.",
  "The first derivative is positive on the left and negative on the right. Thus the point ~(0,5)~ is a maximum.",
  ["A minimum","A maximum","Neither","The function has no value there"]);
ask("Stationary without a turn","For ~y=(x-1)^3+2~, select every correct statement about ~x=1~.",
  test,start(2,4,2),"The gradient is zero.|The derivative is positive on both sides.|There is no local extremum.","Compare the signs. A zero second derivative alone gives no classification.",
  "The derivative is ~3(x-1)^2~, zero at 1 and positive on either side. The second derivative ~6(x-1)~ also vanishes there.",
  "The curve keeps rising through ~(1,2)~. It has a horizontal tangent there but no local maximum or minimum.",
  ["The gradient is zero.","The derivative is positive on both sides.","There is no local extremum.","The point is a local minimum."]);
ask("Find the height of a flat minimum","For ~y=(x+1)^4+2~, give the stationary input and the minimum value in that order.",
  test,start(-2,7,1),[-1,2],"The derivative is a cube. Its sign changes at its only root.",
  "Set ~4(x+1)^3=0~ to find ~x=-1~. The derivative changes from negative to positive there.",
  "The value is ~0^4+2=2~. Since every real fourth power is non-negative, this is also the global minimum.","ordered");

section("Split the chart at a missing input",undefined,11,[16,17,19,20],
  "A point excluded from the domain cannot be stationary. If the derivative has a denominator, mark the missing inputs before solving an inequality. Multiplying by the square of a non-zero denominator preserves the sign. Treat the separated branches individually in a sketch.",
  ["One gap and two turns","For ~y=x+1/x~, exclude zero. The derivative is ~1-1/x^2=(x-1)(x+1)/x^2~. It is positive outside the two roots and negative between them on each side of zero. Mark the local maximum ~(-1,-2)~ and local minimum ~(1,2)~ on separate branches."]);
ask("List the allowed stationary inputs","Find all stationary inputs of ~y=x+4/x~ on its real domain.",
  gap,start(0,1,0),[-2,2],"Remove the forbidden value first. Then solve the derivative equation.",
  "For ~x\\ne0~, the derivative is ~1-4/x^2~. Setting it equal to zero gives ~x^2=4~.",
  "Both ~-2~ and 2 are allowed and give slope zero. The input zero has no function value.");
ask("Separate two decreasing intervals","Select the complete list of open intervals on which ~f'(x)<0~ for ~f(x)=x+4/x~.",
  gap,start(2,1,0),"~-2<x<0~|~0<x<2~","Solve the inequality using the sign of the squared denominator and remove zero.",
  "Since ~x^2>0~ on the domain, ~1-4/x^2<0~ is equivalent to ~x^2<4~ there.",
  "The negative-gradient intervals are ~-2<x<0~ and ~0<x<2~. They are separated by the gap.",
  ["~x<-2~","~-2<x<0~","~0<x<2~","~x>2~"]);
ask("Restrict to one branch","For ~x>0~, give the stationary input and the least value of ~y=x+4/x~, in that order.",
  gap,start(4,1,1),[2,4],"Only one of the two algebraic roots belongs to the restricted domain.",
  "Solving ~1-4/x^2=0~ gives ~x=\\pm2~. Retain 2, since x is positive.",
  "The derivative is negative before 2 on this branch and positive after it. The minimum is ~2+4/2=4~.","ordered");
ask("A shifted denominator","Find every stationary input of ~y=x+1/(x-1)~.",
  gap,start(2,2,0),[0,2],"The excluded input has moved to 1. Check both signs after taking a square root.",
  "For ~x\\ne1~, the derivative is ~1-1/(x-1)^2~. It vanishes when ~(x-1)^2=1~.",
  "The equations ~x-1=\\pm1~ give 0 and 2. Both are in the domain and neither equals the pole.");
ask("Two rising branches","For ~y=x-1/x~, select all true statements.",
  gap,start(-2,4,0),"Each branch is rising.|There are no stationary points.|Zero is excluded.","A positive derivative on separate intervals tells you the direction on each branch.",
  "The domain excludes zero. At every allowed x, ~y'=1+1/x^2>0~.",
  "Each branch rises and there is no stationary point. The branches cannot be joined across zero.",
  ["Each branch is rising.","There are no stationary points.","Zero is excluded.","The branches join at the origin."]);

section("Find a range using the sketch",undefined,12,[21,22,24,27],
  "On a closed interval, compare the endpoint heights and all interior stationary heights of a differentiable curve. For an open end, also consider the height the graph approaches. Include a boundary value only if some allowed input attains it. A local maximum need not be the greatest value on the whole interval.",
  ["An excluded height reached elsewhere","For ~y=x^2~ on ~-2<x\\le2~, zero gives the minimum 0. The left endpoint is excluded, but ~x=2~ still gives 4. Since the continuous curve takes every intermediate value, its range is ~[0,4]~."]);
ask("Include both endpoints in the comparison","For ~y=x^2-2x+4~ on ~0\\le x\\le4~, give the least and greatest values in that order.",
  range,start(2,9,0),[3,12],"Use the vertex and both endpoints as candidates.",
  "The derivative ~2x-2~ vanishes at 1. The height there is 3. At 0 and 4 the heights are 4 and 12.",
  "The smallest candidate is 3 and the largest is 12. Both are attained.","ordered");
ask("Remove the upper endpoint","What is the range of ~y=x^2-2x+4~ for ~0\\le x<4~?",
  range,start(8,9,2),"~[3,12)~","Check whether the other side of the parabola can also give the excluded height.",
  "Write ~y=(x-1)^2+3~. The minimum 3 occurs at 1. As x approaches 4 from below, y approaches 12.",
  "The equation ~y=12~ gives ~x=4~ or ~x=-2~. Neither is allowed. Thus the range is ~[3,12)~.",
  ["~[3,12]~","~[3,12)~","~(3,12)~","~[4,12)~"]);
ask("A local peak below an endpoint","For ~f(x)=x^4-8x^2+7~ on ~[-3,3]~, give the height at the interior local maximum followed by the greatest value on the interval.",
  range,start(0,5,0),[7,16],"Compare the middle peak with both endpoint heights.",
  "The derivative is ~4x(x^2-4)~. The local maximum is at 0 with height 7. At ~\\pm2~ the height is ~-9~.",
  "Both endpoints have height ~81-72+7=16~. Thus 7 is the local peak and 16 is the greatest value.","ordered");
ask("Open ends, closed range","Choose the range of ~y=x^3-3x+1~ for ~-2<x<2~.",
  range,start(-2,1,3),"~[-1,3]~","Compare the limiting heights with the heights of the two interior turns.",
  "The interior stationary points are ~(-1,3)~ and ~(1,-1)~. The endpoint limits are ~-1~ on the left and 3 on the right.",
  "The curve rises, falls and rises. Both extreme heights occur at interior points, so the full range is ~[-1,3]~.",
  ["~(-1,3)~","~[-1,3)~","~(-1,3]~","~[-1,3]~"]);
ask("An open end beside a maximum","For ~y=3+4x-x^2~ on ~0<x\\le3~, select the correct range.",
  range,start(0,3,1),"~(3,7]~","The graph turns at 2. Check whether the right endpoint supplies the lower limiting value.",
  "The maximum is ~y(2)=7~. The curve approaches 3 as x approaches zero, and ~y(3)=6~.",
  "The height 3 requires ~x(4-x)=0~, giving 0 or 4. Both are excluded. The range is ~(3,7]~.",
  ["~[3,7]~","~(3,7]~","~[6,7]~","~(3,7)~"]);
ask("An increasing cubic on a half-open interval","Give the range of ~y=x^3+3x-2~ on ~-1\\le x<2~.",
  range,start(4,6,2),"~[-6,12)~","A derivative that stays positive fixes the order of the endpoint heights.",
  "Since ~3x^2+3>0~, the function is strictly increasing. The left endpoint gives ~-1-3-2=-6~.",
  "The limiting right height is ~8+6-2=12~ and cannot be attained earlier. The range is ~[-6,12)~.",
  ["~[-6,12]~","~(-6,12)~","~[-6,12)~","~(-6,12]~"]);
ask("Exclude the stationary endpoint","For ~f(x)=2x^3-3x^2-12x+4~ with ~-1<x\\le3~, select every correct statement.",
  range,start(-2,2,1),"The minimum is ~-16~.|Values approach 11.|There is no greatest value.","One algebraic solution of the derivative equation is outside the stated domain.",
  "The derivative ~6(x+1)(x-2)~ is negative up to 2 and positive after 2 here. The minimum is ~f(2)=-16~.",
  "As x approaches ~-1~ from above, the height tends to 11, which is excluded. At 3 it is ~-5~. Hence the range is ~[-16,11)~ and no greatest value exists.",
  ["The minimum is ~-16~.","Values approach 11.","The maximum is 11.","There is no greatest value."]);

section("Exit check",undefined,6,[28,29,30],
  "A sketch needs a domain, the correct turning heights and consistent slope signs. For a restricted range, mark every open end and check for a second way to attain its height.",
  ["A quick check using symmetry","For ~y=4-x^2~ on ~-1\\le x<1~, the derivative is ~-2x~. The maximum is 4 at zero. The endpoint height 3 is attained at ~-1~, so the range is ~[3,4]~."]);
ask("A drop between stationary heights","For ~y=x^3-3x+1~, how far does the height fall from the local maximum to the local minimum?",
  points,start(2,1,0),4,"Use a positive difference of heights.",
  "From ~y'=3(x^2-1)~ the local maximum is at ~-1~ with height 3, and the local minimum at 1 has height ~-1~.",
  "The fall is ~3-(-1)=4~.");
ask("A shifted right branch","For ~x>-1~, give the stationary input and minimum value of ~y=x+4/(x+1)~, in that order.",
  gap,start(2,3,1),[1,3],"Solve for both algebraic roots, then use the branch restriction.",
  "From ~1-4/(x+1)^2=0~ obtain ~x=-3~ or 1. Only 1 lies on the right branch.",
  "The slope changes from negative to positive there. The minimum height is ~1+4/2=3~.","ordered");
ask("A range after removing both ends","Find the range of ~y=(x+1)^4+2~ on ~-2<x<0~.",
  range,start(-2,7,3),"~[2,3)~","Check the middle input and both excluded ends.",
  "The derivative ~4(x+1)^3~ changes from negative to positive at ~-1~, giving the minimum 2.",
  "The condition ~-1<x+1<1~ gives ~0\\le(x+1)^4<1~. The value 3 is excluded, so the range is ~[2,3)~.",
  ["~(2,3)~","~[2,3)~","~[2,3]~","~(2,3]~"]);

export const p1StationaryDeck=assemble(advancedLessons.find(l=>l.id==="p1Stationary")!,groups,cards,{model:signs,seed:start(0,1,0)},{
  hook:"A curve has a horizontal tangent. How can a sign chart tell you whether it turns there or keeps rising?",
  objective:"Use derivative signs to sketch curves, classify all stationary points and determine a range on a stated domain.",
  success:"I can justify a classification even when the second derivative vanishes and check which limiting heights are attained.",
  codes:"9709 P1 · 1.7 Differentiation · Stationary points and ranges",
  homework:"Sketch ~y=x^3-12x+2~ using all stationary points. Find the two stationary points of ~y=x+9/x~ and separate the branches. Give the range of ~y=5-x^4~ on ~-2<x\\le1~.",
  examples,notes:[
    ["Signs","Mark zeros and excluded inputs before testing the derivative."],
    ["Coordinates","At each allowed solution of ~f'(x)=0~, find the height from f."],
    ["Classification","At a stationary point, positive second derivative gives a minimum and negative gives a maximum."],
    ["Zero test","When ~f''=0~, inspect the first derivative on both sides."],
    ["Range","Check stationary heights, endpoints and whether any other input reaches an excluded endpoint height."]
  ]
});
