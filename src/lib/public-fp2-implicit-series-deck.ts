import {advancedLessons} from "./public-advanced-lessons";
import type {FP2ImplicitSeriesModel} from "./public-fp2-implicit-series-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2ImplicitSeriesModel>();
const a="fp2SuccessiveSign",b="fp2SuccessiveProduct",c="fp2SuccessiveCoefficient",d="fp2SuccessiveRoot",e="fp2SuccessiveCubic";
const start=(...v:number[])=>[...v,0];

section("Keep a derivative relation alive",undefined,10,[1,2,4],
  "Instead of repeatedly differentiating a complicated expression, rewrite the first derivative in terms of y. Find the starting value and record each derivative at zero, but keep the general relation for the next differentiation. The coefficient of ~x^n~ is ~y^{(n)}(0)/n!~.",
  ["A tangent in radians","For ~y=\\tan x~, ~y'=1+y^2~ and ~y''=2yy'~. Thus ~y'''=2(y')^2+2yy''~. At zero we have ~y=0,\\ y'=1,\\ y''=0,\\ y'''=2~, giving ~P_3=x+x^3/3~."]);
ask("Choose a reusable equation","If ~y=\\tan x~, which relation eliminates x from the first derivative?",
  a,start(0,0),"~y'=1+y^2~","Use the identity for secant squared.",
  "Differentiating gives ~y'=\\sec^2x~.",
  "The identity ~\\sec^2x=1+\\tan^2x~ gives ~y'=1+y^2~.",["~y'=1-y^2~","~y'=1+y~","~y'=1+y^2~","~y'=2y~"]);
ask("Differentiate before substituting","Given ~y'=1+y^2~ and ~y(0)=0~, find ~y''(0),y'''(0)~ in order.",
  a,start(1,0),[0,2],"Keep the product even when its value at zero is zero.",
  "Here ~y'(0)=1~. The next relations are ~y''=2yy'~ and ~y'''=2(y')^2+2yy''~.",
  "At zero the second derivative vanishes and the third equals 2.","ordered");
ask("Reverse a sign","For ~y'=1-y^2,\\ y(0)=0~, calculate ~y'''(0)~.",
  a,start(-1,1),-2,"Use the general second derivative before inserting the initial value.",
  "We have ~y''=-2yy'~ and ~y'''=-2(y')^2-2yy''~.",
  "Substitute ~y=0,\\ y'=1~ to obtain ~-2~.");
ask("Recover a fifth derivative","For ~y=\\tan x~ we have ~y'''=2(y')^2+2yy''~. Calculate ~y^{(5)}(0)~.",
  a,start(2,0),16,"Differentiate twice using both terms.",
  "We obtain ~y^{(4)}=6y'y''+2yy'''~, then ~y^{(5)}=6(y'')^2+8y'y'''+2yy^{(4)}~.",
  "At zero the only surviving product gives ~8\\cdot1\\cdot2=16~.");
ask("Compare fifth powers","For ~y=\\tanh x~ the relation is ~y'=1-y^2~. Find the coefficient of ~x^5~.",
  a,start(4,1),"2/15","The third derivative at zero is negative.",
  "Twice differentiating ~y'''=-2(y')^2-2yy''~ gives ~y^{(5)}=-6(y'')^2-8y'y'''-2yy^{(4)}~.",
  "At zero this is ~-8(1)(-2)=16~, so the coefficient is ~16/120=2/15~.");

section("Differentiate an identity repeatedly",undefined,10,[6,7,9,10],
  "When ~y g=1~, each positive derivative of the product is zero. The second gives ~y''g+2y'g'+yg''=0~. At the next step apply the product rule to every term. Simplify with the known entries only after differentiating.",
  ["A reciprocal without division","For ~y\\cos x=1~, the first derivative gives ~y'\\cos x-y\\sin x=0~. The second gives ~y''\\cos x-2y'\\sin x-y\\cos x=0~. Thus ~y(0)=1,\\ y'(0)=0,\\ y''(0)=1~ and ~P_2=1+x^2/2~."]);
ask("Count a repeated product","In the second derivative of ~yg~, what is the coefficient of ~y'g'~?",
  b,start(1,0),2,"Differentiate ~y'g+yg'~.",
  "The derivatives of the two terms contribute ~y''g+y'g'~ and ~y'g'+yg''~.",
  "Combining gives two copies of ~y'g'~.");
ask("Change the factor","For ~y\\cosh x=1~, evaluate ~y''(0)~.",
  b,start(2,1),-1,"Compute the first three values of the factor at zero.",
  "Here ~y(0)=1~, and ~g=\\cosh x~ gives ~g(0)=1,\\ g'(0)=0,\\ g''(0)=1~.",
  "The second derivative equation becomes ~y''(0)+1=0~, so ~y''(0)=-1~.");
ask("Count the middle terms","Find the coefficient of ~y''g''~ in the fourth derivative of ~yg~.",
  b,start(-2,0),6,"Obtain the third derivative by one more product step.",
  "The third derivative is ~y'''g+3y''g'+3y'g''+yg'''~.",
  "Differentiating the two middle terms gives ~3+3=6~ copies of ~y''g''~.");
ask("Evaluate the fourth rate","Let ~y\\cos x=1~. Calculate ~y^{(4)}(0)~.",
  b,start(3,0),5,"Terms with an odd cosine derivative at zero vanish.",
  "The fourth derivative relation at zero becomes ~y^{(4)}(0)-6y''(0)+y(0)=0~.",
  "The known values are both 1, hence ~y^{(4)}(0)=6-1=5~.");
ask("Convert a fourth rate to a term","For ~y\\cosh x=1~, find the fourth-power coefficient of y.",
  b,start(4,1),"5/24","Use the second derivative at zero before solving the fourth relation.",
  "At zero we have ~y^{(4)}(0)+6y''(0)+y(0)=0~ with ~y''(0)=-1,\\ y(0)=1~.",
  "Thus ~y^{(4)}(0)=5~. The coefficient is ~5/24~.");

section("Keep a varying coefficient",undefined,11,[11,12,14,15],
  "A zero coefficient at one point can have a nonzero derivative. For ~y=\\sin^{-1}x~, differentiate ~y'=(1-x^2)^{-1/2}~ to obtain ~(1-x^2)y''=xy'~. This relation is easier to differentiate repeatedly than a radical.",
  ["A first recurrence step","Differentiation gives ~(1-x^2)y'''-2xy''=y'+xy''~, so ~(1-x^2)y'''=y'+3xy''~. At zero ~y'(0)=1~ and ~y''(0)=0~, giving ~y'''(0)=1~ and a cubic term ~x^3/6~."]);
ask("Find the second value","Use ~(1-x^2)y''=xy'~ for ~y=\\sin^{-1}x~ to find ~y''(0)~.",
  c,start(0,0),0,"Check the factor multiplying the unknown.",
  "At zero the factor is 1 while ~xy'=0~.",
  "Thus ~y''(0)=0~.");
ask("Collect the next coefficient","If ~(1-x^2)y''=xy'~, find k in ~(1-x^2)y'''=y'+kxy''~.",
  c,start(2,0),3,"Differentiate both the varying factors.",
  "On the left the extra term is ~-2xy''~. On the right the product gives ~y'+xy''~.",
  "Move the extra term across to get ~k=1+2=3~.");
ask("Reverse the varying signs","For ~y=\\sinh^{-1}x~, use ~(1+x^2)y''=-xy'~ to find ~y'''(0)~.",
  c,start(-2,1),-1,"Use the slope of the inverse at zero.",
  "Differentiating gives ~(1+x^2)y'''=-y'-3xy''~.",
  "Since ~y'(0)=1~, the result is ~y'''(0)=-1~.");
ask("Go two orders further","For ~y=\\sin^{-1}x~ use ~(1-x^2)y'''=y'+3xy''~ and ~y'''(0)=1~. Find ~y^{(5)}(0)~.",
  c,start(3,0),9,"Find a fourth derivative relation before evaluating anything.",
  "Differentiating once gives ~(1-x^2)y^{(4)}=4y''+5xy'''~. Next ~(1-x^2)y^{(5)}=9y'''+7xy^{(4)}~.",
  "At zero ~y^{(5)}(0)=9y'''(0)=9~.");
ask("Check the sign of power five","For ~y=\\sinh^{-1}x~, use ~(1+x^2)y^{(4)}=-4y''-5xy'''~ and ~y'''(0)=-1~ to find the fifth-power coefficient.",
  c,start(4,1),"3/40","Differentiate before dividing by a factorial.",
  "The next relation is ~(1+x^2)y^{(5)}=-9y'''-7xy^{(4)}~.",
  "At zero this gives 9, so the coefficient is ~9/120=3/40~.");

section("Fix the starting branch",undefined,10,[16,17,19],
  "An implicit equation can give several ordinates at zero. State the selected ordinate before calculating a derivative. Check that its multiplier in the first derivative relation is nonzero.",
  ["A quadratic with two roots","For ~y^2+2y=2x~, the starting values are ~0,-2~. Differentiation gives ~(y+1)y'=1~ and ~(y+1)y''+(y')^2=0~. On the branch through zero we obtain ~y'(0)=1,\\ y''(0)=-1~, hence ~P_2=x-x^2/2~."]);
ask("Start both branches","Give both possible values of ~y(0)~ on ~y^2+2y=2x~ in increasing order.",
  d,start(1,0),[-2,0],"Put x equal to zero in the original equation.",
  "The equation becomes ~y(y+2)=0~.",
  "Its ordered roots are ~-2,0~.","ordered");
ask("Choose the lower branch","For ~y^2+2y=2x~ with ~y(0)=-2~, calculate ~y'(0),y''(0)~ in order.",
  d,start(-1,1),[-1,1],"Keep the sign of ~y+1~ in both equations.",
  "At zero ~(y+1)y'=1~ gives ~y'(0)=-1~. Also ~(y+1)y''=-(y')^2~.",
  "So ~-y''(0)=-1~, giving ~y''(0)=1~.","ordered");
ask("The third derivative relation","For ~y^2+2y=2x~ and ~y(0)=0~, find ~y'''(0)~.",
  d,start(2,0),3,"Differentiate the equation containing ~y''~.",
  "From ~(y+1)y''+(y')^2=0~ we obtain ~(y+1)y'''+3y'y''=0~.",
  "Use ~y'(0)=1,\\ y''(0)=-1~ to get ~y'''(0)=3~.");
ask("A fourth-order correction","For ~y^2+2y=2x~ on the branch through zero, find the coefficient of ~x^4~.",
  d,start(3,0),"-5/8","Differentiate ~(y+1)y'''+3y'y''=0~.",
  "We obtain ~(y+1)y^{(4)}+4y'y'''+3(y'')^2=0~. At zero this gives ~y^{(4)}(0)+12+3=0~.",
  "The coefficient is ~-15/24=-5/8~.");
ask("A symmetry check","Find the sum of the two fourth-degree Maclaurin polynomials for the branches of ~y^2+2y=2x~.",
  d,start(-3,1),-2,"Consider the sum of the exact roots for fixed x.",
  "As a quadratic in y, the equation has roots with sum ~-2~.",
  "All derivatives of the sum vanish. Only the constant ~-2~ remains in the sum of the polynomials.");

section("Verify an implicit expansion",undefined,12,[21,22,24,26],
  "If the function is difficult to isolate, calculate its derivatives from the equation. Check the resulting polynomial by substitution. Terms through the requested power must satisfy the equation. This also catches lost products and factorials.",
  ["A cubic without solving it","For ~y+y^3=x~, ~y(0)=0~ and ~(1+3y^2)y'=1~. Hence ~y'(0)=1~. Differentiating gives ~(1+3y^2)y''+6y(y')^2=0~, so ~y''(0)=0~. One more derivative at zero gives ~y'''(0)+6=0~, thus ~P_3=x-x^3~."]);
ask("Why is the branch unique?","For real y, what is the least possible value of the multiplier of ~y'~ after differentiating ~y+y^3=x~?",
  e,start(0,0),1,"Inspect the square in the multiplier.",
  "The equation is ~(1+3y^2)y'=1~.",
  "The multiplier is at least 1, with equality at zero. The original cubic is strictly increasing.");
ask("A surviving product","For ~y+y^3=x~ through zero, find the value at zero of the derivative of ~6y(y')^2~.",
  e,start(2,0),6,"The value of the product at zero does not determine its derivative.",
  "Differentiate to get ~6(y')^3+12yy'y''~.",
  "At zero ~y=0~ and ~y'=1~, so the result is 6.");
ask("Scale the cubic","For ~y+2y^3=x~, find the cubic coefficient of the branch through zero.",
  e,start(-2,0),-2,"Differentiate three times or check the coefficient by substitution.",
  "We have ~(1+6y^2)y'=1~, so ~y'(0)=1~. The next relation is ~(1+6y^2)y''+12y(y')^2=0~.",
  "Differentiate and set ~x=0~ to get ~y'''(0)=-12~. The coefficient is ~-12/6=-2~.");
ask("Recover power five by substitution","If ~y+y^3=x~ and ~y=x-x^3+ax^5+\\cdots~, find a.",
  e,start(3,1),3,"In the cube select one cubic term and two linear terms.",
  "The cube through power five is ~x^3-3x^5~.",
  "In the sum the coefficient of ~x^5~ is ~a-3~. It must vanish, so ~a=3~.");
ask("Convert back to a derivative","If the expansion of the solution of ~y+y^3=x~ contains ~3x^5~, what is ~y^{(5)}(0)~?",
  e,start(4,1),360,"Multiply by the full factorial.",
  "The coefficient is ~y^{(5)}(0)/120~.",
  "Hence ~y^{(5)}(0)=3\\cdot120=360~.");
ask("Test the estimate against an exact root","At ~x=5/8~, ~y+y^3=x~ has root ~y=1/2~. Which polynomial is closer there?",
  e,start(5,0),"~x-x^3~","Evaluate both at the same input.",
  "The cubic gives ~195/512\\approx0.38086~ and the fifth-degree polynomial gives approximately ~0.66696~.",
  "Their absolute errors are about ~0.11914~ and ~0.16696~. Here the cubic is closer.",["~x-x^3~","~x-x^3+3x^5~","Both have equal error","Both give the root"]);
ask("Reject an unsupported expansion","For ~y^3=x~ through zero, why does a usual Maclaurin expansion fail?",
  e,start(1,1),"There is no finite first derivative at zero","Try to fit a finite derivative into the first relation.",
  "If a finite derivative existed we would have ~3y^2y'=1~ even at zero.",
  "At the origin this would say ~0=1~. The cube root has no finite slope there.",["The origin is outside the curve","There is no finite first derivative at zero","The cubic has several real branches","The function is even"]);

section("Exit check",undefined,7,[28,29,30],
  "State the initial value, preserve the full relation while differentiating and divide by the correct factorial. Use substitution or an explicit equivalent as a check.",
  ["A scaled tangent relation","If ~y'=2(1+y^2)~ and ~y(0)=0~, then ~y'(0)=2~ and ~y''=4yy'~. Differentiating gives ~y'''(0)=4(2)^2=16~. Hence ~P_3=2x+8x^3/3~, consistent with ~\\tan(2x)~."]);
ask("Exit · a changed initial rate","For ~y'=3-y^2,\\ y(0)=0~, find the cubic coefficient.",
  a,start(2,1),-3,"Find the first derivative at zero before continuing.",
  "We get ~y'(0)=3,\\ y''=-2yy',\\ y'''=-2(y')^2-2yy''~.",
  "Thus ~y'''(0)=-18~, yielding coefficient ~-18/6=-3~.");
ask("Exit · a branch through one","For ~y^2=1+4x~ with ~y(0)=1~, find the quadratic coefficient.",
  d,start(2,0),-2,"Differentiate twice using the positive branch.",
  "From ~yy'=2~ we get ~y'(0)=2~ and ~yy''=-(y')^2~.",
  "Hence ~y''(0)=-4~ and the coefficient is ~-4/2=-2~.");
ask("Exit · a varying factor","If ~(1+x)y'=2y~ and ~y(0)=3~, find the coefficient of ~x^2~.",
  c,start(2,0),3,"Include the derivative of ~1+x~.",
  "First ~y'(0)=6~. Differentiate to get ~y'+(1+x)y''=2y'~.",
  "At zero ~y''(0)=6~, so the coefficient is ~6/2=3~.");

export const fp2ImplicitSeriesDeck=assemble(advancedLessons.find(l=>l.id==="fp2ImplicitSeries")!,groups,cards,{model:a,seed:start(0,0)},{
  hook:"A product vanishes at zero. Can its derivative still determine the next nonzero coefficient?",
  objective:"Build Maclaurin coefficients from repeated differential relations, choosing a branch and checking the result.",
  success:"I can keep variable factors until after differentiation and test an implicit polynomial by substitution.",
  codes:"9231 Further Pure Mathematics 2 · 2.3 Differentiation · Implicit series",
  homework:"Find the cubic polynomial for ~y'=1+2y^2,\\ y(0)=0~. Obtain the first three nonzero terms for ~y^2+2y=2x~ on the lower branch. Find the cubic coefficient for ~y+4y^3=x~.",
  examples,notes:[
    ["Start","Choose the ordinate and check the first derivative multiplier."],
    ["Differentiate","Preserve the full variable equation for the next step."],
    ["Products","Differentiate even terms whose values at zero vanish."],
    ["Divide","The n-th derivative at zero supplies the coefficient after division by ~n!~."],
    ["Check","Substitute the polynomial back through the retained power."]
  ]
});
