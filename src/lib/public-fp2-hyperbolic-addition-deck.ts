import {advancedLessons} from "./public-advanced-lessons";
import type {FP2HyperbolicAdditionModel} from "./public-fp2-hyperbolic-addition-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2HyperbolicAdditionModel>();
const a="fp2AddSinh",b="fp2AddCosh",c="fp2AddTanh",d="fp2AddDouble",e="fp2AddTriple";
const start=(...v:number[])=>[...v,0];

section("Build the sinh addition law",undefined,10,[1,2,4],
  "Expand the products, then collect the surviving exponentials. To subtract an argument, use that sinh is odd and cosh is even.",
  ["What cancels?","In ~\\sinh a\\cosh b+\\cosh a\\sinh b~ the terms in ~e^{a-b}~ and ~e^{-a+b}~ cancel. The remaining terms give ~\\frac14(2e^{a+b}-2e^{-a-b})=\\sinh(a+b)~. Replace b by ~-b~ to get ~\\sinh(a-b)=\\sinh a\\cosh b-\\cosh a\\sinh b~."]);
ask("Collect the two products","Suppose ~\\sinh a=4/3,\\ \\cosh a=5/3,\\ \\sinh b=3/4,\\ \\cosh b=5/4~. Find ~\\sinh(a+b)~.",
  a,start(2,0),"35/12","Pair each sinh with the other cosh.",
  "The first product is ~(4/3)(5/4)=20/12~.",
  "The second is ~(5/3)(3/4)=15/12~. Add to obtain ~35/12~.");
ask("Reverse one sign","Given ~a=\\ln3~ and ~b=\\ln2~, find ~\\sinh(a-b)~.",
  a,start(2,1),"5/12","Either subtract the two products or combine the logarithms.",
  "We have ~e^{a-b}=3/2~ and ~e^{b-a}=2/3~.",
  "The half difference is ~(3/2-2/3)/2=5/12~.");
ask("Find a cancellation","For which positive z is ~\\sinh(\\ln z+\\ln2)=0~?",
  a,start(-1,0),"1/2","Sinh vanishes only at zero.",
  "We need ~\\ln(2z)=0~.",
  "This gives ~2z=1~, so ~z=1/2~.");
ask("Keep the order of subtraction","Find ~\\sinh b\\cosh a-\\cosh b\\sinh a~ if ~a=\\ln6,\\ b=\\ln2~.",
  a,start(-2,1),"-4/3","The first sinh identifies the first argument.",
  "This is ~\\sinh(b-a)=\\sinh(\\ln(1/3))~.",
  "Taking the half difference gives ~(1/3-3)/2=-4/3~.");
ask("Eliminate the sum","Simplify ~\\sinh(a+b)+\\sinh(a-b)~.",
  a,start(1,0),"~2\\sinh a\\cosh b~","Expand both expressions with the same first argument.",
  "The terms in ~\\cosh a\\sinh b~ cancel.",
  "The two copies of ~\\sinh a\\cosh b~ add, giving ~2\\sinh a\\cosh b~.",["~2\\cosh a\\sinh b~","~2\\sinh a\\cosh b~","~2\\sinh a\\sinh b~","~\\sinh(2a)~"]);

section("Match the signs in cosh",undefined,10,[6,7,9,10],
  "The formula is ~\\cosh(a\\pm b)=\\cosh a\\cosh b\\pm\\sinh a\\sinh b~. In particular the sum has a plus sign between the products.",
  ["Verify the plus sign","Expand ~\\cosh a\\cosh b+\\sinh a\\sinh b~. The mixed exponentials cancel and ~\\frac14(2e^{a+b}+2e^{-a-b})~ remains. This is ~\\cosh(a+b)~. A difference between the products instead keeps the mixed exponentials."]);
ask("A sum of logarithms","Evaluate ~\\cosh(\\ln3+\\ln2)~.",
  b,start(2,0),"37/12","The combined exponential is 6.",
  "We have ~\\cosh(\\ln6)=(6+1/6)/2~.",
  "Combining the fractions gives ~37/12~.");
ask("An exact difference","Given ~\\cosh a=5/3,\\ \\sinh a=4/3,\\ \\cosh b=5/4,\\ \\sinh b=3/4~, find ~\\cosh(a-b)~.",
  b,start(2,1),"13/12","Subtract the product of the two sinh values.",
  "The cosh product is ~25/12~, and the sinh product is 1.",
  "Their difference is ~13/12~.");
ask("Locate the minimum","Find the least value of ~5\\cosh x+3\\sinh x~.",
  b,start(-1,0),4,"Use ~\\cosh(\\ln2)=5/4~ and ~\\sinh(\\ln2)=3/4~.",
  "Factor out 4 to write the expression as ~4\\cosh(x+\\ln2)~.",
  "The minimum of cosh is 1 at input zero. The least value is 4 at ~x=-\\ln2~.");
ask("Use two measured heights","If ~\\cosh(a+b)=7~ and ~\\cosh(a-b)=3~, find ~\\sinh a\\sinh b~.",
  b,start(1,1),2,"Subtract the two expansions.",
  "The cosh products cancel, leaving ~2\\sinh a\\sinh b=7-3=4~.",
  "Divide by 2 to get 2.");
ask("Isolate the other product","If ~\\cosh(u+v)=11~ and ~\\cosh(u-v)=5~, calculate ~\\cosh u\\cosh v~.",
  b,start(0,0),8,"Use the sum of the equations.",
  "Adding leaves ~2\\cosh u\\cosh v=11+5~.",
  "The product is ~16/2=8~.");

section("Divide to get tanh",undefined,11,[11,12,14,15],
  "Divide the expansion of sinh by that of cosh, then divide top and bottom by ~\\cosh a\\cosh b~. The signs in numerator and denominator agree.",
  ["Why the denominator stays non-zero","Write ~p=\\tanh a,\\ q=\\tanh b~. The result is ~\\tanh(a\\pm b)=(p\\pm q)/(1\\pm pq)~. Because ~\\lvert p\\rvert,\\lvert q\\rvert<1~, both denominators are positive. With ~p=1/2,\\ q=1/3~ the sum gives ~5/7~."]);
ask("Follow the denominator","For ~\\tanh a=1/2~ and ~\\tanh b=1/3~, find the denominator ~1+\\tanh a\\tanh b~ in the addition formula.",
  c,start(2,0),"7/6","Multiply the two fractions first.",
  "Their product is ~1/6~.",
  "Adding one gives ~7/6~.");
ask("Take a difference","For ~\\tanh a=1/2~ and ~\\tanh b=1/3~, find ~\\tanh(a-b)~.",
  c,start(2,1),"1/5","Use a minus sign above and below the fraction bar.",
  "The numerator is ~1/2-1/3=1/6~ and the denominator is ~1-1/6=5/6~.",
  "Their ratio is ~1/5~.");
ask("Add opposite signs","Given ~\\tanh a=-1/2~ and ~\\tanh b=1/3~, find ~\\tanh(a+b)~.",
  c,start(-2,0),"-1/5","The product in the denominator is negative.",
  "The numerator is ~-1/6~ and the denominator is ~5/6~.",
  "Division gives ~-1/5~.");
ask("Avoid a circular sign","For ~\\tanh a=3/4,\\ \\tanh b=1/3~, evaluate ~\\tanh(a-b)~.",
  c,start(3,1),"5/9","Keep subtraction in the denominator too.",
  "Compute ~3/4-1/3=5/12~ and ~1-(3/4)(1/3)=3/4~.",
  "Thus ~\\tanh(a-b)=(5/12)/(3/4)=5/9~.");
ask("Recover the first ratio","Suppose ~\\tanh(a+b)=7/13~ and ~\\tanh b=1/3~. Find ~\\tanh a~.",
  c,start(1,0),"1/4","Subtract b from the whole argument.",
  "The difference formula gives ~(7/13-1/3)/(1-7/39)~.",
  "This simplifies to ~(8/39)/(32/39)=1/4~.");

section("Double the argument",undefined,10,[16,17,19],
  "Put ~b=a~ in each sum. Then ~\\sinh 2a=2\\sinh a\\cosh a~, ~\\cosh 2a=\\cosh^2a+\\sinh^2a~ and ~\\tanh 2a=2\\tanh a/(1+\\tanh^2a)~.",
  ["Pick a useful square","Using ~\\cosh^2a-\\sinh^2a=1~, replace either square in the sum for ~\\cosh 2a~. The alternatives are ~2\\cosh^2a-1~ and ~1+2\\sinh^2a~. If ~\\sinh a=-4/3~, the second gives ~41/9~."]);
ask("A signed double value","Given ~\\sinh t=-4/3~ find ~\\sinh(2t)~.",
  d,start(-3,0),"-40/9","Cosh is positive at negative inputs.",
  "The identity gives ~\\cosh t=\\sqrt{1+16/9}=5/3~.",
  "The double formula gives ~2(-4/3)(5/3)=-40/9~.");
ask("Double without a sign choice","If ~\\cosh u=7/3~, evaluate ~\\cosh(2u)~.",
  d,start(2,1),"89/9","Use only the given function.",
  "We have ~\\cosh(2u)=2\\cosh^2u-1~.",
  "Thus ~2(49/9)-1=89/9~.");
ask("A double ratio","Given ~\\tanh t=2/5~, find ~\\tanh(2t)~.",
  d,start(2,0),"20/29","Double the numerator but square in the denominator.",
  "The numerator is ~4/5~ and the denominator is ~1+4/25=29/25~.",
  "The quotient is ~20/29~.");
ask("Work back to a square","If ~\\cosh(2v)=23~, find ~\\sinh^2v~.",
  d,start(1,1),11,"Use the double identity with a plus one.",
  "We have ~1+2\\sinh^2v=23~.",
  "Subtract one and halve to obtain 11.");
ask("Reduce a half argument","For ~x\\ne0~, which expression equals ~(\\cosh x-1)/\\sinh x~?",
  d,start(-1,0),"~\\tanh(x/2)~","Put ~u=x/2~ and rewrite both numerator and denominator.",
  "The ratio is ~2\\sinh^2u/(2\\sinh u\\cosh u)~.",
  "The condition permits cancellation, leaving ~\\tanh u=\\tanh(x/2)~.",["~\\tanh(x/2)~","~\\coth(x/2)~","~2\\tanh x~","~\\sinh(x/2)~"]);

section("Build triples and product identities",undefined,12,[21,22,24,26],
  "Write ~3x=2x+x~ to obtain a cubic. To combine two different arguments use their mean and half difference.",
  ["Derive a cubic for sinh","Expand ~\\sinh(2x+x)=\\sinh2x\\cosh x+\\cosh2x\\sinh x~. This becomes ~2\\sinh x(1+\\sinh^2x)+(1+2\\sinh^2x)\\sinh x~. Collect to get ~3\\sinh x+4\\sinh^3x~."]);
ask("A triple value","If ~\\sinh x=1/2~, find ~\\sinh(3x)~.",
  e,start(2,0),2,"Use the cubic with positive coefficients.",
  "Substitute to obtain ~3(1/2)+4(1/2)^3~.",
  "The terms are ~3/2~ and ~1/2~, summing to 2.");
ask("The sign in the cubic","Given ~\\sinh v=-1~, evaluate ~\\sinh(3v)~.",
  e,start(-2,0),-7,"Both odd powers keep the sign.",
  "Use ~3\\sinh v+4\\sinh^3v~.",
  "This gives ~-3-4=-7~.");
ask("Find the linear coefficient","Write ~\\cosh(3t)=4\\cosh^3t+k\\cosh t~. Find k.",
  e,start(3,1),-3,"Expand ~\\cosh(2t+t)~ and eliminate the sinh square.",
  "Writing ~C=\\cosh t~, the expansion becomes ~(2C^2-1)C+2(C^2-1)C~.",
  "Collecting gives ~4C^3-3C~, so ~k=-3~.");
ask("Evaluate the other cubic","Given ~\\cosh t=3/2~, evaluate ~\\cosh(3t)~.",
  e,start(1,1),9,"Use the cubic in cosh alone.",
  "Substitute to get ~4(27/8)-3(3/2)~.",
  "The result is ~27/2-9/2=9~.");
ask("Recover the centre","Write ~\\sinh(9x)+\\sinh(3x)=2\\sinh(mx)\\cosh(3x)~ for all x. Find m.",
  e,start(2,0),6,"Write the arguments as a centre plus or minus the same amount.",
  "The centre is ~(9x+3x)/2=6x~ and the half difference is ~3x~.",
  "Adding the two expanded values gives ~2\\sinh(6x)\\cosh(3x)~, hence ~m=6~.");
ask("A difference of cosh values","For real ~x\\ne0~, simplify ~\\frac{\\cosh(5x)-\\cosh x}{\\sinh(3x)\\sinh(2x)}~.",
  e,start(-1,1),2,"Write the arguments as ~3x+2x~ and ~3x-2x~.",
  "Subtract the two expansions to get ~2\\sinh(3x)\\sinh(2x)~.",
  "Both factors are non-zero. The ratio is 2.");
ask("Collapse a long product","For ~x\\ne0~, evaluate ~\\frac{\\sinh(4x)}{\\sinh x\\cosh x\\cosh(2x)}~.",
  e,start(1,0),4,"Apply the double formula twice.",
  "We have ~\\sinh(4x)=2\\sinh(2x)\\cosh(2x)=4\\sinh x\\cosh x\\cosh(2x)~.",
  "The non-zero common product cancels to give 4.");

section("Exit check",undefined,7,[28,29,30],
  "Identify the argument structure before inserting numbers. Check any cancellation against the original domain.",
  ["An efficient difference","In ~\\sinh(5x)\\cosh(2x)-\\cosh(5x)\\sinh(2x)~, the order of the sinh factors signals ~5x-2x~. Hence the expression is ~\\sinh(3x)~ without expanding a cubic."]);
ask("Exit · collect a difference","Find ~\\cosh(\\ln10)\\cosh(\\ln2)-\\sinh(\\ln10)\\sinh(\\ln2)~.",
  b,start(1,1),"13/5","Collect the difference before calculating.",
  "The expression is ~\\cosh(\\ln10-\\ln2)=\\cosh(\\ln5)~.",
  "This equals ~(5+1/5)/2=13/5~.");
ask("Exit · one small ratio","Given ~\\tanh a=-1/4,\\ \\tanh b=1/3~, find ~\\tanh(a+b)~.",
  c,start(-1,0),"1/11","The denominator is less than one.",
  "The numerator is ~1/12~ and the denominator is ~1-1/12=11/12~.",
  "Their quotient is ~1/11~.");
ask("Exit · a negative triple","Given ~\\sinh x=-1/2~, find ~\\sinh(3x)~.",
  e,start(-2,0),-2,"Use the odd cubic formula.",
  "Compute ~3(-1/2)+4(-1/2)^3~.",
  "This simplifies to ~-3/2-1/2=-2~.");

export const fp2HyperbolicAdditionDeck=assemble(advancedLessons.find(l=>l.id==="fp2HyperbolicAddition")!,groups,cards,{model:a,seed:start(2,0)},{
  hook:"Is it quicker to expand two large products or recognise the single argument they conceal?",
  objective:"Derive the addition and subtraction laws, rebuild double and triple arguments and choose a suitable product identity.",
  success:"I can justify the signs in a hyperbolic formula and use the argument structure to shorten a calculation.",
  codes:"9231 Further Pure Mathematics 2 · 2.1 Hyperbolic functions · Addition and multiple arguments",
  homework:"Find ~\\tanh(a-b)~ for ~\\tanh a=-2/3~ and ~\\tanh b=1/4~. Prove ~\\cosh(4x)=8\\cosh^4x-8\\cosh^2x+1~. Simplify ~(\\sinh(7x)-\\sinh x)/\\sinh(3x)~ on its domain.",
  examples,notes:[
    ["Subtraction","Use odd sinh and even cosh to replace the second argument by its negative."],
    ["Tanh","The signs match in the numerator and denominator of the addition formula."],
    ["Doubling","Choose a form of ~\\cosh(2x)~ containing the square already known."],
    ["Tripling","The linear term is positive in the sinh cubic and negative in the cosh cubic."],
    ["Products","Write two arguments as their mean plus and minus their half difference."]
  ]
});
