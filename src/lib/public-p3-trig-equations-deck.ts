import {advancedLessons} from "./public-advanced-lessons";
import type {P3TrigEquationsModel} from "./public-p3-trig-equations-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3TrigEquationsModel>();
const proof="p3TrigIdentity",domain="p3TrigDomain",reciprocal="p3TrigReciprocal",interval="p3TrigBounds",square="p3TrigSquareCheck";
const start=(...v:number[])=>[...v,0];


section("Prove a statement from one side",undefined,10,[1,3,4],
  "An identity holds throughout the common domain. Work from one side, recording each restriction. A few plotted points can expose a false claim. Proving the equality requires algebra that covers every admissible input.",
  ["Remove a difference of squares","Prove ~\\cos^2 x/(1-\\sin x)=1+\\sin x~ wherever the quotient exists. Start with the numerator ~1-\\sin^2 x~ and factor it as ~(1-\\sin x)(1+\\sin x)~. Cancel the non-zero factor to obtain the right side. The original fraction is still missing where sine is one."]);
ask("Complete the proof","On the domain of ~\\sin^2 x/(1-\\cos x)~, which expression is identically equal to this quotient?",
  proof,start(4,1),"1 + cos x","Replace sine squared by one minus cosine squared.",
  "The numerator becomes ~(1-\\cos x)(1+\\cos x)~.",
  "Since ~1-\\cos x\\ne0~, cancel it to obtain ~1+\\cos x~ throughout the original domain.",
  ["1 − cos x","1 + cos x","cos x","sin x"]);
ask("A value hidden by simplification","Although ~1+\\sin x~ has a value at every angle, where is ~\\cos^2 x/(1-\\sin x)~ missing on ~0^\\circ\\le x<360^\\circ~? Give x in degrees.",
  proof,start(6,0),90,"Set the original denominator equal to zero.",
  "The restriction is ~1-\\sin x\\ne0~. The excluded inputs have sine one.",
  "The only such angle in this interval is ~90^\\circ~. The original expression becomes zero divided by zero there.");
ask("A product of reciprocal sums","On the common domain, simplify ~(\\sec x-\\tan x)(\\sec x+\\tan x)~ to a constant. Find that constant.",
  proof,start(2,1),1,"Apply the difference of squares to the left side.",
  "The product becomes ~\\sec^2 x-\\tan^2 x~ wherever cosine is non-zero.",
  "Using ~\\sec^2 x=1+\\tan^2 x~, this reduces to 1 for every input in the domain.");
ask("Join two fractions","For ~\\sin x\\ne0~, simplify ~1/(1-\\cos x)+1/(1+\\cos x)~ to ~k\\operatorname{cosec}^2 x~. Find k.",
  proof,start(8,1),2,"Take the product of the denominators as a common denominator.",
  "The combined numerator is ~1+\\cos x+1-\\cos x=2~. The denominator is ~1-\\cos^2 x=\\sin^2 x~.",
  "Thus the sum equals ~2/\\sin^2 x=2\\operatorname{cosec}^2 x~, giving ~k=2~.");
ask("Test a proposed identity","Which listed angle disproves ~\\sin2x=2\\sin x~?",
  proof,start(6,0),"90°","Look for an angle where the sine is one.",
  "At zero, 180 and 360 degrees both expressions vanish.",
  "At 90 degrees the left side is ~\\sin180^\\circ=0~ and the right side is 2. One counterexample is enough.",
  ["0°","90°","180°","360°"]);

section("Keep the original restrictions",undefined,11,[6,7,9,10],
  "For a trigonometric equation with a denominator, list its zeros before multiplying through or cancelling. Solve the reduced equation and check each candidate in the original expression.",
  ["A reduced zero can be forbidden","Consider ~(1-\\sin^2 x)/\\cos x=0~. For ~\\cos x\\ne0~ the quotient equals ~\\cos x~. A zero of the reduced expression makes the original denominator vanish, so there are no solutions."]);
ask("Reject a cancelled zero","How many solutions does ~(1-\\cos^2 x)/\\sin x=0~ have for ~0^\\circ\\le x<360^\\circ~?",
  domain,start(12,0,0),0,"First state which inputs are excluded.",
  "We need ~\\sin x\\ne0~. With that restriction the numerator is ~\\sin^2 x~ and the fraction reduces to ~\\sin x~.",
  "The equation now requires the excluded value zero. Neither 0 nor 180 degrees works, so the count is zero.");
ask("A non-zero target","Solve ~(1-\\sin^2 x)/\\cos x=-1/2~ in degrees on ~0^\\circ\\le x<360^\\circ~.",
  domain,start(8,1,-1),[120,240],"Write the numerator as a square and keep the cosine restriction.",
  "For ~\\cos x\\ne0~, divide ~\\cos^2 x~ by ~\\cos x~ to get ~\\cos x=-1/2~.",
  "This gives 120 and 240 degrees. Both original denominators are minus one half.");
ask("Range and a hole","Solve ~\\sin^2 x/(1-\\cos x)=1~ in degrees on ~0^\\circ\\le x<360^\\circ~.",
  domain,start(6,0,2),[90,270],"Factorise the numerator and exclude cosine one.",
  "For ~\\cos x\\ne1~, the reduced equation is ~1+\\cos x=1~.",
  "Cosine must be zero. Both 90 and 270 degrees give denominator one, so both work.");
ask("A lost endpoint","Find the number of solutions of ~\\sin^2 x/(1-\\cos x)=2~ on ~0\\le x\\le2\\pi~.",
  domain,start(0,1,0),0,"Compare the required cosine value with the excluded value.",
  "For allowed x, the left side is ~1+\\cos x~. Equality to two requires ~\\cos x=1~.",
  "The two possible endpoints give a zero denominator. There are no valid solutions.");
ask("The quotient on a negative branch","Solve ~(1-\\cos^2 x)/\\sin x=-1/2~ on ~-180^\\circ\\le x<180^\\circ~. Give both angles in degrees.",
  domain,start(14,0,-1),[-150,-30],"Look for the negative sine branch within the stated bounds.",
  "The quotient reduces to sine wherever sine is non-zero. Solve ~\\sin x=-1/2~.",
  "The positive-turn readings 210 and 330 degrees become ~-150^\\circ~ and ~-30^\\circ~ after subtracting a turn. Both are allowed.");

section("Use a reciprocal substitution",undefined,10,[11,12,13,15],
  "In equations containing both tangent and cotangent require non-zero sine and cosine. Set ~t=\\tan x~ so ~\\cot x=1/t~. When secant squared appears, replace it by ~1+t^2~. Convert every allowed root back to all angles in the interval.",
  ["Two periodic branches","Solve ~\\tan x+\\cot x=5/2~ on ~0^\\circ\\le x<180^\\circ~. Multiplication by ~2t~ gives ~2t^2-5t+2=(2t-1)(t-2)=0~. Both positive roots are allowed. The angles are ~\\tan^{-1}(1/2)~ and ~\\tan^{-1}2~, about 26.565 and 63.435 degrees."]);
ask("A repeated tangent root","Solve ~\\tan x+\\cot x=2~ on ~0^\\circ\\le x<360^\\circ~. Give the solutions in degrees.",
  reciprocal,start(4,2),[45,225],"Multiply by a non-zero tangent.",
  "For finite non-zero ~t=\\tan x~, ~t+1/t=2~ gives ~(t-1)^2=0~.",
  "The repeated root 1 gives 45 and 225 degrees. Both have non-zero sine and cosine.");
ask("Check the discriminant","How many solutions does ~\\tan x+\\cot x=1~ have on ~0\\le x<2\\pi~?",
  reciprocal,start(2,1),0,"Use the discriminant before trying inverse tangent.",
  "With ~t=\\tan x\\ne0~, the equation gives ~t^2-t+1=0~.",
  "The discriminant is ~1-4=-3~, so there are no real tangent values and no solutions.");
ask("A repeated negative value","Solve ~\\tan x+\\cot x=-2~ for ~0^\\circ\\le x<360^\\circ~ in degrees.",
  reciprocal,start(-4,-2),[135,315],"Find the repeated root and then apply the tangent period.",
  "Multiplication by ~t\\ne0~ gives ~t^2+2t+1=(t+1)^2=0~.",
  "Tangent is ~-1~ at 135 and 315 degrees. Both reciprocal ratios exist there.");
ask("A product of roots","For ~\\tan x+\\cot x=3~, find the product of the distinct possible values of ~\\tan x~.",
  reciprocal,start(1,3),1,"Form a monic quadratic in tangent.",
  "The equation for t is ~t^2-3t+1=0~. Its discriminant is 5, so there are two distinct real roots.",
  "Their product is the constant term divided by the leading coefficient, ~1/1=1~. Neither is zero.");
ask("Introduce secant squared","Solve ~\\sec^2 x=2\\tan x~ on ~0^\\circ\\le x<180^\\circ~. Give x in degrees.",
  reciprocal,start(4,2),45,"Keep a non-zero cosine and replace secant squared.",
  "The equation is ~1+\\tan^2 x=2\\tan x~, hence ~(\\tan x-1)^2=0~.",
  "The only angle with tangent one on the interval is ~45^\\circ~. Its secant squared is 2.");

section("Map the whole interval",undefined,10,[16,17,19],
  "When ~u=mx+b~, transform both endpoints before solving. Keep track of which endpoints are included. List every solution in the u interval, then undo the translation and scale. For a negative multiplier, reverse the inequalities.",
  ["A negative multiplier","Solve ~\\sin(90^\\circ-2x)=0~ on ~0^\\circ\\le x<180^\\circ~. The argument lies in ~(-270^\\circ,90^\\circ]~. Its zeros are ~-180^\\circ~ and zero. Undoing the change gives ~x=135^\\circ~ and ~45^\\circ~."]);
ask("A shifted double angle","Find all x in degrees satisfying ~\\sin(2x+30^\\circ)=1/2~ for ~0^\\circ\\le x<180^\\circ~.",
  interval,start(0,2,1),[0,60],"The transformed interval starts at 30 degrees.",
  "Set ~u=2x+30^\\circ~. On ~30^\\circ\\le u<390^\\circ~, the sine is one half at 30 and 150 degrees.",
  "Subtract 30 and halve to obtain 0 and 60 degrees. The upper endpoint would repeat the first value and is excluded.");
ask("Include a later cycle","Solve ~\\sin(3x-30^\\circ)=1/2~ in degrees for ~0^\\circ\\le x<180^\\circ~.",
  interval,start(14,3,-1),[20,60,140],"Do not stop at the end of the first full turn.",
  "The argument lies in ~[-30^\\circ,510^\\circ)~. Its allowed values are 30, 150 and 390 degrees.",
  "Adding 30 then dividing by 3 gives 20, 60 and 140 degrees. The candidate from 510 degrees is outside the interval.");
ask("A radian interval","Solve ~\\sin(2x-\\pi/6)=1/2~ on ~0\\le x<\\pi~. Enter the two coefficients of ~\\pi~.",
  interval,start(3,2,-1),["1/6","1/2"],"Translate both endpoints by the same amount.",
  "The argument lies in ~[-\\pi/6,11\\pi/6)~. Its sine is one half at ~\\pi/6~ and ~5\\pi/6~.",
  "Add ~\\pi/6~ and divide by two. The answers are ~\\pi/6~ and ~\\pi/2~.");
ask("Reverse the bounds","Solve ~\\cos(60^\\circ-2x)=1/2~ on ~0^\\circ\\le x<180^\\circ~. Give both angles in degrees.",
  interval,start(6,2,1),[0,60],"The new argument decreases as x increases.",
  "The argument lies in ~(-300^\\circ,60^\\circ]~. Cosine is one half at ~-60^\\circ~ and ~60^\\circ~ there.",
  "The corresponding x values are 60 and 0 degrees. The lower argument endpoint is excluded.");
ask("A stretched tangent","How many distinct solutions does ~\\tan(3x+45^\\circ)=1~ have on ~0^\\circ\\le x<180^\\circ~?",
  interval,start(12,3,1),3,"Use the half-turn period of tangent.",
  "The transformed argument ranges from 45 degrees inclusive to 585 degrees exclusive.",
  "The valid arguments are 45, 225 and 405 degrees, giving x values 0, 60 and 120 degrees. All three are defined.");

section("Check the signs after squaring",undefined,12,[21,22,24,26],
  "If ~L=R~, then ~L^2=R^2~. The reverse direction can also give ~L=-R~. Substitute candidates in the original equation. When a square root occurs, its principal value must be non-negative.",
  ["A square root can hide a sign","Solve ~\\sin x=\\sqrt{1-\\cos^2 x}~ on ~0^\\circ\\le x<360^\\circ~. The right side equals ~|\\sin x|~. Equality requires non-negative sine, so the full solution is ~0^\\circ\\le x\\le180^\\circ~. Squaring alone would give every angle."]);
ask("Find the extra candidates","A student squared ~\\sin x=1/2~ on ~0^\\circ\\le x<360^\\circ~. Give the extra angles in degrees that appear only after squaring.",
  square,start(14,0,1),[210,330],"Check which candidates have negative sine.",
  "The squared equation gives ~\\sin x=\\pm1/2~, with angles 30, 150, 210 and 330 degrees.",
  "The last pair has sine minus one half. The extra candidates are 210 and 330 degrees.");
ask("Preserve a negative sign","After solving ~4\\sin^2 x=1~, which angles in degrees also solve ~2\\sin x=-1~ for ~0^\\circ\\le x<360^\\circ~?",
  square,start(22,1,1),[210,330],"The original equation requires negative sine.",
  "The squared equation permits both signs of one half.",
  "Keep only the quadrant III and IV angles with sine minus one half, giving 210 and 330 degrees.");
ask("Equal squares","Solve ~\\sin^2 x=\\cos^2 x~ for ~0^\\circ\\le x<360^\\circ~. Give all angles in degrees.",
  square,start(9,2,1),[45,135,225,315],"The given equation already compares squares.",
  "Factor the difference to obtain ~(\\sin x-\\cos x)(\\sin x+\\cos x)=0~.",
  "The first factor gives 45 and 225 degrees. The second gives 135 and 315 degrees. All four satisfy the stated squared equation.");
ask("Return to equal signs","Which solutions of ~\\sin^2 x=\\cos^2 x~ also satisfy ~\\sin x=\\cos x~ on ~0^\\circ\\le x<360^\\circ~? Answer in degrees.",
  square,start(3,2,0),[45,225],"The two coordinates must have the same sign.",
  "The four candidates are 45, 135, 225 and 315 degrees.",
  "Equal signed coordinates occur in quadrants I and III, so keep only 45 and 225 degrees.");
ask("Opposite signs required","Solve ~\\sin x=-\\cos x~ on ~0^\\circ\\le x<360^\\circ~ in degrees.",
  square,start(9,3,0),[135,315],"Use either a sign check or a tangent with an explicit domain.",
  "At zeros of cosine the sine is not zero, so these inputs cannot work. Divide by cosine to obtain ~\\tan x=-1~.",
  "The angles are 135 and 315 degrees. At each the coordinates are equal in magnitude and opposite in sign.");
ask("A principal square root","Solve ~\\cos x=\\sqrt{1-\\cos^2 x}~ in degrees for ~0^\\circ\\le x<360^\\circ~.",
  square,start(21,2,1),[45,315],"The left side must be non-negative.",
  "Squaring gives ~2\\cos^2 x=1~, so cosine would be ~\\pm1/\\sqrt2~.",
  "Only the positive root is allowed because the original square root is non-negative. The valid angles are 45 and 315 degrees.");
ask("A mixed equation","How many solutions of ~\\sin x+\\cos x=1~ lie in ~0^\\circ\\le x<360^\\circ~?",
  square,start(6,2,0),2,"Square the full sum, then check its original sign.",
  "Squaring gives ~1+2\\sin x\\cos x=1~. The candidates are 0, 90, 180 and 270 degrees.",
  "Their original sums are 1, 1, minus one and minus one. Exactly two angles work.");

section("Audit an equation",undefined,7,[28,29,30],
  "Check each operation for a restriction or for extra solutions. Confirm the original sign, original interval and endpoint convention, then report the distinct valid angles.",
  ["Check an endpoint","For ~\\cos2x=1~ on ~0^\\circ\\le x<180^\\circ~, the transformed interval is ~[0^\\circ,360^\\circ)~. Only zero works. Reporting 180 degrees as well would include an excluded endpoint."]);
ask("Exit · a valid cancellation","Find all x in degrees for which ~(1-\\sin^2 x)/\\cos x=1/2~ on ~0^\\circ\\le x<360^\\circ~.",
  domain,start(4,1,1),[60,300],"Check cosine is non-zero before cancelling.",
  "Where the expression exists it reduces to cosine. Set ~\\cos x=1/2~.",
  "The angles are 60 and 300 degrees. Each gives denominator one half, so both are valid.");
ask("Exit · count the tangent branches","How many angles solve ~\\tan x+\\cot x=-3~ for ~0^\\circ\\le x<360^\\circ~?",
  reciprocal,start(-2,-3),4,"Each distinct finite non-zero tangent value gives two angles in a full turn.",
  "Set ~t=\\tan x~. Then ~t^2+3t+1=0~ has discriminant 5 and two distinct non-zero roots.",
  "Each yields two angles, all with sine and cosine non-zero. The total is four.");
ask("Exit · three shifted branches","Solve ~\\sin(3x+60^\\circ)=1/2~ on ~0^\\circ\\le x<180^\\circ~ in degrees.",
  interval,start(11,3,2),[30,110,150],"Check every period inside the transformed bounds.",
  "The argument lies in ~[60^\\circ,600^\\circ)~. The suitable values are 150, 390 and 510 degrees.",
  "Subtract 60 and divide by 3 to obtain 30, 110 and 150 degrees.");

export const p3TrigEquationsDeck=assemble(advancedLessons.find(l=>l.id==="p3TrigEquations")!,groups,cards,{model:proof,seed:start(6,0)},{
  hook:"Two graphs agree wherever both are drawn. Can a missing point change the solution count? Slide through the gap, then prove what is happening.",
  objective:"Prove identities from a single expression and solve equations with reciprocal ratios, transformed intervals and squared expressions.",
  success:"I can justify each cancellation, preserve endpoints and reject extra candidates by checking the original equation.",
  codes:"9709 P3 · 3.3 Trigonometry · Further equations and identities",
  homework:"Prove ~\\sin^2 x/(1+\\cos x)=1-\\cos x~ on its original domain. Solve ~\\tan x+\\cot x=-2~ on ~-180^\\circ\\le x<180^\\circ~. Solve ~\\sin(2x-60^\\circ)=1/2~ on ~0^\\circ\\le x<180^\\circ~.",
  examples,notes:[
    ["Proof","Manipulate one expression into the other on the common domain."],
    ["Division","Keep the zeros of any original denominator excluded."],
    ["Substitution","Map each permitted ratio back to the complete angle interval."],
    ["Bounds","Transform both endpoints and reverse inequalities for a negative multiplier."],
    ["Squaring","Check each candidate in the unsquared equation."]
  ]
});
