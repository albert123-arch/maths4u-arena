import {advancedLessons} from "./public-advanced-lessons";
import type {FP2IndependentChangeModel} from "./public-fp2-change-independent-variable-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2IndependentChangeModel>();
const a="fp2IndependentChangeScale",b="fp2IndependentChangeRepeated",c="fp2IndependentChangeInverse",d="fp2IndependentChangeSquare",e="fp2IndependentChangeForcing";
const start=(...v:number[])=>[...v,0];

section("Distinguish the two slopes",undefined,10,[1,2,4],
  "Write ~x=g(t)~ and ~Y(t)=y(g(t))~ on an interval where ~g'(t)\\ne0~. Lower-case derivatives are with respect to x and upper-case derivatives are with respect to t. The chain rule gives ~Y'=g'y'~. Differentiate the product again to obtain ~Y''=(g')^2y''+g''y'~. Solve these identities for the required quantities.",
  ["A logarithmic time scale","Solve ~x^2y''+xy'=2~, ~x>0~, with ~y(1)=1,y'(1)=2~. Set ~x=e^t~. Since ~g'=g''=x~, we have ~Y'=xy'~ and ~Y''=x^2y''+xy'=2~. At ~t=0~, ~Y=1,Y'=2~. Integrating twice gives ~Y=t^2+2t+1~. Thus ~y=(\\ln x+1)^2~. Indeed ~xy'=2(\\ln x+1)~ and multiplying its derivative by x gives 2."]);
ask("Keep the second term","If ~x=g(t)~ and ~Y(t)=y(g(t))~, which formula is correct?",
  a,start(2,0),"~Y''=(g')^2y''+g''y'~","Differentiate ~g'y'~ with respect to t.",
  "The first factor gives ~g''y'~. The derivative of ~y'~ with respect to t is ~g'y''~.",
  "Combining the contributions gives ~Y''=g''y'+(g')^2y''~.",["~Y''=(g')^2y''+g''y'~","~Y''=g''y''~","~Y''=g'y''+g''y'~"]);
ask("Convert a slope away from one","Let ~x=e^t~. At ~x=3~ the original slope is ~-2~. Find ~Y'(\\ln 3)~.",
  a,start(4,1),-6,"Multiply by the rate of change of x.",
  "The transformation gives ~Y'=xy'~.",
  "At 3 this equals ~3(-2)=-6~.");
ask("Recover the original curvature","At a point ~g'=2,g''=3,Y'=8,Y''=32~. Find ~y''~.",
  a,start(1,0),5,"First find the original slope.",
  "We have ~y'=8/2=4~. Therefore ~32=4y''+3(4)~.",
  "Subtracting 12 gives ~4y''=20~, so ~y''=5~.");
ask("Undo the logarithmic change","For ~x=e^t~, a point has ~x=2,Y'=3,Y''=1~. Determine ~y''~ there.",
  a,start(6,1),"-1/2","Use ~x^2y''=Y''-Y'~.",
  "The numerator is ~1-3=-2~.",
  "Division by ~2^2~ gives ~y''=-1/2~.");
ask("Match the two starting points","If ~x=e^t~, ~y(e^2)=7~ and ~y'(e^2)=3e^{-2}~, find ~Y(2),Y'(2)~.",
  a,start(3,0),[7,3],"Only the slope needs rescaling.",
  "At ~t=2~ the value is ~Y(2)=7~.",
  "The derivative is ~e^2(3e^{-2})=3~.","ordered");

section("Reduce powers of x to constants",undefined,10,[6,7,9,10],
  "For ~x=e^t~, use ~xy'=Y'~ and ~x^2y''=Y''-Y'~. Thus ~ax^2y''+bxy'+cy~ becomes ~aY''+(b-a)Y'+cY~. Solve the constant-coefficient equation, then replace t by ~\\ln x~. A repeated root introduces a factor of t which becomes a logarithm.",
  ["Carry a repeated root back to x","Solve ~x^2y''-3xy'+4y=0~ with ~y(1)=1,y'(1)=3~ for ~x>0~. We obtain ~Y''-4Y'+4Y=0~. The repeated root 2 gives ~Y=(A+Bt)e^{2t}~. At zero ~A=1~ and ~2A+B=3~, so ~B=1~. Returning to x gives ~y=x^2(1+\\ln x)~. Its derivative ~x(3+2\\ln x)~ gives the required slope."]);
ask("Correct the coefficient","Under ~x=e^t~, write ~x^2y''+6xy'+2y=0~ as ~Y''+aY'+2Y=0~. Find a.",
  b,start(2,0),5,"The second derivative also supplies a first derivative.",
  "Substitute ~Y''-Y'~ for ~x^2y''~ and ~6Y'~ for ~6xy'~.",
  "The net coefficient of ~Y'~ is ~6-1=5~.");
ask("Retain the leading multiplier","With ~x=e^t~, write ~3x^2y''-2xy'+7y=0~ as ~3Y''+aY'+bY=0~. Give ~a,b~.",
  b,start(4,1),[-5,7],"Apply the factor 3 to the whole expression.",
  "We get ~3(Y''-Y')-2Y'+7Y=0~.",
  "Combining terms gives ~a=-5,b=7~.","ordered");
ask("Recover two powers","The equation ~x^2y''-2xy'-4y=0~ is changed by ~x=e^t~. In the solution ~y=Ax^p+Bx^q~ give ~p,q~ in increasing order.",
  b,start(3,0),[-1,4],"Find the transformed auxiliary equation.",
  "It is ~m^2-3m-4=0~, or ~(m-4)(m+1)=0~.",
  "Since ~e^{mt}=x^m~, the powers are ~-1,4~.","ordered");
ask("Fit the logarithmic term","A solution is ~y=x^2(A+B\\ln x)~. Find ~A,B~ when ~y(1)=1,y'(1)=1~.",
  b,start(2,1),[1,-1],"The logarithm vanishes at 1 but its derivative does not.",
  "The value gives ~A=1~. The derivative ~2x(A+B\\ln x)+Bx~ gives ~2A+B=1~ at 1.",
  "Thus ~B=-1~.","ordered");
ask("Interpret a repeated zero root","For ~x>0~, ~x^2y''+xy'=0~ with ~y(1)=2,y'(1)=4~. Determine ~y(e^2)~.",
  b,start(6,0),10,"Apply ~x=e^t~ and integrate twice.",
  "We have ~Y''=0,Y(0)=2,Y'(0)=4~, giving ~Y=2+4t~.",
  "Therefore ~y=2+4\\ln x~ and ~y(e^2)=10~.");

section("Reverse direction with a reciprocal",undefined,11,[11,12,14,15],
  "For ~t=1/x~ with ~x>0~, we have ~dt/dx=-1/x^2~. Hence ~y'=-Y'/x^2~ and ~y''=Y''/x^4+2Y'/x^3~. The combination ~x^4y''+2x^3y'~ becomes ~Y''~. The two variables increase in opposite directions, which matters when transforming slope data.",
  ["A quadratic in reciprocal time","Solve ~x^4y''+2x^3y'=2~ with ~y(1)=0,y'(1)=0~. With ~t=1/x~ we have ~Y''=2~ and ~Y(1)=Y'(1)=0~. Thus ~Y=t^2+At+B~, ~2+A=0~ and ~1+A+B=0~. Hence ~Y=(t-1)^2~ and ~y=(1/x-1)^2~. Its derivative is ~2(x-1)/x^3~, zero at 1."]);
ask("Reverse and rescale","Let ~t=1/x~. At ~x=2~ we have ~y'=3~. What is ~Y'~ at the corresponding t?",
  c,start(4,0),-12,"Solve the first derivative identity for ~Y'~.",
  "Since ~y'=-Y'/x^2~, we have ~Y'=-x^2y'~.",
  "Thus ~Y'=-4(3)=-12~.");
ask("Return a slope","Under ~t=1/x~, suppose ~Y'(1/3)=9~. Find ~y'(3)~.",
  c,start(2,1),-1,"At ~x=3~ the scale factor is ~-1/9~.",
  "Apply ~y'=-Y'/x^2~.",
  "This gives ~y'(3)=-9/9=-1~.");
ask("Identify the cancelling term","Under ~t=1/x~, find k so that ~x^4y''+kx^3y'=Y''~ for every twice differentiable Y.",
  c,start(6,0),2,"Expand the two terms in derivatives with respect to t.",
  "The expression is ~Y''+2xY'-kxY'~.",
  "Cancellation requires ~2-k=0~, hence ~k=2~.");
ask("Fit data at one half","A transformed solution is ~Y=t^2+At+B~ with ~t=1/x~. Find ~A,B~ if ~y(2)=3/4~ and ~y'(2)=0~.",
  c,start(4,1),[-1,1],"Translate both data to ~t=1/2~.",
  "We have ~Y'(1/2)=1+A=0~, so ~A=-1~.",
  "Then ~1/4-1/2+B=3/4~, giving ~B=1~.","ordered");
ask("Recover the original argument","For ~t=1/x~, suppose ~Y=3t^2-4t+2~. Find ~y(2)~.",
  c,start(0,0),"3/4","The point ~x=2~ corresponds to ~t=1/2~.",
  "Substitution gives ~3(1/2)^2-4(1/2)+2~.",
  "The last two terms cancel and ~3/4~ remains.");

section("Stretch the axis with a square root",undefined,10,[16,17,19],
  "For ~t=\\sqrt x~ with ~x>0~, write ~x=t^2~, ~t>0~. Then ~Y'=2ty'~ and ~Y''=4t^2y''+2y'=4xy''+2y'~. At ~x=1~ the new slope is twice the original slope. At zero the reverse formula divides by zero, so the domain matters.",
  ["An oscillation with a displaced origin","Solve ~4xy''+2y'+y=0~ with ~y(1)=1,y'(1)=1~. The transformation gives ~Y''+Y=0~, ~Y(1)=1~ and ~Y'(1)=2~. Write ~Y=A\\cos(t-1)+B\\sin(t-1)~ so that the data give ~A=1,B=2~. Thus ~y=\\cos(\\sqrt x-1)+2\\sin(\\sqrt x-1)~. Its derivative at 1 is ~2/(2\\sqrt1)=1~."]);
ask("Convert the slope at four","For ~x=t^2~, ~t>0~, suppose ~y'(4)=-3~. Find ~Y'(2)~.",
  d,start(0,0),-12,"Compute ~dx/dt~ at 2.",
  "Since ~Y'=2ty'~, the multiplier is ~2(2)=4~.",
  "Hence ~Y'(2)=4(-3)=-12~.");
ask("Recover a second derivative","For ~x=t^2~, ~t>0~, we have ~y'(4)=2~ and ~Y''(2)=20~. Find ~y''(4)~.",
  d,start(3,1),1,"Use both terms of ~Y''~.",
  "The identity gives ~20=4(4)y''(4)+2(2)~.",
  "Thus ~16y''(4)=16~, giving ~y''(4)=1~.");
ask("Find the transformed frequency","Under ~t=\\sqrt x~, which equation follows from ~4xy''+2y'+9y=0~?",
  d,start(5,0),"~Y''+9Y=0~","Group the first two terms.",
  "The sum ~4xy''+2y'~ is exactly ~Y''~.",
  "Thus the equation becomes ~Y''+9Y=0~, with angular frequency 3 in t.",["~Y''+3Y=0~","~Y''+9Y=0~","~Y''+2Y'+9Y=0~"]);
ask("Fit a transformed line","Solve ~4xy''+2y'=0~ on ~x>0~ with ~y(1)=3,y'(1)=2~. Find ~y(9)~.",
  d,start(8,1),11,"For ~t=\\sqrt x~ the transformed slope is constant.",
  "Since ~Y''=0~ and ~Y'(1)=4~, ~Y=3+4(t-1)~.",
  "Hence ~y=4\\sqrt x-1~, giving ~y(9)=11~.");
ask("Check when the change is valid","For ~x=t^2~, what value of t makes the division ~y'=Y'/(2t)~ invalid?",
  d,start(3,0),0,"Examine the denominator.",
  "We must have ~2t\\ne0~.",
  "The excluded value is ~t=0~, where ~dx/dt=0~.");

section("Transform the input as well",undefined,12,[21,22,24,26],
  "When ~x=e^t~, replace every occurrence of x, including the right side. For example ~x^2~ becomes ~e^{2t}~ and ~\\ln x~ becomes t. Use a particular integral in t, then restore x in the complete solution. Check the derivative factors in the original equation.",
  ["A line with a wave in log time","Solve ~x^2y''+xy'+4y=5x~ with ~y(1)=2,y'(1)=3~. For ~x=e^t~, ~Y''+4Y=5e^t~. A PI is ~e^t~, giving ~Y=e^t+C\\cos 2t+D\\sin 2t~. At zero ~1+C=2~ and ~1+2D=3~, hence ~C=D=1~. Thus ~y=x+\\cos(2\\ln x)+\\sin(2\\ln x)~ on ~x>0~."]);
ask("Change the forcing","Under ~x=e^t~, express ~7x^3~ as ~7e^{kt}~. Find k.",
  e,start(0,0),3,"Apply the power to the whole exponential.",
  "We get ~7(e^t)^3=7e^{3t}~.",
  "Comparing exponents gives ~k=3~.");
ask("Match the transformed PI","For ~x^2y''+xy'+4y=16x^2~, use ~x=e^t~ and a PI ~Y_p=pe^{2t}~. Find p.",
  e,start(2,1),2,"The transformed operator is ~Y''+4Y~.",
  "Substitution gives ~(4+4)pe^{2t}=16e^{2t}~.",
  "Therefore ~8p=16~, giving ~p=2~.");
ask("Convert an exponential back","If ~x=e^t~ and ~Y=(2-3t)e^{-t}~, which is y in terms of x?",
  e,start(4,0),"~(2-3\\ln x)/x~","Replace t and the exponential separately.",
  "We have ~t=\\ln x~ and ~e^{-t}=1/x~.",
  "Thus ~y=(2-3\\ln x)/x~ for ~x>0~.",["~x(2-3\\ln x)~","~(2-3x)e^{-x}~","~(2-3\\ln x)/x~"]);
ask("Use a logarithmic input","Under ~x=e^t~, solve ~x^2y''+xy'=6\\ln x~ with ~y(1)=2,y'(1)=1~. Find ~y(e)~.",
  e,start(5,1),4,"Integrate the transformed right side twice.",
  "We have ~Y''=6t,Y(0)=2,Y'(0)=1~. Hence ~Y=t^3+t+2~.",
  "Thus ~y=(\\ln x)^3+\\ln x+2~. At e this gives 4.");
ask("Detect overlap in t","Let ~x^2y''+xy'-y=8x~. For ~x=e^t~, try ~Y_p=pte^t~. Find p.",
  e,start(3,0),4,"The transformed operator is ~Y''-Y~.",
  "We have ~Y_p''=p(t+2)e^t~, so the output is ~2pe^t~.",
  "Thus ~2p=8~ and ~p=4~. Returning to x gives ~4x\\ln x~.");
ask("Fit an oscillatory coefficient","If ~y=x+C\\cos(2\\ln x)+D\\sin(2\\ln x)~ and ~y(1)=4,y'(1)=-1~, find ~C,D~.",
  e,start(6,1),[3,-1],"The line contributes to both conditions.",
  "At 1 the value gives ~1+C=4~. The slope gives ~1+2D=-1~.",
  "Hence ~C=3,D=-1~.","ordered");
ask("Interpret a period after changing back","For ~y=\\cos(2\\ln x)~, multiplying x by ~e^{k\\pi}~ advances the angle by one full cycle. Find positive k.",
  e,start(8,0),1,"Compare angles before and after the multiplication.",
  "The increment is ~2\\ln(e^{k\\pi})=2k\\pi~.",
  "A full cycle is ~2\\pi~, giving ~k=1~. Equal cycles correspond to a fixed ratio of x values.");

section("Verify in the original coordinates",undefined,7,[28,29,30],
  "Write the new independent variable, both derivative identities and the transformed data. After solving, return to the original variable. Check the equation and slope at the original point. State the interval on which the change has an inverse.",
  ["A reciprocal with nonzero slope","Solve ~x^4y''+2x^3y'=0~ with ~y(2)=3,y'(2)=-1~ on ~x>0~. For ~t=1/x~, ~Y''=0~. The transformed data are ~Y(1/2)=3,Y'(1/2)=4~. Thus ~Y=4t+1~ and ~y=4/x+1~. We get ~y'=-4/x^2~ and ~y''=8/x^3~, so the left side is ~8x-8x=0~. Both data hold at 2."]);
ask("Exit · Restore the derivative","For ~x=e^t~, suppose ~Y'(\\ln 4)=12~. Determine ~y'(4)~.",
  a,start(4,0),3,"Divide the transformed slope by x.",
  "At 4 the identity is ~12=4y'(4)~.",
  "Hence ~y'(4)=3~.");
ask("Exit · Reverse the scale","For ~t=1/x~, the curve has ~y'(2)=-3/2~. Give ~Y'(1/2)~.",
  c,start(4,1),6,"The reciprocal reverses the sign.",
  "Using ~Y'=-x^2y'~ gives ~-4(-3/2)~.",
  "The transformed slope is 6.");
ask("Exit · Recover a square-root solution","Let ~x=t^2~, ~t>0~, and ~4xy''+2y'=2~. Given ~y(1)=0,y'(1)=0~, find ~y(4)~.",
  d,start(2,0),1,"The transformed second derivative is 2.",
  "We have ~Y''=2,Y(1)=0,Y'(1)=0~, so ~Y=(t-1)^2~.",
  "Thus ~y=(\\sqrt x-1)^2~, giving ~y(4)=1~.");

export const fp2IndependentChangeDeck=assemble(advancedLessons.find(l=>l.id==="fp2IndependentChange")!,groups,cards,{model:a,seed:start(2,0)},{
  hook:"If a new clock runs backwards, what happens to the sign and size of a slope?",
  objective:"Use the chain rule twice, simplify variable coefficients and transform the data and forcing before solving.",
  success:"I can distinguish derivatives in the two coordinates and check the solution in the original variable.",
  codes:"9231 Further Pure Mathematics 2 · Differential equations · 2.6",
  homework:"For ~x>0~ use ~x=e^t~ to solve ~x^2y''+xy'-4y=5x~ with ~y(1)=0,y'(1)=5~. Recover the original solution and verify its slope. Find ~y(2)~.",
  examples,notes:[
    ["Chain rule","Differentiate the scale factor as well as the slope."],
    ["Logarithm","The first derivative term from the second derivative changes the coefficient."],
    ["Reciprocal","Increasing x decreases the new variable."],
    ["Square root","At x equal to one the transformed slope is twice the original slope."],
    ["Verification","Restore the right side, the point and the original derivative."]
  ]
});
