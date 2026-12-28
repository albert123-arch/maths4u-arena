import {advancedLessons} from "./public-advanced-lessons";
import type {P1OptimisationModel} from "./public-p1-optimisation-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1OptimisationModel>();
const panel="p1PanelBudget",peak="p1FeasiblePeak",cost="p1FixedProduct",turn="p1MappedTurn",fit="p1LinkedCubic";
const start=(...v:number[])=>[...v,0];


section("Choose a variable and build the objective",undefined,10,[1,2,4],
  "The constraint describes what is available. The objective is the quantity to maximise or minimise. Count every length in a plan, eliminate one variable and require all dimensions to be positive. Differentiate the resulting function and check whether the stationary input gives the best feasible value.",
  ["A reading garden","A wall forms the back of a rectangle. For two depths x and one front y, 20 m of rail gives ~2x+y=20~. The area ~A=x(20-2x)~ requires ~0<x<10~. Solve ~A'=20-4x=0~ to get ~x=5~. The slope changes from positive to negative. With ~y=10~, the largest area is 50 m²."]);
ask("Two bays along a wall","A wall forms the back of two adjoining rectangular bays. The fence runs along a single front of length y and three depths x, including the divider. All 36 m of fence is used. Which area and domain describe the whole enclosure?",
  panel,start(4,2,3),"~A=x(36-3x),\\ 0<x<12~","The two bays share a divider. Count it only once.",
  "The three equal depths and one front give ~3x+y=36~, so ~y=36-3x~. The area is ~A=xy=x(36-3x)~.",
  "A positive depth requires ~x>0~ and a positive front requires ~x<12~.",
  ["~A=2x(36-3x),\\ 0<x<12~","~A=x(36-3x),\\ 0<x<12~","~A=x(36-2x),\\ 0<x<18~","~A=x(36-3x),\\ 0<x<36~"]);
ask("Choose the two dimensions","Two bays along a wall have total front y, common depth x and area ~A=x(36-3x)~ in m² for ~0<x<12~. Give the best depth and total front, in metres, for maximum area.",
  panel,start(6,2,3),[6,18],"The maximum lies where the derivative changes from positive to negative.",
  "Set ~A'=36-6x=0~ to get ~x=6~. The derivative is positive before 6 and negative after it.",
  "This is the maximum. Substitute to find ~y=36-3(6)=18~ m.","ordered");
ask("Rope on every side","A workshop uses all 48 m of rope around four sides of a rectangular display. Find the greatest possible area in m².",
  panel,start(6,4,4),144,"Use the half-perimeter to express one length in terms of the other.",
  "The sides x and y satisfy ~2x+2y=48~, so ~A=x(24-x)~ for ~0<x<24~.",
  "The derivative ~24-2x~ changes from positive to negative at 12. Then both sides are 12 m and the area is ~12^2=144~ m².");
ask("Add two dividers","Three bays share a wall at the back. Their single front and four equal depths, including the two dividers, use all 48 m of rail. Find the maximum total area in m².",
  panel,start(5,3,4),144,"A front spanning all three bays is one length.",
  "For depth x, ~A=x(48-4x)~ on ~0<x<12~. The gradient ~48-8x~ vanishes at 6.",
  "This downward-opening quadratic has its maximum there. The front is ~48-4(6)=24~ m, giving ~6(24)=144~ m².");
ask("A free-standing pair","Two rectangular plots sit side by side with no wall. The long front and back are each y metres. Two outer sides and one divider are each x metres. With exactly 36 m of fencing, give x, y and the maximum area, in that order.",
  panel,start(6,5,3),[6,9,54],"Count two full lengths as well as three depths.",
  "From ~3x+2y=36~, the area is ~A=x(36-3x)/2~ with ~0<x<12~.",
  "The derivative ~18-3x~ changes from positive to negative at 6. Thus ~x=6~ m, ~y=9~ m and the maximum is 54 m².","ordered");

section("Decide whether the best value is possible",undefined,10,[6,7,9],
  "Compare all feasible stationary points and included endpoints. At an excluded end, inspect the limiting value. A function can approach a bound without reaching it. A greatest value must occur at an allowed input.",
  ["A length restriction","For ~B=x(32-2x)~ on ~3\\le x\\le7~, the equation ~B'=32-4x=0~ gives 8, outside the interval. The derivative is positive throughout the interval, so the maximum is ~B(7)=126~. If 7 is excluded, 126 remains the upper bound but there is no maximum."]);
ask("Reject an infeasible depth","A fenced area in m² is ~A=x(24-2x)~. The depth in metres satisfies ~2\\le x\\le5~. Give the maximising depth and maximum area, in that order.",
  peak,start(5,1,0),[5,70],"Test the derivative on the allowed interval.",
  "The unrestricted stationary input solves ~24-4x=0~, so ~x=6~. This exceeds the depth limit.",
  "The slope is positive for ~2\\le x\\le5~. The maximum occurs at 5 with ~A=5(24-10)=70~ m².","ordered");
ask("Open the right end","For ~A=x(24-2x)~ on ~2\\le x<5~, select every correct statement.",
  peak,start(5,1,2),"The minimum is 40.|There is no maximum.|The least upper bound is 70.",
  "Check whether the end that gives the higher limiting area is included.",
  "Since ~24-4x>0~ throughout the interval, A is increasing from ~A(2)=40~.",
  "As x approaches 5 from below, A approaches 70. It cannot reach 70 on this interval, so there is no maximum.",
  ["The minimum is 40.","There is no maximum.","The least upper bound is 70.","A maximum occurs at 6."]);
ask("Stay on the falling side","The area ~A=x(24-2x)~ must have ~7\\le x\\le10~. Find its least and greatest values, in that order.",
  peak,start(7,2,0),[40,70],"Locate this interval relative to the stationary input.",
  "Since ~24-4x<0~ on the interval, the function decreases as x increases.",
  "The minimum is ~A(10)=40~. The maximum is ~A(7)=70~.","ordered");
ask("Both boundaries excluded","Let ~A=x(24-2x)~ for ~2<x<10~. Which is the exact range of A?",
  peak,start(6,3,3),"~40<A\\le72~","Complete the square to see how far x may move from the centre.",
  "Write ~A=72-2(x-6)^2~. The input 6 gives 72 and is allowed.",
  "The condition ~|x-6|<4~ gives ~0\\le(x-6)^2<16~. Thus ~40<A\\le72~.",
  ["~40\\le A\\le72~","~40<A<72~","~40<A\\le72~","~40\\le A<72~"]);
ask("Remove the stationary input","Consider ~A=x(24-2x)~ with ~6<x\\le9~. Give the minimum value and the least upper bound in that order.",
  peak,start(6,4,1),[54,72],"An excluded endpoint can still determine a bound.",
  "The derivative is negative after 6. The minimum on the allowed domain is ~A(9)=54~.",
  "As x tends to 6 from above, A tends to 72. The upper bound is 72, which is never reached.","ordered");

section("Minimise cost at fixed area",undefined,11,[11,12,14,15],
  "If a rectangular product must stay fixed, replacing one side by area divided by the other gives a reciprocal term. For ~C=mx+n/x~ with positive constants and ~x>0~, the derivative is ~m-n/x^2~. It is negative before the positive stationary input and positive after it. This proves a global minimum.",
  ["Price the two directions","For ~xy=12~ and ~C=6x+2y~, write ~C=6x+24/x~. The condition ~6-24/x^2=0~ gives ~x=2~ since widths are positive. The cost falls then rises. With ~y=6~, the minimum cost is ~12+12=24~."]);
ask("A weighted frame","A rectangular frame has width x and length y in metres with ~xy=24~. Its cost is ~C=3x+2y~. Give the width and length that minimise the cost, in that order.",
  cost,start(4,4,3),[4,6],"Eliminate the length using the fixed area.",
  "For ~x>0~, ~C=3x+48/x~ and ~C'=3-48/x^2~. The only positive solution of ~C'=0~ is 4.",
  "The slope changes from negative to positive there. Thus ~x=4~ m and ~y=24/4=6~ m.","ordered");
ask("Least total cost","For positive lengths x and y with ~xy=18~, find the least value of ~C=4x+2y~.",
  cost,start(3,3,4),24,"After locating the best width, substitute back into the cost.",
  "Write ~C=4x+36/x~. The derivative ~4-36/x^2~ is negative for ~0<x<3~ and positive for ~x>3~.",
  "At the minimum, ~x=3~ and ~y=6~. Hence ~C=4(3)+2(6)=24~.");
ask("Select the valid root","For ~xy=32~ and ~C=x+2y~ with positive dimensions, which pair of dimensions gives the minimum?",
  cost,start(8,5,1),"~(8,4)~","The order matters because the two price coefficients differ.",
  "The derivative of ~x+64/x~ is ~1-64/x^2~. The algebraic roots are ~-8~ and 8, of which only 8 is allowed.",
  "The slope changes from negative to positive at 8 and ~y=32/8=4~. Thus the pair is ~(8,4)~.",
  ["~(4,8)~","~(-8,-4)~","~(8,4)~","~(16,2)~"]);
ask("A supplier imposes a cap","The cost is ~C=2x+2y~ for a rectangle of area 36. The width is restricted to ~2\\le x\\le4~. Find the lowest possible cost.",
  cost,start(4,6,2),26,"The diagram shows the unrestricted minimum. Check whether that width respects the cap.",
  "Substitute to obtain ~C=2x+72/x~ with ~C'=2-72/x^2~. The positive stationary input 6 is too large.",
  "The derivative is negative on the whole allowed interval. The least cost is ~C(4)=8+18=26~.");
ask("A general design rule","Suppose ~xy=S~, where S is a positive constant and both sides are positive. Cost is ~C=mx+2y~ with constant ~m>0~. Which statements hold at the minimum?",
  cost,start(5,7,4),"~mx=2y~|~x^2=2S/m~|The second derivative is positive.",
  "Write the derivative using only x and the constants.",
  "From ~C=mx+2S/x~, solve ~m-2S/x^2=0~ to obtain ~x^2=2S/m~. The sign changes from negative to positive.",
  "Multiplying the condition by x gives ~mx=2S/x=2y~. The second derivative ~4S/x^3~ is positive. Equal costs allow unequal lengths.",
  ["~mx=2y~","~x^2=2S/m~","The second derivative is positive.","The rectangle must always be a square."]);

section("Track stationary points through transformations",undefined,11,[16,17,19,20],
  "For ~g(x)=a f(bx+c)+d~, the derivative is ~ab f'(bx+c)~. With nonzero a and b, solve ~bx+c=u~ for each original stationary input u. The new height is ~a f(u)+d~. A negative outside factor exchanges maxima and minima. A horizontal reflection reverses the order of the points.",
  ["Move two turns","Take ~f(u)=u^3-3u~. Its slope ~3(u^2-1)~ changes sign at ~-1~ and 1, giving a local maximum ~(-1,2)~ and a local minimum ~(1,-2)~. For ~g(x)=f(x+2)+5~, subtract 2 from each input and add 5 to each height. The new turns are ~(-3,7)~ and ~(-1,3)~."]);
ask("Compress and translate","Let ~f(u)=u^3-3u~ and ~g(x)=f(2x+1)+3~. Find both stationary inputs of g.",
  turn,start(-2,2,1),[-1,0],"Set the inner expression equal to each original stationary input.",
  "By the chain rule ~g'(x)=2[3(2x+1)^2-3]~. This is zero when ~2x+1=-1~ or 1.",
  "Solving the two equations gives ~x=-1~ and ~x=0~.");
ask("Reverse the heights","For ~f(u)=u^3-3u~ and ~g(x)=-2f(2x+1)+3~, give the coordinates of the local maximum, x first.",
  turn,start(0,2,-2),[0,7],"A negative outside factor turns the original local minimum into a local maximum.",
  "The minimum of f near ~u=1~ is ~f(1)=-2~, since ~f'(1)=0~ and ~f''(1)=6~. At the other stationary input, ~u=-1~, f has a local maximum.",
  "Set ~2x+1=1~ to obtain ~x=0~. The transformed maximum is ~-2(-2)+3=7~, giving ~(0,7)~.","ordered");
ask("Reflect horizontally","Let ~f(u)=u^3-3u~ and ~g(x)=f(1-x)-2~. Which point is the local maximum of g?",
  turn,start(4,3,1),"~(2,0)~","Solve for the input where f has its local maximum.",
  "Since ~f'(-1)=0~ and ~f''(-1)=-6~, the original local maximum is ~(-1,2)~.",
  "The horizontal reflection preserves its type. From ~1-x=-1~ obtain ~x=2~ and the new height ~2-2=0~.",
  ["~(0,-4)~","~(2,0)~","~(-2,0)~","~(0,2)~"]);
ask("Retain the two derivative factors","Suppose ~f(u)=u^3-3u~ and ~g(x)=2f(-2x-1)+4~. Find the gradient of g at ~x=-1/2~.",
  turn,start(-1,4,2),12,"Evaluate the inner input and multiply by both scale factors.",
  "The derivative is ~g'(x)=2(-2)f'(-2x-1)~. At ~x=-1/2~ the input to f is 0.",
  "Since ~f'(0)=-3~, the required gradient is ~(-4)(-3)=12~.");
ask("Remove the outside factor","For ~f(u)=u^3-3u~ and ~g(x)=a f(2x+1)+3~, what happens when ~a=0~? Select every correct statement.",
  turn,start(1,2,0),"The graph is horizontal.|Every real input has zero gradient.|The only output is 3.",
  "Return to the function before dividing by a.",
  "Substitution gives ~g(x)=0\\times f(2x+1)+3=3~ for every real x.",
  "The graph is a horizontal line with derivative zero everywhere. Solving only ~f'(2x+1)=0~ would lose valid inputs.",
  ["The graph is horizontal.","There are exactly two stationary inputs.","Every real input has zero gradient.","The only output is 3."]);

section("Fit a curve to linked conditions",undefined,12,[21,22,24,27],
  "A stationary point ~(h,k)~ supplies two equations, ~f(h)=k~ and ~f'(h)=0~. Apply them separately. After recovering any unknown coefficients, check the original point and look for other stationary inputs. For a cubic, a vanishing second derivative at a stationary input calls for a sign check.",
  ["Use the slope first","Let ~f(x)=x^3+px+q~ have a stationary point at ~(3,4)~. The equation ~27+p=0~ gives ~p=-27~. The height equation ~27-81+q=4~ gives ~q=58~. Since ~f''(3)=18~, this point is a local minimum. The other stationary input is ~-3~."]);
ask("Fit two coefficients","The curve ~y=x^3+px+q~ has a stationary point at ~(1,5)~. Find p and then q.",
  fit,start(2,1,5),[-3,7],"Use the derivative equation to isolate p.",
  "The derivative is ~3x^2+p~, so ~3+p=0~ and ~p=-3~.",
  "Substitute the height to obtain ~1-3+q=5~, so ~q=7~.","ordered");
ask("Use a negative input","For ~y=x^3+px+q~, a stationary point is ~(-2,3)~. Find p and q, in that order.",
  fit,start(-4,4,3),[-12,-13],"Square the input in the derivative and cube it in the original function.",
  "With ~x=-2~, the gradient condition is ~12+p=0~, giving ~p=-12~.",
  "The height is ~-8+24+q=3~, so ~q=-13~. Substitution recovers the given point.","ordered");
ask("Find the hidden turn","The curve ~y=x^3+px+q~ has a stationary point at ~(2,-4)~. Find the coordinates of the other stationary point, x first.",
  fit,start(-4,2,-4),[-2,28],"After finding p use both roots of the derivative.",
  "The gradient condition gives ~p=-12~. From ~8-24+q=-4~ find ~q=12~.",
  "Solving ~3x^2-12=0~ also gives ~x=-2~. At this input ~y=-8+24+12=28~, so the other point is ~(-2,28)~.","ordered");
ask("Flat without turning","A curve ~y=x^3+px+q~ is stationary at ~(0,2)~. Which description is correct?",
  fit,start(0,5,2),"It rises on both sides of the stationary point.","Check signs if the second derivative test is inconclusive.",
  "The conditions give ~p=0~ and ~q=2~. The second derivative is ~6x~, zero at the stated input.",
  "The first derivative ~3x^2~ is positive on each side of 0. The curve rises on both sides and has no local extremum there.",
  ["It has a local minimum.","It has a local maximum.","It rises on both sides of the stationary point.","It falls on both sides of the stationary point."]);
ask("A tangent away from the turn","A curve ~y=x^3+px+q~ has a stationary point at ~(-1,4)~. Give the gradient and then the vertical intercept of its tangent at ~x=2~.",
  fit,start(4,3,4),[9,-14],"Recover the coefficients. Evaluate both the function and derivative at the new input.",
  "From ~3+p=0~ and ~-1-p+q=4~ obtain ~p=-3~ and ~q=2~.",
  "At 2 the height is ~8-6+2=4~ and the slope is ~12-3=9~. Thus ~y-4=9(x-2)~, giving ~y=9x-14~.","ordered");
ask("Separate the stationary heights","For ~y=x^3+px+q~, the two stationary inputs are ~-2~ and 2. Find the positive difference between the stationary heights.",
  fit,start(4,2,1),32,"The constant term raises both heights by the same amount.",
  "The derivative vanishes at 2, so ~12+p=0~ and ~p=-12~.",
  "The two heights are ~16+q~ and ~-16+q~. Their difference is 32 for every q.");
ask("Check two claims together","Which points can occur together as stationary points of one curve ~y=x^3+px+q~?",
  fit,start(2,1,-1),"~(-1,3)~ and ~(1,-1)~","The inputs must be opposite. Also check the difference between the heights.",
  "For stationary inputs ~-1~ and 1, ~p=-3~. The heights must then be ~q+2~ and ~q-2~ in that order.",
  "The pair with heights 3 and ~-1~ works with ~q=1~. The other heights have the wrong difference or order, or their inputs are not opposite.",
  ["~(-1,3)~ and ~(1,1)~","~(-1,3)~ and ~(1,-1)~","~(-1,-1)~ and ~(1,3)~","~(1,3)~ and ~(2,-1)~"]);

section("Exit check",undefined,6,[28,29,30],
  "Choose the correct objective, justify the winning candidate and put the result back into the original conditions. In a transformed curve, recover both the input and the output.",
  ["A check at the boundary","The cost ~C=x+9/x~ has ~C'=1-9/x^2~. On ~4\\le x\\le6~, the derivative stays positive. The minimum is therefore ~C(4)=25/4~, even though the positive stationary point is at 3."]);
ask("An extra depth","A wall forms the back of two bays. A front and three equal depths use all 24 m of fencing. Give the depth in metres and the greatest total area in m², in that order.",
  panel,start(6,2,2),[4,48],"The total area is depth times the entire front.",
  "With depth x, ~A=x(24-3x)~ for ~0<x<8~. Its derivative ~24-6x~ changes from positive to negative at 4.",
  "The depth is 4 m and the front is ~24-3(4)=12~ m. The largest area is ~4(12)=48~ m².","ordered");
ask("Reflect a maximum","For ~f(u)=u^3-3u~, the curve ~g(x)=-f(x-2)+1~ has a local minimum. Give its coordinates, x first.",
  turn,start(2,5,-1),[1,-1],"A reflection in the horizontal axis exchanges the two types of turn.",
  "Since ~f'(-1)=0~ and ~f''(-1)<0~, the local maximum of f is ~(-1,2)~. The negative outside factor makes it a local minimum of g.",
  "Solve ~x-2=-1~ for ~x=1~. The height is ~-2+1=-1~, so the point is ~(1,-1)~.","ordered");
ask("Obtain a second height","A curve ~y=x^3+px+q~ has a local minimum at ~(2,3)~. Find p, q and the local maximum value, in that order.",
  fit,start(4,2,3),[-12,19,35],"Find the coefficients before evaluating the other stationary height.",
  "The minimum gives ~12+p=0~ and ~8+2p+q=3~, so ~p=-12~ and ~q=19~.",
  "The other root of ~3x^2-12=0~ is ~-2~. Here ~y''=-12<0~ and ~y=-8+24+19=35~, the local maximum.","ordered");

export const p1OptimisationDeck=assemble(advancedLessons.find(l=>l.id==="p1Optimisation")!,groups,cards,{model:panel,seed:start(4,1,2)},{
  hook:"You have 24 metres of fence and a long wall. What depth gives the most space, and what changes when you need a divider?",
  objective:"Build and optimise a function on its feasible domain, track transformed turns and recover a curve from linked conditions.",
  success:"I can prove that my choice is feasible, distinguish an upper bound from a maximum and check the original point and slope.",
  codes:"9709 P1 · 1.7 Differentiation · Optimisation and linked conditions",
  homework:"A wall and 36 m of fence enclose one rectangle. Find the best depth and greatest area. Find the minimum of ~3x+75/x~ for positive x. A curve ~y=x^3+px+q~ is stationary at ~(-2,5)~. Find both coefficients and the other stationary point.",
  examples,notes:[
    ["Constraint","Eliminate one variable and state the full set of allowed inputs."],
    ["Candidates","Check the derivative, allowed endpoints and limiting values."],
    ["Proof","A change of slope from positive to negative gives a local maximum. Justify the global comparison as well."],
    ["Transformation","If ~g(x)=a f(bx+c)+d~, then ~g'(x)=ab f'(bx+c)~."],
    ["Two conditions","A stationary point ~(h,k)~ requires ~f(h)=k~ and ~f'(h)=0~."]
  ]
});
