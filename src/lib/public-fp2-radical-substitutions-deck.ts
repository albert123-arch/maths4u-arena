import {advancedLessons} from "./public-advanced-lessons";
import type {FP2RadicalSubstitutionsModel} from "./public-fp2-radical-substitutions-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2RadicalSubstitutionsModel>();
const a="fp2RadicalSubstitutionsCircle",b="fp2RadicalSubstitutionsPlus",c="fp2RadicalSubstitutionsMinus",d="fp2RadicalSubstitutionsShift",e="fp2RadicalSubstitutionsCap";
const start=(...v:number[])=>[...v,0];

section("A constant minus a square",undefined,10,[1,2,4],
  "For ~a>0~, set ~x=a\\sin u~ on ~-\\pi/2<u<\\pi/2~. Then ~\\sqrt{a^2-x^2}=a\\cos u~ since cosine is positive there, and ~dx=a\\cos u\\,du~. Transform the limits as well as the integrand. In radians the new integral of 1 measures a change of angle.",
  ["A definite integral","With ~x=6\\sin u~, the limits ~0,3~ become ~0,\\pi/6~. Thus ~\\int_0^3 dx/\\sqrt{36-x^2}=\\int_0^{\\pi/6}du=\\pi/6~. No extra factor of 6 remains."]);
ask("Identify a useful scale","To remove ~\\sqrt{49-x^2}~ using ~x=k\\sin u~ with positive k, find k.",
  a,start(1,0),7,"Match the squared factors.",
  "The radicand becomes ~49-k^2\\sin^2u~.",
  "For ~49(1-\\sin^2u)~ we need ~k^2=49~, giving ~k=7~.");
ask("Justify the square root","For ~x=5\\sin u~ on ~-\\pi/2<u<\\pi/2~, why is ~\\sqrt{25-x^2}=5\\cos u~?",
  a,start(2,1),"Cosine is positive on this interval","Write the root with an absolute value first.",
  "We have ~\\sqrt{25\\cos^2u}=5\\lvert\\cos u\\rvert~.",
  "Here cosine is positive, so the absolute value reduces to ~\\cos u~.",["Sine is positive","Cosine is positive on this interval","A square root always removes any square without a sign check","The input must be positive"]);
ask("Choose an angle limit","Under ~x=4\\sin u~ on the principal branch, ~x=-2\\sqrt2~ corresponds to ~u=k\\pi~. Find k.",
  a,start(3,0),"-1/4","Divide the endpoint by the scale.",
  "We need ~\\sin u=-\\sqrt2/2~.",
  "The permitted angle is ~-\\pi/4~, so ~k=-1/4~.");
ask("Transform both endpoints","Write ~\\int_{-2}^{2\\sqrt2}\\frac{dx}{\\sqrt{16-x^2}}=k\\pi~. Find k.",
  a,start(4,1),"5/12","Change both endpoints under ~x=4\\sin u~.",
  "The limits become ~-\\pi/6~ and ~\\pi/4~. The differential cancels the radical.",
  "Thus the answer is ~\\pi/4+\\pi/6=5\\pi/12~, giving ~k=5/12~.");
ask("A scaled variable in the root","Find k in ~\\int\\frac{dx}{\\sqrt{25-9x^2}}=k\\sin^{-1}(3x/5)+C~.",
  a,start(5,0),"1/3","Transform the quantity ~3x~ first.",
  "Put ~3x=5\\sin u~ so that ~dx=(5/3)\\cos u\\,du~ on the principal branch.",
  "The denominator is ~5\\cos u~, leaving ~du/3~ and ~k=1/3~.");

section("A sum of squares",undefined,10,[6,7,9,10],
  "Use ~x=a\\sinh u~ for ~\\sqrt{x^2+a^2}~ with ~a>0~. The radical is ~a\\cosh u~ because hyperbolic cosine is always positive. The differential is ~a\\cosh u\\,du~. There is no restriction on the sign of x.",
  ["A logarithmic endpoint","Under ~x=4\\sinh u~, ~x=3~ becomes ~u=\\sinh^{-1}(3/4)=\\ln2~ since ~\\sinh(\\ln2)=3/4~. Thus ~\\int_0^3 dx/\\sqrt{x^2+16}=\\ln2~."]);
ask("Simplify a transformed root","Under ~x=3\\sinh u~, which is ~\\sqrt{x^2+9}~ for all real u?",
  b,start(1,0),"~3\\cosh u~","Use the identity for hyperbolic cosine squared.",
  "The radicand becomes ~9(1+\\sinh^2u)=9\\cosh^2u~.",
  "The positive square root is ~3\\cosh u~.",["~3\\cosh u~","~3\\sinh u~","~9\\cosh u~","~3\\cos u~"]);
ask("Use an exact logarithm","If ~\\int_0^4 dx/\\sqrt{x^2+9}=\\ln k~, find k.",
  b,start(2,1),3,"Set ~x=3\\sinh u~.",
  "The upper limit satisfies ~\\sinh u=4/3~. The positive exponential is ~4/3+5/3=3~.",
  "The transformed integral is ~\\int_0^{\\ln3}du=\\ln3~, giving ~k=3~.");
ask("A symmetric integral","If ~\\int_{-3}^{3}dx/\\sqrt{16+x^2}=\\ln k~, find k.",
  b,start(3,0),4,"Use symmetry or opposite hyperbolic inputs.",
  "At ~x=\\pm3~, the substitution ~x=4\\sinh u~ gives ~u=\\pm\\ln2~.",
  "The difference is ~2\\ln2=\\ln4~, so ~k=4~.");
ask("An outside coefficient","Find k in ~\\int 7\\,dx/\\sqrt{4x^2+25}=k\\sinh^{-1}(2x/5)+C~.",
  b,start(4,1),"7/2","Remember the factor from the differential.",
  "Put ~2x=5\\sinh u~. Then ~dx=(5/2)\\cosh u\\,du~ while the radical is ~5\\cosh u~.",
  "The integral becomes ~\\int(7/2)\\,du~, giving ~k=7/2~.");
ask("Two positive endpoints","For ~\\int_9^{16}dx/\\sqrt{x^2+144}=\\ln k~, find k.",
  b,start(5,0),"3/2","Use ~x=12\\sinh u~.",
  "The endpoint ratios are ~3/4~ and ~4/3~, giving ~u=\\ln2,\\ln3~ respectively.",
  "Subtracting gives ~\\ln(3/2)~, so ~k=3/2~.");

section("A square minus a constant",undefined,11,[11,12,14,15],
  "For ~x>a>0~, use ~x=a\\cosh u~ with ~u>0~. Then ~\\sqrt{x^2-a^2}=a\\sinh u~. For ~x<-a~ instead take ~x=-a\\cosh u~ with ~u>0~. The root remains positive but the differential changes sign.",
  ["A negative branch","For ~\\int_{-5}^{-15/4}dx/\\sqrt{x^2-9}~, put ~x=-3\\cosh u~. The limits become ~\\ln3,\\ln2~. Since ~dx=-3\\sinh u\\,du~, the result is ~-\\int_{\\ln3}^{\\ln2}du=\\ln(3/2)~."]);
ask("Choose the right branch","Which substitution gives ~x<-4~ and ~\\sqrt{x^2-16}=4\\sinh u~ for every ~u>0~?",
  c,start(2,0),"~x=-4\\cosh u~","Check the range as well as the identity.",
  "For positive u, ~\\cosh u>1~ and ~\\sinh u>0~.",
  "Taking ~x=-4\\cosh u~ gives the required range and ~16(\\cosh^2u-1)=16\\sinh^2u~ under the root.",["~x=4\\cosh u~","~x=-4\\sinh u~","~x=-4\\cosh u~","~x=4\\sin u~"]);
ask("A positive endpoint","Under ~x=4\\cosh u~ with ~u>0~, ~x=5~ gives ~u=\\ln k~. Find k.",
  c,start(3,1),2,"Recover the positive value of hyperbolic sine.",
  "Here ~\\cosh u=5/4~ and ~\\sinh u=3/4~.",
  "Therefore ~e^u=\\cosh u+\\sinh u=2~, so ~k=2~.");
ask("A difference of inverse values","Find k in ~\\int_{15}^{20}dx/\\sqrt{x^2-144}=\\ln k~.",
  c,start(4,0),"3/2","Use ~x=12\\cosh u~ and transform both endpoints.",
  "The ratios ~5/4,5/3~ give ~u=\\ln2,\\ln3~.",
  "The integral equals ~\\ln3-\\ln2=\\ln(3/2)~.");
ask("Keep the negative differential","For ~x<-2~, write ~\\int dx/\\sqrt{x^2-4}=k\\cosh^{-1}(-x/2)+C~. Find k.",
  c,start(5,1),-1,"Use ~x=-2\\cosh u~ with positive u.",
  "The differential is ~-2\\sinh u\\,du~ and the radical is ~2\\sinh u~.",
  "Thus the integral is ~-u+C~, giving ~k=-1~.");
ask("Reject a path across the gap","Can ~\\int_{-5}^5dx/\\sqrt{x^2-9}~ be evaluated as one real definite integral?",
  c,start(6,0),"No because the radicand is negative on an interval","Test a point between the proposed limits.",
  "For ~-3<x<3~ the radicand is negative.",
  "A real integrand is missing throughout that interval. Separate real branches do not connect the two endpoints.",["Yes by odd symmetry","No because the radicand is negative on an interval","Yes by using only the positive branch","No because both endpoints are excluded"]);

section("Complete the square",undefined,10,[16,17,19],
  "A shifted quadratic may hide a standard form. First move its centre to zero. Check whether the radical is present. For ~a^2+v^2~ in the denominator without a root, ~v=a\\tan u~ gives ~dv=a\\sec^2u\\,du~ and leaves a factor ~1/a~.",
  ["A shifted rational integral","Since ~x^2-2x+5=(x-1)^2+4~, put ~x=1+2\\tan u~ in ~\\int_1^3dx/(x^2-2x+5)~. The limits are ~0,\\pi/4~ and the integrand becomes ~1/2~, giving ~\\pi/8~."]);
ask("Locate the centre","Write ~x^2+6x+25=(x+h)^2+a^2~ with positive a. Give ~h,a~ in order.",
  d,start(1,0),[3,4],"Halve the linear coefficient.",
  "The square ~(x+3)^2~ accounts for ~x^2+6x+9~.",
  "The remainder is ~16=4^2~, so ~h=3,\\ a=4~.","ordered");
ask("A shifted radical","Given ~\\int_{-3}^0dx/\\sqrt{x^2+6x+25}=\\ln k~, find k.",
  d,start(2,1),2,"Centre the quadratic before changing variable.",
  "Set ~x+3=4\\sinh u~. The endpoints now have hyperbolic sine 0 and ~3/4~.",
  "The transformed interval is ~[0,\\ln2]~ and the integrand becomes 1, giving ~k=2~.");
ask("A remaining scale factor","Evaluate ~\\int_2^5 dx/(x^2-4x+13)~ as ~k\\pi~. Give k.",
  d,start(3,1),"1/12","Complete the square with centre 2.",
  "With ~x-2=3\\tan u~, the limits are ~0,\\pi/4~ and the denominator is ~9\\sec^2u~.",
  "The numerator supplies ~3\\sec^2u~, so the result is ~\\pi/12~.");
ask("A disguised circular root","Write ~\\int_2^{7/2} dx/\\sqrt{5+4x-x^2}=k\\pi~. Find k.",
  d,start(4,0),"1/6","Complete the square with a negative leading term.",
  "The radicand is ~9-(x-2)^2~. Put ~x-2=3\\sin u~.",
  "The limits are 0 and ~\\pi/6~, and the cosine factors cancel. Hence ~k=1/6~.");
ask("Factor the leading coefficient","Find k in ~\\int dx/\\sqrt{9x^2-18x+13}=k\\sinh^{-1}(3(x-1)/2)+C~.",
  d,start(5,1),"1/3","Write the radicand as one square plus 4.",
  "With ~3(x-1)=2\\sinh u~, the radical becomes ~2\\cosh u~ and ~dx=(2/3)\\cosh u\\,du~.",
  "The remaining differential is ~du/3~, so ~k=1/3~.");

section("When the root is a factor",undefined,12,[21,22,24,26],
  "A root in the numerator often multiplies its matching differential. Reduce the resulting square with a double angle. For definite integrals keep the transformed bounds. For indefinite ones express the answer in the original variable.",
  ["A segment of a circle","In ~\\int_0^1\\sqrt{4-x^2}\\,dx~, put ~x=2\\sin u~. The integral becomes ~4\\int_0^{\\pi/6}\\cos^2u\\,du=[2u+\\sin(2u)]_0^{\\pi/6}=\\pi/3+\\sqrt3/2~."]);
ask("Check the transformed power","For ~\\int\\sqrt{9-x^2}\\,dx~ and ~x=3\\sin u~ on the principal branch, what is the transformed integrand before ~du~?",
  e,start(1,0),"~9\\cos^2u~","Include the differential as well as the root.",
  "The radical is ~3\\cos u~ and ~dx=3\\cos u\\,du~.",
  "Multiplication gives ~9\\cos^2u\\,du~.",["~1~","~3\\cos u~","~9\\cos^2u~","~9\\sin^2u~"]);
ask("A quarter disc","Write ~\\int_0^4\\sqrt{16-x^2}\\,dx=k\\pi~. Find k.",
  e,start(2,1),4,"Use a sine substitution and the double-angle identity.",
  "With ~x=4\\sin u~, the integral becomes ~16\\int_0^{\\pi/2}\\cos^2u\\,du~.",
  "This is ~16(\\pi/4)=4\\pi~, agreeing with a quarter of the disc.");
ask("A complementary integral","Write ~\\int_0^1x^2\\,dx/\\sqrt{4-x^2}=A\\pi+B\\sqrt3~. Give the rational coefficients ~A,B~ in order.",
  e,start(3,1),["1/3","-1/2"],"The differential cancels the radical, leaving the squared input.",
  "With ~x=2\\sin u~, integrate ~4\\sin^2u~ from 0 to ~\\pi/6~.",
  "The primitive ~2u-\\sin(2u)~ gives ~\\pi/3-\\sqrt3/2~.","ordered");
ask("A hyperbolic area","Write ~\\int_0^3\\sqrt{16+x^2}\\,dx=A+B\\ln2~. Give the rational values ~A,B~.",
  e,start(4,0),["15/2",8],"Use ~x=4\\sinh u~.",
  "The integral becomes ~16\\int_0^{\\ln2}\\cosh^2u\\,du=[8u+4\\sinh(2u)]_0^{\\ln2}~.",
  "Using ~\\sinh(\\ln4)=15/8~ gives ~15/2+8\\ln2~.","ordered");
ask("Keep a minus sign in a square","For ~x=3\\cosh u~ with ~u>0~, a primitive of ~\\sqrt{x^2-9}~ is ~9\\sinh(2u)/4+ku~. Find k.",
  e,start(5,1),"-9/2","Integrate a square of hyperbolic sine.",
  "The transformed integrand is ~9\\sinh^2u=9(\\cosh(2u)-1)/2~.",
  "Integration gives ~9\\sinh(2u)/4-9u/2~, hence ~k=-9/2~.");
ask("Use the simpler substitution","Evaluate ~\\int_0^3x\\sqrt{16+x^2}\\,dx~.",
  e,start(3,0),"61/3","A derivative of the radicand is already present.",
  "Set ~v=16+x^2~, so the integral is ~\\frac12\\int_{16}^{25}\\sqrt v\\,dv~.",
  "The result is ~(125-64)/3=61/3~.");
ask("A higher reciprocal power","Evaluate ~\\int_0^3 dx/(16+x^2)^{3/2}~.",
  e,start(2,1),"3/80","Put ~x=4\\tan u~ and cancel two secant factors.",
  "The transformed integral is ~\\frac1{16}\\int_0^{\\tan^{-1}(3/4)}\\cos u\\,du~.",
  "The upper angle has sine ~3/5~, giving ~3/80~.");

section("Exit check",undefined,7,[28,29,30],
  "Complete the square, select a branch, write the differential and transform both limits. Check the final scale by differentiating or estimating the area.",
  ["A shifted difference","For ~x>5~, ~x^2-6x+5=(x-3)^2-4~. The substitution ~x-3=2\\cosh u~ with ~u>0~ gives a primitive ~\\cosh^{-1}((x-3)/2)~ of the reciprocal radical."]);
ask("Exit · a circular scale","Find rational k in ~\\int_0^1 dx/\\sqrt{16-4x^2}=k\\pi~.",
  a,start(3,0),"1/12","Take out the constant factor in the square root.",
  "The radical is ~2\\sqrt{4-x^2}~. With ~x=2\\sin u~, the new integral is half the angle change.",
  "The upper angle is ~\\pi/6~, giving ~k=1/12~.");
ask("Exit · a shifted sum","Find k in ~\\int_1^5dx/\\sqrt{x^2-2x+10}=\\ln k~.",
  b,start(4,0),3,"Centre at one and identify the scale.",
  "The root is ~\\sqrt{(x-1)^2+9}~. Set ~x-1=3\\sinh u~.",
  "The limits are 0 and ~\\ln3~, giving ~k=3~.");
ask("Exit · the negative branch","Find k if ~\\int_{-20}^{-15}dx/\\sqrt{x^2-144}=\\ln k~.",
  c,start(4,1),"3/2","Parameterise with a negative hyperbolic cosine.",
  "Use ~x=-12\\cosh u~. The limits go from ~\\ln3~ to ~\\ln2~ and the differential contributes a minus sign.",
  "This yields ~\\ln3-\\ln2=\\ln(3/2)~, so ~k=3/2~.");

export const fp2RadicalSubstitutionsDeck=assemble(advancedLessons.find(l=>l.id==="fp2RadicalSubstitutions")!,groups,cards,{model:a,seed:start(1,0)},{
  hook:"How can a curved strip and a rectangle have precisely the same area after changing the horizontal variable?",
  objective:"Transform three radical forms and shifted quadratics, justifying branch signs, differentials and bounds.",
  success:"I can explain which factors cancel, which remain and why a substitution preserves the integral.",
  codes:"9231 Further Pure Mathematics 2 · 2.4 Integration · Radical substitutions",
  homework:"Evaluate the integral of ~1/\\sqrt{25-x^2}~ from zero to ~5/2~. Find a primitive of ~1/\\sqrt{x^2-16}~ for ~x<-4~. Integrate ~\\sqrt{9+x^2}~ from zero to 4.",
  examples,notes:[
    ["Circle","For ~a^2-x^2~, set ~x=a\\sin u~ with non-negative cosine."],
    ["Sum","For ~a^2+x^2~, set ~x=a\\sinh u~."],
    ["Difference","For ~x^2-a^2~, choose ~x=\\pm a\\cosh u~ according to the branch."],
    ["Shift","Complete the square before reading off the scale."],
    ["Limits","Replace both bounds and carry the differential into the new variable."]
  ]
});
