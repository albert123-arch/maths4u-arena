import {advancedLessons} from "./public-advanced-lessons";
import type {P1CurveRecoveryModel} from "./public-p1-curve-recovery-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1CurveRecoveryModel>();
const point="p1PointFit",branch="p1BranchFit",move="p1LevelTransfer",touch="p1TouchCondition",fit="p1GradientParameter";
const start=(...v:number[])=>[...v,0];


section("Fit a point after integrating",undefined,9,[1,2,4],
  "If the gradient is ~f'(x)~, first find a function F with this derivative. The curve has equation ~y=F(x)+C~. A point ~(h,k)~ on the curve selects ~C=k-F(h)~. A slope condition alone cannot choose a vertical shift.",
  ["One point selects a curve","A curve with gradient ~4x-1~ passes through ~(2,9)~. Integrate to obtain ~y=2x^2-x+C~. Substitution gives ~9=8-2+C~, so ~C=3~. The curve ~y=2x^2-x+3~ has height 9 at 2 and derivative ~4x-1~."]);
ask("Find the vertical shift","A curve with ~dy/dx=2x+3~ passes through ~(1,7)~. Write it as ~y=x^2+3x+C~. Find C.",
  point,start(0,1,7),3,"Evaluate the antiderivative without its constant at the given input.",
  "The height of the unshifted curve at 1 is ~1^2+3(1)=4~.",
  "The curve needs a vertical shift of ~7-4=3~. Differentiating ~x^2+3x+3~ recovers ~2x+3~.");
ask("Fit a negative input","The gradient is ~3x^2-4~ and the point ~(-1,-2)~ lies on the curve. Give C in ~y=x^3-4x+C~ and then the slope at the given point.",
  point,start(0,2,-2),[-5,-1],"The point gives a height. Use the gradient function for the slope.",
  "At ~x=-1~, ~-2=(-1)^3-4(-1)+C=3+C~, so ~C=-5~.",
  "The gradient there is ~3(-1)^2-4=-1~.","ordered");
ask("Choose a complete equation","Which curve has derivative ~4-2x~ and passes through ~(2,1)~?",
  point,start(0,3,1),"~y=4x-x^2-3~","Use the derivative to choose the variable terms and the point to fix the remaining term.",
  "An antiderivative is ~4x-x^2~, which has value 4 at 2.",
  "Adding ~1-4=-3~ fixes the height. The derivative of ~4x-x^2-3~ is ~4-2x~.",
  ["~y=4x-x^2+1~","~y=4x-x^2-3~","~y=4-2x+1~","~y=2x^2-2x-3~"]);
ask("Which information fixes C?","The gradient is known on the whole real line. Select every extra condition that by itself determines the constant of integration. Assume each condition is consistent.",
  point,start(2,4,4),"The curve passes through (1, 4).|The vertical intercept is 6.|The tangent at x = 1 passes through (3, 5).",
  "A known slope at a known input also fixes the direction of the tangent.",
  "A point or a vertical intercept specifies one height. A tangent at 1 has known slope m, so passing through ~(3,5)~ gives the height ~5-2m~ at 1.",
  "A stationary input alone supplies only a gradient. Translating vertically preserves it.",
  ["The curve passes through (1, 4).","The vertical intercept is 6.","There is a stationary point at x = 1.","The tangent at x = 1 passes through (3, 5)."]);
ask("Correct a mistaken substitution","A student claims that ~y=x^2-2x+3~ fits the gradient ~2x-2~ and point ~(-2,3)~. Find the signed vertical shift needed to correct the proposed curve.",
  point,start(3,5,3),-8,"Check the height of the proposed curve, including its existing constant.",
  "The derivative is correct, but the proposed height at ~-2~ is ~4+4+3=11~.",
  "Shift by ~3-11=-8~. The corrected curve is ~y=x^2-2x-5~.");

section("Keep the interval with the curve",undefined,11,[6,7,9],
  "Integrate a power of a linear expression using its inner slope. Keep the original interval, even when the new expression has a value at an excluded input. If the gradient is given on two disconnected intervals, conditions on one interval alone do not fix the constant on the other.",
  ["Check a radical at the boundary","On ~x>1~, a curve has gradient ~3/\\sqrt{2x-2}~ and passes through ~(3,8)~. Its equation is ~y=3\\sqrt{2x-2}+C~. The point gives ~8=6+C~, so ~C=2~. At ~x=1~ the formula has a finite limit but the gradient is undefined. Retain ~x>1~."]);
ask("Recover a square root","On ~x>-1/2~, ~dy/dx=1/\\sqrt{2x+1}~ and ~y(0)=4~. Give C in ~y=\\sqrt{2x+1}+C~ and then ~y(4)~.",
  branch,start(8,1,4),[3,6],"Differentiate the proposed square root to verify the inner factor.",
  "The derivative is ~2/(2\\sqrt{2x+1})~. Substitution gives ~4=1+C~, so ~C=3~.",
  "At 4 the height is ~\\sqrt9+3=6~.","ordered");
ask("Hold to the positive branch","For ~x>0~, the gradient is ~2/x^2~ and the curve passes through ~(1,3)~. Give C in ~y=-2/x+C~ and then ~y(2)~.",
  branch,start(4,2,3),[5,4],"The negative sign comes from raising the index to minus one.",
  "An antiderivative of ~2x^{-2}~ is ~-2/x~. At the given point, ~3=-2+C~, hence ~C=5~.",
  "The height at 2 is ~-2/2+5=4~.","ordered");
ask("Separate the two branches","A function has ~f'(x)=2/x^2~ for every ~x\\ne0~ and ~f(1)=3~. What is known about ~f(-1)~?",
  branch,start(-2,2,3),"It needs another condition on the negative branch.","Integrate separately on the two intervals.",
  "On ~x>0~, ~f(x)=-2/x+5~. On ~x<0~, the same gradient gives ~f(x)=-2/x+B~ for a potentially different constant B.",
  "The given height fixes only the positive branch. The value ~f(-1)=2+B~ is undetermined.",
  ["It must equal 7.","It must equal 3.","It must equal −3.","It needs another condition on the negative branch."]);
ask("Recover a falling inner expression","On ~x<5/2~, ~dy/dx=1/\\sqrt{5-2x}~ and ~y(2)=1~. Write ~y=A\\sqrt{5-2x}+C~. Give A and then C.",
  branch,start(4,4,1),[-1,2],"Include the negative derivative of the expression inside the root.",
  "Differentiating gives ~-A/\\sqrt{5-2x}~, so ~A=-1~.",
  "At 2, ~1=-\\sqrt1+C~. This gives ~C=2~, on the original interval.","ordered");
ask("A rational constant","For ~x>-1/3~, ~y'=3\\sqrt{3x+1}~ and ~y(1)=6~. Find C in ~y=\\frac23(3x+1)^{3/2}+C~.",
  branch,start(2,3,6),"2/3","Evaluate the three-halves power exactly.",
  "The variable term differentiates to ~3\\sqrt{3x+1}~. At 1 it gives ~\\frac23\\cdot4^{3/2}=16/3~.",
  "The missing constant is ~6-16/3=2/3~.");

section("Transfer a height and check the data",undefined,10,[11,12,14,15],
  "For a continuous gradient on the interval, the change from a to b is ~f(b)-f(a)=\\int_a^b f'(x)\\,dx~. Add this signed change to the starting value. Two stated points can belong to the same curve only if their height difference agrees with the integral.",
  ["Move to the left","Suppose ~f'(x)=2x+1~ and ~f(3)=5~. The change back to 1 is ~[x^2+x]_3^1=2-12=-10~. The new height is ~5-10=-5~. A check gives ~f(x)=x^2+x-7~."]);
ask("Separate change and height","A function satisfies ~f'(x)=2x+3~ and ~f(1)=2~. Find ~f(3)-f(1)~ and then ~f(3)~.",
  move,start(6,1,2),[14,16],"Compute the change first, then add the known height.",
  "The change is ~[x^2+3x]_1^3=18-4=14~.",
  "The new height is ~f(3)=2+14=16~.","ordered");
ask("Move past the origin","Let ~f'(x)=3x^2-4~ and ~f(-1)=5~. Find ~f(2)~.",
  move,start(4,2,5),2,"Use the cubic antiderivative at the two endpoints.",
  "The integral from ~-1~ to 2 equals ~[x^3-4x]_{-1}^2=0-3=-3~.",
  "Hence ~f(2)=5-3=2~.");
ask("A second point must fit","For ~f'(x)=4-2x~ with ~f(2)=7~, which of the following points also lie on the graph? Select all that apply.",
  move,start(0,3,7),"~(0,3)~|~(3,6)~|~(4,3)~","Find C once, then test the proposed heights.",
  "The function is ~4x-x^2+C~. From ~f(2)=7~ we get ~C=3~.",
  "At 0, 1, 3 and 4 the heights are 3, 6, 6 and 3 respectively.",
  ["~(0,3)~","~(1,5)~","~(3,6)~","~(4,3)~"]);
ask("Check a claim about two points","A curve with ~y'=3x^2-6x~ passes through ~(1,2)~. A second label says ~(3,7)~. What signed correction must be added to the second height?",
  move,start(6,4,2),-3,"Compare the predicted height at 3 with the label.",
  "The change is ~[x^3-3x^2]_1^3=0-(-2)=2~.",
  "The correct second height is ~2+2=4~. Add ~4-7=-3~ to the label.");
ask("Same height somewhere else","The derivative is ~2x-2~ and ~f(-2)=1~. Find the other real input where the height is 1.",
  move,start(8,5,1),4,"A zero change means equal antiderivative values.",
  "We need ~x^2-2x=(-2)^2-2(-2)=8~, so ~x^2-2x-8=0~.",
  "Factor as ~(x+2)(x-4)=0~. The known input is ~-2~, leaving 4.");

section("Recover the point from a line",undefined,12,[16,17,19,20],
  "The tangent and normal pass through the point of contact. Use the line to find that point's height before substituting into the curve. For nonzero tangent gradient m, the normal gradient is ~-1/m~. A horizontal tangent gives a vertical normal, whose equation alone does not tell you the height.",
  ["From tangent to curve","The tangent at ~x=2~ is ~y=5x-3~ and the curve has gradient ~2x+1~. Its contact height is ~5(2)-3=7~ and its gradient there is 5. From ~y=x^2+x+C~ obtain ~7=6+C~, so ~y=x^2+x+1~."]);
ask("Use the tangent intercept","The tangent at ~x=1~ to a curve with ~y'=2x+3~ is ~y=5x-2~. Find the contact height and then C in ~y=x^2+3x+C~.",
  touch,start(2,1,-2),[3,-1],"The intercept of the tangent is not generally the intercept of the curve.",
  "The gradient at 1 is 5, matching the line. The height there is ~5-2=3~.",
  "Using ~3=1+3+C~ gives ~C=-1~.","ordered");
ask("Read the normal instead","A curve with ~y'=3x^2-4~ has normal ~y=x+3~ at ~x=-1~. Find C in ~y=x^3-4x+C~.",
  touch,start(-2,2,1),-1,"The contact point lies on the normal. The tangent has slope minus one there.",
  "At ~x=-1~ the normal gives ~y=2~. Its slope 1 is perpendicular to the curve gradient ~3-4=-1~.",
  "Substitute to get ~2=-1+4+C~. Thus ~C=-1~.");
ask("A vertical normal","For the family ~y=4x-x^2+C~, the normal at ~x=2~ is the line ~x=2~. What can you deduce about C?",
  touch,start(4,3,2),"Every real C gives this normal.","Find the tangent slope at 2.",
  "At 2 the derivative ~4-2x~ vanishes whatever C is, so the tangent is horizontal.",
  "The vertical normal has equation ~x=2~ for every possible contact height. Another height condition is needed.",
  ["C must be zero.","C must equal 2.","Every real C gives this normal.","The normal cannot exist."]);
ask("A normal through a different point","A curve with ~dy/dx=3x^2-6x~ has a normal at ~x=1~ passing through ~(4,1)~. Give the normal gradient, the contact height and then C in ~y=x^3-3x^2+C~.",
  touch,start(2,4,3),["1/3",0,2],"Use the negative reciprocal for the normal. Travel along the normal from 4 back to 1.",
  "The tangent slope is ~-3~, so the normal slope is ~1/3~. At ~x=1~, the normal gives ~y=1+(1-4)/3=0~.",
  "The contact point is ~(1,0)~. Substitution gives ~0=1-3+C~, so ~C=2~.","ordered");
ask("Match direction and position","A curve has gradient ~2x-2~ and its tangent at ~x=-2~ passes through ~(0,-4)~. Which equation fits both facts?",
  touch,start(-4,5,-4),"~y=x^2-2x~","Find the tangent at the contact input before choosing a curve.",
  "The tangent slope is ~-6~, so the tangent is ~y=-6x-4~. Its height at ~-2~ is 8.",
  "At ~-2~, the family ~x^2-2x+C~ gives ~8+C~. Thus ~C=0~.",
  ["~y=x^2-2x-4~","~y=x^2-2x~","~y=x^2-2x+8~","~y=-6x-4~"]);

section("Find a gradient parameter as well as C",undefined,12,[21,22,24,27],
  "When the derivative contains an unknown parameter, use a direction or stationary condition to find it. Then integrate and use a height to fit the curve. The checks are separate. Differentiate the finished equation and substitute the original coordinates.",
  ["Two different pieces of information","Let ~y'=3x^2+a~. At ~(2,5)~ the gradient is 9. The slope condition gives ~12+a=9~, so ~a=-3~. Integrating gives ~y=x^3-3x+C~. Use ~5=8-6+C~ to find ~C=3~. Both the height and the slope now agree."]);
ask("Use a specified tangent slope","A curve has ~y'=3x^2+a~ and passes through ~(1,4)~ with gradient 5. Give a and then C in ~y=x^3+ax+C~.",
  fit,start(2,1,5),[2,1],"Determine a from the slope before using the height.",
  "The gradient condition gives ~3+a=5~, hence ~a=2~.",
  "At the given point ~4=1+2+C~, so ~C=1~.","ordered");
ask("A stationary point fixes both","The curve with gradient ~3x^2+a~ has a stationary point at ~(-1,2)~. Find a and then its vertical intercept.",
  fit,start(-2,2,0),[-3,0],"The word stationary supplies a gradient of zero.",
  "From ~3+a=0~, ~a=-3~. Integration gives ~y=x^3-3x+C~.",
  "At ~-1~, ~2=-1+3+C~, so ~C=0~. This is the vertical intercept.","ordered");
ask("Read the slope from a normal","At ~(2,-3)~ a curve has a normal of gradient ~-1/3~. If ~y'=3x^2+a~, find a and then C in ~y=x^3+ax+C~.",
  fit,start(4,3,3),[-9,7],"Convert the normal slope to the tangent slope.",
  "The tangent slope is 3. Thus ~12+a=3~, which gives ~a=-9~.",
  "Substitution gives ~-3=8-18+C~, so ~C=7~.","ordered");
ask("A tangent at the vertical axis","At ~x=0~, the tangent is ~y=-4x+5~. The curve has derivative ~3x^2+a~. Find a, the constant of integration and the height at ~x=2~, in that order.",
  fit,start(4,4,-4),[-4,5,5],"At zero, the tangent gives both the slope and the vertical intercept directly.",
  "The slope at zero is a, so ~a=-4~. The height there is 5, giving ~C=5~.",
  "The curve is ~y=x^3-4x+5~. At 2 its height is ~8-8+5=5~.","ordered");
ask("Find a new tangent","A curve with gradient ~3x^2+a~ passes through ~(-2,1)~ with gradient 3. Give the gradient and vertical intercept of the tangent at ~x=1~, in that order.",
  fit,start(2,5,3),[-6,-11],"Recover the curve using the first point. Evaluate the height and gradient at the new input.",
  "Since ~12+a=3~, ~a=-9~. From ~1=-8+18+C~ we get ~C=-9~.",
  "At 1, ~y=1-9-9=-17~ and ~y'=-6~. The tangent is ~y+17=-6(x-1)~, or ~y=-6x-11~.","ordered");
ask("A point and a parallel line","The curve has derivative ~3x^2+a~ and goes through ~(1,4)~. Its tangent there is parallel to ~y=2x-6~. Find the value of y at ~x=-1~.",
  fit,start(-2,1,2),4,"Parallel lines give a slope condition. Only the curve point gives its height.",
  "The slope is 2, so ~3+a=2~ gives ~a=-1~. Substituting the point into ~y=x^3-x+C~ gives ~C=4~.",
  "At ~-1~, the variable terms cancel and ~y=-1+1+4=4~.");
ask("Check a recovered curve","Suppose ~y'=3x^2+a~ and the point ~(-1,2)~ has tangent slope 6. Select every true statement.",
  fit,start(-2,2,6),"~a=3~|~C=6~ in ~y=x^3+ax+C~.|The curve is increasing everywhere.",
  "Find the two coefficients, then inspect the derivative on the whole line.",
  "The slope gives ~3+a=6~, hence ~a=3~. The point gives ~2=-1-3+C~, hence ~C=6~.",
  "The derivative ~3x^2+3~ is always positive. There are no stationary points.",
  ["~a=3~","~C=6~ in ~y=x^3+ax+C~.","The curve is increasing everywhere.","The curve has two stationary points."]);

section("Exit check",undefined,6,[28,29,30],
  "Identify what is a height, what is a gradient and which inputs are allowed. Check every condition against the final equation.",
  ["Check an interval and a height","On ~x>0~, let ~f'(x)=4/x^2~ and ~f(2)=1~. The family is ~-4/x+C~. From ~1=-2+C~ get ~C=3~. At 4 the height is 2, and differentiation recovers ~4/x^2~ on the given interval."]);
ask("Stay below the gap","For ~x<1~, ~f'(x)=1/(1-x)^2~ and ~f(0)=3~. Find ~f(-1)~.",
  branch,start(-2,5,3),"5/2","Differentiate the reciprocal to check the sign.",
  "A valid family is ~1/(1-x)+C~. At zero ~3=1+C~, so ~C=2~.",
  "The input ~-1~ is permitted, and ~f(-1)=1/2+2=5/2~.");
ask("Use a horizontal tangent","A curve with gradient ~4-2x~ touches the line ~y=-3~ at ~x=2~. Find its vertical intercept.",
  touch,start(4,3,-3),-7,"The line gives the contact height, which is different from the required intercept.",
  "The derivative at 2 is zero as required. Integrate to obtain ~y=4x-x^2+C~.",
  "At 2, ~-3=8-4+C~, so ~C=-7~. This is the height at zero.");
ask("Find two constants and another value","A curve with ~dy/dx=3x^2+a~ has a normal of slope ~1/2~ at ~(2,-3)~. Give a, C in ~y=x^3+ax+C~ and the height at ~-1~, in that order.",
  fit,start(-2,3,-2),[-14,17,30],"A positive normal slope corresponds to a negative tangent slope.",
  "The tangent slope is ~-2~, so ~12+a=-2~ gives ~a=-14~. From ~-3=8-28+C~ obtain ~C=17~.",
  "At ~x=-1~, the height is ~-1+14+17=30~.","ordered");

export const p1CurveRecoveryDeck=assemble(advancedLessons.find(l=>l.id==="p1CurveRecovery")!,groups,cards,{model:point,seed:start(0,1,7)},{
  hook:"A camera records how steep a path is everywhere. What single measurement would fix the height of the whole path?",
  objective:"Recover a curve from a derivative and a point, line or stationary condition, keeping the stated domain.",
  success:"I can separate a slope condition from a height condition and verify both against the recovered curve.",
  codes:"9709 P1 · 1.8 Integration · Recovering curves",
  homework:"Recover the curve with gradient ~6x^2-2~ through ~(-1,7)~. On ~x>0~, solve ~y'=3/\\sqrt x~, ~y(4)=8~. A curve with gradient ~3x^2+a~ has normal slope ~-1/4~ at ~(1,0)~. Find a and the curve equation.",
  examples,notes:[
    ["Start","Integrate every term and include C."],
    ["Height","If ~y=F(x)+C~ contains ~(h,k)~, then ~C=k-F(h)~."],
    ["Interval","One height determines the shift on the connected interval containing that point."],
    ["Lines","Recover a contact point from the tangent or normal before fitting C."],
    ["Check","Check the derivative and the point separately. Keep the original domain."]
  ]
});
