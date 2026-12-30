import {advancedLessons} from "./public-advanced-lessons";
import type {FP2HyperbolicLogarithmsModel} from "./public-fp2-inverse-hyperbolic-logarithms-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2HyperbolicLogarithmsModel>();
const a="fp2LogSinh",b="fp2LogCosh",c="fp2LogTanh",d="fp2LogReciprocal",e="fp2LogBack";
const start=(...v:number[])=>[...v,0];

section("Derive the inverse sinh form",undefined,10,[1,2,4],
  "Write ~y=\\sinh^{-1}a~ and ~z=e^y>0~. The equation ~z-1/z=2a~ leads to a quadratic. The exponential restriction chooses one root before any logarithm is taken.",
  ["The sign of the root","From ~z^2-2az-1=0~ obtain ~z=a\\pm\\sqrt{a^2+1}~. Since ~\\sqrt{a^2+1}>\\lvert a\\rvert~, only the plus sign gives a positive number. Hence ~y=\\ln(a+\\sqrt{a^2+1})~ for every real a."]);
ask("Build the quadratic","For ~y=\\sinh^{-1}(3/2)~ and ~z=e^y~, find the coefficient of z in the monic quadratic obtained from the definition.",
  a,start(3,0),-3,"Start with the half difference.",
  "The equation is ~z-1/z=3~. Multiply by the positive z.",
  "The result is ~z^2-3z-1=0~, giving coefficient ~-3~.");
ask("A negative target","Choose the correct real value of ~\\sinh^{-1}(-2)~.",
  a,start(-4,0),"~\\ln(\\sqrt5-2)~","Keep the exponential positive and below one.",
  "The exponential roots are ~-2\\pm\\sqrt5~.",
  "Only ~\\sqrt5-2~ is positive. Its logarithm is negative, as required.",["~\\ln(2+\\sqrt5)~","~\\ln(\\sqrt5-2)~","~\\ln(2-\\sqrt5)~","~-\\ln(\\sqrt5-2)~"]);
ask("Rationalise a logarithm","Write ~\\sinh^{-1}(-1)=-\\ln(1+\\sqrt n)~. Find n.",
  a,start(-2,1),2,"Multiply the positive root by its conjugate partner.",
  "The logarithmic form gives ~\\ln(\\sqrt2-1)~. The product ~(\\sqrt2-1)(\\sqrt2+1)=1~.",
  "Taking the logarithm of the reciprocal gives ~-\\ln(1+\\sqrt2)~, so ~n=2~.");
ask("A logarithm with a fraction","If ~y=\\sinh^{-1}(5/12)~, find ~e^y~.",
  a,start(1,1),"3/2","Combine the terms under a common denominator.",
  "We get ~e^y=5/12+\\sqrt{25/144+1}=(5+13)/12~.",
  "The positive value is ~3/2~, so ~y=\\ln(3/2)~.");
ask("Why one root must fail","For the quadratic in ~z=e^y~ arising from ~\\sinh y=a~, what is the product of its two roots?",
  a,start(0,0),-1,"Check the constant term after arranging the monic quadratic.",
  "The polynomial is ~z^2-2az-1~.",
  "Its roots multiply to ~-1~, so exactly one is positive.");

section("Choose the principal inverse cosh",undefined,10,[6,7,9,10],
  "For ~y=\\cosh^{-1}a~ require ~a\\ge1~ and ~y\\ge0~. Now ~z=e^y\\ge1~. Both quadratic roots are positive and the branch decides which is used.",
  ["Two positive roots, one inverse","From ~z+1/z=2a~ obtain ~z=a\\pm\\sqrt{a^2-1}~. The roots multiply to 1. When ~a>1~ only the larger exceeds 1. At ~a=1~ both coincide. Hence ~y=\\ln(a+\\sqrt{a^2-1})~."]);
ask("Choose a logarithm","Find ~\\cosh^{-1}2~.",
  b,start(4,0),"~\\ln(2+\\sqrt3)~","The selected exponential must be at least one.",
  "The roots of ~z^2-4z+1=0~ are ~2\\pm\\sqrt3~.",
  "The smaller root gives a negative logarithm. The principal value is ~\\ln(2+\\sqrt3)~.",["~\\ln(2-\\sqrt3)~","~\\ln(2+\\sqrt5)~","~\\ln(2+\\sqrt3)~","~\\pm\\ln(2+\\sqrt3)~"]);
ask("The repeated root","Evaluate ~\\cosh^{-1}1~ from its logarithmic form.",
  b,start(2,1),0,"At the endpoint the radical vanishes.",
  "The expression is ~\\ln(1+\\sqrt{1-1})~.",
  "This is ~\\ln1=0~.");
ask("A rational principal root","If ~y=\\cosh^{-1}(13/5)~, find ~e^y~.",
  b,start(5,1),5,"Use the plus sign and subtract 1 inside the radical.",
  "We have ~e^y=13/5+\\sqrt{169/25-1}~.",
  "The square root is ~12/5~, giving ~e^y=5~ and ~y=\\ln5~.");
ask("Recover the discarded root","The equation ~\\cosh y=17/8~ has a negative solution. Give ~e^y~ for this solution.",
  b,start(3,0),"1/4","This time the full equation permits the smaller root.",
  "The exponential roots are ~(17\\pm15)/8~, namely 4 and ~1/4~.",
  "The root ~1/4~ gives ~y=-\\ln4~, the requested negative solution.");
ask("Determine the domain first","What is the least real x for which ~\\cosh^{-1}(2x-7)~ is defined?",
  b,start(6,0),4,"Having a real square root alone does not suffice.",
  "The inverse requires ~2x-7\\ge1~, hence ~2x\\ge8~.",
  "Thus ~x=4~ is the least allowed input. It gives logarithm zero.");

section("Explain the half logarithm",undefined,11,[11,12,14,15],
  "Set ~y=\\tanh^{-1}a~ where ~-1<a<1~. In terms of ~w=e^{2y}~, the equation is ~a=(w-1)/(w+1)~. Solve for w first.",
  ["The missing factor of two","Rearranging gives ~(1-a)w=1+a~, hence ~w=(1+a)/(1-a)>0~. Taking logarithms gives ~2y=\\ln w~. Therefore ~y=\\frac12\\ln\\frac{1+a}{1-a}~. Both endpoint values are excluded."]);
ask("Recover the ratio","Set ~y=\\tanh^{-1}(1/2)~. Calculate ~e^{2y}~.",
  c,start(2,0),3,"Form one plus the argument over one minus it.",
  "The ratio is ~(1+1/2)/(1-1/2)~.",
  "It simplifies to ~3~, so ~y=\\frac12\\ln3~.");
ask("Invert an argument below zero","Express ~\\tanh^{-1}(-1/2)~ as ~k\\ln3~. Give k.",
  c,start(-2,1),"-1/2","The ratio inside the logarithm is less than one.",
  "We get ~\\frac12\\ln((1/2)/(3/2))=\\frac12\\ln(1/3)~.",
  "Thus the coefficient is ~-1/2~.");
ask("Combine two logarithms","For ~y=\\tanh^{-1}(3/5)~, find ~e^y~.",
  c,start(3,1),2,"The ratio first gives the square of the requested value.",
  "We have ~e^{2y}=(1+3/5)/(1-3/5)=4~.",
  "The positive square root gives ~e^y=2~.");
ask("The lower endpoint","At ~a=-1~, what prevents the formula ~\\frac12\\ln((1+a)/(1-a))~ from giving a real number?",
  c,start(-4,0),"Its logarithm has argument zero","Evaluate the fraction before taking the logarithm.",
  "At ~a=-1~ the numerator vanishes and the denominator is 2.",
  "The logarithm of zero has no real value.",["Its logarithm has argument zero","The denominator is zero","The square root is negative","Nothing prevents it"]);
ask("A difference of two inverse values","For ~y=\\tanh^{-1}(1/2)-\\tanh^{-1}(1/4)~, find ~e^{2y}~.",
  c,start(1,0),"9/5","A difference of logarithms gives a quotient.",
  "The two exponential ratios are 3 and ~5/3~.",
  "Their quotient is ~3/(5/3)=9/5~.");

section("Derive the reciprocal forms",undefined,10,[16,17,19],
  "Replace an inverse reciprocal by a familiar inverse at ~1/x~. Keep the original domain. With negative x, leave a square root over ~x^2~ in terms of ~\\lvert x\\rvert~ if simplifying it.",
  ["Negative input to inverse coth","For ~\\lvert x\\rvert>1~, ~\\coth^{-1}x=\\tanh^{-1}(1/x)=\\frac12\\ln((x+1)/(x-1))~. At ~x=-3~ the ratio is ~(-2)/(-4)=1/2~. The result is ~-\\frac12\\ln2~. Taking separate real logarithms of the two negative numbers would fail."]);
ask("Use a reciprocal inside inverse sinh","Write ~\\operatorname{cosech}^{-1}2=\\ln((1+\\sqrt n)/2)~. Find n.",
  d,start(2,0),5,"The inner argument of inverse sinh is one half.",
  "The positive root is ~1/2+\\sqrt{1/4+1}~.",
  "This becomes ~(1+\\sqrt5)/2~, giving ~n=5~.");
ask("Respect the sign of a denominator","Find the correct logarithm for ~\\operatorname{cosech}^{-1}(-1)~.",
  d,start(-2,0),"~\\ln(\\sqrt2-1)~","Use ~\\sinh^{-1}(1/x)~ and keep the positive radical.",
  "We have ~1/x=-1~, so the exponential is ~-1+\\sqrt{1+1}~.",
  "It is positive and below one. The logarithm is ~\\ln(\\sqrt2-1)~.",["~\\ln(1+\\sqrt2)~","~\\ln(\\sqrt2-1)~","~\\ln(1-\\sqrt2)~","~\\ln(-1-\\sqrt2)~"]);
ask("A positive inverse coth","If ~y=\\coth^{-1}2~, find ~e^{2y}~.",
  d,start(4,1),3,"First switch to inverse tanh.",
  "The new argument is ~1/2~, inside the open domain.",
  "The ratio is ~(2+1)/(2-1)=3~.");
ask("A negative inverse coth","Write ~\\coth^{-1}(-2)=\\frac12\\ln q~. Find q.",
  d,start(-4,1),"1/3","The numerator and denominator of the combined ratio are both negative.",
  "The ratio is ~(-2+1)/(-2-1)~.",
  "This simplifies to ~1/3~, giving a negative inverse value.");
ask("Include the principal restriction","For ~0<x\\le1~, which formula equals ~\\operatorname{sech}^{-1}x~?",
  d,start(1,0),"~\\ln((1+\\sqrt{1-x^2})/x)~","Begin with inverse cosh of the reciprocal.",
  "The formula is ~\\ln(1/x+\\sqrt{1/x^2-1})~.",
  "As x is positive, combine the terms into ~\\ln((1+\\sqrt{1-x^2})/x)~. The plus sign gives the principal value.",["~\\ln(x+\\sqrt{1+x^2})~","~\\ln((1-\\sqrt{1-x^2})/x)~","~\\ln((1+\\sqrt{1-x^2})/x)~","~\\ln(1/x)~"]);

section("Solve exact inverse equations",undefined,12,[21,22,24,26],
  "Where possible set the proposed logarithmic value equal to y, exponentiate and recover the input. Test that y actually lies in the range of the inverse.",
  ["A negative level needs a branch check","For ~\\sinh^{-1}x=-\\ln2~ take ~e^y=1/2~. The half difference gives ~x=(1/2-2)/2=-3/4~. For ~\\cosh^{-1}x=-\\ln2~ there is no real solution because this inverse cannot be negative."]);
ask("A double logarithm","Solve ~\\sinh^{-1}x=2\\ln2~.",
  e,start(2,0),"15/8","Rebuild the half difference with ~e^y=4~.",
  "We have ~x=(4-1/4)/2~.",
  "Thus ~x=15/8~. Its inverse sinh is ~\\ln4~.");
ask("A forbidden output","How many real solutions satisfy ~\\cosh^{-1}x=\\ln(1/2)~?",
  e,start(-1,1),0,"Check the sign on the right before exponentiating.",
  "We have ~\\ln(1/2)<0~.",
  "The range of inverse cosh is non-negative, so the equation has no solution.");
ask("A valid principal output","Solve ~\\cosh^{-1}(3x-1)=\\ln2~.",
  e,start(1,1),"3/4","Apply cosh since the given logarithm is non-negative.",
  "The input is ~3x-1=(2+1/2)/2=5/4~.",
  "Solving gives ~3x=9/4~, so ~x=3/4~. The inverse input is above 1.");
ask("A negative multiple","Solve ~\\sinh^{-1}(2x)=-2\\ln2~.",
  e,start(-2,0),"-15/16","The exponential of the right side is ~1/4~.",
  "The half difference gives ~2x=(1/4-4)/2=-15/8~.",
  "Dividing by 2 gives ~x=-15/16~.");
ask("An equation involving the ratio","Solve ~2\\tanh^{-1}x=\\ln7~.",
  e,start(1,0),"3/4","The factor of two cancels the half in the logarithmic form.",
  "The equation becomes ~(1+x)/(1-x)=7~, hence ~8x=6~.",
  "The root ~x=3/4~ is in the interval ~(-1,1)~.");
ask("A reciprocal input equation","Solve ~\\operatorname{sech}^{-1}x=\\ln4~.",
  e,start(2,1),"8/17","First recover cosh, then take the reciprocal.",
  "The value of ~\\cosh(\\ln4)~ is ~(4+1/4)/2=17/8~.",
  "Its reciprocal is ~8/17~, within the principal domain.");
ask("A ratio below one","Solve ~2\\coth^{-1}x=\\ln(1/4)~.",
  e,start(-1,0),"-5/3","Use one logarithm of a quotient.",
  "We get ~(x+1)/(x-1)=1/4~, so ~4x+4=x-1~.",
  "This yields ~x=-5/3~, valid because ~x<-1~.");

section("Exit check",undefined,7,[28,29,30],
  "Distinguish the three restrictions on an exponential root. Use positivity, the principal lower bound of one or a positive squared exponential as appropriate.",
  ["Check the selected root","At ~a=5/4~ the quadratic for inverse cosh has roots 2 and ~1/2~. Only ~\\ln2~ is non-negative. Substitution gives ~\\cosh(\\ln2)=5/4~ as required."]);
ask("Exit · a small exponential","If ~y=\\sinh^{-1}(-3/4)~, what is ~e^y~?",
  a,start(-3,0),"1/2","Keep the plus sign before the square root.",
  "We get ~-3/4+\\sqrt{9/16+1}=-3/4+5/4~.",
  "The result is ~1/2~ and the logarithm is negative.");
ask("Exit · two positive roots","If ~y=\\cosh^{-1}(5/3)~, find ~e^y~.",
  b,start(3,1),3,"Select the exponential at least one.",
  "The candidate roots are ~5/3\\pm4/3~.",
  "They are 3 and ~1/3~. The principal value requires 3.");
ask("Exit · restore a half log","Solve ~\\tanh^{-1}x=\\frac12\\ln(2/5)~.",
  c,start(-3,1),"-3/7","Exponentiate twice the given value.",
  "We have ~(1+x)/(1-x)=2/5~, so ~5+5x=2-2x~.",
  "This gives ~x=-3/7~, which lies inside the open interval.");

export const fp2HyperbolicLogarithmsDeck=assemble(advancedLessons.find(l=>l.id==="fp2HyperbolicLogarithms")!,groups,cards,{model:a,seed:start(3,0)},{
  hook:"Why can two positive exponential roots still give only one principal inverse value?",
  objective:"Derive logarithmic forms for inverse sinh, cosh and tanh and adapt them to reciprocal functions and exact equations.",
  success:"I can justify the sign of every chosen root and test the domain before separating or combining logarithms.",
  codes:"9231 Further Pure Mathematics 2 · 2.1 Hyperbolic functions · Logarithmic forms",
  homework:"Derive the formula for ~\\sinh^{-1}x~ from its exponential equation. Write ~\\coth^{-1}(-5)~ as one logarithm. Solve ~\\cosh^{-1}(2x+1)=\\ln3~ and check the input.",
  examples,notes:[
    ["Inverse sinh","~\\ln(x+\\sqrt{x^2+1})~ exists for all real x."],
    ["Inverse cosh","~\\ln(x+\\sqrt{x^2-1})~ uses ~x\\ge1~ and gives a non-negative output."],
    ["Inverse tanh","~\\frac12\\ln((1+x)/(1-x))~ needs ~-1<x<1~."],
    ["Reciprocal arguments","Substitute ~1/x~ into the appropriate inverse and check all restrictions."],
    ["Logarithms","A positive quotient can come from two negative factors. Keep it together in that case."]
  ]
});
