import {advancedLessons} from "./public-advanced-lessons";
import type {FP1RationalMixedModel} from "./public-fp1-rational-mixed-problems-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1RationalMixedModel>();
const a="fp1RatMixRebuild",b="fp1RatMixContact",c="fp1RatMixRange",d="fp1RatMixReflect",e="fp1RatMixSigns";
const start=(...v:number[])=>[...v,0];

section("Recover a curve from evidence",undefined,10,[1,2,4],
  "Use one piece of a sketch to determine a parameter, then justify the other features by division.",
  ["From intercept to divided form","Let ~F=(x^2-6x+c)/(x-3)~ pass through ~(0,-4)~. Substitution gives ~-c/3=-4~, so ~c=12~. Division gives ~F=x-3+3/(x-3)~. The non-zero remainder gives a pole at 3 and the correction tends to zero, leaving the asymptote ~y=x-3~."]);
ask("Recover the constant","The curve ~y=(x^2-2x+c)/(x-1)~ passes through ~(0,-4)~. Find c.",
  a,start(3,0),4,"Read the original quotient at zero.",
  "At zero the numerator is c and the denominator is ~-1~.",
  "Thus ~-c=-4~, giving ~c=4~.");
ask("Extract the remainder","Write ~(x^2-2x+4)/(x-1)~ as ~x-1+k/(x-1)~. Find k.",
  a,start(3,0),3,"Compare the numerator with ~(x-1)^2~.",
  "The square expands to ~x^2-2x+1~.",
  "Subtracting it leaves 3.");
ask("Decide when a pole disappears","Which c gives a hole instead of a pole for ~(x^2-2x+c)/(x-1)~?",
  a,start(0,0),1,"Evaluate the numerator at the excluded input.",
  "Its value at one is ~c-1~.",
  "For ~c=1~ the quotient reduces to ~x-1~ away from one. The missing point is ~(1,0)~.");
ask("Locate two turns","For ~y=x-1+4/(x-1)~, list the stationary inputs in increasing order.",
  a,start(4,0),[-1,3],"Differentiate the divided form.",
  "Solving ~1-4/(x-1)^2=0~ gives ~x-1=\\pm2~.",
  "The inputs are ~-1~ and 3. The gradient changes sign at each.","ordered");
ask("Explain a missing pair","How many stationary points does ~y=x+1-2/(x+1)~ have?",
  a,start(-2,1),0,"Check the sign of the derivative on both branches.",
  "The derivative is ~1+2/(x+1)^2~.",
  "It is strictly positive wherever the curve exists, so it never vanishes.");

section("Count contacts and crossings",undefined,10,[6,7,9,10],
  "Use the discriminant with the domain to turn a sketch into a parameter argument.",
  ["Determine the gap","For ~x+9/x=k~, multiply by x with ~x\\ne0~ to obtain ~x^2-kx+9=0~. Zero cannot solve it. The discriminant ~k^2-36~ gives no roots for ~-6<k<6~, one at each boundary level, and two beyond. At ~k=-6~ the double root is ~x=-3~."]);
ask("Choose the quadratic","For ~x+4/x=k~, what is the product of the two roots counted with multiplicity when both are real?",
  b,start(4,1),4,"Form a monic polynomial.",
  "Multiplying by the non-zero input gives ~x^2-kx+4=0~.",
  "Its constant term is the root product, 4.");
ask("Spot an empty level","Count the real intersections of ~y=x+4/x~ with ~y=3~.",
  b,start(3,1),0,"Use the discriminant.",
  "The equation is ~x^2-3x+4=0~.",
  "Its discriminant is ~9-16=-7~, so the line misses both branches.");
ask("Negative point of contact","At what input does the line ~y=-4~ touch ~y=x+4/x~?",
  b,start(-4,1),-2,"Combine the terms into a square.",
  "The equation becomes ~x^2+4x+4=0~.",
  "The double root ~-2~ is allowed.");
ask("Two intersections","For ~x+4/x=5~, list the real roots in increasing order.",
  b,start(5,1),[1,4],"Factor after clearing the denominator.",
  "The equation becomes ~(x-1)(x-4)=0~.",
  "Both roots 1 and 4 are non-zero.","ordered");
ask("Recover a parameter by tangency","For ~a>0~, the line ~y=10~ touches ~y=x+a/x~. Determine a.",
  b,start(2,0),25,"Tangency gives a repeated root.",
  "From ~x^2-10x+a=0~, the discriminant must be ~100-4a=0~.",
  "Thus ~a=25~. The repeated input 5 is allowed.");

section("Find a range and test exceptions",undefined,11,[11,12,14,15],
  "Deal explicitly with the level where a quadratic in x becomes linear.",
  ["Prove an exact bound","For ~f=1+6x/(x^2+1)~, the level equation is ~(k-1)x^2-6x+k-1=0~. For ~k\\ne1~, the discriminant condition gives ~\\lvert k-1\\rvert\\le3~. The level 1 occurs at zero, so the range is ~[-2,4]~ with both endpoints included."]);
ask("Test the middle height","At which input does ~y=(x^2+2x+1)/(x^2+1)~ cross its horizontal asymptote?",
  c,start(1,0),0,"Set the ratio equal to one.",
  "Subtract ~x^2+1~ from both sides after multiplying through.",
  "The equation is ~2x=0~, giving the unique input zero.");
ask("Confirm a top contact","Find the input at which ~1+2x/(x^2+1)=2~.",
  c,start(2,0),1,"Bring all terms to one side.",
  "The level equation becomes ~x^2-2x+1=0~.",
  "Its sole input is the double root 1.");
ask("Compute a discriminant","For ~1+4x/(x^2+1)=k~, find the discriminant of ~(k-1)x^2-4x+k-1=0~ when ~k=-1~.",
  c,start(-1,1),0,"Keep the signs of both coefficients.",
  "The discriminant is ~16-4(k-1)^2~.",
  "At ~k=-1~ this equals ~16-16=0~.");
ask("State both bounds","Give the least and greatest values of ~1+4x/(x^2+1)~ in that order.",
  c,start(3,1),[-1,3],"Use ~2\\lvert x\\rvert\\le x^2+1~.",
  "The correction has magnitude at most two.",
  "At ~x=-1~ and ~x=1~ it reaches ~-2~ and 2, so the bounds are ~-1~ and 3.","ordered");
ask("Find a new pair of intercepts","The graph ~y=1+4x/(x^2+1)~ has two x-intercepts. Give the sum and product of their inputs, in that order.",
  c,start(0,1),[-4,1],"The denominator is always positive.",
  "The numerator equation is ~x^2+4x+1=0~, with discriminant 12.",
  "The sum is ~-4~ and the product is 1.","ordered");

section("Transform and solve",undefined,10,[16,17,19],
  "Compare the same target height for output modulus, input modulus and a reciprocal.",
  ["Check each sign separately","Given ~f=(x-2)/(x+2)~, the equation ~\\lvert f\\rvert=1~ gives ~x-2=x+2~ or ~x-2=-x-2~. Only the second is possible, yielding zero. By contrast ~f(\\lvert x\\rvert)=1~ gives the impossible first equation for a non-negative input. The line is a limiting line in both pictures."]);
ask("Find two candidates","Solve ~\\lvert(x-1)/(x+1)\\rvert=1/2~. Give the smaller root.",
  d,start(1,0),"1/3","Allow a positive and a negative source height.",
  "The equations ~2x-2=x+1~ and ~2x-2=-x-1~ give 3 and ~1/3~.",
  "Both are allowed since neither equals ~-1~.");
ask("Move the signs","Solve ~(\\lvert x\\rvert-1)/(\\lvert x\\rvert+1)=1/2~ from left to right.",
  d,start(1,1),[-3,3],"Set ~u=\\lvert x\\rvert~.",
  "The equation ~2u-2=u+1~ gives ~u=3~.",
  "There are two inputs ~-3~ and 3.","ordered");
ask("A line at the limit","How many finite inputs satisfy ~\\lvert(x-1)/(x+1)\\rvert=1~?",
  d,start(2,0),1,"One sign gives a contradiction.",
  "Equality with positive one is impossible. Equality with negative one gives ~x-1=-x-1~.",
  "Only zero works.");
ask("Limiting but unattained","How many real inputs satisfy ~(\\lvert x\\rvert-1)/(\\lvert x\\rvert+1)=1~?",
  d,start(2,1),0,"Compare the two expressions directly.",
  "The numerator is always two less than the positive denominator.",
  "The quotient stays strictly below one.");
ask("Connect the reciprocal","Let ~f=(x-1)/(x+1)~. For ~1/f~, give the hole input then the pole input.",
  d,start(4,0),[-1,1],"The original exclusion stays excluded.",
  "The original pole at ~-1~ gives a missing point where the reciprocal would be zero.",
  "The original zero at one becomes the new pole.","ordered");

section("Solve across a pole",undefined,12,[21,22,24,26],
  "Use the divided form and a shifted input to keep the signs and the exact intervals clear.",
  ["Two increasing pieces","Write ~f=x-3-4/(x-3)~ and put ~u=x-3~. On each branch ~f'=1+4/u^2>0~. At height zero the roots are ~u=\\pm2~, so ~x=1,5~. On each branch take the part at or above zero. This gives ~1\\le x<3~ or ~x\\ge5~."]);
ask("Place the crossings","For ~F=(x^2-4x+3)/(x-2)~, give the zeros in increasing order.",
  e,start(0,0),[1,3],"Factor the numerator.",
  "It is ~(x-1)(x-3)~.",
  "The two roots 1 and 3 both avoid the pole.","ordered");
ask("Select two intervals","Which set solves ~(x^2-4x+3)/(x-2)\\ge0~?",
  e,start(0,0),"~1\\le x<2~ or ~x\\ge3~","Mark the pole as well as both roots.",
  "The quotient is negative to the left of 1, positive from 1 to 2, negative between 2 and 3 and positive beyond 3.",
  "Include the two zeros and leave out the pole.",["~1\\le x\\le3~","~x<1~ or ~2<x<3~","~1\\le x<2~ or ~x\\ge3~","~x\\ge1~"]);
ask("A finite count","How many integers from ~-2~ to 5 inclusive satisfy ~(x^2-4x+3)/(x-2)\\le0~?",
  e,start(0,1),5,"Check the intervals on each side of the pole.",
  "The solution is ~x\\le1~ or ~2<x\\le3~.",
  "The permitted integers are ~-2,-1,0,1,3~.");
ask("Move the line","The line ~y=2~ meets ~y=(x^2-4x+3)/(x-2)~ twice. Give the sum and product of the intersection inputs.",
  e,start(2,0),[6,7],"Clear the denominator and collect like powers.",
  "The equation becomes ~x^2-6x+7=0~ with positive discriminant 8. Two is not a root.",
  "By the coefficient relations the sum is 6 and product 7.","ordered");
ask("Retain exact boundaries","For ~F=(x^2-4x+3)/(x-2)~, the smaller root of ~F=2~ is ~3-\\sqrt d~. Find d.",
  e,start(2,0),2,"Complete a square.",
  "Rearrangement gives ~x^2-6x+7=0~, or ~(x-3)^2=2~.",
  "The smaller input is ~3-\\sqrt2~, so ~d=2~.");
ask("Lift to a squared relation","For ~y^2=(x^2-4x+3)/(x-2)~, how many real points have ~x=1~, ~2~ or ~4~ in total?",
  e,start(0,0),3,"At each input count zero, one or two heights.",
  "At 1 the square vanishes and at 2 the divisor vanishes. These contribute one and zero points.",
  "At 4 the square is ~3/2>0~, giving two further points.");
ask("No tangency anywhere","For which real k does ~x-2-1/(x-2)=k~ have exactly one real solution?",
  e,start(-1,1),"No real k","Substitute ~u=x-2~.",
  "The equation ~u^2-ku-1=0~ has discriminant ~k^2+4>0~.",
  "There are always two real roots, neither zero, so both are valid.",["Only zero","No real k","Every positive k","Every negative k"]);

section("Exit check",undefined,7,[28,29,30],
  "Verify one final chain of reasoning from a given rational function.",
  ["Three linked features","For ~H=(x^2+4x+8)/(x+2)~, division gives ~u+4/u~ with ~u=x+2~. Its stationary inputs have ~u=\\pm2~, so the turns are ~(-4,-4)~ and ~(0,4)~. The level equation has discriminant ~k^2-16~, confirming the missing interval ~-4<k<4~."]);
ask("Exit · slope and intercept","For ~H=(x^2+2x+2)/(x+1)~, give the slope and y-intercept of the oblique asymptote in that order.",
  a,start(1,1),[1,1],"Divide by ~x+1~.",
  "The quotient is ~x+1~ with remainder 1.",
  "The correction vanishes at infinity, leaving slope 1 and intercept 1.","ordered");
ask("Exit · two boundary heights","For ~H=(x^2+2x+2)/(x+1)~, give the two boundary heights of the missing interval in increasing order.",
  b,start(-2,0),[-2,2],"Use ~u=x+1~.",
  "The level equation ~u+1/u=k~ gives discriminant ~k^2-4~.",
  "Real inputs exist exactly when ~k\\le-2~ or ~k\\ge2~.","ordered");
ask("Exit · decide the real side","For ~y^2=(x^2+2x+2)/(x+1)~, which inputs give real points?",
  e,start(0,0),"~x>-1~","Check the sign of the completed square plus one.",
  "The numerator ~(x+1)^2+1~ is strictly positive.",
  "The denominator must be positive, so ~x>-1~.",["~x>-1~","~x\\ge-1~","~x<-1~","Every real input"]);

export const fp1RationalMixedDeck=assemble(advancedLessons.find(l=>l.id==="fp1RationalMixed")!,groups,cards,{model:a,seed:start(3,0)},{
  hook:"Can the same division tell you the asymptote, the turning points and which horizontal lines miss the curve?",
  objective:"Combine sketching, parameter arguments and transformed graphs to solve a sequence of connected problems.",
  success:"I can justify every marked feature, handle a lost quadratic term and solve an inequality without crossing a pole.",
  codes:"9231 Further Pure Mathematics 1 · 1.2 Rational functions and graphs · Mixed examination problems",
  homework:"For ~f=(x^2-6x+13)/(x-3)~, derive the asymptotes and stationary points. Prove the exact range using a discriminant. Use your sketch to solve ~0<f(x)\\le5~.",
  examples,notes:[
    ["Division","Read the line and inspect the remainder at the exclusion."],
    ["Contact","A repeated admissible root can locate a tangency."],
    ["Range","Check any lost leading term separately."],
    ["Transformations","State the actual domain before solving levels."],
    ["Intervals","Track poles independently of zeros and keep exact boundaries."]
  ]
});
