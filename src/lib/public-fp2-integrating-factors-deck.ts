import {advancedLessons} from "./public-advanced-lessons";
import type {FP2IntegratingFactorsModel} from "./public-fp2-integrating-factors-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2IntegratingFactorsModel>();
const a="fp2IntegratingFactorsBoth",b="fp2IntegratingFactorsProduct",c="fp2IntegratingFactorsDivide",d="fp2IntegratingFactorsDecay",e="fp2IntegratingFactorsInitial";
const start=(...v:number[])=>[...v,0];

section("Choose a route before integrating",undefined,10,[1,2,4],
  "Write ~y'=dy/dx~. A first-order equation is linear in y if it can be put in the form ~y'+P(x)y=Q(x)~ on the interval considered. It is separable if ~y'=f(x)g(y)~. An equation can satisfy both tests. Check constant solutions before dividing by any expression containing y.",
  ["Two routes, one family","In ~y'=2x(1-y)~ the right side is already a product. Separating the non-constant solutions gives ~-\\ln\\lvert1-y\\rvert=x^2+K~, hence ~y=1+Ce^{-x^2}~ with ~C\\ne0~. The constant ~y=1~ also satisfies the equation, so include ~C=0~. Alternatively, write ~y'+2xy=2x~ and use the linear method."]);
ask("Decide which methods apply","How would you classify ~y'=3x(4-y)~?",
  a,start(2,0),"Both separable and linear","Look for a product first, then collect the term in y on the left.",
  "The factors ~3x~ and ~4-y~ depend on separate variables.",
  "The equivalent form ~y'+3xy=12x~ is linear as well.",["Separable only","Both separable and linear","Linear only"]);
ask("Restore a missing curve","A student divides ~y'=5x(3-y)~ by ~3-y~. Which constant solution is excluded by this step? Enter its value.",
  a,start(4,0),3,"Identify when the divisor vanishes.",
  "The expression ~3-y~ vanishes at ~y=3~.",
  "For this constant function the derivative and the original right side are both zero, so it is a solution.");
ask("Check the order","What is the order of ~xy''+4y'+5y=x^3~ on ~x>0~?",
  a,start(5,1),2,"Order refers to the highest derivative present.",
  "The coefficient of ~y''~ does not vanish on the given interval.",
  "The highest derivative is the second, so the order is 2.");
ask("Recognise a nonlinear term","Which equation is separable but nonlinear in y?",
  a,start(6,0),"~y'=x(1+y^2)~","A term in the square of y generally obstructs the linear form.",
  "The first equation has a right side that factors into a function of x and a function of y.",
  "It contains ~y^2~, whereas the other two are linear. Its separated form is ~dy/(1+y^2)=x\\,dx~.",["~y'=x(1+y^2)~","~y'+xy=1~","~y'=xy~"]);
ask("Read a slope directly","For ~y'=2x(1-y)~, find the tangent gradient through the point ~(2,3)~.",
  a,start(3,1),-8,"Evaluate the differential equation at the given point.",
  "The gradient is ~2(2)(1-3)~.",
  "This gives ~4(-2)=-8~. No integration is needed.");

section("Spot a product derivative",undefined,10,[6,7,9,10],
  "The product rule gives ~(\\mu y)'=\\mu y'+\\mu' y~. First check whether the coefficient of y is already the derivative of the coefficient of ~y'~. If so, integrate the product derivative and divide the whole result by its coefficient on an interval where that coefficient is non-zero.",
  ["Read the left side backwards","On ~x>0~, solve ~xy'+y=2x~. The left side is ~(xy)'~, so ~xy=x^2+C~. This gives ~y=x+C/x~. Differentiating yields ~y'=1-C/x^2~, and substitution gives ~x-C/x+x+C/x=2x~ for every C."]);
ask("Complete a derivative","Find k so that ~x^3y'+kx^2y=(x^3y)'~ for every differentiable y.",
  b,start(1,0),3,"Differentiate the multiplier of y.",
  "The product rule gives ~x^3y'+3x^2y~.",
  "The coefficients match for ~k=3~.");
ask("Integrate the whole left side","Solve ~(x+2)y'+y=6x~ on ~x>0~. Which expression gives the general solution?",
  b,start(2,0),"~y=(3x^2+C)/(x+2)~","Find the derivative of the product ~(x+2)y~.",
  "Integrating the equation gives ~(x+2)y=3x^2+C~.",
  "Divide every term on the right by ~x+2~, including the arbitrary constant.",["~y=3x^2+C~","~y=3x^2/(x+2)+C~","~y=(3x^2+C)/(x+2)~"]);
ask("Select a member of the family","A solution of ~xy'+y=2x~ on ~x>0~ satisfies ~y(2)=5~. Find C in ~y=x+C/x~.",
  b,start(3,1),6,"Substitute the point before rearranging.",
  "The equation is ~5=2+C/2~.",
  "Subtract 2 and double to obtain ~C=6~.");
ask("Recover a value","On ~x>0~, ~x^2y'+2xy=3x^2~ and ~y(1)=4~. Find ~y(2)~.",
  b,start(5,0),"11/4","Differentiate ~x^2y~ to identify the left side.",
  "Integrate to obtain ~x^2y=x^3+C~. At 1 we have ~4=1+C~, so ~C=3~.",
  "At 2 the equation is ~4y=8+3=11~, giving ~y=11/4~.");
ask("Locate a turning point","For ~y=x+1/x~ with ~x>0~, find the x-coordinate where the tangent is horizontal.",
  b,start(7,1),1,"Set the first derivative equal to zero.",
  "The derivative is ~1-1/x^2~, so ~x^2=1~.",
  "Only ~x=1~ is in the domain. The derivative changes from negative to positive.");

section("Derive an integrating factor",undefined,11,[11,12,14,15],
  "Divide first to obtain ~y'+P(x)y=Q(x)~. Multiply through by a non-zero ~\\mu(x)~. For the left side to be ~(\\mu y)'~ we need ~\\mu'=\\mu P~. Integrating ~\\mu'/\\mu=P~ gives the convenient choice ~\\mu=e^{\\int P\\,dx}~. A non-zero constant multiplier has no effect on the family of solutions.",
  ["Choose the right power","On ~x>0~, ~xy'+2y=3x~ becomes ~y'+(2/x)y=3~. The factor is ~e^{2\\ln x}=x^2~. Therefore ~(x^2y)'=3x^2~, giving ~x^2y=x^3+C~ and ~y=x+C/x^2~. Choosing the coefficient 2 before division would have given an incorrect exponential."]);
ask("Normalise first","On ~x>0~, write ~2xy'+3y=8x^2~ as ~y'+P(x)y=Q(x)~. Give ~P(2),Q(2)~ in order.",
  c,start(1,0),["3/4",8],"Divide the entire equation by ~2x~.",
  "The coefficient functions become ~P(x)=3/(2x)~ and ~Q(x)=4x~.",
  "At 2 these give ~3/4~ and 8.","ordered");
ask("Determine the exponent","For ~xy'-4y=x^3~ on ~x>0~, an integrating factor for the normalised equation is ~x^m~. Find m.",
  c,start(4,0),-4,"Match the logarithmic derivative of the factor with P.",
  "Dividing by x gives ~P=-4/x~. The logarithmic derivative of ~x^m~ is ~m/x~.",
  "Therefore ~m=-4~, with factor ~x^{-4}~.");
ask("Are factors unique?","For ~y'+(2/x)y=5~ on ~x>0~, which of these is also an integrating factor?",
  c,start(2,1),"~7x^2~","Use the test ~\\mu'/\\mu=2/x~.",
  "The ratio for ~7x^2~ is ~14x/(7x^2)=2/x~.",
  "Multiplying the factor by a non-zero constant works. Adding a constant changes the ratio.",["~x^{-2}~","~7x^2~","~x^2+7~"]);
ask("Complete a general solution","On ~x>0~, solve ~xy'+2y=5x^3~. Give a and b in ~y=ax^3+Cx^b~.",
  c,start(3,0),[1,-2],"Divide by x and multiply by ~x^2~.",
  "We get ~(x^2y)'=5x^4~, so ~x^2y=x^5+C~.",
  "Divide by ~x^2~ to obtain ~y=x^3+Cx^{-2}~, giving ~1,-2~.","ordered");
ask("A negative power after division","On ~x>0~, ~xy'-2y=x^4~. Express the general solution as ~y=ax^4+Cx^b~. Give a and b.",
  c,start(6,1),["1/2",2],"For the normalised equation use the factor ~x^{-2}~.",
  "The product equation is ~(x^{-2}y)'=x~, so ~x^{-2}y=x^2/2+C~.",
  "Multiply by ~x^2~ to get ~y=x^4/2+Cx^2~.","ordered");

section("Handle a constant coefficient",undefined,10,[16,17,19],
  "When ~P=k~ is constant, take ~\\mu=e^{kx}~. Integrate ~e^{kx}Q(x)~ and multiply the whole answer by ~e^{-kx}~. With a constant right side, checking the zero-slope level gives a useful prediction before any calculation.",
  ["Approach a fixed level","Solve ~y'+2y=4~. Since ~(e^{2x}y)'=4e^{2x}~, integration gives ~e^{2x}y=2e^{2x}+C~, hence ~y=2+Ce^{-2x}~. With ~y(0)=4~, ~C=2~. The solution starts above 2 and approaches 2 from above because the exponential is positive and tends to zero."]);
ask("Choose a sign","For ~y'-3y=8~, find k if ~e^{kx}~ is an integrating factor.",
  d,start(2,0),-3,"Compare the derivative of the proposed factor with its multiple.",
  "The product derivative is ~e^{kx}(y'+ky)~.",
  "Matching the equation requires ~k=-3~.");
ask("Predict the limiting level","Solve ~y'+4y=10~ with ~y(0)=0~. What value does y approach as x increases without bound?",
  d,start(5,0),"5/2","First identify the value that makes the derivative zero.",
  "The factor ~e^{4x}~ gives ~y=5/2+Ce^{-4x}~. The initial value makes ~C=-5/2~.",
  "The exponential tends to zero, leaving ~5/2~.");
ask("Fit a growing solution","For ~y'-2y=6~ and ~y(0)=1~, find C in ~y=-3+Ce^{2x}~.",
  d,start(4,1),4,"Use ~e^0=1~.",
  "At zero the formula gives ~1=-3+C~.",
  "Thus ~C=4~. Direct differentiation confirms ~y'-2y=6~.");
ask("Two exponential terms","For ~y'+2y=9e^x~, write the general solution as ~y=ae^x+Ce^{bx}~. Give a and b.",
  d,start(3,0),[3,-2],"Multiply by ~e^{2x}~ and combine the exponents.",
  "Now ~(e^{2x}y)'=9e^{3x}~, so ~e^{2x}y=3e^{3x}+C~.",
  "Divide by the factor to get ~y=3e^x+Ce^{-2x}~.","ordered");
ask("A constant integrand","For ~y'+3y=5e^{-3x}~, obtain the general solution in the form ~y=(ax+C)e^{-3x}~. Find a.",
  d,start(7,1),5,"The exponential in the integrating factor cancels the one on the right.",
  "The product derivative is ~(e^{3x}y)'=5~.",
  "Integration gives ~e^{3x}y=5x+C~, so ~a=5~.");

section("Fit and verify a solution",undefined,12,[21,22,24,26],
  "When the right side contains x times an exponential after multiplication, integrate by parts. Use one initial condition to find the arbitrary constant. Finally, differentiate and check the original equation and the given point independently.",
  ["A factor followed by parts","Solve ~y'+y=x~, ~y(0)=1~. The product equation is ~(e^xy)'=xe^x~. Integration by parts gives ~\\int xe^x\\,dx=(x-1)e^x+C~, so ~y=x-1+Ce^{-x}~. Substitution at zero gives ~C=2~. Since ~y'=1-2e^{-x}~, adding y gives x as required."]);
ask("Complete the antiderivative","To integrate ~xe^x~, choose a so that ~\\frac{d}{dx}[(x+a)e^x]=xe^x~. Find a.",
  e,start(2,0),-1,"Differentiate both factors.",
  "The derivative is ~(x+a+1)e^x~.",
  "Matching the integrand requires ~a+1=0~, hence ~a=-1~.");
ask("Use the condition correctly","A solution of ~y'+y=x~ is ~y=x-1+Ce^{-x}~. Find C if ~y(0)=4~.",
  e,start(0,1),5,"At zero the polynomial part is negative one.",
  "Substitute to give ~4=-1+C~.",
  "Adding one gives ~C=5~.");
ask("Test the derivative","For ~y=x-1+2e^{-x}~, find ~y'(0)~.",
  e,start(1,0),-1,"Differentiate the exponential with its negative inner derivative.",
  "We have ~y'=1-2e^{-x}~.",
  "At zero this is ~1-2=-1~.");
ask("Locate a minimum exactly","A solution is ~y=x-1+2e^{-x}~. Its minimum occurs at ~x=\\ln k~. Find k.",
  e,start(3,1),2,"Solve ~y'=0~ before taking logarithms.",
  "We need ~1=2e^{-x}~, hence ~e^x=2~.",
  "Thus ~x=\\ln2~ and ~k=2~. The second derivative ~2e^{-x}~ is positive there.");
ask("Verify a polynomial part","For ~y'+2y=6x+1~, a solution has the form ~y=ax+b+Ce^{-2x}~. Find a and b.",
  e,start(5,0),[3,-1],"Substitute and collect the linear and constant terms.",
  "The left side simplifies to ~2ax+(a+2b)~. Matching the x term gives ~a=3~.",
  "The constant equation ~3+2b=1~ gives ~b=-1~.","ordered");
ask("Reconstruct the initial point","Given ~y'+y=x~ and ~y(1)=3/e~, find ~y(0)~.",
  e,start(4,0),2,"First determine C in ~y=x-1+Ce^{-x}~.",
  "At 1 the equation is ~3/e=C/e~, so ~C=3~.",
  "The starting value is ~-1+3=2~.");
ask("Interval of validity","For ~xy'+y=2x~ with ~y(1)=2~, what is the largest interval containing 1 on which the resulting solution is defined?",
  e,start(8,1),"~x>0~","Inspect the explicit solution at zero.",
  "The data give ~y=x+1/x~, which has a pole at zero.",
  "The interval containing 1 extends to all positive x and cannot include zero.",["All real x","~x<0~","~x>0~"]);

section("Check a solution in the original equation",undefined,7,[28,29,30],
  "A complete answer includes the solution family or the specified member, its interval when relevant, and a check. If you divided by y or a function of y, test the omitted values separately. Keep the integration constant inside the product equation until you have divided through.",
  ["One last check","For ~2xy'+y=3x~ on ~x>0~, the normalised equation has ~P=1/(2x)~ and ~Q=3/2~. Multiplying by ~\\sqrt{x}~ gives ~(\\sqrt{x}y)'=3\\sqrt{x}/2~. Thus ~y=x+C/\\sqrt{x}~. With ~y(4)=5~ we get ~C=2~. The derivative ~1-x^{-3/2}~ gives ~2xy'+y=3x~."]);
ask("Exit · A half power","On ~x>0~, choose m so that ~x^m~ is an integrating factor for the normalised form of ~4xy'+2y=x~.",
  c,start(2,0),"1/2","Isolate the derivative first.",
  "Division by ~4x~ gives ~P=1/(2x)~.",
  "The exponent in ~e^{\\int P\\,dx}~ is ~\\frac12\\ln x~, giving ~m=1/2~.");
ask("Exit · Fit the constant","Solve ~y'+3y=12~ with ~y(0)=7~. Give a and b if ~y=a+be^{-3x}~.",
  d,start(1,0),[4,3],"Use the factor ~e^{3x}~.",
  "Integration gives ~y=4+Ce^{-3x}~.",
  "The initial value gives ~C=3~, so the pair is ~4,3~.","ordered");
ask("Exit · Move from a product to a value","For ~x>0~, ~xy'+y=4x~ and ~y(1)=5~. Find ~y(3)~.",
  b,start(3,0),7,"Recognise the derivative of ~xy~.",
  "Integration gives ~xy=2x^2+C~. The condition gives ~C=3~.",
  "Hence ~y(3)=6+3/3=7~.");

export const fp2IntegratingFactorsDeck=assemble(advancedLessons.find(l=>l.id==="fp2IntegratingFactors")!,groups,cards,{model:a,seed:start(2,0)},{
  hook:"Can the same differential equation have a curved solution and a horizontal one?",
  objective:"Identify separable and linear equations, derive an integrating factor and solve first-order equations on a valid interval.",
  success:"I can check a product derivative, keep every constant solution and verify an initial value by substitution.",
  codes:"9231 Further Pure Mathematics 2 · Differential equations · 2.6",
  homework:"For ~x>0~, solve ~xy'+3y=8x~ in general. Find the member through ~(1,5)~ and its gradient at ~x=2~. Verify the original equation by direct substitution.",
  examples,notes:[
    ["Form","Make the coefficient of the derivative one before identifying P."],
    ["Factor","Use ~\\mu=e^{\\int P\\,dx}~ and check ~\\mu'=\\mu P~."],
    ["Product","The new left side must be ~(\\mu y)'~."],
    ["Division","Divide the whole integrated expression by the factor."],
    ["Check","Test both the differential equation and the initial condition."]
  ]
});
