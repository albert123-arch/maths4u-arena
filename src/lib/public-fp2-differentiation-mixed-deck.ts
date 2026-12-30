import {advancedLessons} from "./public-advanced-lessons";
import type {FP2DifferentiationMixedModel} from "./public-fp2-differentiation-mixed-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2DifferentiationMixedModel>();
const a="fp2DiffReviewEllipse",b="fp2DiffReviewRates",c="fp2DiffReviewDouble",d="fp2DiffReviewInverse",e="fp2DiffReviewProduct";
const start=(...v:number[])=>[...v,0];

section("Case 1 · an inclined ellipse",undefined,10,[1,2,4],
  "Build an exact argument in stages. Start with the curve equation and verify the specified point. Retain the first derivative equation to find the tangent, normal and second derivative. Use ~p=dy/dx~ and ~q=d^2y/dx^2~.",
  ["A second derivative in one variable","On ~x^2+xy+y^2=7~, ~2x+y+(x+2y)p=0~. Differentiate again to get ~2+2p+2p^2+(x+2y)q=0~. Substituting ~p=-(2x+y)/(x+2y)~ and using the curve equation gives ~q=-42/(x+2y)^3~ where ~x+2y\\ne0~."]);
ask("Find both points before choosing a branch","For ~x^2+xy+y^2=7~ at ~x=1~, give the two possible ordinates in increasing order.",
  a,start(2,0),[-3,2],"Form a quadratic in y.",
  "We obtain ~y^2+y-6=0~, or ~(y+3)(y-2)=0~.",
  "Thus ~y=-3,2~. These values correspond to different local branches.","ordered");
ask("Find the tangent gradient","On ~x^2+xy+y^2=7~ at ~P(1,2)~, determine ~dy/dx~.",
  a,start(2,0),"-4/5","Differentiate the mixed term by the product rule.",
  "The relation is ~2x+y+(x+2y)p=0~.",
  "At P we get ~4+5p=0~, hence ~p=-4/5~.");
ask("Use perpendicularity","Find the y-intercept of the normal at ~(1,2)~ on ~x^2+xy+y^2=7~.",
  a,start(2,0),"3/4","Use the negative reciprocal of the tangent gradient.",
  "The tangent gradient is ~-(2+2)/(1+4)=-4/5~, so the normal has gradient ~5/4~.",
  "The normal is ~y-2=5(x-1)/4~. At zero this gives ~y=3/4~.");
ask("Keep the full first derivative","Find ~q~ at ~(1,2)~ on ~x^2+xy+y^2=7~.",
  a,start(2,0),"-42/125","Use the twice differentiated relation and the first derivative at P.",
  "Here ~p=-4/5~ and ~2+2p+2p^2+5q=0~.",
  "Then ~5q=-2+8/5-32/25=-42/25~, giving ~q=-42/125~.");
ask("Use the other branch","On ~x^2+xy+y^2=7~, find the coefficient of ~h^2~ in the local expansion of y at ~x=1+h~ on the branch with ~y(1)=-3~.",
  a,start(2,1),"21/125","The quadratic coefficient is half the second derivative.",
  "At ~(1,-3)~, ~q=-42/(x+2y)^3=42/125~.",
  "Thus the coefficient is ~q/2=21/125~. It has the opposite sign from the upper branch.");

section("Case 2 · a moving point",undefined,10,[6,7,9,10],
  "For ~x=t^2+2t,\\ y=t^2-2t~, begin with the two coordinate rates. Investigate any zero horizontal rate separately. An equation for a tangent must pass through the correct point.",
  ["Two ways to check","From ~x-y=4t~ and ~x+y=2t^2~, elimination gives ~(x-y)^2=8(x+y)~. At ~t=0~ the rates are ~2,-2~. Their ratio is ~-1~. The implicit equation gives ~2(x-y)(1-p)=8(1+p)~, confirming ~p=-1~ at the origin."]);
ask("The exceptional parameter","For ~x=t^2+2t,\\ y=t^2-2t~, find the constant a in the vertical tangent ~x=a~.",
  b,start(-2,0),-1,"Require zero horizontal rate and nonzero vertical rate.",
  "Here ~dx/dt=2(t+1)~ vanishes at ~t=-1~ and ~dy/dt=-4~ there.",
  "The input is ~x=1-2=-1~, so the line is ~x=-1~.");
ask("Find a stationary point","Give the ordered pair ~x,y~ at the stationary point of ~x=t^2+2t,\\ y=t^2-2t~.",
  b,start(2,0),[3,-1],"Set the vertical rate equal to zero.",
  "We obtain ~t=1~ and ~dx/dt=4\\ne0~.",
  "The coordinates are ~1+2=3~ and ~1-2=-1~.","ordered");
ask("Differentiate the ratio","For ~x=t^2+2t,\\ y=t^2-2t~, write ~q=k/(t+1)^3~ when ~t\\ne-1~. Find k.",
  b,start(1,0),1,"Differentiate the gradient and divide by the horizontal rate.",
  "The gradient is ~(t-1)/(t+1)~, so ~dp/dt=2/(t+1)^2~.",
  "Divide by ~2(t+1)~ to get ~q=1/(t+1)^3~, giving ~k=1~.");
ask("Classify by a justified test","Which statement holds at ~t=1~ for ~x=t^2+2t,\\ y=t^2-2t~?",
  b,start(2,0),"Minimum with second derivative positive","Check both derivatives at the parameter.",
  "We have ~p=(t-1)/(t+1)=0~ at 1 and ~q=1/(t+1)^3=1/8~.",
  "A stationary point with positive second derivative is a minimum.",["Maximum with second derivative negative","Minimum with second derivative positive","Vertical tangent","Stationary inflection"]);
ask("Exchange the coordinates","At ~t=-1~ on ~x=t^2-2t,\\ y=t^2+2t~, find ~q~.",
  b,start(-2,1),"1/8","The horizontal rate is now negative at this parameter.",
  "We have ~p=(t+1)/(t-1)~ and ~dp/dt=-2/(t-1)^2~.",
  "Divide by ~2(t-1)~ to obtain ~q=-1/(t-1)^3=1/8~.");

section("Case 3 · a hyperbolic parameter",undefined,11,[11,12,14,15],
  "When ~x=\\sinh t~, every real x occurs exactly once because ~dx/dt=\\cosh t>0~. Decide whether differentiation or elimination is shorter. Preserve the positive branch when eliminating the parameter.",
  ["Direct calculation and elimination","For ~x=\\sinh t,\\ y=\\cosh t~, ~p=\\tanh t~ and ~q=\\operatorname{sech}^2t/\\cosh t=1/\\cosh^3t~. Alternatively ~y=\\sqrt{1+x^2}~ gives ~q=(1+x^2)^{-3/2}~, the same expression."]);
ask("Recover an exact point","For ~x=\\sinh t,\\ y=\\cosh t~ at ~t=\\ln2~, give ~x,y~ in order.",
  c,start(2,0),["3/4","5/4"],"Use the exponential definitions.",
  "Here ~e^t=2~ and ~e^{-t}=1/2~.",
  "Thus ~x=(2-1/2)/2=3/4~ and ~y=(2+1/2)/2=5/4~.","ordered");
ask("Two derivatives at the same input","Find ~p,q~ for ~x=\\sinh t,\\ y=\\cosh t~ at ~t=\\ln2~.",
  c,start(2,0),["3/5","64/125"],"Use ~\\sinh t=3/4,\\ \\cosh t=5/4~ there.",
  "The first derivative is ~\\tanh t=3/5~.",
  "The second is ~\\operatorname{sech}^2t/\\cosh t=(4/5)^3=64/125~.","ordered");
ask("A tangent intercept","For ~x=\\sinh t,\\ y=\\cosh t~ at ~t=-\\ln2~, find the y-intercept of the tangent.",
  c,start(-2,0),"4/5","Use the negative abscissa and the sign of the gradient.",
  "The point is ~(-3/4,5/4)~ with gradient ~\\tanh t=-3/5~.",
  "In ~y=mx+b~, ~b=5/4-9/20=4/5~.");
ask("Eliminate before differentiating","For ~x=\\sinh t,\\ y=\\cosh(2t)~, determine the constant second derivative.",
  c,start(1,1),4,"Express the doubled argument using hyperbolic sine.",
  "We have ~\\cosh(2t)=1+2\\sinh^2t~, so ~y=1+2x^2~.",
  "Then ~p=4x~ and ~q=4~ for every real x.");
ask("Connect to an inverse derivative","For ~x=\\sinh t~, find ~dt/dx~ when ~x=3/4~.",
  c,start(2,1),"4/5","Differentiate ~t=\\sinh^{-1}x~ or invert the horizontal rate.",
  "Since ~\\cosh t>0~, ~dt/dx=1/\\cosh t=1/\\sqrt{1+x^2}~.",
  "At the given input this is ~1/\\sqrt{25/16}=4/5~.");

section("Case 4 · inverse slopes and coefficients",undefined,10,[16,17,19],
  "Two graphs can agree at zero through their second derivative yet have different cubic terms. For inverse functions, a useful route to an expansion is to integrate a simple derivative expansion and use the starting value.",
  ["One sign controls the cube","The derivatives of ~\\tan^{-1}x~ and ~\\tanh^{-1}x~ are ~1/(1+x^2)~ and ~1/(1-x^2)~. Near zero these start ~1-x^2~ and ~1+x^2~ respectively. Since both functions vanish at zero, their cubic polynomials are ~x-x^3/3~ and ~x+x^3/3~."]);
ask("A circular gradient","At ~x=3/5~ find the derivative of ~\\tan^{-1}x~.",
  d,start(3,0),"25/34","Use ~\\tan y=x~ on its principal branch.",
  "The relation ~(1+\\tan^2y)y'=1~ gives ~y'=1/(1+x^2)~.",
  "The result is ~1/(1+9/25)=25/34~.");
ask("A difference of inverses","Let ~f(x)=\\tanh^{-1}x-\\tan^{-1}x~. What is the coefficient of ~x^3~?",
  d,start(3,1),"2/3","Expand the derivative before integrating.",
  "For ~\\lvert x\\rvert<1~, ~f'=2x^2/(1-x^4)~. The leading term is ~2x^2~.",
  "Since ~f(0)=0~, integration starts with ~2x^3/3~.");
ask("Identify the next nonzero power","After the cubic term, what is the next nonzero power in ~\\tanh^{-1}x-\\tan^{-1}x~?",
  d,start(2,1),7,"Write the derivative as a geometric expansion.",
  "The derivative ~2x^2/(1-x^4)~ begins ~2x^2+2x^6~.",
  "Integration raises the powers to 3 and 7. There is no fifth-power term.");
ask("Locate a stationary inflection","For ~f(x)=\\tanh^{-1}x-\\tan^{-1}x~, classify the origin.",
  d,start(-2,1),"Stationary point of inflection","Check the gradient and the curvature signs.",
  "We have ~f'=2x^2/(1-x^4)~, so ~f'(0)=0~. Also ~f''=4x(1+x^4)/(1-x^4)^2~.",
  "The second derivative changes from negative to positive across zero. The origin is a stationary point of inflection.",["Local minimum","Local maximum","Stationary point of inflection","Vertical tangent"]);
ask("A scaled cancellation","Find the coefficient of ~x^3~ in ~\\tanh^{-1}(2x)-2\\tan^{-1}x~.",
  d,start(4,0),"10/3","Use the correct sign and scale for each cubic term.",
  "The linear terms cancel. The cubic terms are ~8x^3/3~ and ~-2x^3/3~ before subtraction.",
  "The coefficient is ~8/3+2/3=10/3~.");

section("Case 5 · product derivatives and a local model",undefined,12,[21,22,24,26],
  "For a product, find derivatives before substitution and compare the result with multiplied series. Explain a missing term by cancellation. A tangent can coincide with a quadratic approximation without being the original curve.",
  ["Two initial derivatives","For ~f=e^x\\cos x~, ~f'=e^x(\\cos x-\\sin x)~ and ~f''=-2e^x\\sin x~. Thus ~f(0)=f'(0)=1~ and ~f''(0)=0~. The polynomial through power two is just the tangent ~1+x~."]);
ask("Find the first omitted correction","For ~f=e^x\\cos x~, find ~f'''(0)~.",
  e,start(0,0),-2,"Differentiate the simplified second derivative.",
  "From ~f''=-2e^x\\sin x~ we get ~f'''=-2e^x(\\sin x+\\cos x)~.",
  "Substitution gives ~f'''(0)=-2~.");
ask("Check the error sign","For small positive x, is the tangent ~1+x~ above or below ~e^x\\cos x~ near zero?",
  e,start(1,0),"Above","Use the first nonzero term after the tangent.",
  "Since the second derivative vanishes and the third is ~-2~ at zero, the first correction is ~-x^3/3~.",
  "It is negative for small positive x, so the tangent lies above the graph.",["Below","Above","Coincident on an interval","The sign alternates arbitrarily near zero"]);
ask("Use a derivative equation","Find k so that ~f=e^x\\cos x~ satisfies ~f''-2f'+kf=0~ for all x.",
  e,start(2,0),2,"Group the sine terms and cosine terms separately.",
  "Substitution gives ~-2e^x\\sin x-2e^x(\\cos x-\\sin x)+ke^x\\cos x~.",
  "The sine terms cancel. The remaining expression is ~(k-2)e^x\\cos x~, requiring ~k=2~.");
ask("Exploit the relation","Given ~f''-2f'+2f=0~, ~f''(0)=0~ and ~f'''(0)=-2~, find the fourth-power coefficient.",
  e,start(-1,0),"-1/6","Differentiate the equation twice.",
  "The fourth derivative is ~2f'''-2f''~, giving ~-4~ at zero.",
  "Divide by ~24~ to obtain ~-1/6~.");
ask("Compare the hyperbolic product","For ~g=e^x\\cosh x~, find ~g''(0)~.",
  e,start(0,1),2,"Reduce the product to a single exponential and a constant.",
  "The identity ~g=(e^{2x}+1)/2~ gives ~g'=e^{2x}~.",
  "Then ~g''=2e^{2x}~, giving 2 at zero.");
ask("A missing common term","What is the first nonzero coefficient in ~e^x(\\cosh x-\\cos x)~?",
  e,start(-2,1),1,"Find the first power surviving the subtraction.",
  "The difference ~\\cosh x-\\cos x~ starts with ~x^2~ because the constants cancel.",
  "The constant of ~e^x~ is 1. The product therefore starts with ~x^2~ and the coefficient is 1.");
ask("Estimate the difference","Use the cubic Maclaurin polynomial of ~e^x(\\cosh x-\\cos x)~ at ~x=1/5~. Give its exact value.",
  e,start(3,1),"6/125","Both cosine functions are even.",
  "The difference begins with ~x^2~ and has no cube. Multiplication by ~1+x+\\cdots~ gives ~x^2+x^3~ through power three.",
  "At ~1/5~ this gives ~1/25+1/125=6/125~.");

section("Exit check",undefined,7,[28,29,30],
  "For each problem, choose the shortest valid route. Check the original domain, any nonzero denominator, the order of differentiation and the factorial divisor.",
  ["An exponential inside an inverse","If ~y=\\sinh^{-1}(e^x)~, then ~y'=e^x/\\sqrt{1+e^{2x}}~ and ~y''=e^x/(1+e^{2x})^{3/2}~. At ~x=\\ln(3/4)~ these give ~3/5~ and ~48/125~."]);
ask("Exit · a stationary point","At ~(1,-2)~ on ~x^2+xy+y^2=3~, find ~q~.",
  a,start(2,1),"2/3","Check the first derivative using the specified point.",
  "Here ~2x+y=0~ and ~x+2y=-3~ so ~p=0~.",
  "In ~2+2p+2p^2+(x+2y)q=0~ we obtain ~2-3q=0~, giving ~q=2/3~.");
ask("Exit · a reparametrisation","For ~x=e^t,\\ y=\\cosh t~, find ~q~ at ~t=\\ln2~.",
  b,start(1,0),"1/8","Eliminate the parameter on the positive domain.",
  "Here ~y=(x+1/x)/2~, so ~p=(1-1/x^2)/2~ and ~q=1/x^3~.",
  "At the given parameter ~x=2~, hence ~q=1/8~.");
ask("Exit · a coefficient from a derivative","The function f satisfies ~f'=3/(1-4x^2)~ near zero. Find its fifth-power coefficient.",
  d,start(1,1),"48/5","Expand the derivative through power four.",
  "For ~\\lvert x\\rvert<1/2~, the derivative begins ~3+12x^2+48x^4~.",
  "Integrating gives the fifth-power term ~48x^5/5~, so the coefficient is ~48/5~.");

export const fp2DifferentiationMixedDeck=assemble(advancedLessons.find(l=>l.id==="fp2DifferentiationMixed")!,groups,cards,{model:a,seed:start(2,0)},{
  hook:"How can two functions share a tangent and second derivative at a point yet bend in opposite directions nearby?",
  objective:"Connect differentiated relations, parameter changes, inverse domains and exact local expansions in linked problems.",
  success:"I can choose and justify a method and verify later parts against earlier results.",
  codes:"9231 Further Pure Mathematics 2 · 2.3 Differentiation · Mixed problems",
  homework:"Find the normal at ~(-1,3)~ on ~x^2+xy+y^2=7~. Classify the stationary point of ~x=\\sinh t,\\ y=\\cosh(2t)~. Obtain the first two nonzero terms of ~\\tanh^{-1}x-\\tan^{-1}x~.",
  examples,notes:[
    ["Implicit","Keep the full first relation until the second derivative is secured."],
    ["Parametric","Divide the rate of change of the gradient by the horizontal rate."],
    ["Inverse","Respect the real branch and the interval of the original function."],
    ["Maclaurin","Factorials convert derivative values to coefficients."],
    ["Verify","Use elimination or substitution for an independent check."]
  ]
});
