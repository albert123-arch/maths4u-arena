import {advancedLessons} from "./public-advanced-lessons";
import type {FP2ParametricDerivativesModel} from "./public-fp2-parametric-differentiation-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2ParametricDerivativesModel>();
const a="fp2ParamRate",b="fp2ParamVertical",c="fp2ParamAngle",d="fp2ParamLog",e="fp2ParamStop";
const start=(...v:number[])=>[...v,0];

section("Two rates give one gradient",undefined,10,[1,2,4],
  "A point has coordinates ~x(t),y(t)~. Write ~\\dot x=dx/dt~ and ~\\dot y=dy/dt~. When ~\\dot x\\ne0~, the chain rule gives ~p=dy/dx=\\dot y/\\dot x~. Apply the same conversion to p to get ~q=d^2y/dx^2=\\dot p/\\dot x~.",
  ["A moving point","For ~x=3t+1,\\ y=t^2~, the rates are ~3,2t~. The gradient is ~2t/3~. Its rate of change with t is ~2/3~, so the second derivative with respect to x is ~2/9~."]);
ask("A unit horizontal rate","If ~x=t,\\ y=t^2~, find the gradient at ~t=1~.",
  a,start(1,0),2,"Divide the rate of change of y by that of x.",
  "The rates are ~\\dot y=2t,\\ \\dot x=1~.",
  "Hence ~p=2t=2~ at the specified parameter.");
ask("Double one speed","For ~x=2t,\\ y=t^2~, find the first and second derivatives with respect to x at ~t=1~, in order.",
  a,start(1,1),[1,"1/2"],"Apply the conversion from t to x twice.",
  "We have ~p=2t/2=t~, so ~p=1~. Then ~dp/dt=1~.",
  "Divide by 2 again to obtain ~q=1/2~.","ordered");
ask("A tangent through a moving point","Find the y-intercept of the tangent to ~x=2t,\\ y=t^2~ at ~t=-2~.",
  a,start(-2,1),-4,"Calculate both coordinates before writing the tangent.",
  "The point is ~(-4,4)~. The gradient is ~2t/2=-2~.",
  "The line ~y-4=-2(x+4)~ meets the y-axis at ~y=-4~.");
ask("A changing horizontal rate","For ~x=t^2+1,\\ y=t^3~ at ~t=2~, find ~d^2y/dx^2~.",
  a,start(2,0),"3/8","Simplify the gradient as a function of t before substituting.",
  "For ~t\\ne0~, ~p=3t^2/(2t)=3t/2~ and ~dp/dt=3/2~.",
  "Thus ~q=(3/2)/(2t)=3/(4t)=3/8~.");
ask("Reverse the motion","For ~x=1-2t,\\ y=3t^2~, find ~q=d^2y/dx^2~.",
  a,start(-1,1),"3/2","Keep both negative divisors.",
  "The first derivative is ~6t/(-2)=-3t~.",
  "Differentiating and dividing by ~-2~ gives ~q=3/2~.");

section("Distinguish two kinds of contact",undefined,10,[6,7,9,10],
  "A horizontal tangent requires ~\\dot y=0~ and ~\\dot x\\ne0~ on a regular path. If ~\\dot x=0~ and ~\\dot y\\ne0~ the tangent is vertical. Two parameters may give the same x but different points.",
  ["Classify a stationary point","On ~x=t^2,\\ y=t^3-3t~, ~p=3(t^2-1)/(2t)~. At ~t=1~ the gradient vanishes. Since ~dp/dt=3(1+1/t^2)/2~, dividing by ~2t~ gives ~q=3/2~ there. Thus ~(1,-2)~ is a local minimum on its branch."]);
ask("Check the origin","What is the tangent to ~x=t^2,\\ y=t^3-3t~ at ~t=0~?",
  b,start(0,0),"~x=0~","Test the coordinate rates separately.",
  "Here ~\\dot x=2t=0~ and ~\\dot y=3t^2-3=-3~.",
  "The direction is vertical through the origin, so the line is ~x=0~.",["~y=0~","~x=0~","~y=-3x~","No tangent"]);
ask("Locate the other stationary point","For ~x=t^2,\\ y=t^3-3t~ give the stationary point with negative t as an ordered pair ~x,y~.",
  b,start(-2,0),[1,2],"Solve the vertical rate equation, then test the horizontal rate.",
  "The equation ~3t^2-3=0~ gives ~t=\\pm1~. At ~-1~ the horizontal rate is ~-2~.",
  "The coordinates are ~x=1,\\ y=-1+3=2~.","ordered");
ask("Classify the upper contact","Find the second derivative at ~t=-1~ for ~x=t^2,\\ y=t^3-3t~.",
  b,start(-2,0),"-3/2","A negative horizontal rate affects the conversion of the derivative.",
  "We get ~p=3(t-1/t)/2~, which vanishes here. Its t-derivative is ~3(1+1/t^2)/2=3~.",
  "Divide by ~2t=-2~ to get ~q=-3/2~. The point is a local maximum.");
ask("Count horizontal tangents","How many real parameters give a horizontal tangent to ~x=t^2,\\ y=t^3+t~?",
  b,start(1,1),0,"Can the vertical rate be zero?",
  "The vertical rate is ~3t^2+1~, always positive.",
  "There are zero horizontal tangents. At zero the tangent is vertical.");
ask("A crossing at one point","For ~x=t^2,\\ y=t^3-4t~ the parameters ~-2,2~ give the same point. Find the two gradients in that parameter order.",
  b,start(2,0),[-2,2],"Evaluate the ratio for each parameter separately.",
  "Both give ~(4,0)~. The gradient is ~(3t^2-4)/(2t)~.",
  "The common numerator 8 gives ~8/(-4)=-2~ and ~8/4=2~.","ordered");

section("Differentiate a turn",undefined,11,[11,12,14,15],
  "Use radians. For ~x=a\\cos t,\\ y=b\\sin t~ with positive a and b the gradient is ~-(b/a)\\cot t~ wherever ~\\sin t\\ne0~. Differentiate with respect to t and divide by ~-a\\sin t~ again.",
  ["At the top of an ellipse","For ~x=3\\cos t,\\ y=2\\sin t~, ~p=-2\\cot t/3~ and ~q=-2/(9\\sin^3t)~. At ~t=\\pi/2~ this gives ~p=0,\\ q=-2/9~, so ~(0,2)~ is a maximum."]);
ask("First quadrant","Find the gradient of ~x=4\\cos t,\\ y=2\\sin t~ at ~t=\\pi/4~.",
  c,start(1,0),"-1/2","Use the equal sine and cosine values.",
  "The coordinate rates give ~p=2\\cos t/(-4\\sin t)~.",
  "At ~\\pi/4~ the two trigonometric factors cancel, leaving ~-1/2~.");
ask("Stationary curvature test","For ~x=4\\cos t,\\ y=2\\sin t~ find the second derivative at ~t=\\pi/2~.",
  c,start(2,0),"-1/8","At the top differentiate the gradient before inserting the angle.",
  "The derivative of ~p=-\\cot t/2~ with respect to t is ~1/(2\\sin^2t)~.",
  "Dividing by ~-4\\sin t~ gives ~-1/(8\\sin^3t)=-1/8~.");
ask("At the lower end","For ~x=4\\cos t,\\ y=2\\sin t~, find ~q~ at ~t=3\\pi/2~.",
  c,start(6,0),"1/8","Use the sign of the horizontal rate.",
  "Here ~dp/dt=1/(2\\sin^2t)=1/2~ and ~dx/dt=4~.",
  "So ~q=1/8~. The gradient is zero, hence the point is a minimum.");
ask("The same point reached differently","For ~x=4\\sin t,\\ y=2\\cos t~, evaluate ~q~ at ~t=0~.",
  c,start(0,1),"-1/8","The gradient now involves tangent.",
  "Here ~p=-\\tan t/2~, so ~dp/dt=-\\sec^2t/2~.",
  "Dividing by ~4\\cos t~ gives ~q=-1/(8\\cos^3t)=-1/8~ at the top.");
ask("Exclude the endpoints of each graph branch","For ~x=4\\sin t,\\ y=2\\cos t~ with ~0\\le t<2\\pi~, which pair gives vertical tangents?",
  c,start(2,1),"~\\pi/2,3\\pi/2~","Check where the horizontal rate vanishes.",
  "We need ~4\\cos t=0~ with ~-2\\sin t\\ne0~.",
  "Both conditions hold at ~\\pi/2~ and ~3\\pi/2~ only.",["~0,\\pi~","~\\pi/4,5\\pi/4~","~\\pi/2,3\\pi/2~","~0,2\\pi~"]);

section("A positive parameter",undefined,10,[16,17,19],
  "For ~x=\\ln t~ the permitted range is ~t>0~ and ~dx/dt=1/t~. The operation ~d/dx~ therefore multiplies the t-derivative by t. Repeat on the whole expression.",
  ["A reciprocal pair","If ~y=t+4/t~ and ~x=\\ln t~, then ~p=t-4/t~ and ~q=t+4/t~. The stationary equation gives ~t^2=4~. Only ~t=2~ is valid, giving the minimum ~(\\ln2,4)~ since ~q=4~."]);
ask("Use the domain","For ~x=\\ln t,\\ y=t+1/t~, find the parameter at the stationary point.",
  d,start(2,0),1,"Check both roots of the numerator against the domain.",
  "We have ~p=t(1-1/t^2)=t-1/t~.",
  "Thus ~t^2=1~, and ~t>0~ leaves ~t=1~.");
ask("Two derivatives at a positive parameter","For ~x=\\ln t,\\ y=t+1/t~, give ~p,q~ at ~t=2~ in order.",
  d,start(4,0),["3/2","5/2"],"Apply the operator twice.",
  "The first derivative is ~t-1/t~. Applying ~t\\,d/dt~ gives ~q=t+1/t~.",
  "At 2 these become ~3/2,5/2~.","ordered");
ask("Swap the sign","For ~x=\\ln t,\\ y=t-1/t~, how many stationary points are there?",
  d,start(1,1),0,"Determine the sign of the gradient on the whole domain.",
  "We obtain ~p=t+1/t~.",
  "Both terms are positive on ~t>0~, so there are no stationary points.");
ask("An inflection with a slope","At ~t=1~ on ~x=\\ln t,\\ y=t-1/t~, what is the gradient?",
  d,start(2,1),2,"Do not use a zero second derivative as a stationary condition.",
  "Here ~p=t+1/t~ and ~q=t-1/t~.",
  "At 1 we have ~p=2~. Although ~q~ changes sign, the tangent is sloping.");
ask("Stretch the logarithmic scale","For ~x=2\\ln t,\\ y=t+9/t~, find the second derivative at the stationary point.",
  d,start(6,0),"3/2","The conversion factor is now ~t/2~.",
  "We have ~p=(t-9/t)/2~. The only permitted root is ~t=3~.",
  "Then ~q=(t+9/t)/4=3/2~ at that root.");

section("When the parameter stops",undefined,12,[21,22,24,26],
  "If both rates vanish the ratio alone gives no conclusion. Eliminate the parameter, respect the range of x and inspect the Cartesian curve. A limiting gradient must describe the actual branch.",
  ["A removable difficulty","For ~x=t^3,\\ y=2t^6+3t^3~, both rates vanish at zero. Every real x is attained and ~y=2x^2+3x~. At zero the gradient is 3 and the second derivative is 4."]);
ask("The ratio at a stop","At zero on ~x=t^3,\\ y=t^6~, what does substituting directly into ~\\dot y/\\dot x~ show?",
  e,start(0,0),"An indeterminate ratio","Evaluate each rate before cancelling.",
  "The rates are ~6t^5~ and ~3t^2~, both zero.",
  "The ratio gives ~0/0~. A different argument must decide the tangent.",["A vertical tangent","A gradient of zero","An indeterminate ratio","A gradient of one"]);
ask("Recover the derivative","Find ~p,q~ at the origin for ~x=t^3,\\ y=t^6~.",
  e,start(0,0),[0,2],"Express y as the square of x.",
  "For all real x we have ~y=x^2~. Hence ~p=2x~ and ~q=2~.",
  "At zero these give ~0,2~ and the point is a local minimum.","ordered");
ask("A straight path through a stop","For ~x=t^3,\\ y=t^3~, find the gradient at ~t=0~.",
  e,start(0,1),1,"Identify the Cartesian line and its domain.",
  "The equation is ~y=x~ and every real x is reached.",
  "The line has gradient 1, including at the origin.");
ask("A regular point on the same curve","For ~x=t^3,\\ y=t^6~ at ~t=1/2~, find ~dy/dx~.",
  e,start(1,0),"1/4","Cancel only after checking the parameter.",
  "Since ~t\\ne0~, ~p=6t^5/(3t^2)=2t^3~.",
  "At ~1/2~, ~p=2/8=1/4~.");
ask("A shifted stop","For ~x=2+t^3,\\ y=5-4t^3+t^6~, find the tangent gradient at ~t=0~.",
  e,start(-2,1),-4,"Use ~t^3=x-2~.",
  "The curve is ~y=5-4(x-2)+(x-2)^2~.",
  "Thus ~p=-4+2(x-2)=-4~ at ~x=2~.");
ask("One x with two ordinates","For ~x=t^2,\\ y=t^3~, what is the exact Cartesian description?",
  e,start(0,0),"~y^2=x^3,\\ x\\ge0~","Keep both parameter signs.",
  "Squaring y gives ~t^6=x^3~, and the square for x requires ~x\\ge0~.",
  "For positive x both ~t=\\pm\\sqrt{x}~ occur. Keeping just the positive ordinate would lose a branch.",["~y=x^3~","~y^2=x^3,\\ x\\ge0~","~y=x^{3/2},\\ x\\ge0~","~y^2=x,\\ x\\ge0~"]);
ask("A vertical tangent despite two zero rates","What is the tangent to ~x=t^9,\\ y=t^3~ at zero?",
  e,start(0,1),"~x=0~","Express x in terms of y.",
  "Elimination gives ~x=y^3~ for every real y.",
  "At zero ~dx/dy=3y^2=0~, so the tangent is vertical through the origin.",["~x=0~","~y=0~","~y=x~","No tangent"]);

section("Exit check",undefined,7,[28,29,30],
  "Derive the gradient on its valid domain, divide again for the second derivative and inspect any excluded parameter independently.",
  ["A general shortcut at a stationary point","The quotient rule gives ~q=(\\ddot y\\dot x-\\dot y\\ddot x)/\\dot x^3~. If ~\\dot y=0~ and ~\\dot x\\ne0~, this becomes ~q=\\ddot y/\\dot x^2~. For ~x=2t+1,\\ y=(t-3)^2~ at 3 the result is ~2/4=1/2~."]);
ask("Exit · the second division","Find ~q~ at ~t=2~ for ~x=t^2,\\ y=t^4+t~.",
  a,start(2,1),"63/32","Keep the term from differentiating the reciprocal.",
  "Here ~p=2t^2+1/(2t)~, so ~dp/dt=4t-1/(2t^2)~.",
  "At 2 this gives ~63/8~. Divide by 4 to obtain ~63/32~.");
ask("Exit · a stationary ordinate","On ~x=t^2,\\ y=t^3-12t~, find the ordinate at the local maximum.",
  b,start(-2,0),16,"Check both horizontal contacts using the second derivative.",
  "The equation ~3t^2-12=0~ gives ~t=\\pm2~ and ~q=6t/(2t)^2~ there.",
  "The negative value at ~t=-2~ gives a maximum with ~y=-8+24=16~.");
ask("Exit · a positive root","Find the minimum ordinate for ~x=\\ln t,\\ y=2t+8/t~.",
  d,start(2,0),8,"Reject a negative parameter and check the sign.",
  "The gradient ~2t-8/t~ vanishes only at ~t=2~ on the domain.",
  "Here ~q=2t+8/t=8>0~, giving the minimum ordinate 8.");

export const fp2ParametricDerivativesDeck=assemble(advancedLessons.find(l=>l.id==="fp2ParametricDerivatives")!,groups,cards,{model:a,seed:start(1,0)},{
  hook:"If a moving point stops for an instant, has its curve lost its tangent?",
  objective:"Derive two derivatives from parametric rates, classify stationary points and investigate excluded values.",
  success:"I can justify a second division by the horizontal rate and resolve an indeterminate ratio by elimination.",
  codes:"9231 Further Pure Mathematics 2 · 2.3 Differentiation · Parametric derivatives",
  homework:"Find both derivatives of ~x=t^2,\\ y=t^3+2t~ at 2. Classify both stationary points of ~x=5\\cos t,\\ y=3\\sin t~ in one turn. Recover the tangent at zero for ~x=t^3,\\ y=t^6-2t^3~.",
  examples,notes:[
    ["Rates","~p=\\dot y/\\dot x~ when ~\\dot x\\ne0~."],
    ["Repeat","~q=(dp/dt)/\\dot x~."],
    ["Stationary","At a regular horizontal contact ~q=\\ddot y/\\dot x^2~."],
    ["Vertical","When ~\\dot x=0,\\ \\dot y\\ne0~, the tangent is vertical."],
    ["Both zero","Retain the domain and all branches when eliminating the parameter."]
  ]
});
