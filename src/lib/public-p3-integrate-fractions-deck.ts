import {advancedLessons} from "./public-advanced-lessons";
import type {P3IntegrateFractionsModel} from "./public-p3-integrate-fractions-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3IntegrateFractionsModel>();
const pair="p3TwoLogs",scaled="p3ScaledLogs",repeat="p3DoublePole",quad="p3QuadraticSplit",divide="p3QuotientFirst";
const start=(...v:number[])=>[...v,0];


section("Separate distinct factors",undefined,10,[1,4,5],
  "First compare the degrees. For a proper fraction with distinct linear factors, assign a constant numerator to each. Multiply through by the denominator and solve the polynomial identity. Integrate the terms on one interval that excludes all poles.",
  ["Two positive shifts","Decompose ~5/((x+1)(x+6))~. Clearing gives ~5=A(x+6)+B(x+1)~. At ~-1~ and ~-6~ obtain ~A=1,B=-1~. A primitive is ~\\ln|x+1|-\\ln|x+6|+C~. Differentiating and recombining restores the numerator 5."]);
ask("Recover the two signs","Write ~1/((x+2)(x+3))=A/(x+2)+B/(x+3)~. Give A then B.",
  pair,start(4,1,0),[1,-1],"Use the polynomial identity after clearing the denominators.",
  "Multiply through to get ~1=A(x+3)+B(x+2)~. At ~x=-2~ this gives ~A=1~.",
  "At ~x=-3~ we obtain ~1=-B~, hence ~B=-1~. Recombining gives the constant numerator 1.","ordered");
ask("From numerator to logarithms","A primitive of ~(5x+13)/((x+2)(x+3))~ is ~A\\ln|x+2|+B\\ln|x+3|~. Find A then B.",
  pair,start(-4,0,1),[3,2],"Differentiate the proposed primitive and clear the denominators.",
  "Use ~5x+13=A(x+3)+B(x+2)~. Substituting ~-2~ gives ~A=3~.",
  "Substitution of ~-3~ gives ~-2=-B~, so ~B=2~. The sum of the coefficients is 5.","ordered");
ask("A negative coefficient","In a primitive of ~(x+7)/((x-1)(x+3))~, find the coefficient of ~\\ln|x+3|~.",
  pair,start(2,1,1),-1,"Isolate the fraction with denominator x plus three.",
  "Set ~x+7=A(x+3)+B(x-1)~. Substituting ~x=-3~ gives ~4=-4B~.",
  "Thus ~B=-1~. The inner rate of ~x+3~ is one, so the log coefficient remains ~-1~.");
ask("Three different factors","Find the coefficient of ~\\ln|x-2|~ when integrating ~9/[x(x+1)(x-2)]~.",
  pair,start(3,0,0),"3/2","Multiply by the full denominator. Setting x to two eliminates two terms.",
  "The identity has form ~9=A(x+1)(x-2)+Bx(x-2)+Cx(x+1)~.",
  "At two we obtain ~9=6C~, so ~C=3/2~. The term ~C/(x-2)~ contributes this coefficient to the logarithm.");
ask("Combine changes as a ratio","Write ~\\int_0^1 1/((x+2)(x+3))\\,dx=\\ln r~. Find r.",
  pair,start(8,1,0),"9/8","Combine the two logarithms before using the endpoints.",
  "Both factors are positive. The difference ~1/(x+2)-1/(x+3)~ gives the primitive ~\\ln((x+2)/(x+3))~.",
  "The upper ratio is ~3/4~ and the lower is ~2/3~. Divide them to obtain ~r=9/8~.");

section("Account for linear rates",undefined,10,[6,8,9],
  "The numerator of a simple fraction need not equal its logarithm coefficient. For ~a\\ne0~, the primitive of ~A/(ax+b)~ is ~(A/a)\\ln|ax+b|+C~. Check negative inner rates carefully.",
  ["A decreasing denominator","For ~4/((3-x)(x+1))~, adding ~1/(3-x)~ and ~1/(x+1)~ restores the numerator 4. Integration gives ~-\\ln|3-x|+\\ln|x+1|+C~. The negative sign compensates for the derivative of ~3-x~."]);
ask("A hidden multiplier","Write ~1/((2x+3)(x+2))=A/(2x+3)+B/(x+2)~. Give A then B.",
  scaled,start(3,1,0),[2,-1],"Use the two distinct zeros in the cleared equation.",
  "From ~1=A(x+2)+B(2x+3)~, setting ~x=-3/2~ gives ~1=A/2~.",
  "Setting ~x=-2~ gives ~1=-B~. Therefore ~A=2,B=-1~.","ordered");
ask("After integration","Integrate ~6/(3x-2)-4/(2x+1)~. Give the coefficients of ~\\ln|3x-2|~ then ~\\ln|2x+1|~.",
  scaled,start(6,1,1),[2,-2],"Divide each numerator by its own inner rate.",
  "The first numerator is 6 and the first rate is 3, so the logarithm has coefficient 2.",
  "The other coefficient is ~-4/2=-2~. Differentiating restores the given difference.","ordered");
ask("A decreasing factor","Find the coefficient of ~\\ln|5-2x|~ in a primitive of ~14/((5-2x)(x+1))~.",
  scaled,start(4,0,1),-2,"Find the partial numerator before dividing by the negative rate.",
  "Write ~14=A(x+1)+B(5-2x)~. Substituting ~5/2~ gives ~14=7A/2~, so ~A=4~.",
  "The first term is ~4/(5-2x)~. Its log coefficient is ~4/(-2)=-2~.");
ask("A scaled ratio","Let ~\\int_0^1 1/((2x+3)(x+2))\\,dx=\\ln r~. Give r.",
  scaled,start(8,1,0),"10/9","Check both factors stay positive and remember the first derivative factor.",
  "Decompose as ~2/(2x+3)-1/(x+2)~. A primitive on this interval is ~\\ln((2x+3)/(x+2))~.",
  "The argument changes from ~3/2~ to ~5/3~. Thus ~r=(5/3)/(3/2)=10/9~.");
ask("Check a proposed interval","Which interval is safe for direct endpoint evaluation of ~\\int 1/((2x+3)(x+2))\\,dx~?",
  scaled,start(-8,1,1),"[−1, 1]","Find both missing inputs, including the fractional one.",
  "The poles are at ~-2~ and ~-3/2~. No pole may lie between or at the endpoints.",
  "The interval from ~-1~ to 1 stays to the right of both. Each other option contains at least one pole.",
  ["[−3, −1]","[−2, 0]","[−1, 1]","[−1.5, 2]"]);

section("Keep every repeated power",undefined,11,[11,12,14,15],
  "For a repeated linear factor include both ~B/(ax+b)~ and ~D/(ax+b)^2~. The first yields a logarithm. Integrating the second by the power rule gives ~-D/(a(ax+b))~. Verify by differentiation.",
  ["A repeated factor with a neighbour","For ~1/[x(x+1)^2]~, clearing gives ~1=A(x+1)^2+Bx(x+1)+Dx~. Inputs zero and ~-1~ give ~A=1,D=-1~. Matching the quadratic term gives ~B=-1~. Integrate to get ~\\ln|x|-\\ln|x+1|+1/(x+1)+C~."]);
ask("Do not omit the simple term","Write ~(x+3)/(x+2)^2=A/(x+2)+B/(x+2)^2~. Give A then B.",
  repeat,start(5,0,0),[1,1],"Rewrite the numerator in terms of the repeated factor.",
  "Multiplying through gives ~x+3=A(x+2)+B~. The x-coefficient gives ~A=1~.",
  "The constants satisfy ~3=2+B~, giving ~B=1~.","ordered");
ask("Recover the reciprocal sign","A primitive of ~(x+1)/(x+2)^2~ is ~\\ln|x+2|+k/(x+2)~. Find k.",
  repeat,start(-8,1,1),1,"Write x plus one as x plus two minus one.",
  "The decomposition is ~1/(x+2)-1/(x+2)^2~.",
  "The derivative of ~k/(x+2)~ is ~-k/(x+2)^2~. Thus ~k=1~.");
ask("A squared scaled factor","In a primitive of ~10/(2x-3)^2~, find the coefficient of ~1/(2x-3)~.",
  repeat,start(5,0,1),-5,"Differentiate a reciprocal and include the inner derivative.",
  "The derivative of ~A/(2x-3)~ is ~-2A/(2x-3)^2~.",
  "Solve ~-2A=10~ to obtain ~A=-5~.");
ask("Isolate the highest power","A primitive of ~12/((x+1)(x-2)^2)~ contains ~k/(x-2)~ besides logarithms. Find k.",
  repeat,start(4,1,0),-4,"Multiply through by the denominator and use the repeated root.",
  "Write ~12=A(x-2)^2+B(x+1)(x-2)+D(x+1)~. At ~x=2~, ~12=3D~, so ~D=4~.",
  "Only the squared term contributes a reciprocal after integration. Integrating ~4/(x-2)^2~ gives ~-4/(x-2)~.");
ask("Separate a log from a fraction","Write ~\\int_0^1 (x+3)/(x+2)^2\\,dx=\\ln(3/2)+r~. Find r.",
  repeat,start(8,0,0),"1/6","Keep the two endpoint differences separate.",
  "Both limits lie above the pole. The primitive is ~\\ln(x+2)-1/(x+2)~ on this interval.",
  "The log difference is ~\\ln(3/2)~. The remaining change is ~-1/3+1/2=1/6~.");

section("Use a linear numerator over a quadratic",undefined,12,[16,17,19,20],
  "An irreducible factor ~x^2+a^2~ with ~a>0~ needs a trial numerator ~Bx+D~. The x-term integrates to ~\\tfrac B2\\ln(x^2+a^2)~. The constant gives ~(D/a)\\tan^{-1}(x/a)~. Here inverse tangent is an angle.",
  ["A linear factor and a quadratic","For ~1/[x(x^2+4)]~, clear to get ~1=A(x^2+4)+x(Bx+D)~. Thus ~A=1/4,B=-1/4,D=0~. Integrate the two non-zero terms to obtain ~\\tfrac14\\ln|x|-\\tfrac18\\ln(x^2+4)+C~."]);
ask("Separate a quadratic numerator term","A primitive of ~(2x+1)/(x^2+1)~ is ~A\\ln(x^2+1)+B\\tan^{-1}x~. Give A then B.",
  quad,start(5,0,0),[1,1],"The denominator derivative already appears in the numerator.",
  "The term ~2x/(x^2+1)~ integrates to ~\\ln(x^2+1)~.",
  "The remaining ~1/(x^2+1)~ integrates to ~\\tan^{-1}x~. Both coefficients are one.","ordered");
ask("Scale the inverse tangent","Write a primitive of ~(6x-5)/(x^2+9)~ as ~A\\ln(x^2+9)+B\\tan^{-1}(x/3)~. Find A then B.",
  quad,start(-5,1,1),[3,"-5/3"],"Split off a multiple of twice x.",
  "The numerator ~6x~ is three times the denominator derivative, so ~A=3~.",
  "The derivative of ~\\tan^{-1}(x/3)~ is ~3/(x^2+9)~. Hence ~3B=-5~ and ~B=-5/3~.","ordered");
ask("Keep the general form","Which numerator should be tried over ~x^2+5~ in the decomposition of ~(3x+4)/((x-2)(x^2+5))~?",
  quad,start(-3,0,0),"Bx + D","The numerator degree must be lower than the degree of this factor.",
  "A quadratic factor permits a linear term and a constant. Either coefficient may later vanish.",
  "Use ~A/(x-2)+(Bx+D)/(x^2+5)~ to allow independent matching of all three coefficients.",
  ["B only","Bx only","Bx + D","Bx² + D"]);
ask("Find the constant over the quadratic","For ~(x+2)/[x(x^2+1)]=A/x+(Bx+D)/(x^2+1)~, give A, B and D in order.",
  quad,start(1,1,0),[2,-2,1],"Compare the constant, quadratic and linear coefficients after clearing.",
  "The identity ~x+2=(A+B)x^2+Dx+A~ gives ~A=2~ from the constant.",
  "The quadratic term must vanish, so ~B=-2~. The linear coefficient gives ~D=1~.","ordered");
ask("Two exact contributions","Write ~\\int_0^1(2x-1)/(x^2+1)\\,dx=\\ln2+k\\pi~. Find k.",
  quad,start(8,1,1),"-1/4","The constant in the numerator is negative.",
  "The denominator is positive. A primitive is ~\\ln(x^2+1)-\\tan^{-1}x~.",
  "The lower value is zero and the upper is ~\\ln2-\\pi/4~, so ~k=-1/4~.");

section("Divide before decomposing",undefined,10,[21,22,24,26],
  "If numerator and denominator have equal degrees, start with the constant quotient from their leading terms. Subtract that multiple of the full denominator. Decompose the smaller remainder. The quotient contributes a linear term to the primitive.",
  ["One more than the denominator","For ~(x^2+3x+3)/((x+1)(x+2))~, the denominator expands to ~x^2+3x+2~. The integrand is ~1+1/(x+1)-1/(x+2)~. A primitive is ~x+\\ln|x+1|-\\ln|x+2|+C~."]);
ask("Find the quotient and remainder","Divide ~x^2+5x+7~ by ~(x+2)(x+3)~. Give the quotient then the constant remainder.",
  divide,start(6,0,0),[1,1],"Expand the product before subtracting.",
  "The product is ~x^2+5x+6~. Matching the leading terms gives quotient 1.",
  "Subtract the expanded denominator from the numerator to obtain remainder 1.","ordered");
ask("A non-unit quotient","Which coefficient multiplies the separate linear term x in a primitive of ~(6x^2+7x+1)/((2x+1)(x+4))~?",
  divide,start(-6,0,1),3,"Compare the two leading terms. The remaining fraction is proper.",
  "The denominator expands to ~2x^2+9x+4~. The quotient is ~6/2=3~.",
  "Subtracting three times the denominator leaves ~-20x-11~. Its simple fractions produce logs, while the quotient integrates to ~3x~.");
ask("Reverse the remainder","Find A then B when ~(x^2+5x+5)/((x+2)(x+3))=1+A/(x+2)+B/(x+3)~.",
  divide,start(3,1,0),[-1,1],"Subtract the denominator first.",
  "The remainder is ~-1~, giving ~-1=A(x+3)+B(x+2)~.",
  "At ~-2~ we obtain ~A=-1~. At ~-3~ we have ~-1=-B~, so ~B=1~.","ordered");
ask("A unit interval with three terms","Write ~\\int_0^1 (x^2+5x+5)/((x+2)(x+3))\\,dx=1+\\ln r~. Find r.",
  divide,start(8,1,1),"8/9","The negative remainder reverses the ratio inside the log.",
  "On this positive branch the fraction is ~1-1/(x+2)+1/(x+3)~. Use ~x+\\ln((x+3)/(x+2))~.",
  "The linear term changes by one. The ratio changes from ~3/2~ to ~4/3~, so ~r=(4/3)/(3/2)=8/9~.");
ask("Division with a repeated factor","A primitive of ~(x^2+4x+9)/(x+2)^2~ is ~x+k/(x+2)~. Find k.",
  repeat,start(4,0,1),-5,"Find the constant remainder after expanding the square.",
  "The denominator is ~x^2+4x+4~. Division gives ~1+5/(x+2)^2~.",
  "The second term integrates to ~-5/(x+2)~, hence ~k=-5~.");
ask("A quadratic after division","Find k in ~\\int (2x^2+11)/(x^2+4)\\,dx=2x+k\\tan^{-1}(x/2)+C~.",
  quad,start(7,0,0),"3/2","Subtract twice the denominator before matching the inverse tangent.",
  "Since ~2x^2+11=2(x^2+4)+3~, the remaining fraction is ~3/(x^2+4)~.",
  "The derivative of the angle gives ~2/(x^2+4)~. Thus ~k=3/2~.");
ask("A finite integral despite opposite signs","Find r if ~\\int_{-1}^{0}1/((x-1)(x+2))\\,dx=\\tfrac13\\ln r~.",
  pair,start(-8,1,0),"1/4","Both poles are outside the interval. Keep absolute values.",
  "The integrand is ~\\tfrac13(1/(x-1)-1/(x+2))~. Use ~\\tfrac13\\ln|(x-1)/(x+2)|~.",
  "The argument at zero is ~1/2~ and at ~-1~ is 2. The ratio is ~1/4~, producing a negative value as expected.");

section("Recombine and verify",undefined,7,[28,29,30],
  "Check the fraction by recombining its numerators. Check the primitive by differentiation. Check every denominator over the whole interval before evaluating definite bounds.",
  ["A proposed primitive","Does ~2\\ln|x+3|-1/(x+3)~ integrate ~(2x+7)/(x+3)^2~? Differentiating gives ~2/(x+3)+1/(x+3)^2~. The combined numerator is ~2(x+3)+1=2x+7~, confirming the result away from ~-3~."]);
ask("Exit · an inner rate","Find A then B if a primitive of ~5/((2x+1)(x+3))~ is ~A\\ln|2x+1|+B\\ln|x+3|~.",
  scaled,start(-2,1,0),[1,-1],"Determine partial numerators and then divide by the inner rates.",
  "Clearing gives ~5=P(x+3)+Q(2x+1)~. Inputs ~-1/2~ and ~-3~ give ~P=2,Q=-1~.",
  "Integration gives the coefficients ~A=P/2=1~ and ~B=Q=-1~.","ordered");
ask("Exit · a repeated denominator","A primitive of ~(3x+10)/(x+3)^2~ is ~A\\ln|x+3|+B/(x+3)~. Find A then B.",
  repeat,start(7,0,1),[3,-1],"Write the numerator as three times the linear factor plus a remainder.",
  "Since ~3x+10=3(x+3)+1~, the integrand is ~3/(x+3)+1/(x+3)^2~.",
  "This integrates to ~3\\ln|x+3|-1/(x+3)+C~, giving ~A=3,B=-1~.","ordered");
ask("Exit · divide and evaluate","Write ~\\int_0^1(x^2+4)/(x^2+1)\\,dx=1+k\\pi~. Find k.",
  divide,start(8,0,0),"3/4","The interval is safe and the quotient is one.",
  "Divide to obtain ~1+3/(x^2+1)~. A primitive is ~x+3\\tan^{-1}x~.",
  "Subtract the zero lower value. At one the result is ~1+3\\pi/4~, so ~k=3/4~.");

export const p3IntegrateFractionsDeck=assemble(advancedLessons.find(l=>l.id==="p3IntegrateFractions")!,groups,cards,{model:pair,seed:start(5,1,0)},{
  hook:"Two simple fractions can hide inside a single expression. Switch the sign of the second term and track the effect on the numerator, the graph and the accumulated change.",
  objective:"Choose a complete decomposition, integrate each part and evaluate exact bounds while respecting excluded values.",
  success:"I can justify logarithm, reciprocal and inverse tangent terms by matching factors and differentiating the assembled answer.",
  codes:"9709 P3 · 3.5 Integration · Integration using partial fractions",
  homework:"Integrate ~6/((x+1)(x+4))~. Find a primitive of ~(2x+7)/(x+2)^2~. Evaluate ~\\int_0^2(x^2+8)/(x^2+4)\\,dx~.",
  examples,notes:[
    ["Division","Remove a constant quotient when the degrees match."],
    ["Distinct factors","Divide each simple numerator by its linear rate."],
    ["Repeated factor","Include each power. The squared factor contributes a reciprocal."],
    ["Quadratic","Split the derivative term from the constant term."],
    ["Interval","Check every pole, then combine logarithms using absolute values."]
  ]
});
