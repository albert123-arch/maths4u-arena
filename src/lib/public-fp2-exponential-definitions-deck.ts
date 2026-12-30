import {advancedLessons} from "./public-advanced-lessons";
import type {FP2HyperbolicDefinitionsModel} from "./public-fp2-exponential-definitions-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2HyperbolicDefinitionsModel>();
const a="fp2HalfSum",b="fp2BasicRatio",c="fp2BasicPole",d="fp2BasicSum",e="fp2BasicSquare";
const start=(...v:number[])=>[...v,0];

section("Start with reciprocal exponentials",undefined,10,[1,2,4],
  "Let ~z=e^x>0~. Define ~\\sinh x=(z-1/z)/2~ and ~\\cosh x=(z+1/z)/2~. The input x is a real number. Keep the two exponentials exact.",
  ["Two values from one logarithm","Take ~x=\\ln(3/2)~. Then ~z=3/2~ and ~1/z=2/3~. Putting both over 6 gives ~\\sinh x=(9-4)/12=5/12~ and ~\\cosh x=(9+4)/12=13/12~."]);
ask("The half difference","Evaluate ~\\sinh(\\ln 2)~ exactly.",
  a,start(1,0),"3/4","Write both exponentials before subtracting.",
  "Here ~e^{\\ln2}=2~ and ~e^{-\\ln2}=1/2~.",
  "The half difference is ~(2-1/2)/2=3/4~.");
ask("The half sum","Find ~\\cosh(\\ln 3)~ as a fraction.",
  a,start(2,1),"5/3","Use a plus sign between the exponentials.",
  "The two terms are 3 and ~1/3~.",
  "Their half sum is ~(9+1)/6=5/3~.");
ask("An input below zero","Find ~\\sinh(\\ln(1/4))~.",
  a,start(-3,0),"-15/8","Identify the smaller of the two exponentials.",
  "We have ~z=1/4~ and ~1/z=4~.",
  "The half difference is ~(1-16)/8=-15/8~.");
ask("The meeting of the exponentials","Give ~\\sinh 0~ then ~\\cosh 0~.",
  a,start(0,1),[0,1],"Both exponentials have the same value at zero.",
  "Since ~e^0=e^{-0}=1~, their half difference is 0.",
  "Their half sum is 1. The ordered pair is ~(0,1)~.","ordered");
ask("Two exact values together","Given ~e^x=5~, give ~\\sinh x~ then ~\\cosh x~.",
  a,start(4,1),["12/5","13/5"],"Use a common denominator for the two halves.",
  "The half difference is ~(25-1)/10=12/5~.",
  "The half sum is ~(25+1)/10=13/5~.","ordered");

section("Divide by the half sum",undefined,10,[6,7,9,10],
  "Define ~\\tanh x=\\sinh x/\\cosh x~ and ~\\operatorname{sech}x=1/\\cosh x~. The half sum of two positive exponentials is positive for all real x.",
  ["Clear a small fraction","With ~z=e^x~, multiply the numerator and denominator of ~\\tanh x~ by ~2z~. This gives ~(z^2-1)/(z^2+1)~. In the reciprocal of cosh the same step gives ~2z/(z^2+1)~. At ~z=6~ these values are ~35/37~ and ~12/37~."]);
ask("A ratio without logarithms","Find ~\\tanh(\\ln 3)~.",
  b,start(2,0),"4/5","Use ~z^2~ directly.",
  "Here ~z^2=9~, so the numerator after clearing fractions is ~9-1=8~.",
  "The denominator is ~9+1=10~, giving ~4/5~.");
ask("Reciprocal of a half sum","Evaluate ~\\operatorname{sech}(\\ln 4)~.",
  b,start(3,1),"8/17","First obtain cosh.",
  "The half sum of 4 and ~1/4~ is ~17/8~.",
  "Take its reciprocal to get ~8/17~.");
ask("Swap the exponentials","Calculate ~\\tanh(-\\ln2)~.",
  b,start(-1,0),"-3/5","A negative logarithm here gives ~z=1/2~.",
  "Substitute into the ratio to get ~(1/4-1)/(1/4+1)~.",
  "Multiplying top and bottom by 4 gives ~-3/5~.");
ask("One positive and one negative","For ~e^x=1/5~ find ~\\tanh x~ then ~\\operatorname{sech}x~.",
  b,start(-4,1),["-12/13","5/13"],"Both use a denominator of ~z^2+1~.",
  "For tanh, clear denominators to get ~(1-25)/(1+25)=-12/13~.",
  "For sech, use ~2(1/5)/(1/25+1)=5/13~.","ordered");
ask("Why the ratio exists","Which fact ensures that ~\\tanh x~ and ~\\operatorname{sech}x~ are defined for every real x?",
  b,start(0,1),"~\\cosh x~ is always positive","Identify the common denominator before simplifying.",
  "Both definitions involve division by ~\\cosh x~.",
  "This is the half sum of two strictly positive quantities and cannot vanish.",["~\\sinh x~ is always positive","~\\cosh x~ is always positive","~e^x~ is always greater than one","~\\tanh x~ is never zero"]);

section("Division by the half difference",undefined,11,[11,12,14,15],
  "Define ~\\operatorname{cosech}x=1/\\sinh x~ and ~\\coth x=\\cosh x/\\sinh x~. A denominator of zero must be excluded before simplifying.",
  ["Where do these definitions fail?","If ~\\sinh x=0~ then ~z-1/z=0~, hence ~z^2=1~. Only ~z=1~ is positive, so ~x=0~. Elsewhere ~\\operatorname{cosech}x=2z/(z^2-1)~ and ~\\coth x=(z^2+1)/(z^2-1)~."]);
ask("Reciprocal of sinh","Find ~\\operatorname{cosech}(\\ln2)~.",
  c,start(1,0),"4/3","The reciprocal is taken after halving.",
  "The value of ~\\sinh(\\ln2)~ is ~(2-1/2)/2=3/4~.",
  "Its reciprocal is ~4/3~.");
ask("An exact negative ratio","Find ~\\coth(-\\ln3)~.",
  c,start(-2,1),"-5/4","Use ~z=1/3~ in the quotient.",
  "The fraction is ~(1/9+1)/(1/9-1)~.",
  "It simplifies to ~10/(-8)=-5/4~.");
ask("Count the defined functions","Of sinh, cosh, tanh, sech, cosech and coth, how many have a real value at zero?",
  c,start(0,0),4,"Find which two functions divide by sinh.",
  "At zero the basic functions have values 0 and 1. Dividing by cosh is possible.",
  "Both divisions by sinh fail, leaving four defined functions.");
ask("Sign of a reciprocal","Evaluate ~\\operatorname{cosech}(\\ln(1/4))~ exactly.",
  c,start(-3,0),"-8/15","Compute the sign before inverting.",
  "The half difference is ~(1/4-4)/2=-15/8~.",
  "Taking the reciprocal gives ~-8/15~.");
ask("A restricted cancellation","For which real x is ~\\tanh x\\coth x=1~ valid?",
  c,start(4,1),"All real x except zero","Write out the two ratios before cancelling.",
  "Their product is ~(\\sinh x/\\cosh x)(\\cosh x/\\sinh x)~.",
  "The factors cancel to 1 exactly when the original denominators exist. This excludes only zero.",["All real x","~x>0~ only","All real x except zero","~x=0~ only"]);

section("Put the exponentials back together",undefined,10,[16,17,19],
  "Add and subtract the two original definitions. Use ~\\cosh x+\\sinh x=e^x~ and ~\\cosh x-\\sinh x=e^{-x}~ as a reciprocal pair.",
  ["A missing half sum","Given ~\\cosh u-\\sinh u=2/7~, its partner ~\\cosh u+\\sinh u~ is ~7/2~. Add these equations and halve to get ~\\cosh u=53/28~. Subtract instead to get ~\\sinh u=45/28~."]);
ask("Cancel the smaller term","Find ~\\cosh(\\ln4)+\\sinh(\\ln4)~.",
  d,start(3,0),4,"Add the two definitions before evaluating.",
  "The negative and positive copies of ~e^{-x}/2~ cancel.",
  "The remaining two halves give ~e^x=4~.");
ask("A difference at a negative argument","Set ~u=-\\ln2~. Evaluate ~\\cosh u-\\sinh u~.",
  d,start(-1,1),2,"The difference selects which exponential?",
  "Subtract the half difference from the half sum to obtain ~e^{-u}~.",
  "Here ~-u=\\ln2~, so the result is 2.");
ask("Recover the partner","Given ~\\cosh v+\\sinh v=9/4~, find ~\\cosh v-\\sinh v~.",
  d,start(2,1),"4/9","The product of the two exponential values is one.",
  "We are given ~e^v=9/4~.",
  "Thus ~e^{-v}=4/9~, which equals the required difference.");
ask("Recover both functions","If ~\\cosh u-\\sinh u=1/5~, find ~\\cosh u~ then ~\\sinh u~.",
  d,start(4,0),["13/5","12/5"],"First calculate the sum by taking a reciprocal.",
  "The sum is 5. Add the two equations to get ~2\\cosh u=26/5~.",
  "Subtract them to get ~2\\sinh u=24/5~. Halving gives ~13/5,12/5~.","ordered");
ask("An unequal combination","Given ~e^x=2~, calculate ~3\\cosh x-\\sinh x~.",
  d,start(1,0),3,"Regroup in terms of the sum and the difference.",
  "Write the expression as ~(\\cosh x+\\sinh x)+2(\\cosh x-\\sinh x)~.",
  "This gives ~2+2(1/2)=3~.");

section("Make a useful quotient",undefined,12,[21,22,24,26],
  "Multiply numerator and denominator by cosh to remove tanh. Translate the resulting sum and difference into exponentials, remembering their positivity.",
  ["Why a square appears","For real x, ~\\cosh x-\\sinh x=e^{-x}>0~. Thus ~1-\\tanh x>0~ and ~\\frac{1+\\tanh x}{1-\\tanh x}=\\frac{e^x}{e^{-x}}=e^{2x}~. If ~\\tanh x=7/25~ then ~e^{2x}=16/9~ and the positive square root gives ~e^x=4/3~."]);
ask("Build the ratio","For ~x=\\ln2~, find ~\\frac{1+\\tanh x}{1-\\tanh x}~.",
  e,start(1,0),4,"The quotient is a squared exponential.",
  "After multiplying both parts by cosh, we get ~e^x/e^{-x}~.",
  "This is ~e^{2x}=2^2=4~.");
ask("Invert the ratio","Evaluate ~\\frac{1-\\tanh x}{1+\\tanh x}~ at ~x=-\\ln3~.",
  e,start(-2,1),9,"The numerator now gives the negative exponential.",
  "The quotient is ~e^{-x}/e^x=e^{-2x}~.",
  "Here ~e^{-x}=3~, giving 9.");
ask("Select the positive root","Given ~\\tanh u=4/5~, find ~e^u~.",
  e,start(2,0),3,"Recover the square first.",
  "We have ~e^{2u}=(1+4/5)/(1-4/5)=9~.",
  "Since an exponential is positive, ~e^u=3~.");
ask("A small exponential","Given ~\\tanh v=-3/5~, find ~e^v~.",
  e,start(-1,0),"1/2","A negative input to tanh corresponds to an exponential below one.",
  "Form the ratio ~e^{2v}=(1-3/5)/(1+3/5)=1/4~.",
  "Only the positive square root ~1/2~ is admissible.");
ask("A quotient with sech","Find ~\\frac{\\operatorname{sech}x}{1+\\tanh x}~ when ~e^x=8~.",
  e,start(1,1),"1/8","Multiply both parts by ~\\cosh x~.",
  "The numerator becomes 1 and the denominator becomes ~\\cosh x+\\sinh x=e^x~.",
  "The reciprocal is ~1/8~.");
ask("Choose a valid value","Which of these could equal ~\\tanh x~ for a real x?",
  e,start(2,0),"~-5/7~","Use ~z^2>0~ and ~\\tanh x=(z^2-1)/(z^2+1)~.",
  "The denominator is larger than the absolute value of the numerator, so the value is strictly between ~-1~ and 1.",
  "Only ~-5/7~ qualifies. It gives ~z^2=1/6~, a possible positive value.",["~-1~","~5/4~","~-5/7~","~1~"]);
ask("Find a missing reciprocal","Given ~\\tanh u=3/5~, obtain ~\\operatorname{cosech}u~ without finding u.",
  e,start(1,0),"4/3","Use the quotient to recover ~e^u~ first.",
  "The ratio gives ~e^{2u}=4~, so ~e^u=2~. Then ~\\sinh u=(2-1/2)/2=3/4~.",
  "The reciprocal is ~4/3~.");

section("Exit check",undefined,7,[28,29,30],
  "Choose the shortest exact route. Distinguish the hyperbolic reciprocals from the original functions and retain the domain conditions.",
  ["Check an exact answer","If ~e^x=7~, then ~\\cosh x=25/7~ and ~\\sinh x=24/7~. Check the sum is 7 and the difference is ~1/7~. A sign error in either value would fail this check."]);
ask("Exit · an even value","Evaluate ~\\cosh(-\\ln3)~.",
  a,start(-2,1),"5/3","A change of sign interchanges the two terms.",
  "The half sum is ~(1/3+3)/2~.",
  "This is ~10/6=5/3~.");
ask("Exit · a reciprocal pair","Give ~\\tanh(\\ln4)~ then ~\\coth(\\ln4)~.",
  c,start(3,1),["15/17","17/15"],"Use the square of the exponential.",
  "Here ~z^2=16~, so the first ratio is ~(16-1)/(16+1)=15/17~.",
  "Its reciprocal is defined and equals ~17/15~.","ordered");
ask("Exit · recover the sign","Given ~\\cosh t+\\sinh t=1/4~, find ~\\sinh t~.",
  d,start(-3,0),"-15/8","Find the other combination first.",
  "Since ~e^t=1/4~, the difference ~\\cosh t-\\sinh t~ equals 4.",
  "Subtract to get ~2\\sinh t=1/4-4~, hence ~\\sinh t=-15/8~.");

export const fp2HyperbolicDefinitionsDeck=assemble(advancedLessons.find(l=>l.id==="fp2HyperbolicDefinitions")!,groups,cards,{model:a,seed:start(1,0)},{
  hook:"How can a single positive number determine six functions, and why do two of them sometimes fail?",
  objective:"Define all six hyperbolic functions and use reciprocal exponentials to compute and recover exact values.",
  success:"I can rewrite a hyperbolic expression in terms of a positive exponential and check all divisions.",
  codes:"9231 Further Pure Mathematics 2 · 2.1 Hyperbolic functions · Exponential definitions",
  homework:"Calculate all six functions for ~x=\\ln(5/2)~. Given ~\\cosh u+\\sinh u=2/9~, recover both values. Simplify ~\\operatorname{sech}x/(1-\\tanh x)~ for real x and justify its domain.",
  examples,notes:[
    ["Input","Set ~z=e^x>0~ and ~e^{-x}=1/z~."],
    ["Basic pair","Sinh is the half difference. Cosh is the half sum."],
    ["Denominators","Sech and tanh divide by cosh, which is always positive."],
    ["Exclusion","Cosech and coth divide by sinh and require ~x\\ne0~."],
    ["Reconstruction","Use ~\\cosh x\\pm\\sinh x=e^{\\pm x}~ to recover the reciprocal pair."]
  ]
});
