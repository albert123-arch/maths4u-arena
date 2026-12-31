import {advancedLessons} from "./public-advanced-lessons";
import type {FP2DependentChangeModel} from "./public-fp2-change-dependent-variable-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2DependentChangeModel>();
const a="fp2DependentChangeProduct",b="fp2DependentChangeWeight",c="fp2DependentChangeSquare",d="fp2DependentChangeRoot",e="fp2DependentChangeLog";
const start=(...v:number[])=>[...v,0];

section("Recognise the second derivative of a product",undefined,10,[1,2,4],
  "Keep x as the independent variable and change the unknown function from y to u. When ~u=g(x)y~, use ~u'=g'y+gy'~ and ~u''=g''y+2g'y'+gy''~. The middle term occurs twice. Translate both initial conditions using these identities before integrating.",
  ["A product removes the variable coefficient","Solve ~xy''+2y'=6x~ for ~x>0~, with ~y(1)=3,y'(1)=1~. Set ~u=xy~. Then ~u'=y+xy'~ and ~u''=2y'+xy''=6x~. At 1, ~u=3,u'=4~. Integration gives ~u'=3x^2+A~ and ~u=x^3+Ax+B~. Thus ~A=1,B=1~, so ~y=x^2+1+1/x~. Its derivative ~2x-1/x^2~ is 1 at the initial point."]);
ask("Translate the product data","Let ~u=xy~ with ~y(2)=3,y'(2)=-1~. Give ~u(2),u'(2)~.",
  a,start(2,0),[6,1],"Differentiate before setting x equal to 2.",
  "The value is ~2(3)=6~.",
  "The derivative ~y+xy'~ gives ~3+2(-1)=1~ at 2.","ordered");
ask("Count the middle terms","For ~u=x^2y~, write ~u''=x^2y''+axy'+by~. Find ~a,b~.",
  a,start(4,1),[4,2],"Differentiate both products in the first derivative.",
  "First ~u'=2xy+x^2y'~. Then ~u''=2y+2xy'+2xy'+x^2y''~.",
  "The coefficient of ~xy'~ is 4 and that of y is 2.","ordered");
ask("Use a variable coefficient","Given ~x^2y''+4xy'+2y=5x~ and ~u=x^2y~, determine ~u''(3)~.",
  a,start(1,0),15,"Recognise the complete second derivative.",
  "Differentiating ~x^2y~ twice gives the entire left side, so ~u''=5x~.",
  "At 3 the second derivative is 15.");
ask("Refit the second datum","With ~u=xy=x^3+Ax+B~ and ~y(1)=3,y'(1)=3~, find ~A,B~.",
  a,start(2,1),[3,-1],"At 1 the derivative of u includes the height.",
  "Since ~u'(1)=3+3=6~, we get ~3+A=6~ and ~A=3~.",
  "As ~u(1)=3~, ~1+3+B=3~, giving ~B=-1~.","ordered");
ask("Return to the original variable","For ~x>0~, solve ~xy''+2y'=0~ using ~u=xy~ with ~y(1)=5,y'(1)=-2~. Find ~y(2)~.",
  a,start(6,0),4,"The transformed graph is a line.",
  "Here ~u''=0,u(1)=5,u'(1)=3~. Thus ~u=3x+2~.",
  "Dividing by x gives ~y=3+2/x~, hence ~y(2)=4~.");

section("Change an exponential factor",undefined,10,[6,7,9,10],
  "The substitution ~u=e^{ax}y~ gives ~u'=e^{ax}(y'+ay)~ and ~u''=e^{ax}(y''+2ay'+a^2y)~. Look for this group in the equation. The exponential cannot vanish. Return using ~y=e^{-ax}u~.",
  ["Remove the first derivative","Solve ~y''+2y'+2y=0~ with ~y(0)=1,y'(0)=1~. Let ~u=e^xy~. Then ~u''=e^x(y''+2y'+y)=-u~. Also ~u(0)=1,u'(0)=2~. The roots ~\\pm i~ give ~u=\\cos x+2\\sin x~. Hence ~y=e^{-x}(\\cos x+2\\sin x)~. At zero the derivative has contributions ~-1~ and 2, giving 1."]);
ask("Include the weight","For ~u=e^{2x}y~ with ~y(0)=3,y'(0)=-4~, determine ~u'(0)~.",
  b,start(0,0),2,"The derivative of the weight is twice the weight.",
  "The product rule gives ~u'=e^{2x}(2y+y')~.",
  "At zero this is ~6-4=2~.");
ask("Match a weighted derivative","If ~u=e^{-3x}y~, which bracket gives ~e^{3x}u''~?",
  b,start(1,1),"~y''-6y'+9y~","The weight contributes to the middle term twice.",
  "Differentiating once gives ~u'=e^{-3x}(y'-3y)~.",
  "Differentiating again produces ~e^{-3x}(y''-6y'+9y)~. Multiplication by ~e^{3x}~ leaves the third bracket.",["~y''-3y'+9y~","~y''+6y'+9y~","~y''-6y'+9y~"]);
ask("Find the new frequency","Let ~y''+4y'+13y=0~ and ~u=e^{2x}y~. Write ~u''+k^2u=0~. Find positive k.",
  b,start(3,0),3,"Use the group with ~4y~ as its last term.",
  "We have ~u''=e^{2x}(y''+4y'+4y)=-9e^{2x}y=-9u~.",
  "Thus ~k^2=9~, giving ~k=3~.");
ask("Fit transformed sine data","Given ~u=e^xy=A\\cos 2x+B\\sin 2x~, determine ~A,B~ from ~y(0)=4,y'(0)=-1~.",
  b,start(5,1),[4,"3/2"],"The transformed slope is ~y(0)+y'(0)~.",
  "We have ~u(0)=4~, so ~A=4~. The slope ~u'(0)=3~ equals ~2B~.",
  "Hence ~B=3/2~ and ~y=e^{-x}(4\\cos 2x+\\frac32\\sin 2x)~.","ordered");
ask("Remove a repeated root","For ~y''-2y'+y=0~ put ~u=e^{-x}y~. Given ~y(0)=2,y'(0)=5~, find ~e^{-2}y(2)~.",
  b,start(6,0),8,"The requested quantity is ~u(2)~.",
  "We obtain ~u''=0~, ~u(0)=2~ and ~u'(0)=5-2=3~.",
  "Thus ~u=2+3x~, giving ~e^{-2}y(2)=8~.");

section("Transform a square",undefined,11,[11,12,14,15],
  "For ~u=F(y)~, the chain rule gives ~u'=F'(y)y'~ and ~u''=F''(y)(y')^2+F'(y)y''~. In particular ~u=y^2~ gives ~u''=2[(y')^2+yy'']~. Recovering y may require a choice of sign. Keep the sign fixed wherever the square is strictly positive and the solution is continuous.",
  ["A negative initial height","Solve ~yy''+(y')^2=1~ with ~y(0)=-2,y'(0)=0~. Take ~u=y^2~. Then ~u''=2~, ~u(0)=4~ and ~u'(0)=0~. Integrating twice gives ~u=x^2+4~. The initial height selects ~y=-\\sqrt{x^2+4}~ for all real x. Since ~yy'=x~, differentiating verifies the original equation. The positive branch has the wrong initial height."]);
ask("Square the data","Let ~u=y^2~, ~y(1)=-3~ and ~y'(1)=2~. Give ~u(1),u'(1)~ in order.",
  c,start(4,0),[9,-12],"The transformed slope includes the sign of the initial height.",
  "We obtain ~u(1)=(-3)^2=9~.",
  "Since ~u'=2yy'~, the slope is ~2(-3)(2)=-12~.","ordered");
ask("Restore the factor of two","For ~yy''+(y')^2=4x+1~ and ~u=y^2~, determine ~u''(2)~.",
  c,start(2,1),18,"Differentiate ~2yy'~.",
  "We obtain ~u''=2[(y')^2+yy'']=2(4x+1)~.",
  "At ~x=2~ this gives ~2(9)=18~.");
ask("Use the specified sign","Suppose ~y^2=x^2+9~ with ~y(0)=-3~. Find ~y(4)~ for the continuous solution.",
  c,start(5,0),-5,"Can the function change sign without passing through zero?",
  "The square is always positive. The initial height requires ~y=-\\sqrt{x^2+9}~.",
  "Thus ~y(4)=-\\sqrt{25}=-5~.");
ask("Recover an original slope","At one point ~u=y^2~ has ~u'=15~ and ~y=-5~. Find ~y'~ there.",
  c,start(3,1),"-3/2","Solve the transformed derivative for ~y'~.",
  "Since ~2yy'=u'~, we have ~-10y'=15~.",
  "Division gives ~y'=-15/10=-3/2~.");
ask("Integrate and return","For ~yy''+(y')^2=2~ with ~y(0)=1,y'(0)=1~, determine ~y(1)^2~ using ~u=y^2~.",
  c,start(7,0),5,"Compute the square before taking its root.",
  "We have ~u''=4,u(0)=1,u'(0)=2~, so ~u=2x^2+2x+1~.",
  "At 1 the square is 5. The positive branch gives ~y(1)=\\sqrt5~, so the requested square is 5.");

section("Work from a supplied square root",undefined,10,[16,17,19],
  "If ~u=\\sqrt y~ with ~y>0~, it is often simpler to write ~y=u^2~. Then ~y'=2uu'~ and ~y''=2(u')^2+2uu''~. The difference ~2yy''-(y')^2~ becomes ~4u^3u''~. Dividing by ~u^3~ requires the positivity assumption.",
  ["A positive solution with a minimum","Solve ~2yy''-(y')^2=8y^{3/2}~ for ~y>0~, with ~y(0)=4,y'(0)=-8~. Put ~u=\\sqrt y~. The equation reduces to ~4u^3u''=8u^3~, so ~u''=2~. At zero ~u=2~ and ~u'=-8/4=-2~. Hence ~u=x^2-2x+2=(x-1)^2+1~, always positive. Therefore ~y=((x-1)^2+1)^2~ has minimum 1 at ~x=1~."]);
ask("Change a derivative datum","With ~u=\\sqrt y~, ~y(0)=9~ and ~y'(0)=-12~, find ~u'(0)~.",
  d,start(0,0),-2,"Differentiate ~y=u^2~.",
  "At zero ~u=3~. Thus ~-12=2(3)u'(0)~.",
  "Division by 6 gives ~u'(0)=-2~.");
ask("Simplify the nonlinear combination","If ~y=u^2~ and ~2yy''-(y')^2=ku^3u''~ is an identity, determine k.",
  d,start(2,1),4,"Expand both terms before cancelling.",
  "We have ~2yy''=4u^2(u')^2+4u^3u''~ and ~(y')^2=4u^2(u')^2~.",
  "Subtracting leaves ~4u^3u''~, giving ~k=4~.");
ask("Reduce before integrating","Let ~2yy''-(y')^2=12y^{3/2}~ and ~u=\\sqrt y>0~. What is ~u''~?",
  d,start(4,0),3,"Replace ~y^{3/2}~ by ~u^3~.",
  "The equation becomes ~4u^3u''=12u^3~.",
  "Since u is positive we can cancel ~4u^3~, leaving ~u''=3~.");
ask("Compare minimum heights","If ~u=\\sqrt y=(x-1)^2+2~, find the smallest value of y.",
  d,start(5,1),4,"The smallest value of u is positive.",
  "The square vanishes at 1, giving a minimum of 2 for u.",
  "Squaring on the positive axis preserves order, so the minimum y is 4.");
ask("Check the original restriction","If ~\\sqrt y=3-x~ and ~y>0~, which is the largest permitted interval?",
  d,start(6,0),"~x<3~","The principal square root must be positive here.",
  "We need ~3-x>0~, hence ~x<3~.",
  "Squaring gives ~y=(3-x)^2~, but the original relation fails for ~x>3~ and zero is excluded.",["~x<3~","~x>3~","All real x"]);

section("Exponentiate the dependent variable",undefined,12,[21,22,24,26],
  "With ~u=e^y~ we obtain ~u'=e^yy'~ and ~u''=e^y[(y')^2+y'']~. This can turn a nonlinear equation into a familiar linear one. The solution ~y=\\ln u~ requires a connected interval on which ~u>0~. Locate the nearest zeros on each side of the initial point.",
  ["Locate two finite endpoints","Solve ~y''+(y')^2=-1~ with ~y(0)=0,y'(0)=1~. Setting ~u=e^y~ gives ~u''+u=0,u(0)=1,u'(0)=1~. Hence ~u=\\cos x+\\sin x=\\sqrt2\\cos(x-\\pi/4)~. The positive interval through zero is ~-\\pi/4<x<3\\pi/4~. There ~y=\\ln(\\cos x+\\sin x)~. Its derivative is ~u'/u~, so ~y''+(y')^2=u''/u=-1~."]);
ask("Transform both initial values","For ~u=e^y~, ~y(0)=\\ln 3~ and ~y'(0)=-2~, find ~u(0),u'(0)~.",
  e,start(0,0),[3,-6],"The derivative is the exponential times the old slope.",
  "We obtain ~u(0)=e^{\\ln 3}=3~.",
  "Therefore ~u'(0)=3(-2)=-6~.","ordered");
ask("Find the transformed coefficient","If ~y''+(y')^2=7~ and ~u=e^y~, what number k gives ~u''=ku~?",
  e,start(2,1),7,"Differentiate the product ~e^yy'~.",
  "We have ~u''=e^y((y')^2+y'')~.",
  "Substituting gives ~u''=7u~, so ~k=7~.");
ask("Find a frequency coefficient","For ~y''+(y')^2=-9~ set ~u=e^y=A\\cos 3x+B\\sin 3x~. Given ~y(0)=0,y'(0)=6~, find ~A,B~.",
  e,start(4,0),[1,2],"At zero ~u'=uy'~.",
  "We have ~A=u(0)=1~ and ~3B=u'(0)=6~.",
  "Thus ~A=1,B=2~.","ordered");
ask("Read a logarithmic endpoint","For ~y=\\ln(\\cos 2x)~ on the interval containing zero, the right endpoint is ~k\\pi~. Find k.",
  e,start(5,1),"1/4","Find the first positive zero of the cosine.",
  "We need ~2x=\\pi/2~ at the endpoint.",
  "Thus ~x=\\pi/4~ and ~k=1/4~. The endpoint is excluded.");
ask("Determine the left endpoint","The branch of ~y=\\ln(\\cos x+\\sin x)~ through zero has left endpoint ~k\\pi~. Find k.",
  e,start(6,0),"-1/4","Write the sum as a shifted cosine.",
  "The first zero to the left occurs at ~x-\\pi/4=-\\pi/2~.",
  "Thus ~x=-\\pi/4~ and ~k=-1/4~.");
ask("Recover a logarithmic slope","Suppose ~u=e^y~ has ~u=4,u'=-10~ at a point. Determine the slope of y.",
  e,start(7,1),"-5/2","Differentiate ~y=\\ln u~.",
  "The derivative is ~u'/u~.",
  "Therefore ~y'=-10/4=-5/2~.");
ask("Solve a zero transformed acceleration","Given ~y''+(y')^2=0~, ~y(0)=\\ln 2~ and ~y'(0)=3~, find ~e^{y(1)}~.",
  e,start(3,0),8,"With ~u=e^y~ the transformed graph is a line.",
  "We have ~u''=0,u(0)=2,u'(0)=6~, giving ~u=2+6x~.",
  "Hence ~y=\\ln(2+6x)~ for ~x>-1/3~. The requested value is ~u(1)=8~.");

section("Verify the original branch",undefined,7,[28,29,30],
  "Substitute the recovered function into the given equation. Verify each original condition. If reversing a square or taking a logarithm, justify the chosen sign or interval. Where division by a variable is used, retain the original domain.",
  ["A product followed by a wave","Solve ~xy''+2y'+xy=0~ for ~x>0~ with ~y(\\pi/2)=2/\\pi,y'(\\pi/2)=-4/\\pi^2~. Setting ~u=xy~ gives ~u''+u=0~. The data give ~u(\\pi/2)=1~ and ~u'(\\pi/2)=2/\\pi-2/\\pi=0~. Thus ~u=\\sin x~, so ~y=\\sin x/x~. Differentiating the quotient gives ~y'=(x\\cos x-\\sin x)/x^2~, which confirms the slope."]);
ask("Exit · Recover the product coefficients","Suppose ~xy=x^2+Ax+B~ with ~y(1)=4,y'(1)=1~. Find ~A,B~.",
  a,start(4,0),[3,0],"Use both data for ~u=xy~.",
  "At 1, ~u'=4+1=5~, giving ~2+A=5~.",
  "Thus ~A=3~ and ~u(1)=1+3+B=4~ gives ~B=0~.","ordered");
ask("Exit · Restore the negative branch","The relation ~y^2=2x^2+1~ holds for a continuous solution with ~y(0)=-1~. Find ~y(2)~.",
  c,start(3,1),-3,"The square stays positive.",
  "The sign remains negative since the graph cannot cross zero.",
  "Hence ~y(2)=-\\sqrt{8+1}=-3~.");
ask("Exit · Convert two derivatives","For ~u=e^y~, suppose at one point ~u=2,u'=6,u''=10~. Find ~y''~.",
  e,start(5,0),-4,"Differentiate ~y'=u'/u~.",
  "We have ~y''=u''/u-(u'/u)^2~.",
  "Substitution gives ~5-9=-4~.");

export const fp2DependentChangeDeck=assemble(advancedLessons.find(l=>l.id==="fp2DependentChange")!,groups,cards,{model:a,seed:start(2,0)},{
  hook:"If two curves have the same square, how much of the original information survives the substitution?",
  objective:"Transform first and second derivatives and both conditions, solve the simpler equation and justify the recovered branch.",
  success:"I can explain each product or chain factor and test the sign and interval of my solution.",
  codes:"9231 Further Pure Mathematics 2 · Differential equations · 2.6",
  homework:"Solve ~yy''+(y')^2=3~ with ~y(0)=-2,y'(0)=1~ by using ~u=y^2~. Prove the chosen branch works on the whole real line. Verify the original equation and both data.",
  examples,notes:[
    ["Product","The second derivative includes twice the product of the first derivatives."],
    ["Chain rule","The second derivative includes a term in the square of the slope."],
    ["Data","Compute the transformed value and the transformed slope separately."],
    ["Branch","Use continuity and the original sign to reverse a square."],
    ["Domain","Check positivity before taking a square root or logarithm."]
  ]
});
