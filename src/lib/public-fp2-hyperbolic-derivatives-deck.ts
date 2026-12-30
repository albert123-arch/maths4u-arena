import {advancedLessons} from "./public-advanced-lessons";
import type {FP2HyperbolicDerivativesModel} from "./public-fp2-hyperbolic-derivatives-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2HyperbolicDerivativesModel>();
const a="fp2DiffExponent",b="fp2DiffRatio",c="fp2DiffPole",d="fp2DiffInner",e="fp2DiffMinimum";
const start=(...v:number[])=>[...v,0];

section("Differentiate the exponential definitions",undefined,10,[1,2,4],
  "Start from ~\\sinh x=(e^x-e^{-x})/2~ and ~\\cosh x=(e^x+e^{-x})/2~. Since the derivative of ~e^{-x}~ is ~-e^{-x}~, differentiation exchanges the two functions. In particular the derivative of ~\\cosh x~ is positive for positive x.",
  ["A slope without decimals","For ~y=2\\sinh x+\\cosh x~, ~y'=2\\cosh x+\\sinh x~. At ~x=\\ln2~, the exponential values are ~2,1/2~. Thus ~\\cosh x=5/4,\\ \\sinh x=3/4~ and ~y'=13/4~."]);
ask("Trace a minus sign","Which expression is the derivative of ~(e^x-e^{-x})/2~?",
  a,start(0,0),"~\\cosh x~","Differentiate each exponential with its own argument.",
  "The second term contributes ~+e^{-x}/2~.",
  "The derivative is ~(e^x+e^{-x})/2=\\cosh x~.",["~\\sinh x~","~\\cosh x~","~-\\cosh x~","~e^x~"]);
ask("A slope at a logarithm","Find the gradient of ~y=\\cosh x~ when ~x=\\ln2~.",
  a,start(1,1),"3/4","Recover the derivative from the exponential sum.",
  "Differentiating gives ~y'=(e^x-e^{-x})/2=\\sinh x~.",
  "At this input the slope is ~(2-1/2)/2=3/4~.");
ask("At a negative input","Calculate the slope of ~y=\\sinh x~ at ~x=-\\ln3~.",
  a,start(-2,0),"5/3","Check the parity of the derivative.",
  "The derivative is ~\\cosh x~, an even function.",
  "Therefore the slope is ~(3+1/3)/2=5/3~.");
ask("Select the surviving term","If ~y=4\\cosh x-7\\sinh x~, give ~y'(0),y''(0)~ in order.",
  a,start(0,1),[-7,4],"Differentiate the entire combination twice.",
  "Here ~y'=4\\sinh x-7\\cosh x~ and ~y''=4\\cosh x-7\\sinh x~.",
  "Use ~\\sinh0=0~ and ~\\cosh0=1~ to get ~-7,4~.","ordered");
ask("A difference that repeats","At ~x=\\ln3~, find the gradient of ~y=\\cosh x-\\sinh x~.",
  a,start(2,0),"-1/3","Simplify the function before differentiating.",
  "Subtracting the definitions leaves ~y=e^{-x}~.",
  "The gradient is ~-e^{-x}=-1/3~.");

section("Derive two rules with a common denominator",undefined,10,[6,7,9,10],
  "Denote ~S=\\sinh x,\\ C=\\cosh x~ for this calculation. For ~\\tanh x=S/C~, the quotient rule gives ~(C^2-S^2)/C^2=1/C^2=\\operatorname{sech}^2x~. For ~\\operatorname{sech}x=1/C~ it gives ~-S/C^2=-\\operatorname{sech}x\\tanh x~.",
  ["Product or identity?","The product ~\\cosh x\\tanh x~ equals ~\\sinh x~. Its derivative by the product rule is ~\\sinh x\\tanh x+\\cosh x\\operatorname{sech}^2x=(\\sinh^2x+1)/\\cosh x=\\cosh x~."]);
ask("A quotient numerator","For ~y=\\tanh x~, write ~y'=k/\\cosh^2x~. Find k.",
  b,start(0,0),1,"Write the quotient in terms of hyperbolic sine and cosine.",
  "The numerator is ~\\cosh^2x-\\sinh^2x~.",
  "This equals 1, hence ~k=1~.");
ask("At a given function value","At P on ~y=\\tanh x~ the ordinate is ~3/5~. Find the gradient.",
  b,start(1,0),"16/25","Divide the fundamental identity by the square of hyperbolic cosine.",
  "We get ~y'=\\operatorname{sech}^2x=1-\\tanh^2x~.",
  "The slope is ~1-9/25=16/25~.");
ask("Differentiate a reciprocal","At ~x=\\ln2~, find the gradient of ~y=\\operatorname{sech}x~.",
  b,start(1,1),"-12/25","Differentiate the reciprocal of hyperbolic cosine.",
  "We have ~y'=-\\sinh x/\\cosh^2x~. At this input ~\\sinh x=3/4~ and ~\\cosh x=5/4~.",
  "So ~y'=-(3/4)/(25/16)=-12/25~.");
ask("Reflect the point","For ~y=\\operatorname{sech}x~, find ~y'(-\\ln2)~.",
  b,start(-1,1),"12/25","The derivative of this even function is odd.",
  "The derivative is ~-\\operatorname{sech}x\\tanh x~.",
  "Here the factors are ~4/5~ and ~-3/5~, giving ~12/25~ after applying the minus sign.");
ask("Check a horizontal contact","Find ~y''(0)~ for ~y=\\operatorname{sech}x~.",
  b,start(0,1),-1,"Use the product form of the first derivative.",
  "Differentiating ~-\\operatorname{sech}x\\tanh x~ gives ~\\operatorname{sech}x\\tanh^2x-\\operatorname{sech}^3x~.",
  "At zero this is ~0-1=-1~, confirming a maximum since ~y'(0)=0~.");

section("Exclude the singular input",undefined,11,[11,12,14,15],
  "For ~x\\ne0~, differentiating ~\\coth x=C/S~ gives ~(S^2-C^2)/S^2=-\\operatorname{cosech}^2x~. Differentiating ~\\operatorname{cosech}x=1/S~ gives ~-C/S^2=-\\operatorname{cosech}x\\coth x~. Both derivatives are negative on each branch.",
  ["A quick exact check","At ~x=\\ln3~, ~S=4/3,\\ C=5/3~. The slopes of ~\\coth x~ and ~\\operatorname{cosech}x~ are ~-9/16~ and ~-15/16~ respectively. Neither formula supplies a derivative at zero."]);
ask("Choose the correct sign","Which is the derivative of ~\\coth x~ for ~x\\ne0~?",
  c,start(0,0),"~-\\operatorname{cosech}^2x~","Write the quotient with hyperbolic sine underneath.",
  "The numerator after differentiation is ~\\sinh^2x-\\cosh^2x=-1~.",
  "The derivative is ~-1/\\sinh^2x=-\\operatorname{cosech}^2x~.",["~\\operatorname{cosech}^2x~","~-\\coth^2x~","~-\\operatorname{cosech}^2x~","~\\operatorname{sech}^2x~"]);
ask("Convert a given ordinate","On ~y=\\coth x~, calculate the gradient where ~y=5/3~.",
  c,start(1,0),"-16/9","Use an identity involving the given ordinate.",
  "Dividing ~\\cosh^2x-\\sinh^2x=1~ by ~\\sinh^2x~ gives ~\\operatorname{cosech}^2x=\\coth^2x-1~.",
  "Thus ~y'=1-25/9=-16/9~.");
ask("A negative branch","Find the slope of ~y=\\operatorname{cosech}x~ at ~x=-\\ln2~.",
  c,start(-2,1),"-20/9","Check the square in the denominator.",
  "At this input ~\\sinh x=-3/4,\\ \\cosh x=5/4~.",
  "The derivative ~-\\cosh x/\\sinh^2x~ is ~-(5/4)/(9/16)=-20/9~.");
ask("Check the gap","For which real x is the derivative of ~\\coth x~ strictly negative?",
  c,start(-1,0),"~x\\ne0~","Combine a sign argument with the domain.",
  "The derivative is ~-1/\\sinh^2x~, negative whenever its denominator is positive.",
  "The square vanishes only at zero. Both open branches qualify.",["~x\\ne0~","~x>0~ only","Every real x","~x<0~ only"]);
ask("Cancel before differentiating","For ~y=\\sinh x\\operatorname{cosech}x~ with ~x\\ne0~, find ~y'(\\ln4)~.",
  c,start(2,1),0,"Recognise reciprocal factors.",
  "The product is the constant 1 throughout its domain.",
  "Its derivative is 0 at ~\\ln4~. Cancellation does not add zero to the original domain.");

section("Apply the inner rate",undefined,10,[16,17,19],
  "For a differentiable argument u the derivative of ~\\tanh u~ is ~u'\\operatorname{sech}^2u~. In a product, differentiate each whole factor in turn. Do not change the inner argument when applying the outer rule.",
  ["Product with a chain","For ~y=x\\cosh(2x)~, ~y'=\\cosh(2x)+2x\\sinh(2x)~. At zero the first term is 1 and the other vanishes. The inner rate reappears in ~y''=4\\sinh(2x)+4x\\cosh(2x)~."]);
ask("A double input","Calculate the derivative of ~\\tanh(2x)~ at zero.",
  d,start(0,1),2,"The argument changes twice as fast as x.",
  "We obtain ~2\\operatorname{sech}^2(2x)~.",
  "Since ~\\operatorname{sech}0=1~, the slope is 2.");
ask("Recover a scaled slope","For ~y=\\tanh(2x)~, find ~y'~ where ~y=4/5~.",
  d,start(2,1),"18/25","Include the inner rate before replacing the identity.",
  "We get ~y'=2(1-\\tanh^2(2x))~.",
  "This is ~2(1-16/25)=18/25~.");
ask("A nested logarithm","For ~x>0~, find the gradient of ~y=\\sinh(\\ln x)~ at ~x=2~.",
  d,start(-1,0),"5/8","Use the derivative of the inner logarithm.",
  "The chain rule gives ~\\cosh(\\ln x)/x~.",
  "Since ~\\cosh(\\ln2)=5/4~, the answer is ~5/8~.");
ask("Product with a moving argument","If ~y=x\\sinh(2x)~, find ~y''(0)~.",
  d,start(1,1),4,"Keep both contributions to the first derivative.",
  "We get ~y'=\\sinh(2x)+2x\\cosh(2x)~.",
  "Then ~y''=4\\cosh(2x)+4x\\sinh(2x)~, giving 4 at zero.");
ask("Logarithmic derivative","For ~y=\\ln(\\cosh x)~, evaluate ~y''(\\ln2)~.",
  d,start(3,0),"16/25","The first derivative is a familiar quotient.",
  "We have ~y'=\\sinh x/\\cosh x=\\tanh x~.",
  "Thus ~y''=\\operatorname{sech}^2x~, which at ~\\ln2~ gives ~(4/5)^2=16/25~.");

section("Use identities to prove extrema",undefined,12,[21,22,24,26],
  "To find a stationary point of ~A\\cosh x+B\\sinh x~, divide ~A\\sinh x+B\\cosh x=0~ by the positive ~\\cosh x~. For ~A\\ne0~ check whether ~-B/A~ lies strictly between ~-1~ and 1.",
  ["A unique minimum","For ~f(x)=2\\cosh x-\\sinh x~, ~f'=0~ means ~\\tanh x=1/2~, hence ~e^{2x}=3~. At ~x=\\frac12\\ln3~, ~f''=f=\\sqrt3>0~. Since ~\\tanh x~ increases, the derivative changes from negative to positive just once."]);
ask("Solve for the exponential","At the stationary point of ~2\\cosh x-\\sinh x~, find ~e^{2x}~.",
  e,start(2,0),3,"Write the derivative in exponential form.",
  "The derivative is ~(e^x-3e^{-x})/2~.",
  "At a stationary point ~e^x=3e^{-x}~, giving ~e^{2x}=3~.");
ask("Reverse the sign","At the minimum of ~2\\cosh x+\\sinh x~, find ~\\tanh x~.",
  e,start(-2,1),"-1/2","Use a positive divisor.",
  "The first derivative is ~2\\sinh x+\\cosh x~.",
  "Dividing its zero equation by ~\\cosh x~ gives ~2\\tanh x+1=0~, so ~\\tanh x=-1/2~.");
ask("Reject an impossible value","How many stationary points does ~2\\cosh x-3\\sinh x~ have on the real line?",
  e,start(0,0),0,"Use the range of hyperbolic tangent.",
  "The equation ~2\\sinh x-3\\cosh x=0~ would require ~\\tanh x=3/2~.",
  "This is outside ~(-1,1)~, so the count is zero.");
ask("An exact minimum","Find the minimum value of ~5\\cosh x-3\\sinh x~.",
  e,start(1,0),4,"Solve for the ratio first, then use the fundamental identity.",
  "At a stationary point ~\\tanh x=3/5~, giving ~\\cosh x=5/4~ and ~\\sinh x=3/4~.",
  "The derivative changes from negative to positive there. The value is ~25/4-9/4=4~.");
ask("Find a missing coefficient","For real k, ~f(x)=k\\cosh x+4\\sinh x~ has a stationary point at ~-\\ln3~. Find k.",
  e,start(-1,1),5,"Substitute the argument into the first derivative.",
  "At this input ~\\sinh x=-4/3~ and ~\\cosh x=5/3~.",
  "Thus ~-4k/3+20/3=0~, giving ~k=5~.");
ask("A product reduced by an identity","For ~y=\\sinh x\\cosh x~, find ~y'(\\ln2)~.",
  e,start(1,0),"17/8","Either differentiate the product or use a double angle.",
  "We have ~y'=\\cosh^2x+\\sinh^2x=\\cosh(2x)~.",
  "At ~x=\\ln2~ this is ~\\cosh(\\ln4)=(4+1/4)/2=17/8~.");
ask("Recover a differential equation","For ~y=\\operatorname{sech}x~, write ~y''=y+ky^3~ for all real x. Find k.",
  e,start(0,1),-2,"Eliminate hyperbolic tangent from the second derivative.",
  "Differentiating ~y'=-y\\tanh x~ gives ~y''=y\\tanh^2x-y\\operatorname{sech}^2x~.",
  "Since ~\\tanh^2x=1-y^2~, this is ~y-2y^3~, hence ~k=-2~.");

section("Exit check",undefined,7,[28,29,30],
  "Derive the sign, state any excluded input and simplify before evaluating a derivative. For a stationary point give evidence of the type of contact.",
  ["A cancellation with a domain","For ~x\\ne0~, ~y=\\ln(\\sinh^2x)~ gives ~y'=2\\coth x~ and ~y''=-2\\operatorname{cosech}^2x~. Both signs of x are allowed, but the logarithm still excludes zero."]);
ask("Exit · a shifted pole","Find the derivative of ~y=\\coth(3x-1)~ where ~y=2~.",
  c,start(1,0),-9,"Use a relation in y before substituting.",
  "The derivative is ~-3\\operatorname{cosech}^2(3x-1)=3(1-y^2)~.",
  "At this point ~y'=3(1-4)=-9~.");
ask("Exit · a second derivative","For ~y=\\cosh(x^2+2x)~, find ~y''(0)~.",
  d,start(0,1),4,"Differentiate both the inner rate and the outer factor.",
  "With ~u=x^2+2x~, ~y'=(2x+2)\\sinh u~.",
  "Then ~y''=2\\sinh u+(2x+2)^2\\cosh u~, which gives 4 at zero.");
ask("Exit · stationary value","Find the minimum ordinate of ~13\\cosh x+5\\sinh x~.",
  e,start(-2,1),12,"Use the exact stationary ratio with the positive cosine value.",
  "The derivative vanishes when ~\\tanh x=-5/13~, so ~\\cosh x=13/12~ and ~\\sinh x=-5/12~.",
  "The derivative changes from negative to positive and the minimum is ~(169-25)/12=12~.");

export const fp2HyperbolicDerivativesDeck=assemble(advancedLessons.find(l=>l.id==="fp2HyperbolicDerivatives")!,groups,cards,{model:a,seed:start(0,0)},{
  hook:"Why can a reciprocal have a negative slope on both sides of a gap while another reciprocal has a maximum?",
  objective:"Derive six hyperbolic derivatives and combine them with inner rates, products and exact stationary conditions.",
  success:"I can reconstruct each sign and use a hyperbolic identity to check a gradient or extremum.",
  codes:"9231 Further Pure Mathematics 2 · 2.3 Differentiation · Hyperbolic derivatives",
  homework:"Derive the derivative of ~\\operatorname{cosech}(2x)~ and state its domain. Find the slope of ~x\\tanh x~ at ~\\ln2~. Prove that the minimum of ~10\\cosh x-6\\sinh x~ is 8.",
  examples,notes:[
    ["Exponential pair","~(\\sinh x)'=\\cosh x,\\quad(\\cosh x)'=\\sinh x~."],
    ["Ratios","~(\\tanh x)'=\\operatorname{sech}^2x,\\quad(\\coth x)'=-\\operatorname{cosech}^2x~."],
    ["Reciprocals","~(\\operatorname{sech}x)'=-\\operatorname{sech}x\\tanh x~ and ~(\\operatorname{cosech}x)'=-\\operatorname{cosech}x\\coth x~."],
    ["Domain","The real functions ~\\coth x~ and ~\\operatorname{cosech}x~ both exclude zero."],
    ["Chain","Keep the argument intact and multiply by its derivative."]
  ]
});
