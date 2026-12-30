import {advancedLessons} from "./public-advanced-lessons";
import type {FP1RationalModulusModel} from "./public-fp1-rational-modulus-graphs-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1RationalModulusModel>();
const a="fp1RatModPoint",b="fp1RatModPole",c="fp1RatModDiscard",d="fp1RatModVertex",e="fp1RatModGap";
const start=(...v:number[])=>[...v,0];

section("Decide what moves",undefined,10,[1,2,4],
  "Throughout this lesson ~A(x)=\\lvert f(x)\\rvert~ and ~B(x)=f(\\lvert x\\rvert)~. Compare their values before sketching.",
  ["Same input, different instructions","Take ~f(x)=3x-4~. At ~x=-1~, A reads ~-7~ and returns 7. B reads the original at 1 and returns ~-1~. The graph of A has its vertex at ~(4/3,0)~. B is even and has its vertex at ~(0,-4)~."]);
ask("Reflect a height","Let ~f=x-2~. Find ~A(-1)=\\lvert f(-1)\\rvert~.",
  a,start(-1,0),3,"Keep the input negative.",
  "The original height is ~-1-2=-3~.",
  "The distance from zero is 3.");
ask("Reflect the input","For ~f=x-2~, calculate ~B(-1)=f(\\lvert-1\\rvert)~.",
  a,start(-1,1),-1,"Choose the source input before subtracting two.",
  "The source input is 1.",
  "Its height ~1-2=-1~ stays negative.");
ask("Read two columns","A table gives ~f(-3)=-8~ and ~f(3)=5~. Give ~A(-3),B(-3)~ in that order.",
  a,start(-3,0),[8,5],"Which entry does each rule use?",
  "A takes the magnitude of the left height, giving 8.",
  "B uses the right height without changing it, giving 5.","ordered");
ask("Choose a universal property","For every f defined on the whole real line, which claim must hold?",
  a,start(0,1),"B is even","Compare the two inputs x and ~-x~.",
  "Both become ~\\lvert x\\rvert~ inside B.",
  "Therefore ~B(-x)=B(x)~. No condition on the sign of f is required.",["A is even","B is even","B is non-negative","A is increasing"]);
ask("Same value on the right","For ~f=x-2~, which non-negative inputs give ~A(x)=B(x)~?",
  a,start(2,0),"~x\\ge2~","On this half, ~B(x)=f(x)~.",
  "The equality is ~\\lvert x-2\\rvert=x-2~.",
  "This holds exactly when ~x-2\\ge0~.",["~0\\le x<2~","Only 2","~x\\ge2~","All non-negative inputs"]);

section("Transform an asymptote",undefined,10,[6,7,9,10],
  "Track the two sides of a positive pole under each rule.",
  ["One pole or two","For ~f=(x+3)/(x-4)~, A keeps the pole at 4 and both sides rise without bound. B has poles where ~\\lvert x\\rvert=4~. Its inner branches fall without bound because the denominator is negative there and the numerator is positive. The original zero at ~-3~ is absent from B."]);
ask("A branch turns upwards","For ~f=(x+1)/(x-2)~, find ~A(1)~.",
  b,start(1,0),2,"Check the sign before reflecting.",
  "At one the original height is ~2/(-1)=-2~.",
  "The reflected height equals 2.");
ask("Mirror the exclusion","List the vertical asymptote inputs of ~B(x)=(\\lvert x\\rvert+1)/(\\lvert x\\rvert-2)~ in increasing order.",
  b,start(-2,1),[-2,2],"Test both signs of the input.",
  "The numerator is always positive and the divisor vanishes at magnitude 2.",
  "This gives the two poles ~-2~ and 2.","ordered");
ask("Discard a crossing","How many real zeros does ~B(x)=(\\lvert x\\rvert+1)/(\\lvert x\\rvert-2)~ have?",
  b,start(-1,1),0,"Set the numerator equal to zero.",
  "A root would need ~\\lvert x\\rvert=-1~.",
  "No real input meets that condition.");
ask("Count sharp minima","Let ~A(x)=\\lvert(x+1)/(x-2)\\rvert~. Give the input of its sharp minimum.",
  b,start(-1,0),-1,"Look for a simple zero away from the pole.",
  "The numerator vanishes at ~-1~ and the denominator equals ~-3~.",
  "The sign changes there. Folding lifts both neighbouring heights above zero.");
ask("Approach the mirrored pole","As ~x\\to-2^+~, what is the limit of ~(\\lvert x\\rvert+1)/(\\lvert x\\rvert-2)~?",
  b,start(-3,1),"~-\\infty~","From inside the pair of poles the magnitude is below two.",
  "The numerator approaches 3 and the denominator approaches zero from below.",
  "The quotient tends to ~-\\infty~.",["~-\\infty~","~+\\infty~","Zero","One"]);

section("Replace the left branch",undefined,11,[11,12,14,15],
  "Decide which restrictions survive when the source input must be non-negative.",
  ["An asymptote disappears","With ~f=(x-4)/(x+2)~, the graph of A still has the pole at ~-2~. For B the new denominator is ~\\lvert x\\rvert+2\\ge2~. B has no pole, has two zeros at ~\\pm4~, and takes the value ~-2~ at zero."]);
ask("Keep a negative pole","Let ~f=(x-2)/(x+1)~. Which input is still excluded from A?",
  c,start(-1,0),-1,"Taking the magnitude of a height requires a height to exist.",
  "The original denominator vanishes at ~x=-1~.",
  "Taking the output modulus cannot restore that input.");
ask("Recover an input","For ~f=(x-2)/(x+1)~, what is ~B(-1)~?",
  c,start(-1,1),"-1/2","Read the source at positive one.",
  "The numerator becomes ~1-2=-1~.",
  "The denominator is ~1+1=2~, giving ~-1/2~.");
ask("Duplicate a positive zero","Give the roots of ~(\\lvert x\\rvert-2)/(\\lvert x\\rvert+1)=0~ from left to right.",
  c,start(-2,1),[-2,2],"The divisor is positive everywhere.",
  "The equation reduces to ~\\lvert x\\rvert=2~.",
  "Both signs give allowed roots.","ordered");
ask("Read a range endpoint","Find the minimum of ~(\\lvert x\\rvert-2)/(\\lvert x\\rvert+1)~.",
  c,start(0,1),-2,"Write the expression as one minus a fraction.",
  "It equals ~1-3/(\\lvert x\\rvert+1)~.",
  "Subtract the largest possible fraction, 3, at zero to obtain ~-2~.");
ask("Change a negative limit","If ~f=(3-2x)/(x+1)~, give the limiting heights of A then B as ~x\\to-\\infty~.",
  c,start(3,0),[2,-2],"For B follow the original right tail.",
  "The original tends to ~-2~ at both ends. A makes this positive.",
  "B keeps the right-hand limiting height ~-2~ at both ends.","ordered");

section("Identify corners and smooth turns",undefined,10,[16,17,19],
  "Use the slopes on each side to distinguish a sharp contact from a horizontal tangent.",
  ["Is the join smooth?","With ~f=(x-2)^2-1~, A has corners at 1 and 3 because the original crosses zero with gradients ~-2~ and 2. Between them the reflected curve is ~1-(x-2)^2~, giving a smooth maximum at ~(2,1)~. B has a corner at zero since its left and right slopes there are 4 and ~-4~."]);
ask("Raise a vertex","For ~f=((x-1)^2-4)/2~, give the coordinates of the smooth local maximum of A in the order ~x,y~.",
  d,start(1,0),[1,2],"The source vertex lies below zero.",
  "The source minimum is at ~(1,-2)~.",
  "Reflection produces a smooth maximum at ~(1,2)~.","ordered");
ask("Locate the corners","List the corner inputs of ~\\lvert(x-1)^2-4\\rvert/2~ in increasing order.",
  d,start(-1,0),[-1,3],"Find the simple zeros.",
  "Solve ~(x-1)^2=4~ to get ~x=1\\pm2~.",
  "The source slope is non-zero at each, so both become corners.","ordered");
ask("Check both slopes","For ~B=((\\lvert x\\rvert-1)^2-4)/2~, give the left and right gradients at zero in that order.",
  d,start(0,1),[1,-1],"Use separate quadratics on the two sides.",
  "For negative x the derivative is ~x+1~. For positive x it is ~x-1~.",
  "The respective limits are 1 and ~-1~. The point is a corner.","ordered");
ask("Count the smooth minima","How many smooth minima has ~B=((\\lvert x\\rvert-1)^2-4)/2~?",
  d,start(-1,1),2,"Find where the square vanishes.",
  "The least value occurs at ~\\lvert x\\rvert=1~.",
  "Both ~-1~ and 1 lie inside smooth quadratic pieces.");
ask("A contact that stays smooth","What happens at ~x=2~ on ~y=\\lvert(x-2)^2\\rvert~?",
  d,start(2,0),"The minimum remains smooth","Check the sign on both sides.",
  "The squared expression is already non-negative.",
  "Taking its modulus leaves the same differentiable curve.",["A pole appears","A corner appears","The point is lost","The minimum remains smooth"]);

section("Restore holes and solve levels",undefined,12,[21,22,24,26],
  "Check cancelled factors and the number of preimages of a level.",
  ["A missing value or a second chance","For ~f=(x^2-9)/(x-3)~, simplify to ~x+3~ only for ~x\\ne3~. The equation ~A=6~ gives candidates 3 and ~-9~. Only ~-9~ remains. The equation ~B=6~ needs ~\\lvert x\\rvert=3~, but both inputs use the same forbidden source point. It has no solution."]);
ask("Height of a missing point","For ~f=(x^2-4)/(x-2)~, give the limiting height of A at ~x=2~.",
  e,start(2,0),4,"Cancel before taking the limit.",
  "Away from two, ~A=\\lvert x+2\\rvert~.",
  "The limit is four even though there is no point at two.");
ask("Twin holes","For ~f=(x^2-4)/(x-2)~, list the inputs missing from B in increasing order.",
  e,start(-2,1),[-2,2],"The exclusion applies to the source input.",
  "The original needs its input different from two.",
  "Thus ~\\lvert x\\rvert\\ne2~, removing both signs.","ordered");
ask("A permitted join","For ~f=(x^2-4)/(x-2)~, find the minimum of B.",
  e,start(0,1),2,"Check the input zero.",
  "The allowed rule is ~\\lvert x\\rvert+2~ except at ~\\pm2~.",
  "Zero remains allowed and yields the smallest height, 2.");
ask("Only one survivor","For ~f=(x^2-4)/(x-2)~, solve ~A(x)=4~. Give the sole allowed input.",
  e,start(-4,0),-6,"Try both signs before excluding a candidate.",
  "The equations ~x+2=\\pm4~ give 2 and ~-6~.",
  "The cancelled denominator excludes 2, so ~-6~ remains.");
ask("Level above the hole","For ~f=(x^2-4)/(x-2)~, solve ~B(x)=5~. Give the roots in increasing order.",
  e,start(3,1),[-3,3],"Check the restrictions after solving.",
  "The equation is ~\\lvert x\\rvert+2=5~.",
  "Both solutions ~\\pm3~ have permitted magnitude.","ordered");
ask("A rational level","Solve ~\\lvert(x+1)/(x-2)\\rvert=2~. Give the roots in increasing order.",
  b,start(3,0),[1,5],"Split the level into two signs.",
  "Solve ~x+1=2x-4~ and ~x+1=-2x+4~.",
  "The roots are 5 and 1. Neither equals 2.","ordered");
ask("Same source, new level count","How many real inputs satisfy ~(\\lvert x\\rvert+1)/(\\lvert x\\rvert-2)=2~?",
  b,start(-3,1),2,"First solve for the non-negative magnitude u.",
  "Solve ~u+1=2u-4~, giving ~u=5~.",
  "This gives the two inputs ~-5~ and 5.");

section("Exit check",undefined,7,[28,29,30],
  "Use the position of the signs to explain the shape and domain.",
  ["Reflect a tail","For ~f=x+1/x~, the right branch is positive and the left is its rotation through half a turn. Taking the magnitude of the height gives ~\\lvert x\\rvert+1/\\lvert x\\rvert~, the same as taking the magnitude of the input. Both rules still exclude zero."]);
ask("Exit · count the poles","For ~f=1/(x+4)~, how many real poles does B have?",
  c,start(-2,1),0,"Can a magnitude equal negative four?",
  "The denominator ~\\lvert x\\rvert+4~ is at least four.",
  "It cannot vanish, so no pole remains.");
ask("Exit · separate the rules","For ~f=2x-3~, give ~A(-3),B(-3)~ in that order.",
  a,start(-3,0),[9,3],"Choose the source input separately for each height.",
  "The original at ~-3~ is ~-9~. Its magnitude is 9.",
  "The original at 3 is 3, so the second answer is 3.","ordered");
ask("Exit · test a join","For ~f=x^2+4x-1~, give the left and right gradients of B at zero in that order.",
  d,start(0,1),[-4,4],"Write ~B=x^2+4\\lvert x\\rvert-1~.",
  "Left of zero the derivative is ~2x-4~. Right of zero it is ~2x+4~.",
  "Their limits are ~-4~ and 4, giving a sharp minimum.","ordered");

export const fp1RationalModulusDeck=assemble(advancedLessons.find(l=>l.id==="fp1RationalModulus")!,groups,cards,{model:a,seed:start(-1,0)},{
  hook:"Can moving a pair of modulus signs turn one vertical asymptote into two or make it disappear altogether?",
  objective:"Sketch ~\\lvert f(x)\\rvert~ and ~f(\\lvert x\\rvert)~, accounting for restrictions, turns and asymptotes.",
  success:"I can explain which part to reflect and use the result to count solutions at a given height.",
  codes:"9231 Further Pure Mathematics 1 · 1.2 Rational functions and graphs · Modulus graphs",
  homework:"For ~f=(x-3)/(x+2)~, sketch both modulus graphs with all poles and zeros. Solve ~\\lvert f(x)\\rvert=2~. Compare with the number of real solutions to ~f(\\lvert x\\rvert)=2~.",
  examples,notes:[
    ["Output","Reflect negative heights across the horizontal axis."],
    ["Input","Keep the original for ~x\\ge0~ and mirror it across the vertical axis."],
    ["Exclusions","Apply the restriction to the actual input used in f."],
    ["Corners","A simple crossing becomes a corner under the output rule."],
    ["Levels","A positive output magnitude permits two signs before the domain check."]
  ]
});
