import {advancedLessons} from "./public-advanced-lessons";
import type {FP1RationalSquaredModel} from "./public-fp1-rational-squared-curves-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1RationalSquaredModel>();
const a="fp1RatSquareSlice",b="fp1RatSquareRegion",c="fp1RatSquarePole",d="fp1RatSquareTail",e="fp1RatSquareHoles";
const start=(...v:number[])=>[...v,0];

section("Take both signs",undefined,10,[1,2,4],
  "Use a vertical probe to distinguish ~y^2=f(x)~ from ~y=\\sqrt{f(x)}~.",
  ["A sideways parabola","For ~y^2=2x+6~, no point exists to the left of ~x=-3~. At ~x=-3~ there is one point, ~(-3,0)~. At ~x=5~ the equation gives ~y^2=16~, so mark both ~(5,4)~ and ~(5,-4)~. The whole curve is symmetric about the x-axis."]);
ask("Two heights at one input","For ~y^2=x+2~, give the heights at ~x=2~ in increasing order.",
  a,start(2,0),[-2,2],"Substitute before taking roots.",
  "The right side is four.",
  "Both ~-2~ and 2 square to four.","ordered");
ask("When the signs coincide","How many distinct points on ~y^2=x+2~ have input ~-2~?",
  a,start(-2,0),1,"The radicand is zero.",
  "The only possible ordinate is zero.",
  "The two signs name the same point ~(-2,0)~.");
ask("Outside the real curve","Count the real points on ~y^2=x+2~ at ~x=-3~.",
  a,start(-3,0),0,"Check the sign on the right.",
  "The proposed square is ~-1~.",
  "Every real square is non-negative, so there is no such point.");
ask("Select the principal root","At ~x=2~, which height on ~y^2=x+2~ is lost if the equation is replaced by ~y=\\sqrt{x+2}~?",
  a,start(2,1),-2,"The square root symbol chooses a sign.",
  "The squared relation yields ~y=\\pm2~.",
  "The root function retains 2 and loses ~-2~.");
ask("Choose the mirror","Which transformation always leaves the relation ~y^2=f(x)~ unchanged?",
  a,start(0,0),"Reflect in the x-axis","Ask which coordinate can change sign without changing its square.",
  "Replacing y by ~-y~ gives the same left side.",
  "This reflection leaves x fixed and exchanges the two heights.",["Reflect in the y-axis","Reflect in the x-axis","Swap the coordinates","Translate up by one"]);

section("Shade before sketching",undefined,10,[6,7,9,10],
  "Solve the sign condition and include each permitted zero exactly once.",
  ["A bounded curve","With ~y^2=9-(x-1)^2~, real points require ~\\lvert x-1\\rvert\\le3~. The two branches meet at ~(-2,0)~ and ~(4,0)~. The largest and smallest heights occur at ~x=1~ and are 3 and ~-3~. In equal units this is a circle of radius 3."]);
ask("Inside the interval","Give the lower and upper bounds of the real input interval for ~y^2=4-x^2~.",
  b,start(0,0),[-2,2],"Require the right side to be non-negative.",
  "The inequality is ~x^2\\le4~.",
  "It gives the closed interval from ~-2~ to 2.","ordered");
ask("Outside the interval","Which inputs occur on ~y^2=x^2-4~?",
  b,start(3,1),"~x\\le-2~ or ~x\\ge2~","Move four to the other side of the inequality.",
  "Real points require ~x^2\\ge4~.",
  "This is equivalent to ~\\lvert x\\rvert\\ge2~, including both boundaries.",["~-2\\le x\\le2~","~x>2~","~x\\le-2~ or ~x\\ge2~","Every real input"]);
ask("Check the endpoint count","How many x-intercepts does ~y^2=(x-3)(x+1)~ have?",
  b,start(2,1),2,"Set the height equal to zero.",
  "The product vanishes at ~x=3~ and ~x=-1~.",
  "Each root supplies a single point on the axis.");
ask("Count integer columns","On ~y^2=4-x^2~, how many distinct real points have integer x-coordinate? The height need not be an integer.",
  b,start(-1,0),8,"Count the endpoints separately.",
  "The two outer columns at ~\\pm2~ each supply one point.",
  "The columns at ~-1,0,1~ each supply two, giving ~2+3(2)=8~.");
ask("An isolated point","How many real points satisfy ~y^2=-(x-3)^2~?",
  b,start(0,0),1,"Compare a non-negative square with a non-positive expression.",
  "Both sides must be zero.",
  "This forces ~x=3~ and ~y=0~, giving just one isolated point.");

section("Approach a vertical line",undefined,11,[11,12,14,15],
  "Distinguish a zero, a forbidden input and a one-sided vertical asymptote.",
  ["Only one side remains","For ~y^2=(x-1)/(x+3)~, the quotient is non-negative when ~x<-3~ or ~x\\ge1~. The pole at ~-3~ is approached from the left, where the upper branch rises and the lower falls without bound. The branches meet at ~(1,0)~."]);
ask("Test the quotient","For ~y^2=(x+2)/(x-1)~, give the two heights at ~x=2~ in increasing order.",
  c,start(2,0),[-2,2],"Evaluate the denominator as well as the numerator.",
  "The quotient is ~4/1=4~.",
  "The two heights are ~-2~ and 2.","ordered");
ask("Reject a strip","How many points of ~y^2=(x+2)/(x-1)~ lie on the y-axis?",
  c,start(0,0),0,"Substitute zero for x.",
  "The quotient equals ~-2~.",
  "It cannot equal a real square.");
ask("Approach the forbidden input","From which side can real points of ~y^2=(x+2)/(x-1)~ approach ~x=1~?",
  c,start(1,0),"Right only","The numerator is positive near one.",
  "The sign near one is therefore the sign of ~x-1~.",
  "Only on the right is the quotient positive and unbounded.",["Both sides","Left only","Right only","Neither side"]);
ask("Reverse the sign","For ~y^2=-(x+2)/(x-1)~, give the included endpoint of the real input interval.",
  c,start(-2,1),-2,"One boundary makes the numerator zero.",
  "The quotient is non-negative for ~-2\\le x<1~.",
  "The zero at ~-2~ is included. The pole at one is excluded.");
ask("Count the surviving poles","How many vertical asymptotes has ~y^2=1/(4-x^2)~?",
  c,start(-1,1),2,"Look for the interval where the denominator is positive.",
  "The input interval is ~-2<x<2~.",
  "The fraction tends to positive infinity from inside at each end, giving two vertical lines.");

section("Determine limiting heights",undefined,10,[16,17,19],
  "Relate the limits of f to the heights and gradients of both branches.",
  ["Two horizontal lines","For ~y^2=(9x^2+1)/(x^2+4)~, the quotient is positive and tends to 9 on both tails. The graph has asymptotes ~y=3~ and ~y=-3~. At zero the two ordinates are ~\\pm1/2~. Never use the limiting square as the limiting height."]);
ask("Two distinct levels","Give the horizontal asymptote heights of ~y^2=4x^2/(x^2+1)~ in increasing order.",
  d,start(4,0),[-2,2],"Divide top and bottom by ~x^2~.",
  "The quotient approaches four at both ends.",
  "Its positive and negative square roots give the lines ~y=\\pm2~.","ordered");
ask("Two branches, one line","How many distinct horizontal asymptotes has ~y^2=4/(x^2+1)~?",
  d,start(4,1),1,"Find the limit of the squared height.",
  "The quotient approaches zero from above.",
  "Both branches approach the same line ~y=0~.");
ask("Greatest vertical separation","Find the greatest vertical distance between the branches of ~y^2=4/(x^2+1)~ at a common input.",
  d,start(0,1),4,"Maximise the positive root and use symmetry.",
  "The largest positive height is 2 at ~x=0~.",
  "The distance from ~-2~ to 2 is four.");
ask("Differentiate both sides","If ~y^2=f(x)~, ~f(1)=4~ and ~f'(1)=6~, find the gradient on the lower branch at ~x=1~.",
  d,start(1,0),"-3/2","Use ~2yy'=f'(x)~ with the correct sign of y.",
  "The lower ordinate is ~-2~.",
  "This gives ~y'=6/(-4)=-3/2~.");
ask("A horizontal tangent pair","For ~y^2=4/(x^2+1)~, how many points have a horizontal tangent?",
  d,start(0,0),2,"The heights never vanish at finite x.",
  "The derivative of the right side is ~-8x/(x^2+1)^2~, zero only at zero.",
  "Both points ~(0,\\pm2)~ have gradient zero.");

section("Treat gaps and exceptional points",undefined,12,[21,22,24,26],
  "Check exclusions before taking roots and use the original equation wherever division by y fails.",
  ["Missing points on two branches","For ~y^2=(x^2-9)/(x-3)~, first exclude 3. Elsewhere ~y^2=x+3~ so the domain is ~x\\ge-3~, except 3. The gap removes both ~(3,\\sqrt6)~ and ~(3,-\\sqrt6)~. The left endpoint ~(-3,0)~ is present."]);
ask("Count the open circles","For ~y^2=(x^2-4)/(x-2)~, how many points of the simplified relation ~y^2=x+2~ are missing?",
  e,start(2,0),2,"Check what the simplified formula would allow at two.",
  "At ~x=2~ it gives ~y^2=4~.",
  "The original divisor excludes both points at heights ~\\pm2~.");
ask("Keep the true intercept","For ~y^2=(x^2-4)/(x-2)~, find the input at the only x-intercept.",
  e,start(-2,0),-2,"Test both numerator roots in the denominator.",
  "The roots are ~\\pm2~, but 2 makes the denominator vanish.",
  "At ~-2~ the quotient is zero and the point is allowed.");
ask("Extend the curve","After filling both gaps to obtain ~y^2=x+2~, find the gradient at ~(2,-2)~.",
  e,start(2,1),"-1/4","Differentiate before substituting.",
  "The equation gives ~2yy'=1~.",
  "Using ~y=-2~ gives ~y'=-1/4~.");
ask("Inspect the join","What tangent has ~y^2=x+2~ at ~(-2,0)~?",
  e,start(-2,1),"~x=-2~","Write x as a function of y.",
  "The rule ~x=y^2-2~ gives ~\\mathrm dx/\\mathrm dy=2y=0~ at zero.",
  "The tangent is vertical, so its equation is ~x=-2~.",["~x=-2~","~y=0~","~y=x+2~","No tangent"]);
ask("A hole at zero height","How many points does cancelling the denominator add if ~y^2=(x-4)^2/(x-4)~ is replaced by ~y^2=x-4~?",
  e,start(0,0),1,"At the missing input, the limiting square is zero.",
  "The reduced equation at four becomes ~y^2=0~.",
  "Only ~(4,0)~ is added.");
ask("Distinguish a crossing","For ~y^2=(x-1)^2~, give the gradients of the two lines through ~(1,0)~ in increasing order.",
  b,start(0,1),[-1,1],"Factor a difference of squares.",
  "The relation is the union of ~y=x-1~ and ~y=1-x~.",
  "Their gradients are 1 and ~-1~. Dividing by y at the intersection would lose this information.","ordered");
ask("Count a horizontal slice","How many points on ~y^2=4/(x^2+1)~ have ~y=-1~?",
  d,start(3,1),2,"Fix the height before solving for x.",
  "Substitution gives ~x^2+1=4~.",
  "The two inputs ~\\pm\\sqrt3~ each give one point at the specified height.");

section("Exit check",undefined,7,[28,29,30],
  "Combine a sign chart, a vertical slice and a limiting argument.",
  ["No tails to transform","For ~y^2=(4-x^2)/(x^2+1)~, the denominator is positive, so the real domain is ~[-2,2]~. At zero the heights are ~\\pm2~. The negative limit of the quotient at infinity cannot produce a horizontal asymptote because no real tail exists."]);
ask("Exit · include a zero","For ~y^2=(x-4)/(x+2)~, give the smallest non-negative input that gives a real point.",
  c,start(1,0),4,"For non-negative x the denominator is positive.",
  "The numerator must be non-negative, so ~x\\ge4~.",
  "At four the height is zero, so the bound is attained.");
ask("Exit · two signs","For ~y^2=(16x^2+9)/(x^2+1)~, give the two heights at zero from lower to upper.",
  d,start(0,1),[-3,3],"Evaluate the square before taking roots.",
  "At zero the quotient is nine.",
  "This gives ~-3~ and 3.","ordered");
ask("Exit · lower tail","Find the limiting height of the lower branch of ~y^2=(16x^2+9)/(x^2+1)~ as ~x\\to+\\infty~.",
  d,start(5,0),-4,"Use the ratio of leading coefficients.",
  "The square tends to 16.",
  "The lower branch has the negative root, so its height tends to ~-4~.");

export const fp1RationalSquaredDeck=assemble(advancedLessons.find(l=>l.id==="fp1RationalSquared")!,groups,cards,{model:a,seed:start(2,0)},{
  hook:"If the original height is positive, zero or negative, how many real points should you mark above or below that input?",
  objective:"Draw both real branches of ~y^2=f(x)~, respecting signs, missing inputs, symmetry and limiting behaviour.",
  success:"I can justify each real interval, decide how branches meet and find the asymptotes that survive.",
  codes:"9231 Further Pure Mathematics 1 · 1.2 Rational functions and graphs · Squared relations",
  homework:"For ~y^2=(4x-8)/(x+1)~, find the real domain and sketch both branches. Give all asymptotes with their directions of approach. Calculate the gradient on the lower branch at ~x=3~.",
  examples,notes:[
    ["Domain","Require ~f(x)\\ge0~ and keep all original exclusions."],
    ["Points","A positive square gives two heights. A zero gives just one."],
    ["Symmetry","Reflect the upper branch across the x-axis."],
    ["Limits","A positive limiting square L gives heights ~\\pm\\sqrt L~."],
    ["Gradient","Use ~y'=f'(x)/(2y)~ only where ~y\\ne0~."]
  ]
});
