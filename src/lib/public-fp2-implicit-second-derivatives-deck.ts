import {advancedLessons} from "./public-advanced-lessons";
import type {FP2ImplicitSecondModel} from "./public-fp2-implicit-second-derivatives-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2ImplicitSecondModel>();
const a="fp2SecondProduct",b="fp2SecondCircle",c="fp2SecondCollect",d="fp2SecondTurning",e="fp2SecondZero";
const start=(...v:number[])=>[...v,0];

section("Differentiate the first relation again",undefined,10,[1,2,4],
  "Write ~p=dy/dx~ and ~q=d^2y/dx^2~. Although p came from a derivative, it still depends on x. Thus the product ~yp~ has derivative ~p^2+yq~.",
  ["A short second calculation","On ~y^2=6x+1~ the first derivative gives ~yp=3~. Differentiating again gives ~p^2+yq=0~. Replace p by ~3/y~ to obtain ~q=-9/y^3~ on either branch with ~y\\ne0~."]);
ask("Differentiate a derivative product","For a twice differentiable function y, which expression is ~\\frac{d}{dx}(yy')~?",
  a,start(2,0),"~(y')^2+yy''~","Apply the product rule with two varying factors.",
  "The derivative of the first factor contributes ~y'y'~.",
  "The other term is ~yy''~, giving ~(y')^2+yy''~.",["~yy''~","~2yy'~","~(y')^2+yy''~","~y'+yy''~"]);
ask("Evaluate on the upper branch","For ~y^2=4x~ find ~y''~ at ~(1,2)~.",
  a,start(2,0),"-1/2","Use the relation ~yy'=2~ before differentiating again.",
  "At the point ~y'=1~. The next equation is ~(y')^2+yy''=0~.",
  "We obtain ~1+2y''=0~, hence ~y''=-1/2~.");
ask("Switch the branch","For ~y^2=4x~ evaluate ~y''~ at ~(1,-2)~.",
  a,start(2,1),"1/2","The first derivative is negative, but its square is positive.",
  "Differentiating twice gives ~yy'=2~ and ~yy''=-(y')^2~.",
  "At the point ~y'=-1~, so ~-2y''=-1~ and ~y''=1/2~.");
ask("Find a coefficient","On a branch of ~y^2=10x-3~ with ~y\\ne0~, write ~y''=k/y^3~. Find k.",
  a,start(4,0),-25,"First isolate the product ~yy'~.",
  "The first equation gives ~yy'=5~. The second gives ~yy''=-(y')^2~.",
  "Substitution yields ~y''=-25/y^3~, so ~k=-25~.");
ask("One more power of y","Find ~y''~ at ~(1,1)~ on ~y^3=3x-2~.",
  a,start(1,0),-2,"The first relation contains a square multiplying the derivative.",
  "We get ~y^2y'=1~, then ~2y(y')^2+y^2y''=0~.",
  "At the point ~y'=1~, so ~2+y''=0~ and ~y''=-2~.");

section("Use the defining equation",undefined,10,[6,7,9,10],
  "A general answer should usually eliminate the first derivative. Look for the original curve equation when simplifying the resulting numerator.",
  ["A circle with a useful numerator","For ~x^2+y^2=R^2~, we have ~x+yp=0~ and ~1+p^2+yq=0~. With ~p=-x/y~, this gives ~q=-(x^2+y^2)/y^3=-R^2/y^3~ for ~y\\ne0~."]);
ask("The top of a circle","Find ~d^2y/dx^2~ at ~(0,3)~ on ~x^2+y^2=9~.",
  b,start(0,0),"-1/3","The first derivative vanishes here.",
  "From ~x+yp=0~ we have ~p=0~. Then ~1+p^2+yq=0~.",
  "At the point ~1+3q=0~, so ~q=-1/3~.");
ask("The lower point","Evaluate ~y''~ at ~(0,-3)~ on ~x^2+y^2=9~.",
  b,start(0,1),"1/3","Keep the sign of the cubed ordinate.",
  "Twice differentiating yields ~y''=-(x^2+y^2)/y^3~.",
  "Thus ~y''=-9/(-27)=1/3~.");
ask("A non-stationary point","Find the second derivative of ~x^2+y^2=25~ at ~(3,4)~.",
  b,start(2,0),"-25/64","The term ~p^2~ no longer vanishes.",
  "Here ~p=-3/4~ and ~1+p^2+yq=0~ gives ~1+9/16+4q=0~.",
  "We get ~q=-25/64~. This negative sign alone does not make the point a maximum.");
ask("An ellipse coefficient","For ~x^2+4y^2=36~, write ~y''=k/y^3~ where ~y\\ne0~. Find k.",
  b,start(-1,0),"-9/4","Keep the coefficient 4 through both differentiations.",
  "We have ~x+4yp=0~, so ~p=-x/(4y)~ and ~1+4p^2+4yq=0~.",
  "Hence ~q=-(4y^2+x^2)/(16y^3)=-9/(4y^3)~, giving ~k=-9/4~.");
ask("A translated circle","For ~(x-2)^2+(y+1)^2=25~, evaluate ~y''~ at ~(5,-5)~.",
  b,start(1,1),"25/64","Use the displacement of the ordinate from the centre.",
  "From ~x-2+(y+1)p=0~ and ~1+p^2+(y+1)q=0~ we get ~q=-25/(y+1)^3~.",
  "At ~y=-5~ this gives ~-25/(-4)^3=25/64~.");

section("Collect all second-order terms",undefined,11,[11,12,14,15],
  "A product involving both x and y often produces two copies of the first derivative. Return to the differentiated equation, keep its full form and apply the product rule once more.",
  ["Two copies of p","For ~xy+y^2=4~, the first relation is ~y+(x+2y)p=0~. Differentiate to get ~p+(1+2p)p+(x+2y)q=0~. Thus ~q=-2p(1+p)/(x+2y)~ wherever the denominator is non-zero."]);
ask("Find the first input to the formula","For ~xy+y^2=4~ find ~y'~ at ~(0,2)~.",
  c,start(0,0),"-1/2","Obtain the first relation before substituting.",
  "We have ~y+(x+2y)p=0~.",
  "At the point ~2+4p=0~, giving ~p=-1/2~.");
ask("A mixed term at zero","Find ~y''~ at ~(0,2)~ on ~xy+y^2=4~.",
  c,start(0,0),"1/8","Differentiate the first relation as a product.",
  "The first derivative is ~p=-1/2~. Substitution into ~2p+2p^2+(x+2y)q=0~ gives ~-1+1/2+4q=0~.",
  "Solving yields ~q=1/8~.");
ask("A sign hidden in a denominator","Find ~y''~ at ~(0,-2)~ on ~xy+y^2=4~.",
  c,start(0,1),"-1/8","Re-evaluate both the first derivative and its coefficient.",
  "Here ~p=-y/(x+2y)=-1/2~. Differentiation gives ~2p+2p^2+(x+2y)q=0~.",
  "Now ~-1/2-4q=0~, giving ~q=-1/8~.");
ask("A general simplification","On ~xy+y^2=4~, write ~y''=k/(x+2y)^3~. Find k.",
  c,start(3,0),8,"Use ~p=-y/(x+2y)~ and simplify ~1+p~.",
  "The relation ~q=-2p(1+p)/(x+2y)~ becomes ~q=2y(x+y)/(x+2y)^3~.",
  "Using ~y(x+y)=4~, we find ~k=8~.");
ask("A product of three factors","At ~(1,2)~ on ~x^2y=2~, find ~y''~ by implicit differentiation.",
  c,start(-2,0),12,"Differentiate ~2xy+x^2p=0~ carefully.",
  "At the point ~p=-4~. The second relation is ~2y+4xp+x^2q=0~.",
  "Substitution gives ~4-16+q=0~, so ~q=12~.");

section("Classify only stationary points",undefined,10,[16,17,19],
  "Establish ~y'=0~ first. A positive second derivative then gives a local minimum and a negative one a local maximum. Check that the point belongs to a differentiable branch.",
  ["Two stationary points","On ~y^2-x^2=4~, ~yp=x~, so a stationary point requires ~x=0~. The ordinates are ~\\pm2~. Since ~p^2+yq=1~, the second derivatives are ~1/2~ at the upper point and ~-1/2~ at the lower. These give a minimum and a maximum respectively."]);
ask("Recover both ordinates","Give the stationary ordinates on ~y^2-x^2=9~ in increasing order.",
  d,start(0,0),[-3,3],"Set the first derivative to zero.",
  "We have ~yy'=x~, so ~x=0~ at a stationary point.",
  "The original equation then gives ~y^2=9~, hence ~-3,3~.","ordered");
ask("Classify the lower branch","On ~y^2-x^2=4~, what happens at ~(0,-2)~?",
  d,start(0,1),"Local maximum","Compute both derivatives.",
  "We have ~p=x/y=0~ and ~q=(1-p^2)/y=-1/2~.",
  "The negative second derivative at a stationary point gives a local maximum.",["Local minimum","Local maximum","Vertical tangent","Stationary point of inflection"]);
ask("A positive second derivative","At ~(2,2\\sqrt2)~ on ~y^2-x^2=4~, the second derivative is positive. Is the point a local minimum?",
  d,start(2,0),"No because the first derivative is non-zero","Check stationarity independently of curvature.",
  "The derivative is ~x/y=1/\\sqrt2~.",
  "The tangent has a finite non-zero gradient. The point cannot be a local minimum.",["Yes because the second derivative is positive","Yes because y is positive","No because the first derivative is non-zero","No because the tangent is vertical"]);
ask("A shifted minimum","For ~y^2-(x-3)^2=16~, find ~y''~ at the stationary point with positive y.",
  d,start(0,0),"1/4","Locate the stationary point first.",
  "The relation ~yp=x-3~ gives ~x=3~ and then ~y=4~ on the upper branch.",
  "From ~p^2+yq=1~ and ~p=0~ we obtain ~q=1/4~.");
ask("A sloping ellipse","Find ~y''~ at the stationary point ~(2,-4)~ on ~x^2+xy+y^2=12~.",
  d,start(-1,1),"1/3","At this point the terms containing only p vanish.",
  "Differentiate ~2x+y+(x+2y)p=0~ to get ~2+2p+2p^2+(x+2y)q=0~.",
  "At ~(2,-4)~, ~p=0~ and ~2-6q=0~, so ~q=1/3~. This point is a local minimum.");

section("When the second test is inconclusive",undefined,12,[21,22,24,26],
  "If both derivatives vanish, compare the sign of the first derivative on either side. A horizontal tangent need not be a turning point.",
  ["Two curves with matching derivatives","For ~y+y^3=x^n~ with n equal to 3 or 4, ~(1+3y^2)y'=nx^{n-1}~. At the origin the first and second derivatives are zero in both cases. For the cube the derivative stays positive either side. For the fourth power it changes from negative to positive."]);
ask("Test the origin","For ~y+y^3=x^3~, give ~y'~ and ~y''~ at O in that order.",
  e,start(0,0),[0,0],"Differentiate the first relation without inserting zero early.",
  "From ~(1+3y^2)p=3x^2~ obtain ~6yp^2+(1+3y^2)q=6x~.",
  "At O the equations give ~p=0~ and ~q=0~.","ordered");
ask("Follow the first derivative","For ~y+y^3=x^3~, what are the signs of ~y'~ just to the left and right of zero?",
  e,start(1,0),"Positive then positive","Check the sign of the entire denominator.",
  "The derivative is ~3x^2/(1+3y^2)~.",
  "The numerator is positive on either side and the denominator is always positive. The curve increases on both sides.",["Positive then positive","Negative then positive","Positive then negative","Negative then negative"]);
ask("Change one exponent","Classify the origin on ~y+y^3=x^4~.",
  e,start(0,1),"Local minimum","Use the sign of the first derivative.",
  "Here ~y'=4x^3/(1+3y^2)~ vanishes at zero and changes from negative to positive.",
  "The origin is a local minimum even though ~y''=0~ there.",["Local maximum","Local minimum","Vertical tangent","No stationary point"]);
ask("Reverse the sign","Classify O on ~y+y^3=-x^4~.",
  e,start(-2,1),"Local maximum","Compare the sign on the two sides.",
  "The derivative ~-4x^3/(1+3y^2)~ changes from positive to negative at zero.",
  "The curve rises then falls. The origin is a local maximum.",["Local minimum","No stationary point","Local maximum","Vertical tangent"]);
ask("An exponential factor","Find ~y''~ at O on ~e^y+y=x+1~.",
  e,start(2,0),"-1/8","Use the product rule on the first derivative equation.",
  "At O, ~(e^y+1)p=1~ gives ~p=1/2~. The next equation is ~e^yp^2+(e^y+1)q=0~.",
  "Thus ~1/4+2q=0~, so ~q=-1/8~.");
ask("A logarithmic branch","Evaluate ~y''~ at ~(0,1)~ on ~\\ln y+y=x+1~.",
  e,start(3,1),"1/8","Differentiate ~1/y~ through y.",
  "We have ~(1/y+1)p=1~, giving ~p=1/2~. Then ~-p^2/y^2+(1/y+1)q=0~.",
  "At the point ~-1/4+2q=0~, so ~q=1/8~.");
ask("A trigonometric relation","For ~y+\\sin y=x^2~ in radians, find ~y''~ at O.",
  e,start(-1,0),1,"Account for both the inner derivative and the product.",
  "First ~(1+\\cos y)p=2x~, so ~p=0~. Then ~-(\\sin y)p^2+(1+\\cos y)q=2~.",
  "The origin gives ~2q=2~, hence ~q=1~. This is a local minimum.");

section("Exit check",undefined,7,[28,29,30],
  "Preserve every product term, reduce general expressions with the curve equation and state why a classification test applies.",
  ["A reciprocal check","For ~xy=6~ the relations are ~y+xp=0~ and ~2p+xq=0~. At ~(3,2)~ this gives ~p=-2/3~ and ~q=4/9~. Explicitly differentiating ~y=6/x~ twice confirms the result."]);
ask("Exit · a signed cube","On ~y^2=8x+1~, evaluate ~y''~ at ~(1,-3)~.",
  a,start(3,1),"16/27","Keep the sign of the ordinate through the final division.",
  "The relations are ~yp=4~ and ~yy''=-p^2~.",
  "Thus ~y''=-16/y^3=16/27~.");
ask("Exit · a mixed product","For ~xy+y^2=6~, find ~y''~ at ~(1,2)~.",
  c,start(1,0),"12/125","Use the derivative equation twice.",
  "We have ~p=-2/5~ and ~2p+2p^2+5q=0~.",
  "Substitution gives ~5q=4/5-8/25=12/25~, hence ~q=12/125~.");
ask("Exit · a stationary point","For ~y^2+2x^2=16~, find ~y''~ at the upper stationary point.",
  d,start(0,0),"-1/2","Find the point and then set the gradient to zero.",
  "The equation ~yp+2x=0~ gives the upper stationary point ~(0,4)~.",
  "Since ~p^2+yq+2=0~, we obtain ~4q=-2~, so ~q=-1/2~. This is a maximum.");

export const fp2ImplicitSecondDeck=assemble(advancedLessons.find(l=>l.id==="fp2ImplicitSecond")!,groups,cards,{model:a,seed:start(2,0)},{
  hook:"Can two curves have matching first and second derivatives at a point even when only one turns there?",
  objective:"Obtain and simplify a second derivative from an implicit relation, then select a valid test for a stationary point.",
  success:"I can use the full first derivative equation and explain when the second derivative test is inconclusive.",
  codes:"9231 Further Pure Mathematics 2 · 2.3 Differentiation · Second implicit derivatives",
  homework:"Find the general second derivative for ~4x^2+9y^2=36~. Evaluate both derivatives of ~xy+y^2=10~ at ~(3,2)~. Classify the stationary points of ~y^2-(x+2)^2=25~.",
  examples,notes:[
    ["Product","~\\frac{d}{dx}(yy')=(y')^2+yy''~."],
    ["General result","Replace the first derivative and use the original curve to simplify."],
    ["Stationarity","A finite zero first derivative is needed before testing for a stationary extremum."],
    ["Sign","Positive second derivative at a stationary point gives a minimum. Negative gives a maximum."],
    ["Zero test","If the second derivative also vanishes, check first derivative signs on both sides."]
  ]
});
