import {advancedLessons} from "./public-advanced-lessons";
import type {FP2HyperbolicEquationsModel} from "./public-fp2-hyperbolic-equations-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2HyperbolicEquationsModel>();
const a="fp2EqPositive",b="fp2EqBalance",c="fp2EqEven",d="fp2EqBound",e="fp2EqReciprocal";
const start=(...v:number[])=>[...v,0];

section("Keep only positive exponential roots",undefined,10,[1,2,4],
  "Set ~z=e^x>0~. Multiplying by z is safe. Solve the polynomial, test every root against the substitution, and give the real arguments as logarithms.",
  ["A quadratic with a rejected root","Solve ~4\\sinh x=3~. Multiplying ~2(z-1/z)=3~ by z gives ~(2z+1)(z-2)=0~. Reject ~-1/2~. The answer is ~x=\\ln2~, which gives ~4(2-1/2)/2=3~."]);
ask("A first exponential equation","Solve ~e^{2x}-e^x-2=0~. Give the value of ~e^x~.",
  a,start(-1,0),2,"Treat ~e^{2x}~ as the square of the substitution.",
  "Put ~z=e^x~ and factor ~z^2-z-2=(z-2)(z+1)~.",
  "Only ~z=2~ is positive, so ~x=\\ln2~.");
ask("A zero from factoring","How many real solutions satisfy ~e^{2x}=2e^x~?",
  a,start(0,0),1,"Check whether the common factor can vanish.",
  "Write ~z(z-2)=0~ with ~z=e^x>0~.",
  "The zero root is excluded. Only ~x=\\ln2~ remains.");
ask("One root written twice","Solve ~e^{2x}-4e^x+4=0~.",
  a,start(2,0),"~x=\\ln2~","Write the equation as a perfect square.",
  "We have ~(e^x-2)^2=0~, so ~e^x=2~.",
  "There is one distinct solution ~x=\\ln2~. Multiplicity does not produce another logarithm.",["~x=2~","~x=\\ln2~","~x=\\pm\\ln2~","No real solution"]);
ask("Two admissible logarithms","Solve ~e^{2x}-5e^x+6=0~. Give both possible values of ~e^x~ in increasing order.",
  a,start(3,1),[2,3],"Find two numbers with sum 5 and product 6.",
  "Factoring gives ~(e^x-2)(e^x-3)=0~.",
  "Both roots are positive. They give ~x=\\ln2~ and ~x=\\ln3~.","ordered");
ask("An input below zero","Solve ~6\\sinh x=-8~. Give the value of ~e^x~.",
  a,start(-2,1),"1/3","A negative x is allowed even though the exponential must be positive.",
  "From ~3(z-1/z)=-8~ obtain ~3z^2+8z-3=(3z-1)(z+3)=0~.",
  "Reject ~-3~. The root ~z=1/3~ gives ~x=-\\ln3~.");

section("Balance two exponentials",undefined,10,[6,7,9,10],
  "In a linear combination of sinh and cosh, collect the coefficients of ~e^x~ and ~e^{-x}~ separately. Inspect the resulting discriminant and root signs.",
  ["A tangent level","Solve ~5\\cosh x-3\\sinh x=4~. With ~z=e^x~ this becomes ~z+4/z=4~. Hence ~(z-2)^2=0~ and ~x=\\ln2~. Indeed ~z+4/z-4=(z-2)^2/z\\ge0~, so this is the unique contact with the minimum level."]);
ask("Split the coefficients","Write ~3\\cosh x-\\sinh x=z+a/z~ where ~z=e^x~. Find a.",
  b,start(3,0),2,"Remember the negative sign inside sinh.",
  "The coefficient of z is ~(3-1)/2=1~.",
  "The coefficient of ~1/z~ is ~(3+1)/2=2~.");
ask("Include the zero argument","Find the complete real solution set of ~3\\cosh x-\\sinh x=3~.",
  b,start(3,0),"~x=0~ or ~x=\\ln2~","The root ~z=1~ gives a valid logarithm.",
  "Using ~z=e^x~ gives ~z^2-3z+2=(z-1)(z-2)=0~.",
  "Both values are positive. Thus ~x=\\ln1=0~ or ~x=\\ln2~.",["~x=\\ln3~ only","~x=\\ln2~ only","~x=0~ or ~x=\\ln2~","~x=\\pm\\ln2~"]);
ask("A height below the curve","How many real roots does ~3\\cosh x-\\sinh x=2~ have?",
  b,start(2,0),0,"Use a discriminant before trying to take logarithms.",
  "With ~z=e^x~ we obtain ~z^2-2z+2=0~.",
  "Its discriminant is ~4-8=-4~. There are no real roots.");
ask("Check both exponential roots","Solve ~5\\cosh x-3\\sinh x=5~. Give the possible values of ~e^x~ in increasing order.",
  b,start(5,1),[1,4],"The sum and product of the roots are 5 and 4.",
  "The equation becomes ~z+4/z=5~, hence ~(z-1)(z-4)=0~.",
  "Both 1 and 4 are allowed, giving ~x=0~ and ~x=\\ln4~.","ordered");
ask("Use symmetry in the logarithms","The two real solutions of ~5\\cosh x-3\\sinh x=6~ are a and b. Find ~e^{a+b}~.",
  b,start(6,1),4,"Use a product of roots.",
  "The exponential roots satisfy ~z^2-6z+4=0~, so they are ~3\\pm\\sqrt5~, both positive.",
  "Their product is ~e^ae^b=4~. Thus ~e^{a+b}=4~.");

section("Use the range of cosh",undefined,11,[11,12,14,15],
  "Change a double argument into a square and set ~u=\\cosh x\\ge1~. Each root above one gives two opposite arguments. The value one gives just zero.",
  ["A double argument with three solutions","Solve ~\\cosh(2x)-6\\cosh x+5=0~. We get ~2(u-1)(u-2)=0~. The first root gives ~x=0~. From ~u=2~ obtain ~e^x=2\\pm\\sqrt3~. The positive reciprocal pair gives ~x=\\pm\\ln(2+\\sqrt3)~."]);
ask("Reject a smaller root","For ~2\\cosh^2x-5\\cosh x+2=0~, give the only possible value of ~\\cosh x~.",
  c,start(1,0),2,"Factor in ~u=\\cosh x~ before checking its range.",
  "We obtain ~(2u-1)(u-2)=0~. The root ~1/2~ is below 1.",
  "Only ~u=2~ remains. The real arguments are ~\\pm\\ln(2+\\sqrt3)~.");
ask("Count a central solution once","How many distinct real solutions have ~(\\cosh x-1)(\\cosh x-2)=0~?",
  c,start(2,0),3,"Separate the minimum level from the other level.",
  "At ~\\cosh x=1~ we have only ~x=0~.",
  "At ~\\cosh x=2~ we have ~x=\\pm\\ln(2+\\sqrt3)~, giving three distinct solutions in total.");
ask("Two levels above one","How many real solutions does ~\\cosh(2x)-7\\cosh x+7=0~ have?",
  c,start(3,0),4,"Substitute ~2u^2-1~ for the double argument.",
  "We get ~2u^2-7u+6=(2u-3)(u-2)=0~.",
  "Both ~3/2~ and 2 exceed 1. Each gives two opposite arguments, four altogether.");
ask("Repeated does not mean unique","How many distinct x satisfy ~(\\cosh x-2)^2=0~?",
  c,start(4,0),2,"Count the solutions in x after deduplicating the level.",
  "The single cosh level is 2. Hence ~z^2-4z+1=0~ for ~z=e^x~.",
  "Both ~2-\\sqrt3~ and ~2+\\sqrt3~ are positive, giving two distinct logarithms.");
ask("Avoid a negative level","Solve ~\\cosh(2x)=1~ for real x.",
  c,start(-2,1),0,"Rewrite using a non-negative square.",
  "The equation becomes ~1+2\\sinh^2x=1~.",
  "Thus ~\\sinh x=0~, giving only ~x=0~.");

section("Test the open interval for tanh",undefined,10,[16,17,19],
  "Keep only roots strictly between ~-1~ and 1. For a surviving value ~u=\\tanh x~ use ~e^{2x}=(1+u)/(1-u)~.",
  ["A factor at the boundary","Solve ~2\\tanh^2x-3\\tanh x+1=0~. The factors are ~(2u-1)(u-1)~. The upper endpoint is excluded. The other root gives ~e^{2x}=3~, so ~x=\\frac12\\ln3~."]);
ask("Discard a lower endpoint","Given ~2\\tanh^2x+\\tanh x-1=0~, find the admissible value of ~\\tanh x~.",
  d,start(-2,0),"1/2","The endpoint ~-1~ cannot occur at a finite input.",
  "Factor as ~(2u-1)(u+1)=0~.",
  "Reject ~u=-1~. The remaining ~u=1/2~ gives ~x=\\frac12\\ln3~.");
ask("Recover symmetric arguments","Solve ~4\\tanh^2x=1~. Give the two possible values of ~e^{2x}~ in increasing order.",
  d,start(-1,0),["1/3",3],"Keep both signs of the square root.",
  "The ratios ~u=-1/2,1/2~ are both allowed. Convert using ~(1+u)/(1-u)~.",
  "We get ~1/3,3~, giving ~x=\\pm\\frac12\\ln3~.","ordered");
ask("A root outside the range","Solve ~2\\tanh^2x-3\\tanh x=0~ for x.",
  d,start(3,1),0,"Take out a common factor without dividing it away.",
  "The factors are ~u(2u-3)~ with ~u=\\tanh x~.",
  "The value ~3/2~ is too large, but zero gives ~x=0~.");
ask("Protect the zero root","How many real solutions does ~2\\tanh^2x=\\tanh x~ have?",
  d,start(0,0),2,"Avoid cancelling a quantity that might be zero.",
  "The factored equation is ~u(2u-1)=0~.",
  "Both 0 and ~1/2~ are inside the range, giving ~x=0~ and ~x=\\frac12\\ln3~.");
ask("A double tanh equation","Solve ~\\tanh(2x)=4/5~. Give the positive value of ~e^{2x}~.",
  d,start(1,0),3,"Use the exponential ratio at argument ~2x~.",
  "The equation gives ~e^{4x}=(1+4/5)/(1-4/5)=9~.",
  "Choose ~e^{2x}=3~, so ~x=\\frac12\\ln3~.");

section("Reciprocals and lost solutions",undefined,12,[21,22,24,26],
  "Check for zero or excluded inputs before reciprocating. Use the full range of the new function, then substitute the proposed roots into the original equation.",
  ["A reciprocal with one negative solution","Solve ~3\\operatorname{cosech}x=-4~. This gives ~\\sinh x=-3/4~. With ~z=e^x~ the quadratic is ~2z^2+3z-2=(2z-1)(z+2)~. The only allowed root gives ~x=-\\ln2\\ne0~, and the reciprocal is indeed ~-4/3~."]);
ask("Choose the complete set","Solve ~\\operatorname{sech}x=1/2~.",
  e,start(1,0),"~x=\\pm\\ln(2+\\sqrt3)~","Take the reciprocal of both sides.",
  "We need ~\\cosh x=2~, giving ~e^x=2\\pm\\sqrt3~.",
  "Both are positive and multiply to 1. The logarithms are opposites, giving ~\\pm\\ln(2+\\sqrt3)~.",["~x=\\ln2~","~x=\\pm\\ln(2+\\sqrt3)~","~x=\\ln(2+\\sqrt3)~ only","No real roots"]);
ask("A negative reciprocal","How many real solutions satisfy ~2\\operatorname{sech}x=-1~?",
  e,start(-1,0),0,"Check the sign of the denominator.",
  "Since ~\\cosh x\\ge1~, its reciprocal is strictly positive.",
  "The left side cannot be negative, so no solution exists.");
ask("A single peak","Solve ~\\operatorname{sech}x=1~ for x.",
  e,start(2,0),0,"Check where the maximum occurs.",
  "The equivalent statement is ~\\cosh x=1~.",
  "The minimum of cosh occurs only at zero, so ~x=0~.");
ask("Do not invert zero","How many real roots does ~\\operatorname{cosech}x=0~ have?",
  e,start(0,1),0,"Work directly with the fraction.",
  "Where defined the left side has numerator 1 and finite non-zero denominator.",
  "It is never zero. At zero it is undefined, giving no extra root.");
ask("One negative argument","Which is the real solution of ~\\operatorname{cosech}x=-1~?",
  e,start(-2,1),"~x=-\\ln(1+\\sqrt2)~","Find the positive exponential root even though the argument is negative.",
  "We need ~\\sinh x=-1~, hence ~z^2+2z-1=0~. Only ~z=\\sqrt2-1~ is positive.",
  "This is the reciprocal of ~1+\\sqrt2~, giving ~x=-\\ln(1+\\sqrt2)~.",["~x=-\\ln(1+\\sqrt2)~","~x=\\ln(1+\\sqrt2)~","~x=0~","~x=\\pm\\ln(1+\\sqrt2)~"]);
ask("A quadratic in sech","How many distinct real roots satisfy ~2\\operatorname{sech}^2x-3\\operatorname{sech}x+1=0~?",
  e,start(3,0),3,"Check each root against ~0<u\\le1~.",
  "With ~u=\\operatorname{sech}x~ we obtain ~(2u-1)(u-1)=0~.",
  "The levels ~1/2~ and 1 give two and one arguments respectively, hence three roots.");
ask("Check after clearing denominators","Find ~e^{2x}~ if ~\\coth x=5/3~.",
  e,start(1,1),4,"Coth excludes zero and is the reciprocal of tanh.",
  "This gives ~\\tanh x=3/5~, so ~e^{2x}=(1+3/5)/(1-3/5)~.",
  "The value is 4 and ~x=\\ln2~ satisfies the restriction.");

section("Exit check",undefined,7,[28,29,30],
  "Name the substitution and its range first. Translate every admissible root back to the requested variable and check the solution count.",
  ["Verify an exact pair","For ~\\cosh x=5/4~ the exponential equation is ~2z^2-5z+2=0~. Both ~z=2~ and ~z=1/2~ work. Substitution gives the same half sum, so both ~\\ln2~ and ~-\\ln2~ must appear."]);
ask("Exit · sign of a logarithm","Solve ~8\\sinh x=-15~ and give the value of ~e^x~.",
  a,start(1,0),"1/4","The exponential of a negative argument is still positive.",
  "The polynomial is ~4z^2+15z-4=(4z-1)(z+4)~.",
  "Reject ~-4~. Thus ~z=1/4~ and ~x=-\\ln4~.");
ask("Exit · a double-angle count","How many real roots satisfy ~\\cosh(2x)-5\\cosh x+4=0~?",
  c,start(3,1),3,"Substitute the double-angle expression in cosh.",
  "The quadratic is ~2u^2-5u+3=(u-1)(2u-3)=0~.",
  "One level is 1 and the other is ~3/2~, giving one plus two roots.");
ask("Exit · a ratio and a zero","Find the non-zero solution of ~2\\tanh^2x+\\tanh x=0~. Give ~e^{2x}~.",
  d,start(-1,1),"1/3","Retain the factorisation until you know which root is excluded.",
  "The factors give ~\\tanh x=0~ or ~\\tanh x=-1/2~. The question excludes zero.",
  "Now ~e^{2x}=(1-1/2)/(1+1/2)=1/3~, giving ~x=-\\frac12\\ln3~.");

export const fp2HyperbolicEquationsDeck=assemble(advancedLessons.find(l=>l.id==="fp2HyperbolicEquations")!,groups,cards,{model:a,seed:start(-1,0)},{
  hook:"Which is more dangerous when solving an equation, a negative logarithm or a negative value proposed for its exponential?",
  objective:"Solve hyperbolic equations by substitution, filter inadmissible values and recover all real arguments exactly.",
  success:"I can explain both rejected polynomial roots and repeated levels that still produce two real arguments.",
  codes:"9231 Further Pure Mathematics 2 · 2.1 Hyperbolic functions · Solving equations",
  homework:"Solve ~7\\cosh x-5\\sinh x=5~. Find all roots of ~\\cosh(2x)-9\\cosh x+11=0~. Solve ~\\tanh(2x)=\\tanh x~ without losing a zero factor.",
  examples,notes:[
    ["Exponential","A root of ~z=e^x~ must be positive. A root below one yields a negative argument."],
    ["Cosh","Each level above 1 gives two arguments. The minimum gives one."],
    ["Tanh","Use ~-1<u<1~ before converting ~u=\\tanh x~ to an exponential."],
    ["Reciprocal","Check both the original denominator and the proposed right side before inverting."],
    ["Verification","Restore the original variable, check restrictions and count distinct solutions."]
  ]
});
