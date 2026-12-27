import {advancedLessons} from "./public-advanced-lessons";
import type {P1IdentitiesModel} from "./public-p1-identities-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1IdentitiesModel>();
const circle="p1CircleSquares",divide="p1DivideThrough",holes="p1MissingPoints",merge="p1MergeRatios",claim="p1TestClaim";
const start=(...v:number[])=>[...v,0];


section("Use the radius as a proof",undefined,9,[1,3,5],
  "A point at angle x on a circle of radius r has coordinates ~X=r\\cos x~ and ~Y=r\\sin x~. Pythagoras gives ~X^2+Y^2=r^2~. Divide by ~r^2~ to get ~\\sin^2 x+\\cos^2 x=1~. This holds in every quadrant, including the axes. Here ~\\sin^2 x~ means ~(\\sin x)^2~.",
  ["A whole block worth one","Simplify ~4\\sin^2 x+7\\cos^2 x~. Keep four copies of the sum of the squares. This gives ~4(\\sin^2 x+\\cos^2 x)+3\\cos^2 x=4+3\\cos^2 x~. At ~x=0~ both expressions give 7, a useful check."]);
ask("A moving point on a circle","A point at angle x has coordinates ~(6\\cos x,6\\sin x)~. Find the sum of the squared coordinates.",
  circle,start(2,6,0),36,"Rotate the point and watch the total area of the two squares.",
  "The sum is ~36\\cos^2 x+36\\sin^2 x=36(\\cos^2 x+\\sin^2 x)~.",
  "The bracket is 1. The sum is 36 for every x, equal to the square of the radius.");
ask("Separate a common part","Write ~9\\sin^2 x+5\\cos^2 x=a+b\\sin^2 x~ as an identity. Give a, then b.",
  circle,start(4,3,1),[5,4],"Replace the cosine squared term so that only sine squared remains.",
  "Use ~\\cos^2 x=1-\\sin^2 x~ to obtain ~9\\sin^2 x+5(1-\\sin^2 x)~.",
  "Collect terms to get ~5+4\\sin^2 x~. Thus ~a=5~ and ~b=4~.","ordered");
ask("Choose the square root","An angle x is in quadrant II and ~\\sin x=7/25~. Find ~\\cos x~ exactly.",
  circle,start(10,1,1),"-24/25","Find the square first. The sign comes from the horizontal coordinate.",
  "The identity gives ~\\cos^2 x=1-49/625=576/625~. Its square roots are ~\\pm24/25~.",
  "The horizontal coordinate is negative in quadrant II. Hence ~\\cos x=-24/25~.");
ask("An unknown coefficient","For every real angle x, ~p(1-\\cos^2 x)+6\\cos^2 x=6~. Find p.",
  circle,start(6,1,1),6,"Choose an angle where cosine is zero, then check the proposed value for all x.",
  "At 90° the equation gives ~p(1-0)+0=6~, so p must be 6.",
  "Substitute 6 back to obtain ~6\\sin^2 x+6\\cos^2 x=6~. This proves the value works for every angle.");
ask("Inspect the fourth powers","If ~\\sin^2 x\\cos^2 x=3/16~, find ~\\sin^4 x+\\cos^4 x~.",
  circle,start(2,1,1),"5/8","Square the sum of the two squares. Keep the cross term.",
  "Expand ~1=(\\sin^2 x+\\cos^2 x)^2=\\sin^4 x+2\\sin^2 x\\cos^2 x+\\cos^4 x~.",
  "Subtract ~2(3/16)~ from 1 to leave ~10/16=5/8~.");

section("Divide only by a non-zero quantity",undefined,10,[6,7,9,10],
  "The line through the origin and the unit point has slope ~\\sin x/\\cos x=\\tan x~ whenever ~\\cos x\\ne0~. Where it meets the line ~X=1~, its vertical coordinate is tangent. Dividing the square identity by ~\\cos^2 x~ gives ~1+\\tan^2 x=1/\\cos^2 x~ on the same domain.",
  ["Recover a square from a slope","If ~\\tan x=-5/12~, then ~1/\\cos^2 x=1+25/144=169/144~. Hence ~\\cos^2 x=144/169~. Either sign of cosine is possible until the quadrant is known."]);
ask("The cost of division","For ~0^\\circ\\le x<360^\\circ~, at which angles in degrees is it impossible to divide ~\\sin^2 x+\\cos^2 x=1~ by ~\\cos^2 x~?",
  divide,start(6,0,0),[90,270],"Look for a vertical line through the origin. Does it meet the parallel target?",
  "Division fails where cosine is zero. This occurs when the unit point has horizontal coordinate zero.",
  "In the given interval the vertical rays occur at 90° and 270°. Both must be excluded.");
ask("Recover a fraction","If ~\\tan x=3/4~, find ~\\sin^2 x~ without determining the angle.",
  divide,start(2,0,0),"9/25","First find ~\\cos^2 x~ from the divided identity.",
  "Since ~1/\\cos^2 x=1+9/16=25/16~, its reciprocal gives ~\\cos^2 x=16/25~.",
  "Subtract from 1 to obtain ~\\sin^2 x=9/25~. No sign choice is needed for a square.");
ask("Scale the horizontal coordinate","When ~\\cos x=-2/3~, what is the exact value of ~1+\\tan^2 x~?",
  divide,start(9,0,1),"9/4","Square the cosine before taking its reciprocal.",
  "Cosine is non-zero, so the divided identity is available. Its square is ~4/9~.",
  "Thus ~1+\\tan^2 x=1/(4/9)=9/4~.");
ask("Check both sides of a rewrite","For ~\\cos x\\ne0~, which expression is equal to ~\\sin x\\tan x+\\cos x~ for every allowed x?",
  divide,start(3,0,0),"~1/\\cos x~","Put the cosine term over the same denominator as the product.",
  "Replace tangent to obtain ~\\sin^2 x/\\cos x+\\cos x~. The common denominator is ~\\cos x~.",
  "The numerator becomes ~\\sin^2 x+\\cos^2 x=1~. The result is ~1/\\cos x~.",
  ["~1~","~1/\\cos x~","~\\tan x~","~2\\sin x~"]);
ask("Divide in the other direction","Suppose ~\\sin x\\ne0~ and ~\\cos x/\\sin x=-2~. Find ~1/\\sin^2 x~.",
  divide,start(8,1,0),5,"Divide the original square identity by sine squared.",
  "Division gives ~1+(\\cos x/\\sin x)^2=1/\\sin^2 x~.",
  "Substitute the given ratio. The left side is ~1+(-2)^2=5~, so the required reciprocal is 5.");

section("Carry the excluded inputs forward",undefined,10,[11,13,15],
  "Write down the original restrictions before cancelling a factor. Two formulas may give the same values wherever both are defined but have different domains. An open point on the graph marks a missing value. A simpler formula needs the original restrictions if it is to describe exactly the same function.",
  ["Keep one missing point","For ~0^\\circ\\le x\\le360^\\circ~, consider ~\\sin^2 x/(1+\\cos x)~. Its denominator vanishes at 180°. Factor the numerator as ~(1-\\cos x)(1+\\cos x)~ and cancel where allowed. The result is ~1-\\cos x~, with 180° still excluded. The missing point would have height 2."]);
ask("Two ends and a middle","For ~0^\\circ\\le x\\le360^\\circ~, how many distinct input values are excluded from ~\\dfrac{1-\\cos^2 x}{\\sin x}~?",
  holes,start(12,0,0),3,"Count both endpoints. The same direction can occur at two different inputs.",
  "The denominator vanishes when ~\\sin x=0~. The numerator equals ~\\sin^2 x~, so cancellation gives ~\\sin x~ only where the denominator is non-zero.",
  "The missing inputs are 0°, 180° and 360°. This gives three input values.");
ask("A filled point on the simpler graph","For ~0^\\circ\\le x\\le360^\\circ~, simplify ~\\cos^2 x/(1-\\sin x)~. Give the excluded angle in degrees and then the height of the missing point on the simpler curve.",
  holes,start(6,2,0),[90,2],"Use a difference of two squares and keep the zero of the denominator.",
  "The numerator factors as ~(1-\\sin x)(1+\\sin x)~. Cancelling leaves ~1+\\sin x~ with ~\\sin x\\ne1~.",
  "The original expression excludes 90°. The simpler formula alone gives ~1+1=2~ there.","ordered");
ask("Cancel a difference","Find both excluded angles in degrees for ~\\dfrac{\\sin^2 x-\\cos^2 x}{\\sin x-\\cos x}~ on ~0^\\circ\\le x<360^\\circ~.",
  holes,start(3,3,0),[45,225],"Find where the vertical and horizontal coordinates are equal.",
  "The numerator factors into the denominator times ~\\sin x+\\cos x~. Cancellation requires ~\\sin x\\ne\\cos x~.",
  "The equality holds on the line ~Y=X~, at 45° and 225°. These two angles remain excluded.");
ask("An apparent zero","What happens to ~\\tan x\\cos x~ at ~x=\\pi/2~?",
  holes,start(6,4,0),"The original product has no value.","Check that both factors exist before multiplying.",
  "At ~\\pi/2~, cosine is zero and tangent is not defined. There is no real product.",
  "The simplified expression ~\\sin x~ would give 1. The rewrite to sine was valid only for non-zero cosine.",
  ["The product is 0.","The product is 1.","The original product has no value.","The product is −1."]);
ask("Compare domains in radians","For ~0\\le x\\le2\\pi~, give the coefficients k in all excluded inputs ~x=k\\pi~ for ~\\dfrac{1-\\sin^2 x}{\\cos x}~.",
  holes,start(18,5,0),["1/2","3/2"],"Identify the two zeros of the denominator in a full turn.",
  "The numerator is ~\\cos^2 x~. Its quotient by cosine is ~\\cos x~ on the domain ~\\cos x\\ne0~.",
  "The excluded inputs are ~\\pi/2~ and ~3\\pi/2~. Their coefficients are ~1/2~ and ~3/2~.");

section("Join two fractions",undefined,11,[16,17,19,20],
  "Write u for a sine or cosine that appears several times. The product ~(1+u)(1-u)=1-u^2~ gives a common denominator. Exclude ~u=1~ and ~u=-1~ first. When subtracting fractions, put brackets around the whole second numerator. Use the square identity to finish.",
  ["One sign changes the answer","For ~u\\ne\\pm1~, the sum ~1/(1+u)+1/(1-u)~ has numerator ~(1-u)+(1+u)=2~ over ~1-u^2~. Change the plus sign between the fractions to a minus. Now the numerator is ~(1-u)-(1+u)=-2u~ over the same denominator."]);
ask("Identify the constant","For all allowed x, ~\\dfrac1{1+\\sin x}+\\dfrac1{1-\\sin x}=\\dfrac{k}{\\cos^2 x}~. Find k.",
  merge,start(2,0,0),2,"Work over the product of the denominators.",
  "Where ~\\sin x\\ne\\pm1~, the product is ~1-\\sin^2 x=\\cos^2 x~.",
  "The numerator is ~(1-\\sin x)+(1+\\sin x)=2~. This gives ~k=2~.");
ask("Protect the minus sign","Put ~\\dfrac1{1+\\cos x}-\\dfrac1{1-\\cos x}~ over the denominator ~\\sin^2 x~. Find the coefficient of ~\\cos x~ in the numerator.",
  merge,start(4,1,1),-2,"Write the numerator with two pairs of brackets before expanding.",
  "For ~\\cos x\\ne\\pm1~, the denominator becomes ~1-\\cos^2 x=\\sin^2 x~.",
  "The numerator is ~(1-\\cos x)-(1+\\cos x)=-2\\cos x~. Its coefficient is ~-2~.");
ask("Use a fractional input","Given ~\\sin x=1/2~, evaluate ~\\dfrac1{1+\\sin x}-\\dfrac1{1-\\sin x}~ exactly.",
  merge,start(2,0,1),"-4/3","Both denominators are non-zero. You can substitute before or after combining.",
  "Substitution gives ~1/(3/2)-1/(1/2)=2/3-2~.",
  "This is ~-4/3~. As a check, the combined form gives ~-2(1/2)/(1-1/4)=-4/3~.");
ask("A sum with a common numerator","For ~\\sin x\\ne0~, simplify ~\\dfrac{\\sin x}{1+\\cos x}+\\dfrac{\\sin x}{1-\\cos x}~. If the result is ~k/\\sin x~, find k.",
  merge,start(3,1,0),2,"Factor out the common sine first. Then use the sum of the two unit fractions.",
  "The given restriction ensures ~\\cos x\\ne\\pm1~. The bracketed sum is ~2/(1-\\cos^2 x)=2/\\sin^2 x~.",
  "Multiply by ~\\sin x~ and cancel one non-zero factor. The result is ~2/\\sin x~, so ~k=2~.");
ask("Spot the exact restrictions","On ~0^\\circ\\le x\\le360^\\circ~, select every angle excluded from ~\\dfrac1{1+\\cos x}-\\dfrac1{1-\\cos x}~.",
  merge,start(12,1,1),"0°|180°|360°","Inspect both original denominators, including the endpoints.",
  "The first denominator is zero at 180°. The second is zero at 0° and 360°.",
  "The exclusions are 0°, 180° and 360°. At 90° and 270° the two denominators both equal 1.",
  ["0°","90°","180°","270°","360°"]);

section("Prove or disprove",undefined,14,[21,23,25,27],
  "An identity holds at every input in the specified domain. An equation may hold at only some inputs. A single counterexample disproves an identity. A collection of numerical matches is useful evidence, but a proof needs algebra valid for every allowed input. Start with one side, explain each change and arrive at the other side.",
  ["A check that misses the error","At 0° and 90°, ~\\sin^4 x+\\cos^4 x~ equals 1. At 45° it equals ~1/4+1/4=1/2~. Those two successful checks hid an error. Expanding ~(\\sin^2 x+\\cos^2 x)^2~ shows exactly which cross term was omitted."]);
ask("Find the counterexample","The claim is ~\\sin^2 x=1-\\cos x~ for every angle. Which one of these angles disproves it?",
  claim,start(0,3,1),"180°","Look for an angle with negative cosine. Test both sides separately.",
  "At 0°, both sides equal 0. At 90° and 270°, both sides equal 1.",
  "At 180°, the left side is 0 and the right side is ~1-(-1)=2~. This single mismatch disproves the claim.",
  ["0°","90°","180°","270°"]);
ask("Find the cross term","For every real x, ~(\\sin x+\\cos x)^2=1+k\\sin x\\cos x~. Find k.",
  claim,start(3,2,0),2,"Expand a square of a sum before using the square identity.",
  "Expansion gives ~\\sin^2 x+2\\sin x\\cos x+\\cos^2 x~.",
  "The squared terms total 1. The product term has coefficient 2, so ~k=2~.");
ask("Eliminate cosine","Write ~\\sin^2 x-\\cos^2 x=a\\sin^2 x+b~ as an identity. Find a, then b.",
  claim,start(5,4,0),[2,-1],"Substitute for cosine squared and distribute the minus sign.",
  "Replace ~\\cos^2 x~ by ~1-\\sin^2 x~. Then ~\\sin^2 x-(1-\\sin^2 x)=2\\sin^2 x-1~.",
  "Comparing terms gives ~a=2~ and ~b=-1~. No division was used, so this is valid for all x.","ordered");
ask("Identify a genuine proof","Which argument proves ~\\sin^2 x+\\cos^2 x=1~ for every real angle?",
  claim,start(3,0,1),"The two values are coordinates of a point on the unit circle.","A proof must cover inputs between the test points as well as the test points themselves.",
  "A unit point has coordinates ~(\\cos x,\\sin x)~ for every real angle x. Every such point satisfies ~X^2+Y^2=1~.",
  "Substitution proves the identity for all real x. The other arguments check only selected angles or assume the result.",
  ["Both sides agree every 15°.","It works for the two special triangles.","The two values are coordinates of a point on the unit circle.","The result follows by assuming the identity."]);
ask("A missing product","Let ~E=(1+\\sin x)(1+\\cos x)-(1+\\sin x+\\cos x)~. Find E when ~x=135^\\circ~.",
  claim,start(9,5,0),"-1/2","Expand the product. Which term survives subtraction?",
  "After cancellation only ~\\sin x\\cos x~ remains.",
  "At 135° this is ~(\\sqrt2/2)(-\\sqrt2/2)=-1/2~. Thus the proposed equality without the product term fails here.");
ask("Prove a weighted identity","Simplify ~(2\\sin x+\\cos x)^2+(\\sin x-2\\cos x)^2~ to a single number.",
  claim,start(6,0,0),5,"Write out both cross terms. Their signs are opposite.",
  "The first square is ~4\\sin^2 x+4\\sin x\\cos x+\\cos^2 x~. The second is ~\\sin^2 x-4\\sin x\\cos x+4\\cos^2 x~.",
  "The cross terms cancel. The sum is ~5(\\sin^2 x+\\cos^2 x)=5~ for every real x.");
ask("Combine two conditions","A calculation starts with ~\\dfrac{\\tan x}{\\sin x}~ and ends with ~1/\\cos x~. For ~0^\\circ\\le x<360^\\circ~, how many angles must still be excluded from the original expression?",
  divide,start(0,0,0),4,"Tangent has its own restriction. The outer denominator adds another.",
  "Tangent needs ~\\cos x\\ne0~, excluding 90° and 270°. The outer division also needs ~\\sin x\\ne0~, excluding 0° and 180°.",
  "The four angles are distinct. Cancelling sine cannot restore either angle where sine was zero.");

section("Exit check",undefined,6,[28,29,30],
  "Before you finish, check whether you used an identity, divided by a variable quantity or tested a particular input. State every restriction inherited from the original expression.",
  ["A quotient with a removable gap","For ~\\cos x\\ne0~, ~\\dfrac{1-\\sin^2 x}{\\cos x}=\\dfrac{\\cos^2 x}{\\cos x}=\\cos x~. This equality is valid on the original domain. At 90° the quotient still has no value."]);
ask("A constant hidden in two factors","Simplify ~(1-\\sin x)(1+\\sin x)+\\sin^2 x~ to a number.",
  circle,start(7,1,1),1,"Use the difference of two squares.",
  "The product is ~1-\\sin^2 x=\\cos^2 x~.",
  "Adding ~\\sin^2 x~ gives 1. The expression has no denominators, so no inputs have been lost.");
ask("Apply the divided identity","Given ~\\tan x=-7/24~, find the exact value of ~\\cos^2 x~.",
  divide,start(11,0,0),"576/625","Find the reciprocal of the required square first.",
  "Since tangent exists, ~1/\\cos^2 x=1+49/576=625/576~.",
  "Invert the positive fraction to obtain ~\\cos^2 x=576/625~.");
ask("One last domain check","For ~0^\\circ<x\\le360^\\circ~, simplify ~\\dfrac{\\sin^2 x}{1-\\cos x}~. Give the only excluded angle in degrees and then the height of the missing point.",
  holes,start(24,6,0),[360,2],"The interval contains its right endpoint. Check the denominator before simplifying.",
  "Factor the numerator as ~(1-\\cos x)(1+\\cos x)~. The quotient simplifies to ~1+\\cos x~ where ~\\cos x\\ne1~.",
  "Only 360° is excluded in the stated interval. The simpler formula gives ~1+1=2~ there, so the original graph has a hole at that height.","ordered");

export const p1IdentitiesDeck=assemble(advancedLessons.find(l=>l.id==="p1Identities")!,groups,cards,{model:holes,seed:start(12,1,0)},{
  hook:"A cancelled factor makes a gap in the graph disappear. Was the missing point ever part of the original function?",
  objective:"Use the two basic trigonometric identities to simplify expressions, justify proofs and preserve the allowed input values.",
  success:"I can choose a useful identity, track excluded values through a cancellation and distinguish a proof from a numerical test.",
  codes:"9709 P1 · 1.5 Trigonometry · Identities and domains",
  homework:"Prove that ~(3\\sin x+2\\cos x)^2+(2\\sin x-3\\cos x)^2=13~. Simplify ~\\cos^2 x/(1+\\sin x)~ and state the excluded angles in one turn. Give a counterexample to ~\\sin x+\\cos x=1~.",
  examples,notes:[
    ["Unit circle","For all real x, ~\\sin^2 x+\\cos^2 x=1~."],
    ["Slope","Where ~\\cos x\\ne0~, ~\\tan x=\\sin x/\\cos x~ and ~1+\\tan^2 x=1/\\cos^2 x~."],
    ["Fractions","Factor first, record excluded inputs and cancel only non-zero factors."],
    ["Proof","Transform one side into the other using steps valid throughout the stated domain."],
    ["Counterexample","One mismatch is enough to disprove a claim about all allowed inputs."]
  ]
});
