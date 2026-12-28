import {advancedLessons} from "./public-advanced-lessons";
import type {P3RateFamiliesModel} from "./public-p3-integrating-a-rate-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3RateFamiliesModel>();
const family="p3ConstantFamily",exp="p3ExpPrimitive",log="p3LogPrimitive",wave="p3WaveRateFamily",rise="p3EndpointRise";
const start=(...v:number[])=>[...v,0];

const options=["A","B","C"];

section("Recover a family from a gradient",undefined,10,[1,3,5],
  "When ~\\frac{\\mathrm dy}{\\mathrm dx}=f(x)~, find a function F with ~F'(x)=f(x)~. On an interval the general solution is ~y=F(x)+C~. Every real C works because its derivative is zero. Integrate each term by raising its power by one and dividing by the new power, except for the power −1. Use one arbitrary constant for the sum.",
  ["A family of cubics","For ~y'=6x^2-4x+7~, integrate to get ~y=2x^3-2x^2+7x+C~. Differentiation returns exactly the given gradient. Adding 5 to C shifts each point up by 5 and leaves all gradients unchanged."]);
ask("Two curves, one derivative","For ~y'=2x~, compare the solutions ~y=x^2+C~ at ~x=1~. Give their heights for ~C=-1~ and ~C=2~, in that order.",
  family,start(6,-1,0),[0,3],"Substitute the same value of x in both solutions.",
  "The derivative of ~x^2+C~ is ~2x~ for either constant.",
  "At ~x=1~ the heights are ~1-1=0~ and ~1+2=3~. Both tangents have gradient 2.","ordered");
ask("Which is the general solution?","For ~y'=3x^2~, choose the complete family. (A) ~y=x^3~. (B) ~y=x^3+C~. (C) ~y=3x^3+C~.",
  family,start(5,1,1),"B","Check the derivative and whether an arbitrary constant is allowed.",
  "Both A and B differentiate to ~3x^2~. C differentiates to ~9x^2~.",
  "Only B includes every vertical translation, so it gives the general solution.",options);
ask("Integrate three terms","If ~y'=12x^3-9x^2+5~ and ~y=ax^4+bx^3+cx+C~, find ~a,b,c~ in order.",
  family,start(4,2,1),[3,-3,5],"The derivative of the linear term is its coefficient.",
  "Term by term the integrals are ~3x^4~, ~-3x^3~ and ~5x~.",
  "Collect these terms and add C. Thus ~a=3~, ~b=-3~ and ~c=5~.","ordered");
ask("Include a fractional power","On ~x>0~, ~y'=6\\sqrt{x}-\\frac4{x^3}~. Write ~y=ax^{3/2}+bx^{-2}+C~. Give ~a,b~ in order.",
  family,start(7,0,0),[4,2],"Use powers one half and negative three in the derivative.",
  "For ~6x^{1/2}~, divide 6 by ~\\frac32~ to obtain 4.",
  "For ~-4x^{-3}~, divide −4 by −2 to obtain 2. Hence ~y=4x^{3/2}+2x^{-2}+C~.","ordered");
ask("Catch the missing term","A student writes ~y=5x^2+b+C~ as the integral of ~10x-7~, with b constant. Replace b by ~ax~. Find a.",
  family,start(3,-1,0),-7,"Differentiating two constants still gives zero.",
  "The proposed expression has derivative ~10x~. Its constants cannot supply the required −7.",
  "For ~5x^2+ax+C~ the derivative is ~10x+a~. Thus ~a=-7~.");

section("Undo an exponential chain factor",undefined,10,[6,7,9,10],
  "The derivative of ~\\mathrm e^{ax+b}~ contains the multiplier a. Divide by a when integrating, including its sign. For ~a\\ne0~, a general solution of ~y'=p\\mathrm e^{ax+b}~ is ~y=\\frac pa\\mathrm e^{ax+b}+C~. Check by differentiation before deciding whether a curve increases or decreases.",
  ["Positive gradient with a negative exponent","For ~y'=9\\mathrm e^{-3x}~, the solution is ~y=-3\\mathrm e^{-3x}+C~. The factors −3 and −3 multiply to 9. The derivative stays positive even though the exponential term in y has a negative coefficient."]);
ask("Remove the inner multiplier","Solve ~y'=10\\mathrm e^{2x}~ in the form ~y=A\\mathrm e^{2x}+C~. Find A.",
  exp,start(4,0,0),5,"Differentiate the proposed form.",
  "The derivative would be ~2A\\mathrm e^{2x}~.",
  "Equate ~2A=10~ to obtain ~A=5~.");
ask("Include the sign","For ~y'=2\\mathrm e^{-2x}~, find the coefficient of ~\\mathrm e^{-2x}~ in the general solution.",
  exp,start(4,1,1),-1,"The derivative of the exponent is negative.",
  "Write ~y=A\\mathrm e^{-2x}+C~. Then ~y'=-2A\\mathrm e^{-2x}~.",
  "The equation ~-2A=2~ gives ~A=-1~. The curve is still increasing.");
ask("A shift in the exponent","If ~\\frac{\\mathrm dy}{\\mathrm dx}=7\\mathrm e^{3x-5}~, write ~y=A\\mathrm e^{3x-5}+C~ and find A.",
  exp,start(3,2,0),"7/3","Use the derivative of the entire exponent.",
  "The derivative of ~3x-5~ is 3, so ~3A=7~.",
  "Therefore ~A=\\frac73~. Keep the −5 inside the exponential.");
ask("A steady term as well","A rate is ~\\frac{\\mathrm dq}{\\mathrm dt}=4-6\\mathrm e^{-3t}~. Write ~q=at+b\\mathrm e^{-3t}+C~. Find ~a,b~.",
  exp,start(5,-1,1),[4,2],"Match the constant rate and exponential rate separately.",
  "A constant rate of 4 contributes ~4t~.",
  "For the other term ~-3b=-6~, so ~b=2~. Hence ~q=4t+2\\mathrm e^{-3t}+C~.","ordered");
ask("Keep one arbitrary constant","Which expression gives all solutions of ~y'=\\mathrm e^x+\\mathrm e^{-x}~? (A) ~y=\\mathrm e^x+\\mathrm e^{-x}+C~. (B) ~y=C(\\mathrm e^x-\\mathrm e^{-x})~. (C) ~y=\\mathrm e^x-\\mathrm e^{-x}+C~.",
  exp,start(6,1,0),"C","Differentiate the negative exponential carefully.",
  "The derivative of ~-\\mathrm e^{-x}~ is ~\\mathrm e^{-x}~. This rules out A.",
  "B scales the derivative and does not allow arbitrary shifts. C gives the required sum for every constant.",options);

section("Recognise the logarithmic case",undefined,10,[11,12,14,15],
  "For ~b\\ne0~, integrating ~\\frac{a}{bx+c}~ gives ~\\frac ab\\ln|bx+c|+C~. Work on an interval where the denominator is never zero. For a more general denominator, check whether the numerator is a multiple of its derivative. The constant may be different on separate intervals.",
  ["Both sides of a missing point","For ~y'=\\frac{10}{2x-6}~, integrate to get ~y=5\\ln|2x-6|+C~. The equation is undefined at ~x=3~. The rule works on either side of 3 with a constant chosen on that interval."]);
ask("A denominator with a factor","For ~y'=\\frac{15}{3x+4}~, find A in ~y=A\\ln|3x+4|+C~.",
  log,start(4,1,0),5,"The inner derivative is 3.",
  "Differentiation gives ~y'=\\frac{3A}{3x+4}~.",
  "Match ~3A=15~ to obtain ~A=5~.");
ask("An excluded value","Given ~y'=\\frac{3}{x-4}~, which single value of x cannot belong to a solution interval?",
  log,start(4,0,1),4,"Test the denominator before integrating.",
  "At ~x=4~ the denominator vanishes and the derivative is undefined.",
  "The solution ~3\\ln|x-4|+C~ is valid on an interval to either side of 4.");
ask("A negative inner derivative","Solve ~y'=\\frac4{7-2x}~ in the form ~y=A\\ln|7-2x|+C~. Find A.",
  log,start(2,-2,1),-2,"The derivative of the denominator carries a minus sign.",
  "The derivative of the proposed solution is ~\\frac{-2A}{7-2x}~.",
  "Thus ~-2A=4~ and ~A=-2~. Exclude ~x=\\frac72~.");
ask("Spot a derivative upstairs","For ~y'=\\frac{8x}{2x^2+5}~, find the coefficient A in ~y=A\\ln(2x^2+5)+C~.",
  log,start(6,-1,0),2,"Differentiate the quadratic inside the logarithm.",
  "Its derivative is ~4x~, so the target numerator is twice that derivative.",
  "Thus ~A=2~. The expression ~2x^2+5~ is positive for every real x.");
ask("Two equivalent families","For ~x>0~, the same curve is written ~y=2\\ln(5x)+C~ and ~y=2\\ln x+D~. If ~D-C=k\\ln5~, find k.",
  log,start(5,2,0),2,"Separate the log of a product.",
  "Use ~2\\ln(5x)=2\\ln5+2\\ln x~.",
  "Hence ~D=C+2\\ln5~, so ~k=2~. A fixed extra constant can be absorbed into the arbitrary one.");

section("Check a trigonometric sign",undefined,10,[16,18,20],
  "Use radians. A cosine rate integrates to a sine term. A sine rate integrates to a negative cosine term. Divide by the coefficient of x in the angle, then differentiate to check. Where the rate is zero, each curve in the family has a horizontal tangent.",
  ["A shifted sine rate","If ~y'=8\\sin(4x+1)~, then ~y=-2\\cos(4x+1)+C~. The minus sign from differentiating cosine cancels the minus sign in the coefficient, and the inner factor 4 gives 8."]);
ask("Recover a sine term","Given ~y'=2\\cos(2x)~, find A in ~y=A\\sin(2x)+C~.",
  wave,start(4,0,0),1,"Compare the coefficients after differentiation.",
  "Differentiation gives ~2A\\cos(2x)~.",
  "We need ~2A=2~, so ~A=1~.");
ask("Recover a cosine term","If ~y'=15\\sin(5x)~, find the coefficient of ~\\cos(5x)~ in y.",
  wave,start(6,-1,1),-3,"Integrating sine introduces a minus sign.",
  "The derivative of ~A\\cos(5x)~ is ~-5A\\sin(5x)~.",
  "Equating ~-5A=15~ gives ~A=-3~.");
ask("A negative angle multiplier","For ~y'=6\\cos(1-3x)~, find the coefficient of ~\\sin(1-3x)~ in y.",
  wave,start(3,1,0),-2,"Keep the angle written in this order.",
  "Differentiating ~\\sin(1-3x)~ gives ~-3\\cos(1-3x)~.",
  "The required coefficient is ~\\frac6{-3}=-2~.");
ask("Find both coefficients","Solve ~y'=4\\cos(2x)-9\\sin(3x)~ in the form ~y=a\\sin(2x)+b\\cos(3x)+C~. Give ~a,b~.",
  wave,start(7,2,1),[2,3],"Check the sign from differentiating the cosine term.",
  "The proposed expression differentiates to ~2a\\cos(2x)-3b\\sin(3x)~.",
  "We need ~2a=4~ and ~-3b=-9~. Thus ~a=2~ and ~b=3~.","ordered");
ask("Use a double angle","A solution of ~y'=\\sin^2 x~ is written ~y=ax+b\\sin(2x)+C~. Find ~a,b~ in order.",
  wave,start(2,-1,0),["1/2","-1/4"],"First replace the square using the cosine of twice the angle.",
  "Since ~\\sin^2 x=\\frac12-\\frac12\\cos(2x)~, the constant term gives ~a=\\frac12~.",
  "The cosine term integrates to ~-\\frac14\\sin(2x)~, so ~b=-\\frac14~.","ordered");

section("Find the change without knowing C",undefined,13,[21,22,25,27],
  "Suppose ~y'=f(x)~ throughout an interval and F is an antiderivative. Subtraction gives ~y(b)-y(a)=F(b)-F(a)~. The same C occurs at both points and cancels. This is a signed change. A solution may rise and fall between its endpoints. The final value alone still requires a starting value.",
  ["A fall despite an early rise","For ~y'=2-2x~, take ~F(x)=2x-x^2~. Between 0 and 3 the change is ~F(3)-F(0)=-3~. The rate is initially positive and then becomes negative after 1. Every value of C gives this same net change."]);
ask("Measure a rise","If ~y'=3-2x~, find ~y(1)-y(-1)~.",
  rise,start(6,0,0),6,"Integrate the rate and subtract the endpoint values.",
  "The family is ~y=3x-x^2+C~. At 1 the value is ~2+C~.",
  "At −1 the value is ~-4+C~. The signed rise is ~2+C-(-4+C)=6~.");
ask("Reverse the journey","For ~y'=3-2x~, find ~y(-2)-y(1)~.",
  rise,start(0,1,1),-12,"The first term in the difference is the value at −2.",
  "Using ~F(x)=3x-x^2~ gives ~F(-2)=-6-4=-10~ and ~F(1)=2~.",
  "The change is ~-10-2=-12~.");
ask("Same height twice","Every solution of ~y'=3-2x~ has the same height at ~x=1~ and at another value ~x=b~. Find b.",
  rise,start(8,-1,1),2,"Cancel C and solve a quadratic.",
  "We need ~3b-b^2=3(1)-1=2~, so ~b^2-3b+2=0~.",
  "Factor to get ~(b-1)(b-2)=0~. The other value is 2.");
ask("What can be known?","You know only ~y'=5x^4~ on the real line. Which value can be found uniquely? (A) ~y(0)~. (B) ~y(2)~. (C) ~y(2)-y(0)~.",
  rise,start(8,1,0),"C","Vary the additive constant.",
  "Any solution has the form ~y=x^5+C~. Its values at 0 and 2 are C and ~32+C~.",
  "Both values change with C, but their difference is always 32. Choose the difference in option C.",options);
ask("An exact logarithmic rise","Given ~y'=\\frac6{2x+1}~ for ~x\\ge0~, find k if ~y(4)-y(0)=k\\ln3~.",
  rise,start(7,-1,0),6,"Use a logarithm of the ratio of the two endpoint expressions.",
  "Integrating gives ~y=3\\ln(2x+1)+C~.",
  "The rise is ~3\\ln9-3\\ln1=6\\ln3~. Thus ~k=6~.");
ask("Compare two solutions","Two solutions u and v of ~y'=2\\mathrm e^{2x}+3~ satisfy ~u(0)=8~ and ~v(0)=-3~. Find ~u(4)-v(4)~.",
  rise,start(5,2,1),11,"What is the derivative of their difference?",
  "The derivative of ~u-v~ is zero everywhere, so the difference is constant.",
  "Its value at zero is ~8-(-3)=11~. At 4 it is still 11.");
ask("Determine a rate parameter","Suppose ~y'=ax+2~ and ~y(3)-y(1)=16~. Find a.",
  rise,start(8,2,0),3,"Treat the parameter as constant when integrating.",
  "Using ~y=\\frac a2 x^2+2x+C~, the change is ~\\frac a2(9-1)+2(3-1)=4a+4~.",
  "Equate ~4a+4=16~ and obtain ~a=3~.");

section("Exit check",undefined,7,[28,29,30],
  "Find a general solution with its arbitrary constant. Check any inner multiplier and specify an interval when needed. For a signed change, subtract in the order requested.",
  ["A mixed rate","On ~x>0~, solve ~y'=6x+\\frac2x~. The result is ~y=3x^2+2\\ln x+C~. Differentiating gives the original rate, and the stated domain keeps the logarithm defined."]);
ask("Exit · combine two rules","Given ~y'=8x^3+5\\mathrm e^{-2x}~, write ~y=ax^4+b\\mathrm e^{-2x}+C~. Find ~a,b~.",
  exp,start(5,2,1),[2,"-5/2"],"Divide each coefficient by the multiplier that differentiation would produce.",
  "The polynomial coefficient is ~a=\\frac84=2~.",
  "For the exponential ~-2b=5~, hence ~b=-\\frac52~.","ordered");
ask("Exit · identify the coefficient","For ~y'=\\frac9{4-3x}~, give the coefficient of ~\\ln|4-3x|~ in the general solution.",
  log,start(4,-1,1),-3,"Differentiate the expression inside the absolute value.",
  "The inner derivative is −3. The coefficient A must satisfy ~-3A=9~.",
  "Thus ~A=-3~ on any interval excluding ~x=\\frac43~.");
ask("Exit · compare two heights","For ~y'=4\\sin(2x)~, find ~y\\left(\\frac\\pi2\\right)-y(0)~.",
  wave,start(8,1,1),4,"Integrate before inserting the two angles.",
  "The family is ~y=-2\\cos(2x)+C~. Its values at ~\\frac\\pi2~ and 0 are ~2+C~ and ~-2+C~.",
  "Subtracting gives ~2+C-(-2+C)=4~.");

export const p3RateFamiliesDeck=assemble(advancedLessons.find(l=>l.id==="p3RateFamilies")!,groups,cards,{model:family,seed:start(6,1,0)},{
  hook:"Could two different curves have the same gradient at every x? Raise the constant while keeping the probe fixed and watch the tangent.",
  objective:"Recover general solutions from rates depending only on x and find changes that do not depend on the arbitrary constant.",
  success:"I can reverse chain factors, state the logarithmic restriction and verify a solution by differentiating.",
  codes:"9709 P3 · 3.8 Differential equations · General solutions",
  homework:"Find the general solution of ~y'=12x^2-5\\cos(5x)~. Solve ~y'=\\frac8{3-4x}~ on the interval containing zero. Find ~y(2)-y(0)~ for ~y'=6\\mathrm e^{-3x}~ and explain why the starting height is unnecessary.",
  examples,notes:[
    ["General solution","Include one arbitrary additive constant on the interval."],
    ["Exponential","Divide by the coefficient of x in the exponent."],
    ["Logarithm","Use the absolute value and exclude zero denominators."],
    ["Angles","Use radians and check the sign by differentiation."],
    ["Change","Subtract the two values of the same solution."]
  ]
});
