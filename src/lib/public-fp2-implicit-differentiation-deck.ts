import {advancedLessons} from "./public-advanced-lessons";
import type {FP2ImplicitProductsModel} from "./public-fp2-implicit-differentiation-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2ImplicitProductsModel>();
const a="fp2ImplicitSquare",b="fp2ImplicitProduct",c="fp2ImplicitTilt",d="fp2ImplicitExp",e="fp2ImplicitNormal";
const start=(...v:number[])=>[...v,0];

section("Differentiate both coordinates",undefined,10,[1,2,4],
  "An equation can describe y locally without giving a single formula for the entire curve. Treat y as a function of x and write ~y'=\\frac{dy}{dx}~. Use the chain rule on every power of y.",
  ["Why the factor matters","For ~x^2+4y^2=52~, differentiation gives ~2x+8yy'=0~. Hence ~y'=-x/(4y)~ when ~y\\ne0~. At ~(4,3)~ this gives ~-1/3~. The lower point ~(4,-3)~ has the opposite gradient."]);
ask("Differentiate the ordinate","If y depends on x, what is ~\\frac{d}{dx}(y^2)~?",
  a,start(1,0),"~2yy'~","Identify the inner function.",
  "The derivative with respect to y of its square is ~2y~.",
  "Multiplying by the derivative of y with respect to x gives ~2yy'~.",["~2y~","~2yy'~","~2y'~","~(y')^2~"]);
ask("At the top of a circle","Find the gradient of ~x^2+y^2=16~ at ~(0,4)~.",
  a,start(2,0),0,"Differentiate before substituting.",
  "We get ~2x+2yy'=0~, so ~y'=-x/y~ for ~y\\ne0~.",
  "At the top the gradient is ~-0/4=0~.");
ask("Use the vertical coefficient","Find the gradient of ~x^2+4y^2=16~ at ~(-2\\sqrt2,\\sqrt2)~.",
  a,start(3,1),"1/2","Differentiate the entire term ~4y^2~.",
  "From ~2x+8yy'=0~ we get ~y'=-x/(4y)~.",
  "The value is ~2\\sqrt2/(4\\sqrt2)=1/2~.");
ask("A vertical exception","Which line is tangent to ~x^2+y^2=16~ at ~(-4,0)~?",
  a,start(4,0),"~x=-4~","Avoid dividing by y at this point.",
  "The radius through the point is horizontal. A circle has a tangent perpendicular to its radius.",
  "The tangent is vertical through ~(-4,0)~, giving ~x=-4~.",["~y=0~","~y=-4~","~x=-4~","~x=4~"]);
ask("Opposite signs on two branches","The ellipse ~x^2+9y^2=25~ has two points with ~x=4~. Give the gradients at the upper and lower points in that order.",
  a,start(6,1),["-4/9","4/9"],"Determine both ordinates before substituting.",
  "The equation gives ~9y^2=9~, hence ~y=\\pm1~. Differentiate to get ~y'=-x/(9y)~.",
  "At ~y=1~ the slope is ~-4/9~ and at ~y=-1~ it is ~4/9~.","ordered");

section("Keep every product term",undefined,10,[6,7,9,10],
  "In ~xy~, both x and y vary. The derivative is ~y+xy'~. For more factors, differentiate one at a time and retain the others.",
  ["The product of three factors","Along a branch of ~xye^y=2e~, the product rule gives ~ye^y+xy'e^y+xye^yy'=0~. Cancel the positive exponential to obtain ~y+x(1+y)y'=0~. At ~(2,1)~ the gradient is ~-1/4~."]);
ask("A constant product","Find the gradient of ~xy=4~ at ~(1,4)~.",
  b,start(1,0),-4,"The derivative of the constant is zero.",
  "We have ~y+xy'=0~.",
  "Substitute to obtain ~4+y'=0~, yielding ~y'=-4~.");
ask("A point on the other branch","For ~xy=4~, find the gradient at ~(-2,-2)~.",
  b,start(2,1),-1,"Check both signs in the quotient.",
  "The derivative satisfies ~y'=-y/x~.",
  "Here ~-(-2)/(-2)=-1~, so the branch falls as x increases.");
ask("A square on the first factor","For ~x^2y=18~ calculate ~dy/dx~ at ~(3,2)~.",
  b,start(3,0),"-4/3","Differentiate both factors before collecting terms.",
  "The equation gives ~2xy+x^2y'=0~.",
  "At ~(3,2)~, ~12+9y'=0~, so ~y'=-4/3~.");
ask("A square on the second factor","The point ~(4,1)~ lies on ~xy^2=4~. Find the gradient there.",
  b,start(4,0),"-1/8","Apply the chain rule inside the product rule.",
  "We obtain ~y^2+2xyy'=0~.",
  "At the point this is ~1+8y'=0~, giving ~y'=-1/8~.");
ask("A changing right side","Find the gradient of ~xy=x^2+2~ at ~(2,3)~.",
  b,start(2,0),"1/2","Differentiate the right side as well.",
  "From ~y+xy'=2x~ we have ~3+2y'=4~ at the point.",
  "Therefore ~2y'=1~, so the gradient is ~1/2~.");

section("Collect the derivative terms",undefined,11,[11,12,14,15],
  "Write all terms in ~y'~ together and factor before dividing. Confirm the point satisfies the relation. Test a zero coefficient in the undivided equation.",
  ["A tilted ellipse","For ~x^2+xy+y^2=12~ we get ~2x+y+xy'+2yy'=0~. Hence ~(x+2y)y'=-(2x+y)~. At ~(2,2)~ this gives ~6y'=-6~ and gradient ~-1~."]);
ask("Read the coefficient","After differentiating ~x^2+xy+y^2=12~, find the coefficient of ~y'~ at ~(2,2)~ without dividing the equation by a constant.",
  c,start(2,0),6,"Only two terms contain the derivative.",
  "The product gives ~xy'~ and the square gives ~2yy'~.",
  "The total coefficient is ~x+2y=2+4=6~.");
ask("Switch arcs","Find the gradient of ~x^2+xy+y^2=12~ at ~(2,-4)~.",
  c,start(2,1),0,"Test the numerator and denominator separately.",
  "The derivative satisfies ~(x+2y)y'=-(2x+y)~.",
  "At the given point ~-6y'=0~, so the tangent is horizontal.");
ask("Locate a vertical line","The tangent to ~x^2+xy+y^2=12~ at ~(4,-2)~ is vertical. Give its x-coordinate.",
  c,start(0,0),4,"Check that the coefficient of the derivative vanishes.",
  "The coefficient is ~x+2y=0~ but ~2x+y=6~. Equivalently, differentiating with respect to y gives ~6\\,dx/dy=0~ there.",
  "Thus the tangent is vertical at the given point and has equation ~x=4~.");
ask("A modified product","Find the gradient of ~2x^2-xy+3y^2=12~ at ~(1,2)~.",
  c,start(4,0),"-2/11","Distribute the minus sign through the product derivative.",
  "We get ~4x-y-xy'+6yy'=0~, giving ~(6y-x)y'=y-4x~.",
  "Substitute to obtain ~11y'=-2~, so ~y'=-2/11~.");
ask("A horizontal condition","At a point of ~x^2+xy+y^2=21~ with horizontal tangent and ~x>0~, find ~y/x~.",
  c,start(5,1),-2,"Set the derivative to zero before solving for the coordinates.",
  "The equation is ~2x+y+(x+2y)y'=0~. A horizontal tangent requires ~y=-2x~.",
  "Then ~3x^2=21~ allows ~x=\\sqrt7~ and ~x+2y=-3x\\ne0~. Thus ~y/x=-2~.");

section("Apply the chain rule inside functions",undefined,10,[16,17,19],
  "When the argument depends on y, differentiate the outside function and multiply by the full derivative of the argument. Trigonometric arguments are in radians.",
  ["A logarithm of a product","Along ~\\ln(xy)=x-1~ with ~xy>0~, we obtain ~(y+xy')/(xy)=1~. Hence ~xy'=xy-y~. At ~(1,1)~ the gradient is 0."]);
ask("Exponential at the origin","For ~e^y+y=x+1~ find the gradient at the origin.",
  d,start(0,0),"1/2","Both terms on the left contribute to the derivative.",
  "Differentiation gives ~(e^y+1)y'=1~.",
  "At the origin ~2y'=1~, so ~y'=1/2~.");
ask("Change one sign","For ~e^y-y=x+1~ what is the tangent line at the origin?",
  d,start(0,1),"~x=0~","Consider x as a function of y.",
  "We have ~x=e^y-y-1~, giving ~dx/dy=e^y-1=0~ at the origin.",
  "The tangent direction is vertical, so the equation is ~x=0~.",["~y=0~","~x=0~","~y=x~","~y=-x~"]);
ask("A nested exponential","For ~e^{xy}+y=1~ find ~dy/dx~ at ~(2,0)~.",
  d,start(1,0),0,"Differentiate the product in the exponent.",
  "The equation becomes ~e^{xy}(y+xy')+y'=0~.",
  "At the point ~2y'+y'=0~, so the slope is zero.");
ask("Differentiate a sine of a difference","The curve ~\\sin(x-y)=2y~ passes through O. Find its gradient there.",
  d,start(-1,0),"1/3","The derivative of ~x-y~ is ~1-y'~.",
  "Differentiating gives ~\\cos(x-y)(1-y')=2y'~.",
  "At O, ~1-y'=2y'~, yielding ~y'=1/3~.");
ask("Three changing factors","At ~(1,1)~ on ~xye^y=e~, calculate ~dy/dx~.",
  d,start(2,0),"-1/2","Include the derivative of the exponential factor.",
  "Differentiate and divide by ~e^y~ to get ~y+xy'+xyy'=0~.",
  "The point gives ~1+2y'=0~ and hence ~y'=-1/2~.");

section("From a gradient to a line",undefined,12,[21,22,24,26],
  "Once the gradient is known, use the point to locate the tangent. A direction perpendicular to ~(a,b)~ is ~(-b,a)~. This also handles horizontal and vertical lines.",
  ["A tangent and its normal","For ~y^2=4x~ at ~(4,4)~, ~2yy'=4~ gives slope ~1/2~. The tangent is ~y-4=(x-4)/2~. Its normal has slope ~-2~ and equation ~y-4=-2(x-4)~."]);
ask("Read a tangent","Find the gradient of ~y^2=4x~ at ~(1,2)~.",
  e,start(1,0),1,"Apply the chain rule to the square.",
  "Differentiation gives ~2yy'=4~.",
  "At ~y=2~, ~4y'=4~, so the gradient is 1.");
ask("Locate the intercept","At ~(4,-4)~ on ~y^2=4x~, find the y-intercept of the tangent.",
  e,start(-2,0),-2,"Find the signed gradient first.",
  "The gradient is ~2/y=-1/2~. The tangent is ~y+4=-(x-4)/2~.",
  "At ~x=0~ we get ~y=-2~.");
ask("A perpendicular gradient","At ~(4,4)~ on ~y^2=4x~, what is the gradient of the normal?",
  e,start(2,1),-2,"The tangent has finite non-zero gradient.",
  "Differentiation gives tangent slope ~2/4=1/2~.",
  "Its negative reciprocal is ~-2~.");
ask("A normal meets the axis","Find the x-intercept of the normal at ~(1,-2)~ on ~y^2=4x~.",
  e,start(-1,1),3,"The tangent is descending here.",
  "The tangent slope is ~2/(-2)=-1~, so the normal is ~y+2=x-1~.",
  "Setting ~y=0~ gives ~x=3~.");
ask("The vertex exception","Which is the normal to ~y^2=4x~ at O?",
  e,start(0,1),"~y=0~","Use the direction of the tangent rather than dividing by zero.",
  "Writing ~x=y^2/4~ gives ~dx/dy=0~ at O. The tangent is vertical.",
  "Its perpendicular through O is the horizontal line ~y=0~.",["~y=0~","~x=0~","~y=2x~","~y=-2x~"]);
ask("Recover a point from the gradient","At which point of ~y^2=4x~ is the tangent parallel to ~x-2y=5~? Give x then y.",
  e,start(2,0),[4,4],"Equate the two gradients.",
  "The given line has slope ~1/2~, so ~2/y=1/2~ gives ~y=4~.",
  "Using ~y^2=4x~ gives ~x=4~, hence ~(4,4)~.","ordered");
ask("Select a tangent from a family","For ~y^2=4x~, at which value of t does the tangent at ~(t^2,2t)~ have gradient ~-3~?",
  e,start(-1,0),"-1/3","The parameter is non-zero since a finite gradient is requested.",
  "Use ~y'=2/y=1/t~.",
  "Set ~1/t=-3~ to obtain ~t=-1/3~.");

section("Exit check",undefined,7,[28,29,30],
  "Differentiate before substituting, factor the derivative terms and interpret zero coefficients using the original equation or the reverse derivative.",
  ["A second product check","At ~(1,2)~ on ~x^2y+xy^2=6~, differentiation gives ~2xy+x^2y'+y^2+2xyy'=0~. This becomes ~8+5y'=0~, so the slope is ~-8/5~."]);
ask("Exit · a shifted product","Find the gradient of ~(x+1)y=9~ at ~(2,3)~.",
  b,start(1,0),-1,"Differentiate the two factors separately.",
  "We obtain ~y+(x+1)y'=0~.",
  "Substituting gives ~3+3y'=0~, hence ~y'=-1~.");
ask("Exit · a mixed square","For ~x^2+2xy+3y^2=6~ find the gradient at ~(1,1)~.",
  c,start(4,1),"-1/2","Collect all parts of the product term.",
  "The equation gives ~2x+2y+(2x+6y)y'=0~.",
  "At the point ~4+8y'=0~, giving ~-1/2~.");
ask("Exit · a logarithmic input","For ~\\ln y+xy=2~ find the gradient at ~(2,1)~.",
  d,start(-2,0),"-1/3","The logarithm contributes ~y'/y~.",
  "Differentiation gives ~y'/y+y+xy'=0~.",
  "The values lead to ~3y'+1=0~, hence ~-1/3~.");

export const fp2ImplicitProductsDeck=assemble(advancedLessons.find(l=>l.id==="fp2ImplicitProducts")!,groups,cards,{model:a,seed:start(1,0)},{
  hook:"Can two points with the same x-coordinate on one curve have different tangent gradients?",
  objective:"Apply the chain and product rules to implicit relations and use the result to find tangent and normal lines.",
  success:"I can collect all derivative terms and distinguish a zero gradient from a vertical tangent.",
  codes:"9231 Further Pure Mathematics 2 · 2.3 Differentiation · Implicit differentiation",
  homework:"For ~x^2+3xy+2y^2=12~ find the gradient at ~(2,1)~. Find both tangent and normal at ~(1,1)~ on ~\\ln y+xy=1~. Locate the two vertical tangents to ~4x^2+y^2=36~.",
  examples,notes:[
    ["Chain rule","Each derivative of a function of y includes a factor of ~dy/dx~."],
    ["Product rule","~\\frac{d}{dx}(xy)=y+xy'~."],
    ["Collect","Factor the derivative before substituting and dividing."],
    ["Vertical tangent","Where appropriate check whether ~dx/dy=0~ using a valid local parameter."],
    ["Normal","A right-angle rotation of a tangent direction also works at a vertical tangent."]
  ]
});
