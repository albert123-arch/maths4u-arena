import {advancedLessons} from "./public-advanced-lessons";
import type {FP2MixedEquationsModel} from "./public-fp2-mixed-differential-equations-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2MixedEquationsModel>();
const a="fp2MixedEquationsLinear",b="fp2MixedEquationsMixed",c="fp2MixedEquationsBranch",d="fp2MixedEquationsVariable",e="fp2MixedEquationsSensor";
const start=(...v:number[])=>[...v,0];

section("Read the structure before calculating",undefined,10,[1,2,4],
  "Identify the order and whether y and its derivatives occur linearly. If the leading coefficient varies, divide on a valid interval. In a first-order linear equation ~y'+P(x)y=Q(x)~, check an integrating factor ~\\mu~ by verifying ~\\mu'/\\mu=P~. Then integrate ~(\\mu y)'=\\mu Q~. Look for an earlier integration result that finishes the calculation.",
  ["Link a weight to an inverse hyperbolic integral","Solve ~(1+x^2)y'+xy=2~ with ~y(0)=2~. The coefficient of y after division is ~x/(1+x^2)~, whose integral is ~\\frac12\\ln(1+x^2)~. Thus ~\\mu=\\sqrt{1+x^2}~ and ~(\\mu y)'=2/\\sqrt{1+x^2}~. Since the derivative of ~\\sinh^{-1}x~ is ~1/\\sqrt{1+x^2}~, we have ~\\mu y=2\\sinh^{-1}x+C~. The data give ~C=2~, so ~y=(2\\sinh^{-1}x+2)/\\sqrt{1+x^2}~."]);
ask("Find a valid multiplier","For ~(9+x^2)y'+xy=6~, after dividing by ~9+x^2~, which is an integrating factor?",
  a,start(2,0),"~\\sqrt{9+x^2}~","Compare the logarithmic derivative with the coefficient of y.",
  "Integration of ~x/(9+x^2)~ gives ~\\frac12\\ln(9+x^2)~.",
  "Exponentiating gives ~\\sqrt{9+x^2}~. Its logarithmic derivative is exactly the required coefficient.",["~9+x^2~","~\\sqrt{9+x^2}~","~1/\\sqrt{9+x^2}~"]);
ask("Finish the integration","Let ~(9+x^2)y'+xy=6~, ~y(0)=4~. Given ~(\\sqrt{9+x^2}\\,y)'=6/\\sqrt{9+x^2}~, write ~\\sqrt{9+x^2}\\,y=a\\sinh^{-1}(x/3)+b~. Find ~a,b~.",
  a,start(0,1),[6,12],"Differentiate the inverse hyperbolic function and evaluate the product at zero.",
  "The derivative of ~\\sinh^{-1}(x/3)~ is ~1/\\sqrt{9+x^2}~, so ~a=6~.",
  "At zero the product is ~3(4)=12~ and the inverse hyperbolic term is zero, so ~b=12~.","ordered");
ask("Test the tangent directly","A solution of ~(9+x^2)y'+xy=6~ has a horizontal tangent at ~x=3~. Find the height there.",
  a,start(3,0),2,"Use the differential equation without integrating.",
  "At a horizontal tangent ~y'=0~, so ~xy=6~.",
  "Since ~x=3~, the height is ~6/3=2~.");
ask("Select and use a method","Solve ~xy'+2y=4x~ for ~x>0~ with ~y(1)=2~. Determine ~y(2)~.",
  a,start(4,1),"17/6","Divide by x and identify the weight.",
  "The integrating factor is ~x^2~, giving ~(x^2y)'=4x^2~. Thus ~y=4x/3+C/x^2~ and ~C=2/3~.",
  "At 2 the value is ~8/3+1/6=17/6~.");
ask("Infer a missing coefficient","A curve satisfies ~(1+x^2)y'+axy=4~. At ~x=1~ its height is 3 and its slope is ~-1~. Find a.",
  a,start(6,0),2,"A measured slope supplies an equation for the unknown parameter.",
  "Substitution gives ~2(-1)+3a=4~.",
  "Hence ~3a=6~ and ~a=2~.");

section("Combine inputs before fitting the data",undefined,10,[6,7,9,10],
  "For a second-order linear equation with constant coefficients, determine the complementary function (CF). Inspect each part of the input for overlap. Add the particular integrals (PIs), then apply the data to the complete expression. Use the full derivative for any slope condition.",
  ["A constant and a matching exponential","Solve ~y''+3y'+2y=4+6e^{-x}~, ~y(0)=2,y'(0)=4~. The roots are ~-1,-2~. A constant 2 supplies 4. A trial ~pxe^{-x}~ supplies ~p[(x-2)+3(1-x)+2x]e^{-x}=pe^{-x}~, hence ~p=6~. Write ~y=2+(A+6x)e^{-x}+Be^{-2x}~. The data give ~A+B=0~ and ~6-A-2B=4~, so ~A=-2,B=2~. Thus ~y=2+(6x-2)e^{-x}+2e^{-2x}~, tending to 2."]);
ask("Decide which part overlaps","For ~y''+5y'+6y=12+4e^{-2x}~, which PI trial can generate both terms?",
  b,start(0,0),"~a+bxe^{-2x}~","Compare each input with the auxiliary roots.",
  "The roots are ~-2,-3~. The plain exponential gives zero, but a constant gives ~6a~.",
  "The factor x is needed only on the exponential. The second trial creates an unwanted linear term if a is nonzero.",["~a+be^{-2x}~","~ax+bxe^{-2x}~","~a+bxe^{-2x}~"]);
ask("Establish the PI","For ~y''+5y'+6y=12+4e^{-2x}~, determine ~a,b~ in ~y_p=a+bxe^{-2x}~.",
  b,start(2,1),[2,4],"Differentiate the product twice.",
  "The exponential terms give ~b[(4x-4)+5(1-2x)+6x]e^{-2x}=be^{-2x}~.",
  "Comparing ~6a+be^{-2x}~ with the input gives ~a=2,b=4~.","ordered");
ask("Fit the resulting expression","A solution is ~y=2+(A+4x)e^{-2x}+Be^{-3x}~. Given ~y(0)=5,y'(0)=-3~, determine ~A,B~.",
  b,start(4,0),[2,1],"Retain the derivative of ~4x~.",
  "The value gives ~A+B=3~ and the derivative gives ~4-2A-3B=-3~, hence ~2A+3B=7~.",
  "Subtract twice the first equation to get ~B=1~, then ~A=2~.","ordered");
ask("Verify an oscillatory solution","A curve is ~y=e^{-x}(3\\cos 2x-\\sin 2x)+4~. Give the constant value of ~y''+2y'+5y~.",
  b,start(5,1),20,"Identify the roots corresponding to the oscillation.",
  "The polynomial ~m^2+2m+5~ has roots ~-1\\pm2i~. The damped part is homogeneous.",
  "The remaining constant gives ~5(4)=20~.");
ask("Recover a coefficient from boundedness","A displacement ~y=Ae^{2x}+Be^{-x}+3~ stays bounded for ~x\\ge0~ and ~y(0)=7~. Find ~y'(0)~.",
  b,start(7,0),-4,"First identify which coefficient must vanish.",
  "Boundedness requires ~A=0~. Thus ~B+3=7~ and ~B=4~.",
  "Differentiating ~4e^{-x}+3~ gives initial slope ~-4~.");

section("Follow the supplied substitution all the way back",undefined,11,[11,12,14,15],
  "A nonlinear expression may be the derivative of a product. If a substitution is supplied, show its derivatives explicitly, including all factors. Check the transformed data and the inverse branch separately. A square can have the same transformed data for two distinct original curves.",
  ["Convert a nonlinear oscillation","Solve ~yy''+(y')^2+2y^2=10~ with ~y(0)=-1,y'(0)=0~. Set ~u=y^2~. Then ~u''=2(yy''+(y')^2)~, so ~u''+4u=20~. The data give ~u(0)=1,u'(0)=0~. The form ~5+A\\cos 2x+B\\sin 2x~ gives ~A=-4,B=0~. Thus ~y=-\\sqrt{5-4\\cos 2x}~. The argument lies between 1 and 9, so this branch works on the whole real line."]);
ask("Transform the entire equation","For ~yy''+(y')^2+3y^2=9~ set ~u=y^2~. Write ~u''+au=b~. Give ~a,b~.",
  c,start(0,0),[6,18],"Multiply every term by 2.",
  "Since ~u''=2(yy''+(y')^2)~, the equation becomes ~u''+6u=18~.",
  "Thus ~a=6,b=18~.","ordered");
ask("Convert the data","For ~u=y^2~ a curve has ~y(0)=-2,y'(0)=-3~. Determine ~u(0),u'(0)~.",
  c,start(1,1),[4,12],"Use the product of both signed data in the derivative.",
  "The square gives ~u(0)=4~.",
  "Since ~u'=2yy'~, the transformed slope is ~2(-2)(-3)=12~.","ordered");
ask("Find the oscillating coefficients","Solve ~u''+4u=20~ with ~u(0)=4,u'(0)=12~ in the form ~5+A\\cos 2x+B\\sin 2x~. Find ~A,B~.",
  c,start(3,0),[-1,6],"Substitute each condition into the complete form.",
  "At zero we have ~5+A=4~, giving ~A=-1~.",
  "The derivative is ~-2A\\sin 2x+2B\\cos 2x~, hence ~2B=12~ and ~B=6~.","ordered");
ask("Test the range before inverting","Can ~u=5-\\cos 2x+6\\sin 2x~ equal the square of a real function for every real x?",
  c,start(4,1),"No, its minimum is negative","Find the amplitude of the oscillating part.",
  "The amplitude is ~\\sqrt{1+36}=\\sqrt{37}~, greater than 5.",
  "Its minimum ~5-\\sqrt{37}~ is negative. A real square cannot take that value.",["No, its minimum is negative","Yes, its centre is positive","Yes, its maximum is positive"]);
ask("Choose a global branch","For ~y^2=5-4\\cos 2x~ with ~y(0)=-1~, give the least and greatest values of continuous y, in order.",
  c,start(5,0),[-3,-1],"The square never vanishes.",
  "Its range is from 1 to 9. Continuity fixes the negative sign throughout.",
  "Taking the negative square root reverses the order, giving a minimum of ~-3~ and maximum of ~-1~.","ordered");

section("Transform the data and the forcing",undefined,10,[16,17,19],
  "If ~x=e^t~ and ~Y(t)=y(e^t)~, then ~Y'=xy'~ and ~Y''=x^2y''+xy'~. Use the same variable on both sides of the new equation. An initial derivative with respect to x must be multiplied by the initial x value before applying it to Y.",
  ["An input in logarithmic time","Solve ~x^2y''+xy'+y=4\\ln x~ on ~x>0~ with ~y(1)=2,y'(1)=2~. With ~t=\\ln x~, ~Y''+Y=4t~. A PI is ~4t~, so ~Y=4t+A\\cos t+B\\sin t~. At zero ~A=2~ and ~4+B=2~, hence ~B=-2~. Therefore ~y=4\\ln x+2\\cos(\\ln x)-2\\sin(\\ln x)~. At 1 the slope is ~4-2=2~."]);
ask("Transform a mixed input","Under ~x=e^t~, write ~x^2y''+xy'+4y=3x+5\\ln x~ as ~Y''+4Y=ae^t+bt~. Give ~a,b~.",
  d,start(0,0),[3,5],"Replace each occurrence of x.",
  "The left side becomes ~Y''+4Y~. The terms on the right are ~3e^t~ and ~5t~.",
  "Thus ~a=3,b=5~.","ordered");
ask("Find two responses","For ~Y''+4Y=15e^t+8t~, find ~a,b~ in ~Y_p=ae^t+bt~.",
  d,start(2,1),[3,2],"The line contributes no second derivative.",
  "Substitution gives ~5ae^t+4bt~.",
  "Comparison gives ~5a=15~ and ~4b=8~, hence ~a=3,b=2~.","ordered");
ask("Combine before fitting","For ~x=e^t~, suppose ~Y=3e^t+2t+A\\cos 2t+B\\sin 2t~. Find ~A,B~ if ~y(1)=6,y'(1)=1~.",
  d,start(5,0),[3,-2],"At ~t=0~ the transformed slope is 1.",
  "The conditions give ~3+A=6~ and ~3+2+2B=1~.",
  "Hence ~A=3,B=-2~.","ordered");
ask("Check the correct slope","For ~x=e^t~, ~y(e)=2~ and ~y'(e)=5/e~, which data belong to Y?",
  d,start(6,1),"~Y(1)=2,Y'(1)=5~","Translate the point as well as the derivative.",
  "At ~x=e~ we have ~t=1~ and ~Y(1)=2~.",
  "The slope is ~xy'=e(5/e)=5~, giving the second pair.",["~Y(1)=2,Y'(1)=5/e~","~Y(1)=2,Y'(1)=5~","~Y(0)=2,Y'(0)=5~"]);
ask("Verify after returning to x","A curve ~y=3x+2\\ln x~ satisfies ~x^2y''+xy'+4y=ax+b\\ln x~. Find ~a,b~.",
  d,start(7,0),[15,8],"Differentiate in the original variable.",
  "We have ~y'=3+2/x~ and ~y''=-2/x^2~. Thus ~x^2y''+xy'=3x~.",
  "Adding ~4y=12x+8\\ln x~ gives ~a=15,b=8~.","ordered");

section("Interpret the answer in the model",undefined,12,[21,22,24,26],
  "A stationary point alone does not prove a peak. Check the sign of the derivative on both sides and the time domain. Keep the units in any final statement. Compare a limiting value with the transient part of the complete solution.",
  ["A sensor with two starting readings","A voltage y in volts after x seconds obeys ~y'+y=4+2xe^{-x}~. Multiplication by ~e^x~ gives ~(e^xy)'=4e^x+2x~, so ~y=4+(x^2+C)e^{-x}~. With ~y(0)=4~, the derivative is ~x(2-x)e^{-x}~, giving a peak of ~4+4e^{-2}~ V at 2 s. With ~y(0)=5~, the derivative is ~-(x-1)^2e^{-x}~. The slope vanishes at 1 s without changing sign. Both readings approach 4 V."]);
ask("Infer a starting correction","For ~y=4+(x^2+C)e^{-x}~ V, determine C when the initial voltage is 3.5 V.",
  e,start(0,0),"-1/2","Evaluate the exponential at zero.",
  "At zero we have ~4+C=3.5~.",
  "Thus ~C=-0.5=-1/2~.");
ask("Classify a stationary reading","A sensor has derivative ~y'=-(x-1)^2e^{-x}~ for ~x\\ge0~. What happens at ~x=1~?",
  e,start(2,1),"A horizontal tangent with no reversal","Test the derivative either side of 1.",
  "The derivative is negative on both sides and zero at 1.",
  "The reading decreases through a horizontal tangent, with no local maximum or minimum.",["A local minimum","A local maximum","A horizontal tangent with no reversal"]);
ask("Find the maximum time","A voltage ~y=4+x^2e^{-x}~ is recorded from ~x=0~ to ~x=6~ seconds. Find the time of the largest reading in seconds.",
  e,start(4,0),2,"Factor the derivative completely.",
  "We obtain ~y'=x(2-x)e^{-x}~. It is positive for ~0<x<2~ and negative for ~2<x\\le6~.",
  "Thus the largest reading is at 2 seconds.");
ask("Use a restricted interval","A device records ~y=4+x^2e^{-x}~ V only from ~x=3~ to ~x=8~ seconds. At what time in seconds is its largest recorded voltage?",
  e,start(3,1),3,"Check where the recording starts.",
  "The derivative ~x(2-x)e^{-x}~ is negative for every x in this interval.",
  "The largest recorded voltage is at the left endpoint, 3 seconds.");
ask("Recover the condition for a double root","In ~y=4+(x^2+C)e^{-x}~, determine C so that the stationary equation has a repeated root.",
  e,start(5,0),1,"Complete the square in the derivative.",
  "The derivative is ~[1-C-(x-1)^2]e^{-x}~.",
  "A repeated root occurs when ~1-C=0~, hence ~C=1~. The root is ~x=1~.");
ask("Compare two initial readings","Two solutions of ~y'+y=4+2xe^{-x}~ begin 10 V apart. Find the absolute difference in volts after ~\\ln 5~ seconds.",
  e,start(6,1),2,"Subtract the two equations.",
  "The magnitude of the difference is ~10e^{-x}~ since the identical inputs cancel.",
  "At ~x=\\ln 5~ this equals ~10/5=2~ V.");
ask("Explain the common limit","For a fixed real C, find the limiting reading in volts of ~y=4+(x^2+C)e^{-x}~ as ~x\\to\\infty~.",
  e,start(8,0),4,"Compare the polynomial and exponential rates.",
  "The fraction ~(x^2+C)/e^x~ tends to zero since the exponential grows faster.",
  "The common limiting reading is 4 V.");

section("Present a complete argument",undefined,7,[28,29,30],
  "In a linked problem, use the earlier result, display enough algebra to justify the reduction and return to the requested quantity. Test the final expression against the original equation, conditions and domain. A limit or turning point must be interpreted in the variables of the question.",
  ["A reciprocal and a missing solution","Solve ~y'=y(3-y)~ given ~y(0)=1~. First ~y=0~ solves the equation but fails the data. Otherwise ~u=1/y~ gives ~u'+3u=1~, so ~u=1/3+Ce^{-3x}~. Since ~u(0)=1~, we get ~C=2/3~ and ~y=3/(1+2e^{-3x})~. The denominator is positive and ~y'=18e^{-3x}/(1+2e^{-3x})^2=y(3-y)~. The solution tends to 3 as x increases."]);
ask("Exit · Choose the weight","For ~x>0~, solve ~xy'+y=6x^2~ given ~y(1)=5~. Find ~y(2)~.",
  a,start(1,0),"19/2","Recognise the derivative of a product.",
  "Integrating ~(xy)'=6x^2~ gives ~xy=2x^3+C~. At 1, ~5=2+C~, so ~C=3~.",
  "Thus ~y=2x^2+3/x~ and ~y(2)=8+3/2=19/2~.");
ask("Exit · Match the rate","A solution of ~y''+4y'+4y=10e^{-2x}~ has a PI ~px^2e^{-2x}~. Find p and explain the square.",
  b,start(2,1),5,"Identify the multiplicity of the rate.",
  "The auxiliary polynomial is ~(m+2)^2~. Both ~e^{-2x}~ and ~xe^{-2x}~ are homogeneous.",
  "For ~y_p=ue^{-2x}~ the output is ~u''e^{-2x}~. Thus ~2p=10~, giving ~p=5~.");
ask("Exit · Recover the original value","For ~yy''+(y')^2=3~, ~y(0)=-1~ and ~y'(0)=0~, find ~y(1)~ using ~u=y^2~.",
  c,start(4,0),-2,"Find the square and choose the sign using the initial height.",
  "We have ~u''=6,u(0)=1,u'(0)=0~, hence ~u=1+3x^2~.",
  "The square stays positive. Thus ~y=-\\sqrt{1+3x^2}~ and ~y(1)=-2~.");

export const fp2MixedEquationsDeck=assemble(advancedLessons.find(l=>l.id==="fp2MixedEquations")!,groups,cards,{model:a,seed:start(2,0)},{
  hook:"Which part of a linked question tells you how to start, and what evidence shows the final answer works?",
  objective:"Select a method, connect the stages of a solution and justify the recovered branch or long-term behaviour.",
  success:"I can show the reduction, fit the original data and defend an interpretation using substitution or derivative signs.",
  codes:"9231 Further Pure Mathematics 2 · Differential equations · 2.6",
  homework:"For ~x>0~ use ~x=e^t~ to solve ~x^2y''+xy'+y=10x~ with ~y(1)=7,y'(1)=5~. Verify both data directly. Decide whether ~y-5x~ tends to a constant and justify your answer with two sequences.",
  examples,notes:[
    ["Method","Identify the order, linearity and any supplied change of variable."],
    ["Forcing","Match each input separately and check for overlap."],
    ["Data","Apply all conditions to the complete expression."],
    ["Interpretation","A horizontal tangent needs a sign test before declaring an extremum."],
    ["Check","Return to the given equation and original units."]
  ]
});
