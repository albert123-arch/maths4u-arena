import {advancedLessons} from "./public-advanced-lessons";
import type {FP2HyperbolicMixedModel} from "./public-fp2-hyperbolic-mixed-problems-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2HyperbolicMixedModel>();
const a="fp2MixedInverse",b="fp2MixedSign",c="fp2MixedFold",d="fp2MixedCross",e="fp2MixedDouble";
const start=(...v:number[])=>[...v,0];

section("Combine inverse values",undefined,10,[1,2,4],
  "Introduce real arguments, apply a direct addition identity and use injectivity to return to an inverse value. Show that any new inverse input lies in its domain.",
  ["A sum inside inverse tanh","Put ~A=\\tanh^{-1}p~ and ~B=\\tanh^{-1}q~ with ~\\lvert p\\rvert,\\lvert q\\rvert<1~. Then ~\\tanh(A+B)=(p+q)/(1+pq)~. This ratio lies in ~(-1,1)~ because it is the tanh of a real number. Thus ~A+B=\\tanh^{-1}((p+q)/(1+pq))~."]);
ask("Combine two fractions","Write ~\\tanh^{-1}(1/4)+\\tanh^{-1}(1/2)=\\tanh^{-1}r~. Find r.",
  a,start(1,0),"2/3","Apply tanh to the whole sum.",
  "The ratio is ~(1/4+1/2)/(1+1/8)~.",
  "This gives ~(3/4)/(9/8)=2/3~, inside the required interval.");
ask("Turn a difference into one value","Find r if ~\\tanh^{-1}(3/4)-\\tanh^{-1}(1/2)=\\tanh^{-1}r~.",
  a,start(3,1),"2/5","Use a minus sign in both parts.",
  "We have ~r=(3/4-1/2)/(1-3/8)~.",
  "The result is ~(1/4)/(5/8)=2/5~.");
ask("Opposite inverse arguments","Solve ~\\tanh^{-1}x+\\tanh^{-1}(1/2)=0~.",
  a,start(-2,0),"-1/2","The denominator of the sum formula cannot vanish in the allowed interval.",
  "The combined argument must be zero, so ~x+1/2=0~.",
  "The value ~x=-1/2~ is valid. The two inverse values are opposites.");
ask("Recover a missing input","Solve ~\\tanh^{-1}x+\\tanh^{-1}(1/2)=\\tanh^{-1}(1/3)~.",
  a,start(-1,0),"-1/5","Move the known inverse to the other side.",
  "Apply the difference law to get ~x=(1/3-1/2)/(1-1/6)~.",
  "This gives ~x=-1/5~, which lies in the domain.");
ask("Check a proposed input","For real ~-1<p,q<1~, which expression equals ~(1+pq)^2-(p+q)^2~?",
  a,start(2,0),"~(1-p^2)(1-q^2)~","Expand both squares and cancel the mixed terms.",
  "The difference is ~1-p^2-q^2+p^2q^2~.",
  "Factor to get ~(1-p^2)(1-q^2)>0~. Hence the combined argument has magnitude less than one.",["~(1+p^2)(1+q^2)~","~(1-p^2)(1-q^2)~","~(p-q)^2~","~1-p^2q^2~"]);

section("Guard the principal sign",undefined,10,[6,7,9,10],
  "For a difference of inverse cosh values the order matters. Applying cosh can lose a sign. Identify the sign first or keep an absolute value when returning to the principal branch.",
  ["A safe difference formula","For ~a,b\\ge1~ write ~A=\\cosh^{-1}a,\\ B=\\cosh^{-1}b~. Both are non-negative so ~\\sinh A=\\sqrt{a^2-1}~ and ~\\sinh B=\\sqrt{b^2-1}~. Thus ~\\cosh(A-B)=ab-\\sqrt{a^2-1}\\sqrt{b^2-1}~. Applying inverse cosh gives ~\\lvert A-B\\rvert~."]);
ask("A negative difference","If ~A=\\cosh^{-1}2~ and ~B=\\cosh^{-1}5~, which expression equals ~\\cosh^{-1}(\\cosh(A-B))~?",
  b,start(-2,0),"~B-A~","Compare the two principal arguments.",
  "Inverse cosh is increasing and ~2<5~, so ~A<B~.",
  "The outer composition gives ~\\lvert A-B\\rvert=B-A~.",["~A-B~","~A+B~","~B-A~","~-(A+B)~"]);
ask("Reconstruct a direct value","For ~A=\\cosh^{-1}(5/3)~ and ~B=\\cosh^{-1}(5/4)~, find ~\\cosh(A-B)~.",
  b,start(1,1),"13/12","Both inverse values have non-negative sinh.",
  "The corresponding sinh values are ~4/3~ and ~3/4~.",
  "The difference identity gives ~25/12-(4/3)(3/4)=13/12~.");
ask("A contact at the corner","Solve ~\\cosh^{-1}(\\cosh(x-\\ln2))=0~. Give ~e^x~.",
  b,start(0,1),2,"The absolute value must vanish.",
  "The equation becomes ~\\lvert x-\\ln2\\rvert=0~, hence ~x=\\ln2~.",
  "Exponentiating gives 2.");
ask("Two branches, two logarithms","Solve ~\\cosh^{-1}(\\cosh(x-\\ln2))=\\ln3~. Give ~e^x~ for both roots in increasing order.",
  b,start(-4,1),["2/3",6],"Separate the absolute value into two signs.",
  "We have ~x=\\ln2\\pm\\ln3~.",
  "Exponentiating gives ~2/3~ and 6, corresponding to ~\\ln(2/3)~ and ~\\ln6~.","ordered");
ask("When may we omit the modulus?","For which x does ~\\cosh^{-1}(\\cosh(x-\\ln2))=x-\\ln2~ hold?",
  b,start(4,0),"~x\\ge\\ln2~","Check where the intended output is non-negative.",
  "The left side equals ~\\lvert x-\\ln2\\rvert~.",
  "It equals the signed value precisely when ~x-\\ln2\\ge0~, including equality.",["All real x","~x<\\ln2~","~x>0~","~x\\ge\\ln2~"]);

section("Count solutions after a fold",undefined,11,[11,12,14,15],
  "For ~\\lvert\\cosh x-h\\rvert=k~, a negative k is impossible. Otherwise test both levels ~h+k~ and ~h-k~. Count coincident levels only once and check each against 1.",
  ["The three-root case","For ~\\lvert\\cosh x-4\\rvert=3~, the levels are 7 and 1. The first gives ~x=\\pm\\ln(7+\\sqrt{48})~ and the second gives zero. The contact on the axis contributes one root."]);
ask("A zero-height fold","How many real roots satisfy ~\\lvert\\cosh x-2\\rvert=0~?",
  c,start(0,0),2,"The two formal cases produce the same equation.",
  "We need only ~\\cosh x=2~.",
  "The level is above 1 and gives two opposite roots.");
ask("Four crossings","How many real roots satisfy ~\\lvert\\cosh x-3\\rvert=1~?",
  c,start(1,1),4,"Compute both cosh levels.",
  "The levels are ~3-1=2~ and ~3+1=4~.",
  "Each is above 1. Each gives two distinct roots, four in total.");
ask("One contact and two crossings","How many distinct solutions does ~\\lvert\\cosh x-3\\rvert=2~ have?",
  c,start(2,1),3,"Check whether one level is the minimum.",
  "We have ~\\cosh x=1~ or ~\\cosh x=5~.",
  "The first gives zero alone. The other gives two opposite roots, so the count is three.");
ask("An invalid lower branch","Find the positive solution of ~\\lvert\\cosh x-2\\rvert=3~.",
  c,start(3,0),"~\\ln(5+\\sqrt{24})~","Discard any cosh level below 1.",
  "The possible levels are ~-1~ and 5. Only 5 survives.",
  "The positive argument is ~\\cosh^{-1}5=\\ln(5+\\sqrt{24})~.",["~\\ln(5+\\sqrt{24})~","~\\ln(5-\\sqrt{24})~","~\\ln(3+\\sqrt8)~","No positive solution"]);
ask("Determine the height from a count","For ~k\\ge0~, ~\\lvert\\cosh x-6\\rvert=k~ has exactly three real solutions. Find k.",
  c,start(1,0),5,"Exactly one level must give a single point.",
  "The upper level is always above 1. For three distinct roots the lower level must be 1.",
  "Thus ~6-k=1~, giving ~k=5~. The upper level 11 contributes the other two roots.");

section("Intersect two curves",undefined,10,[16,17,19],
  "When two hyperbolic curves meet, collect the exponentials and solve for a positive variable. Inspect the discriminant and the signs of the roots before counting crossings.",
  ["A general intersection","For ~3\\sinh x=2\\cosh x+k~ let ~z=e^x~. Multiplying by ~2z~ gives ~z^2-2kz-5=0~. The product is negative, so exactly one root is positive. It is ~k+\\sqrt{k^2+5}~, giving one intersection for every real k."]);
ask("An exact crossing","Solve ~3\\sinh x=2\\cosh x+2~. Give ~e^x~.",
  d,start(2,0),5,"Write the positive exponential quadratic.",
  "We have ~z^2-4z-5=(z-5)(z+1)=0~.",
  "Reject ~-1~, leaving ~z=5~, so ~x=\\ln5~.");
ask("Locate the common point","The curves ~y=3\\sinh x~ and ~y=2\\cosh x-2~ meet once. Find the coordinates of the intersection.",
  d,start(-2,0),[0,0],"Try solving for the positive exponential.",
  "The quadratic ~z^2+4z-5=(z-1)(z+5)~ gives only ~z=1~.",
  "Therefore ~x=0~ and ~y=3\\sinh0=0~.","ordered");
ask("Exchange the coefficients","For ~2\\sinh x=3\\cosh x-3~, give both possible values of ~e^x~ in increasing order.",
  d,start(-3,1),[1,5],"Reverse the sign of the quadratic after collecting terms.",
  "We obtain ~z^2-6z+5=(z-1)(z-5)=0~.",
  "Both roots are positive, giving ~x=0~ or ~x=\\ln5~.","ordered");
ask("Two algebraic roots but no crossing","How many real intersections do ~y=2\\sinh x~ and ~y=3\\cosh x+3~ have?",
  d,start(3,1),0,"Positive discriminant alone is insufficient.",
  "With ~z=e^x~ the quadratic is ~z^2+6z+5=0~.",
  "Its roots are ~-1,-5~, both negative. Neither supplies a real x.");
ask("The tangent threshold","At which k does ~2\\sinh x=3\\cosh x+k~ have precisely one real solution?",
  d,start(-2,1),"~-\\sqrt5~","A repeated exponential root must also be positive.",
  "The quadratic is ~z^2+2kz+5=0~. A repeated root requires ~k^2=5~.",
  "The repeated root is ~-k~. Only ~k=-\\sqrt5~ makes it positive.",["~\\sqrt5~","~-\\sqrt5~","~0~","~-5~"]);

section("Combine identities with domains",undefined,12,[21,22,24,26],
  "A formula obtained by cancellation can have a larger natural domain than the original question. Establish the identity on the correct interval before using it to solve an equation.",
  ["A rational expression with a hidden restriction","Put ~t=\\tanh^{-1}x~ where ~-1<x<1~. Then ~\\tanh(2t)=2x/(1+x^2)~. The rational expression by itself accepts all real x. The original expression still excludes both endpoints and all points beyond them."]);
ask("Double an inverse argument","Evaluate ~\\tanh(2\\tanh^{-1}(1/2))~.",
  e,start(2,0),"4/5","Use the double formula directly with the given ratio.",
  "The numerator is 1 and the denominator is ~1+1/4=5/4~.",
  "Division gives ~4/5~.");
ask("Retain an odd sign","Evaluate ~\\tanh(2\\tanh^{-1}(-3/4))~.",
  e,start(-3,0),"-24/25","Only the numerator changes sign.",
  "We have ~2x=-3/2~ and ~1+x^2=25/16~.",
  "Their ratio is ~-24/25~.");
ask("Solve within the true domain","Solve ~\\tanh(2\\tanh^{-1}x)=4/5~ for real x.",
  e,start(1,1),"1/2","Test the roots of the rational equation against the inverse domain.",
  "Clearing ~2x/(1+x^2)=4/5~ gives ~2x^2-5x+2=(2x-1)(x-2)=0~.",
  "The value 2 is outside ~(-1,1)~. Only ~x=1/2~ remains.");
ask("Test a tempting shortcut","How many real values of x satisfy ~\\tanh(2\\tanh^{-1}x)=2x~?",
  e,start(0,1),1,"Do not divide by x.",
  "The allowed inputs satisfy ~2x=2x(1+x^2)~.",
  "This gives ~2x^3=0~, so the only root is zero.");
ask("A different outer function","For ~u=\\tanh^{-1}(3/5)~ find ~\\cosh(2u)~.",
  e,start(-1,0),"17/8","Divide the sum and difference of the fundamental squares by cosh squared.",
  "This gives ~\\cosh(2u)=(1+\\tanh^2u)/(1-\\tanh^2u)~.",
  "Substitute to obtain ~(34/25)/(16/25)=17/8~.");
ask("Change the inverse","If ~t=\\sinh^{-1}(3/4)~, find ~\\sinh(2t)~.",
  e,start(3,0),"15/8","Cosh is the positive square root.",
  "We have ~\\sinh t=3/4~ and ~\\cosh t=5/4~.",
  "Thus ~2\\sinh t\\cosh t=2(3/4)(5/4)=15/8~.");
ask("One argument, two representations","Solve ~\\tanh^{-1}x=\\sinh^{-1}(4/3)~.",
  e,start(2,1),"4/5","Call the common real value t.",
  "Then ~\\sinh t=4/3~ and ~\\cosh t=5/3~.",
  "So ~x=\\tanh t=(4/3)/(5/3)=4/5~, inside the domain.");

section("Exit check",undefined,7,[28,29,30],
  "Decide whether to work with an inverse identity, the range of a graph or an exponential polynomial. State any branch restriction in the conclusion.",
  ["Recover a sum by applying sinh","For ~A=\\sinh^{-1}a,\\ B=\\sinh^{-1}b~, ~\\sinh(A+B)=a\\sqrt{1+b^2}+b\\sqrt{1+a^2}~. Cosh is positive for both arguments. Sinh is one-to-one, so we may take inverse sinh of the result with no branch ambiguity."]);
ask("Exit · combine a difference","Find r if ~\\tanh^{-1}(1/2)-\\tanh^{-1}(1/4)=\\tanh^{-1}r~.",
  a,start(1,1),"2/7","Combine using the subtraction identity.",
  "The numerator is ~1/4~ and the denominator is ~1-1/8=7/8~.",
  "Their ratio is ~2/7~, a valid input.");
ask("Exit · discard a level","How many distinct real roots satisfy ~\\lvert\\cosh x-3\\rvert=4~?",
  c,start(4,1),2,"One of the candidate levels is negative.",
  "The two values for cosh are ~7,-1~. Only 7 is possible.",
  "The two arguments are ~\\pm\\cosh^{-1}7~, giving two roots.");
ask("Exit · restore the exponential","Solve ~3\\sinh x=2\\cosh x~. Give ~e^{2x}~.",
  d,start(0,0),5,"Collect the coefficients of the positive and negative exponentials.",
  "Writing ~z=e^x~, we obtain ~z^2-5=0~.",
  "The allowed exponential is ~\\sqrt5~, so ~e^{2x}=5~ and ~x=\\frac12\\ln5~.");

export const fp2HyperbolicMixedDeck=assemble(advancedLessons.find(l=>l.id==="fp2HyperbolicMixed")!,groups,cards,{model:a,seed:start(1,0)},{
  hook:"When can applying a familiar direct function to an inverse equation erase essential information?",
  objective:"Prove inverse identities, track signs through even functions and choose between graph arguments and exponential substitution.",
  success:"I can recover every real solution, reject inadmissible candidates and explain where the restrictions come from.",
  codes:"9231 Further Pure Mathematics 2 · 2.1 Hyperbolic functions · Inverse identities and mixed problems",
  homework:"Prove the addition law for inverse tanh using logarithms and state its domain. Classify all real k by the number of solutions of ~\\lvert\\cosh x-5\\rvert=k~. Solve ~2\\sinh x=3\\cosh x-4~ exactly.",
  examples,notes:[
    ["Strategy","Name a suitable substitution and its range before calculating."],
    ["Inverses","An injective function preserves equality in both directions on its chosen domain."],
    ["Principal branch","Applying inverse cosh after cosh takes an absolute value."],
    ["Graphs","Count a contact once and reject levels outside the range."],
    ["Algebra","Test each exponential root for positivity before taking logarithms."]
  ]
});
