import {advancedLessons} from "./public-advanced-lessons";
import type {P3SeparationModel} from "./public-p3-separating-variables-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3SeparationModel>();
const power="p3SeparateSides",logs="p3TwoLogIntegrals",shift="p3SeparatedShift",split="p3SplitSeparatedRate",levels="p3MissingLevels";
const start=(...v:number[])=>[...v,0];

const options=["A","B","C"];

section("Separate the factors",undefined,10,[1,3,5],
  "Look for ~y'=f(x)g(y)~. First check where the equation is defined. A zero of ~g(y)~ may give a constant solution. On an interval with ~g(y)\\ne0~, write ~\\frac{1}{g(y)}\\,\\mathrm dy=f(x)\\,\\mathrm dx~ and integrate both sides. You can leave a relation between x and y implicit unless an explicit solution is requested.",
  ["Two powers and one constant","For ~y'=\\frac{3x^2}{2y}~, the equation requires ~y\\ne0~. Multiply by ~2y~ to get ~2y\\,\\mathrm dy=3x^2\\,\\mathrm dx~. Integrating gives ~y^2=x^3+C~. Differentiating the relation gives back ~2yy'=3x^2~."]);
ask("Choose the separated form","Given ~\\frac{\\mathrm dy}{\\mathrm dx}=\\frac{x}{y}~ with ~y\\ne0~, choose the correct rearrangement. (A) ~y\\,\\mathrm dy=x\\,\\mathrm dx~. (B) ~\\frac{\\mathrm dy}{y}=x\\,\\mathrm dx~. (C) ~y\\,\\mathrm dx=x\\,\\mathrm dy~.",
  power,start(6,0,0),"A","Clear the denominator on the right first.",
  "Multiplying by y gives ~y\\frac{\\mathrm dy}{\\mathrm dx}=x~.",
  "In separated notation this is ~y\\,\\mathrm dy=x\\,\\mathrm dx~, option A.",options);
ask("Keep the negative branch","A solution of ~y'=\\frac{x}{y}~ satisfies ~y^2=x^2+4~ and ~y<0~. Find y when ~x=0~.",
  power,start(4,1,1),-2,"The sign is part of the branch condition.",
  "At ~x=0~, the relation gives ~y^2=4~.",
  "Only the negative square root satisfies the condition. Hence ~y=-2~.");
ask("Integrate on each side","For ~y'=\\frac{6x^2}{y^2}~ with ~y\\ne0~, the solution has the form ~y^3=ax^3+C~. Find a.",
  power,start(5,0,0),6,"After separation, integrate the power of y as well.",
  "Write ~y^2\\,\\mathrm dy=6x^2\\,\\mathrm dx~. Integration gives ~\\frac{y^3}3=2x^3+C_1~.",
  "Multiply by 3 to get ~y^3=6x^3+C~, where ~C=3C_1~. Thus ~a=6~.");
ask("Check the original denominator","For ~y'=\\frac{x}{y}~, a proposed solution follows ~y^2=x^2-9~. Which x values give zero in the denominator of the original derivative? Give both values.",
  power,start(3,1,1),[-3,3],"Set y equal to zero in the proposed relation.",
  "The equation ~x^2-9=0~ gives ~x=\\pm3~.",
  "At both values the original expression divides by zero. A real solution branch of this relation must stay in ~x<-3~ or ~x>3~.");
ask("Separate a sum in the numerator","Solve ~y'=\\frac{2x+3}{4y}~ in the form ~y^2=ax^2+bx+C~ on a non-zero branch. Find ~a,b~ in order.",
  power,start(7,1,0),["1/2","3/2"],"Keep the two x terms together on one side.",
  "Integrating ~4y\\,\\mathrm dy=(2x+3)\\,\\mathrm dx~ gives ~2y^2=x^2+3x+C_1~.",
  "Divide by 2 and rename the constant. The coefficients are ~\\frac12~ and ~\\frac32~.","ordered");

section("Keep the logarithm valid",undefined,10,[6,7,9,10],
  "Integrating ~\\frac1y~ on a non-zero branch gives ~\\ln|y|~. If ~\\ln|y|=F(x)+C~, then ~|y|=\\mathrm e^C\\mathrm e^{F(x)}~. The sign of y is fixed on that branch, so write ~y=A\\mathrm e^{F(x)}~ with A non-zero of either sign. Check the original equation before including ~A=0~.",
  ["Logarithms on both sides","Take ~y'=\\frac{3y}{x+1}~ with ~x>-1~. On a non-zero branch, ~\\ln|y|=3\\ln(x+1)+C~. Thus ~y=A(x+1)^3~. Direct substitution shows that ~y=0~ also works, so this final family allows ~A=0~."]);
ask("Select the exponent","Solve ~y'=\\frac{2y}{x+3}~ for ~x>-3~ in the form ~y=A(x+3)^n~. Find n for a non-zero solution.",
  logs,start(4,1,0),2,"Separate by dividing by y on the stated branch.",
  "Integration gives ~\\ln|y|=2\\ln(x+3)+C~.",
  "Taking exponentials gives ~y=A(x+3)^2~ with a signed constant A. Thus ~n=2~.");
ask("Find a negative multiplier","A curve satisfies ~y'=\\frac{2y}{x+3}~ for ~x>-3~ and passes through ~(0,-2)~. In ~y=A(x+3)^2~, find A.",
  logs,start(4,1,1),"-2/9","Exponentiating the logarithm of an absolute value gives a magnitude.",
  "On this interval ~x+3>0~, so the sign of the solution is the sign of A.",
  "Use ~-2=A(3)^2~. Hence ~A=-\\frac29~.");
ask("A denominator that decreases","On ~x<5~, a non-zero solution of ~y'=\\frac{4y}{5-x}~ has the form ~y=A(5-x)^n~. Find n.",
  logs,start(5,0,1),-4,"Check the derivative of the expression inside the logarithm.",
  "Separating gives ~\\frac{\\mathrm dy}{y}=\\frac4{5-x}\\,\\mathrm dx~.",
  "Integration gives ~\\ln|y|=-4\\ln(5-x)+C~. Thus ~n=-4~.");
ask("An exponential of a square","For ~y'=6xy~ and ~y\\ne0~, find k in the family ~y=A\\mathrm e^{kx^2}~.",
  logs,start(2,1,0),3,"It is the integral of the x factor that appears in the exponent.",
  "Integrate ~\\frac{\\mathrm dy}{y}=6x\\,\\mathrm dx~ to get ~\\ln|y|=3x^2+C~.",
  "Exponentiation and the choice of sign give ~y=A\\mathrm e^{3x^2}~, so ~k=3~.");
ask("Which constants are allowed?","For the original equation ~y'=5y~, which values of A are allowed in ~y=A\\mathrm e^{5x}~?",
  logs,start(5,0,0),"All real values","Test the value excluded when you divided by y.",
  "For a non-zero solution ~\\ln|y|=5x+C~ gives any positive or negative multiplier.",
  "The function ~y=0~ also satisfies ~y'=5y~. Thus all real values of A are valid.",["Positive values only","All non-zero real values","All real values"]);

section("Check what division removes",undefined,11,[11,12,14,15],
  "For ~y'=f(x)(y-b)~, the horizontal line ~y=b~ satisfies the original equation wherever f is defined. Keep it before dividing by ~y-b~. Integrate the remaining branch using ~\\ln|y-b|~. A stationary point at one value of x is different from a solution that stays constant throughout an interval.",
  ["A shifted solution family","From ~y'=2x(y+4)~, first keep ~y=-4~. For ~y\\ne-4~, integration gives ~\\ln|y+4|=x^2+C~. Thus ~y=-4+A\\mathrm e^{x^2}~. Allowing ~A=0~ restores the constant solution."]);
ask("Recover the missing height","A student divides ~y'=\\frac{y-1}{2}~ by ~y-1~. Which constant value of y needs to be checked separately?",
  shift,start(4,2,0),1,"Identify when the divisor vanishes.",
  "At ~y=1~ the right-hand side is zero for every x.",
  "The derivative of the constant 1 is also zero. This is a solution lost by division.");
ask("A variable multiplier","Given ~y'=(y-1)\\cos x~, write the non-constant solutions as ~y=1+A\\mathrm e^{k\\sin x}~. Find k.",
  shift,start(5,0,1),1,"The x factor integrates to sine.",
  "After separating, ~\\ln|y-1|=\\sin x+C~.",
  "Taking exponentials gives ~y-1=A\\mathrm e^{\\sin x}~. The coefficient k is 1.");
ask("Keep a negative displacement","For ~y'=3(y-5)~, a solution is written ~y=5+A\\mathrm e^{3x}~. The curve passes through ~(0,2)~. Find A.",
  shift,start(4,0,0),-3,"At zero the exponential equals one.",
  "At the given point ~2=5+A~.",
  "Hence ~A=-3~. The curve stays below the constant solution 5.");
ask("Distinguish a horizontal tangent","For ~y'=x(y-2)~, which is a constant solution on the real line? (A) ~y=0~. (B) ~y=2~. (C) Every horizontal line because the rate is zero at ~x=0~.",
  shift,start(4,1,1),"B","The right side must vanish at every x on the interval.",
  "A constant value b requires ~x(b-2)=0~ for every x. Choosing ~x=1~ forces ~b=2~.",
  "Substitution verifies ~y=2~ for every x. A zero derivative at just one x value would not suffice.",options);
ask("An inverse square in y","On any non-zero branch of ~y'=4xy^2~, write the integral as ~\\frac1y=ax^2+C~. Find a.",
  shift,start(6,2,0),-2,"The integral of y to the power −2 has a minus sign.",
  "Separating gives ~y^{-2}\\,\\mathrm dy=4x\\,\\mathrm dx~, so ~-\\frac1y=2x^2+C_1~.",
  "Rearrange to obtain ~\\frac1y=-2x^2+C~. The constant solution ~y=0~ also works in the original equation.");

section("Integrate two linear factors",undefined,12,[16,17,19,20],
  "For ~y'=y(b-y)~ with ~b>0~, keep the constant solutions 0 and b first. On other branches, use ~\\frac1{y(b-y)}=\\frac1b\\left(\\frac1y+\\frac1{b-y}\\right)~. Integrating the second fraction introduces a minus sign. Combine the two logarithms as a logarithm of the absolute value of a ratio.",
  ["A ratio with two factors","For ~y'=y(5-y)~ and ~0<y<5~, integration gives ~\\frac15\\left(\\ln y-\\ln(5-y)\\right)=x+C_1~. Hence ~\\ln\\left(\\frac y{5-y}\\right)=5x+C~. The original equation also has constant solutions 0 and 5."]);
ask("Split the product","Find A and B in ~\\frac1{y(2-y)}=\\frac A y+\\frac B{2-y}~. Give A first.",
  split,start(4,0,0),["1/2","1/2"],"Clear the denominators to get a polynomial identity.",
  "We obtain ~1=A(2-y)+By~. The constant term gives ~2A=1~.",
  "The y coefficient requires ~B=A~, so ~A=B=\\frac12~.","ordered");
ask("Find the logarithmic sign","On ~0<y<3~, an antiderivative of ~\\frac1{y(3-y)}~ is ~\\frac13\\ln y+k\\ln(3-y)~. Find k.",
  split,start(4,0,1),"-1/3","The derivative of the second logarithm has a negative numerator.",
  "The fractions are ~\\frac1{3y}+\\frac1{3(3-y)}~.",
  "The second contributes ~-\\frac13\\ln(3-y)~ after integration. Hence ~k=-\\frac13~.");
ask("Recover the exponent multiplier","For ~y'=2y(3-y)~ with ~0<y<3~, write ~\\ln\\left(\\frac{y}{3-y}\\right)=mx+C~. Find m.",
  split,start(3,1,1),6,"Pull the factor 2 onto the x side.",
  "Separation gives ~\\frac{\\mathrm dy}{y(3-y)}=2\\,\\mathrm dx~.",
  "The left integral is one third of the log ratio. Multiplying the equation by 3 yields ~m=6~.");
ask("A pair of shifted factors","Find A and B in ~\\frac1{(y-1)(y+3)}=\\frac A{y-1}+\\frac B{y+3}~. Give A first.",
  split,start(5,0,0),["1/4","-1/4"],"Compare the constant and linear coefficients after clearing the factors.",
  "The identity ~1=A(y+3)+B(y-1)~ requires ~A+B=0~.",
  "Then ~3A-B=4A=1~, so ~A=\\frac14~, ~B=-\\frac14~.","ordered");
ask("Make the solution explicit","On ~0<y<2~ the integrated equation is ~\\frac y{2-y}=3\\mathrm e^{2x}~. Write ~y=\\frac2{1+k\\mathrm e^{-2x}}~. Find k.",
  split,start(4,1,0),"1/3","Take the reciprocal of both sides.",
  "We obtain ~\\frac2y-1=\\frac13\\mathrm e^{-2x}~.",
  "Thus ~y=\\frac2{1+\\frac13\\mathrm e^{-2x}}~. The required constant is ~\\frac13~.");

section("Verify the complete solution",undefined,10,[21,23,25],
  "Check any candidate in the original equation and name the intervals that keep it defined. Look for every constant solution, even if a cancelled factor does not appear in your final formula. In the lab, read the direction of change at a level from the sign of the rate. Test a level on each side of a zero.",
  ["A valid branch and an extra solution","Separate ~y'=y^2~ when ~y\\ne0~. Integrating gives ~-\\frac1y=x+C~, so ~y=-\\frac1{x+C}~ away from the zero of the denominator. Differentiating confirms ~y'=y^2~. No finite choice of C produces the additional solution ~y=0~."]);
ask("Two solutions before dividing","Find all constant values of y satisfying ~y'=(y+2)(2-y)~.",
  levels,start(4,0,0),[-2,2],"For a constant function, the left side vanishes identically.",
  "Set ~(y+2)(2-y)=0~.",
  "The roots are −2 and 2. Both give a zero rate for every x, so both are constant solutions.");
ask("Check between the levels","For ~y'=(y-1)(5-y)~, evaluate ~y'~ when ~y=3~.",
  levels,start(4,1,0),4,"Use the two factors in their stated order.",
  "At ~y=3~, both factors are 2.",
  "Therefore ~y'=4~. The solution increases at this height.");
ask("Reverse the rate","A model changes from ~y'=(y-1)(5-y)~ to ~y'=-(y-1)(5-y)~. Which values of y give constant solutions of the new equation?",
  levels,start(6,1,1),[1,5],"Multiplication by −1 changes a sign but preserves the zeros.",
  "The product must vanish, so ~y-1=0~ or ~5-y=0~.",
  "Both 1 and 5 remain constant solutions. The directions of change between them reverse.");
ask("An impermissible zero","A student claims that ~y=0~ solves ~y'=\\frac{y-2}{y}~. Which single constant value actually solves this equation?",
  levels,start(6,0,0),2,"Check the denominator before testing the numerator.",
  "The original equation is undefined at zero. On an allowed constant line the numerator must vanish.",
  "The value ~y=2~ gives ~\\frac02=0~, matching the derivative.");
ask("A pole in a solution","A non-zero solution of ~y'=2xy^2~ is ~y=\\frac1{9-x^2}~. Give the lower and upper endpoints of the largest open interval containing zero on which this formula solves the equation.",
  levels,start(2,0,0),[-3,3],"The two nearest poles on either side of zero are the boundaries.",
  "Differentiating gives ~y'=\\frac{2x}{(9-x^2)^2}=2xy^2~ wherever the expression is defined.",
  "The denominator vanishes at −3 and 3, so the required interval is ~-3<x<3~.","ordered");
ask("Test a proposed multiplier","For ~y'=2xy~, the function ~y=4\\mathrm e^{bx^2}~ is proposed. Find b so it satisfies the equation for all x.",
  shift,start(6,2,1),1,"Differentiate and write the result in terms of y.",
  "Differentiation gives ~y'=2bxy~.",
  "Comparison with ~2xy~ at any non-zero x gives ~b=1~, which then works at zero as well.");
ask("An arctangent after separation","Suppose ~y'=(1+x^2)(1+y^2)~. Write a local implicit solution as ~\\tan^{-1}y=x+ax^3+C~. Find a.",
  split,start(2,1,0),"1/3","The expression one plus the square of y is always positive.",
  "Separation gives ~\\frac{\\mathrm dy}{1+y^2}=(1+x^2)\\,\\mathrm dx~. The left side integrates to ~\\tan^{-1}y~.",
  "The right side integrates to ~x+\\frac13 x^3+C~, giving ~a=\\frac13~. There is no real constant solution.");

section("Exit check",undefined,7,[28,29,30],
  "Identify the factor in y, check its zeros and separate on a valid branch. Integrate with one constant, then verify the result by differentiation. Revisit the solutions that division may have removed.",
  ["A trigonometric multiplier","For ~y'=2y\\cos x~, the solution ~y=0~ works. Otherwise ~\\ln|y|=2\\sin x+C~, giving ~y=A\\mathrm e^{2\\sin x}~. Allowing A to be zero includes the constant solution."]);
ask("Exit · solve for the power","For ~y'=\\frac{5x}{y}~, write the integrated relation as ~y^2=ax^2+C~. Find a.",
  power,start(6,1,0),5,"Both integration steps introduce a factor of one half.",
  "Separate as ~y\\,\\mathrm dy=5x\\,\\mathrm dx~ for non-zero y.",
  "Then ~\\frac{y^2}2=\\frac{5x^2}2+C_1~, so ~a=5~.");
ask("Exit · identify the missing solution","On an interval with ~x>0~, which constant value of y is lost when dividing ~y'=\\frac{y+6}{x}~ by ~y+6~?",
  shift,start(4,1,0),-6,"Set the cancelled factor equal to zero.",
  "The factor ~y+6~ vanishes at ~y=-6~.",
  "For this constant function both sides of the original equation are zero on the entire interval.");
ask("Exit · combine the logarithms","For ~y'=3y(4-y)~ on ~0<y<4~, write ~\\ln\\left(\\frac y{4-y}\\right)=ax+C~. Find a.",
  split,start(5,1,1),12,"Split the two factors on the y side before integrating.",
  "The partial fractions are ~\\frac14\\left(\\frac1y+\\frac1{4-y}\\right)~. The right side after separation is 3.",
  "Integration gives one quarter of the log ratio equal to ~3x+C_1~. Hence ~a=12~.");

export const p3SeparationDeck=assemble(advancedLessons.find(l=>l.id==="p3Separation")!,groups,cards,{model:shift,seed:start(4,2,0)},{
  hook:"If you divide both sides by the same factor, could a whole solution disappear? Set the starting value to one and test the original rate.",
  objective:"Separate a first-order equation, integrate each side and recover the constant solutions lost by division.",
  success:"I can check the domain, use logarithms and partial fractions and verify each branch in the original equation.",
  codes:"9709 P3 · 3.8 Differential equations · Separation of variables",
  homework:"Solve ~y'=\\frac{4x^3}{y^2}~ implicitly where defined. Find the whole family for ~y'=3(y-2)~. Separate ~y'=y(6-y)~, give a log relation on the branch between 0 and 6 and check both boundary levels separately.",
  examples,notes:[
    ["Domain","Check the original denominator first."],
    ["Separation","Keep each variable with its own differential."],
    ["Logarithm","Retain absolute values until the sign is known."],
    ["Partial fractions","Check the sign from a decreasing linear factor."],
    ["Verification","Check every constant solution directly."]
  ]
});
