import {advancedLessons} from "./public-advanced-lessons";
import type {P3ImplicitModel} from "./public-p3-implicit-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3ImplicitModel>();
const circle="p3ImplicitCircle",product="p3ImplicitProduct",mixed="p3ImplicitMixed",exponential="p3ImplicitExp",axes="p3ImplicitAxes";
const start=(...v:number[])=>[...v,0];


section("Differentiate both coordinates",undefined,10,[1,2,4],
  "An implicit equation relates x and y without isolating y. On a differentiable branch write ~y'=dy/dx~. The chain rule gives ~d(y^2)/dx=2yy'~. Check that a proposed point satisfies the original equation before finding its tangent.",
  ["Use a circle without choosing a branch","For ~x^2+y^2=25~, differentiation gives ~2x+2yy'=0~. Thus ~y'=-x/y~ when ~y\\ne0~. At ~(3,4)~ the gradient is ~-3/4~. At ~(3,-4)~ it is ~3/4~. The same horizontal input can have two different slopes."]);
ask("The missing chain factor","At ~y=-3~, the derivative of ~y^2~ with respect to x is ~ky'~. Find k.",
  circle,start(18,1,0),-6,"Treat y as a function of x.",
  "Apply the chain rule to get ~2y\\,dy/dx~.",
  "Substitute ~y=-3~ into the coefficient to get ~2(-3)=-6~.");
ask("A lower arc","Find the gradient of ~x^2+y^2=13~ at ~(2,-3)~.",
  circle,start(20,2,0),"2/3","Verify the point and differentiate the whole equation.",
  "The squares add to 13. Differentiating gives ~2x+2yy'=0~.",
  "At the point ~4-6y'=0~, so ~y'=2/3~.");
ask("Compare two branches","At ~x=-3~ on ~x^2+y^2=25~, give the gradient on the upper branch and then the lower branch.",
  circle,start(9,2,0),["3/4","-3/4"],"Solve for both ordinates at the given input.",
  "The ordinates are ~4,-4~. Differentiating gives ~2x+2yy'=0~, so ~y'=-x/y~.",
  "At ~x=-3~ the gradients are ~3/4~ and ~-3/4~ respectively.","ordered");
ask("A stretched circle","For ~4x^2+y^2=25~, find the gradient at ~(2,3)~.",
  circle,start(4,1,0),"-8/3","Keep the coefficient of the first square.",
  "The point satisfies ~16+9=25~. Differentiation gives ~8x+2yy'=0~.",
  "Substitute to get ~16+6y'=0~, so the gradient is ~-8/3~.");
ask("Test the contact point","Which of the listed points lies on ~2x^2+3y^2=30~ and has a positive finite tangent slope?",
  circle,start(8,1,0),"(3, −2)","Check the equation first, then compare signs.",
  "The points ~(3,2)~ and ~(3,-2)~ both satisfy the equation. The other two give 35 and 20.",
  "Differentiation gives ~4x+6yy'=0~. Thus ~y'=-2x/(3y)~ is positive at ~(3,-2)~.",
  ["(3, 2)","(3, −2)","(2, 3)","(2, −2)"]);

section("Differentiate a product containing y",undefined,11,[6,7,9,10],
  "The derivative of ~xy~ is ~y+xy'~. For ~x^2y~ it is ~2xy+x^2y'~. Differentiate each factor in turn and include every inner derivative of y. Move all terms with ~y'~ together before dividing.",
  ["Use a changing product","At ~(2,3)~ on ~x^2y=12~, differentiate to obtain ~2xy+x^2y'=0~. Substitute to get ~12+4y'=0~, hence ~y'=-3~. Checking with ~y=12/x^2~ gives the same result."]);
ask("Keep the first product term","For ~xy=2~, find the gradient at ~(1,2)~.",
  product,start(1,0,0),-2,"Differentiate the product before substituting.",
  "The equation gives ~y+xy'=0~.",
  "At the valid point ~2+y'=0~, giving ~y'=-2~.");
ask("A negative product","Find the slope of ~xy=-6~ at ~(-3,2)~.",
  product,start(-3,1,0),"2/3","Retain the negative x-coordinate.",
  "Since the product is constant, ~y+xy'=0~ and ~y'=-y/x~.",
  "The point satisfies ~(-3)(2)=-6~. Its slope is ~-2/(-3)=2/3~.");
ask("Differentiate a weighted product","On ~x^2y=18~, find the gradient at ~(3,2)~.",
  product,start(5,0,0),"-4/3","The squared x contributes a factor of 2x.",
  "The derivative relation is ~2xy+x^2y'=0~.",
  "As ~3^2(2)=18~, substitute the point to get ~12+9y'=0~, giving ~y'=-4/3~.");
ask("Square the dependent variable","For ~xy^2=12~, find the gradient at ~(3,-2)~.",
  product,start(3,1,0),"1/3","The change in the second factor is twice y times the gradient.",
  "The point satisfies the equation. The derivative relation is ~y^2+2xyy'=0~.",
  "At the point ~4-12y'=0~, giving ~y'=1/3~.");
ask("A product and a linear term","For ~xy+2y=15~, find ~dy/dx~ at ~(1,5)~.",
  product,start(1,0,1),"-5/3","Collect both terms containing the derivative.",
  "Differentiate to obtain ~y+xy'+2y'=0~. Thus ~(x+2)y'=-y~.",
  "At ~(1,5)~ the original left side is 15 and ~3y'=-5~, so the slope is ~-5/3~.");

section("Collect every slope term",undefined,10,[11,12,13,15],
  "After differentiating, write the relation as ~A+By'=0~. The terms in A contain no derivative, and B is the full coefficient of the derivative. Where ~B\\ne0~, the gradient is ~-A/B~.",
  ["A mixed quadratic","For ~x^2+xy+y^2=7~, obtain ~2x+y+xy'+2yy'=0~. Collect to get ~y'=-(2x+y)/(x+2y)~ when the denominator is non-zero. At ~(1,2)~, ~1+2+4=7~ and the slope is ~-4/5~."]);
ask("Recover a coefficient","When ~x^2+xy+y^2=7~ is differentiated and written as ~2x+y+By'=0~, find B at ~(2,1)~.",
  mixed,start(3,0,0),4,"Collect the product contribution and the square contribution.",
  "The terms containing the derivative are ~xy'~ and ~2yy'~. Hence ~B=x+2y~.",
  "At the point ~4+2+1=7~, and ~B=2+2(1)=4~.");
ask("Two different signs","Find the gradient of ~x^2+xy+y^2=7~ at ~(2,-3)~.",
  mixed,start(20,0,0),"1/4","Check the constant terms and slope coefficient separately.",
  "The point gives ~4-6+9=7~. Differentiating yields ~(2x+y)+(x+2y)y'=0~.",
  "Here ~2x+y=1~ and ~x+2y=-4~, so ~1-4y'=0~ gives ~y'=1/4~.");
ask("Subtract the whole product","Calculate ~dy/dx~ at ~(3,1)~ on ~x^2-xy+y^2=7~.",
  mixed,start(1,1,0),5,"Distribute the minus sign to both product terms.",
  "The point gives ~9-3+1=7~. Differentiation gives ~2x-y-xy'+2yy'=0~.",
  "At the point the equation is ~5-y'=0~, so the slope is 5.");
ask("Compare two slopes","For ~x^2+xy+y^2=7~, give the gradients at ~(1,2)~ and ~(2,1)~ in that order.",
  mixed,start(4,0,1),["-4/5","-5/4"],"Both points lie on the curve. Differentiate once for the pair.",
  "From ~2x+y+xy'+2yy'=0~, obtain ~y'=-(2x+y)/(x+2y)~.",
  "At the first point this is ~-4/5~ and at the reflected point it is ~-5/4~. The product of the slopes is one.","ordered");
ask("A cubic contribution","Find ~y'~ at ~(1,2)~ on ~x^3+xy+y^3=11~.",
  mixed,start(5,0,0),"-5/13","The derivative of the cube of y includes the slope.",
  "Check ~1+2+8=11~. Differentiation gives ~3x^2+y+xy'+3y^2y'=0~.",
  "At the point ~5+13y'=0~, hence ~y'=-5/13~.");

section("Include functions of y",undefined,10,[16,17,20],
  "For a composite in y, the derivative with respect to x includes ~y'~. In particular ~d(e^y)/dx=e^yy'~, ~d(\\ln y)/dx=y'/y~ for positive y, and ~d(\\sin y)/dx=(\\cos y)y'~ in radians.",
  ["Two changing arguments","For ~e^y+x^2=5~ at ~(2,0)~, the equation holds since ~1+4=5~. Differentiating gives ~e^yy'+2x=0~. At this point the derivative is ~-4~. Checking with ~y=\\ln(5-x^2)~ requires ~x^2<5~, which includes the input 2."]);
ask("An exponential branch","Find the gradient at ~(1,0)~ on ~x+e^y=2~.",
  exponential,start(0,0,0),-1,"The original exponential has value one.",
  "At the point ~1+e^0=2~. Differentiate to get ~1+e^yy'=0~.",
  "Substitute ~y=0~ to obtain ~1+y'=0~, so ~y'=-1~.");
ask("A logarithmic ordinate","Find the gradient at ~(1,\\ln 3)~ on ~x+e^y=4~.",
  exponential,start(4,0,0),"-1/3","Evaluate the exponential before solving for the derivative.",
  "Since ~e^{\\ln3}=3~, the point lies on the curve. Differentiating gives ~1+e^yy'=0~.",
  "Thus ~1+3y'=0~ and ~y'=-1/3~.");
ask("A logarithm of y","At ~(0,2)~ on ~3x+\\ln y=\\ln2~, calculate the gradient.",
  exponential,start(3,1,0),-6,"The derivative of the logarithm is a quotient containing the slope.",
  "The input gives a positive y and satisfies the equation. Differentiate to obtain ~3+y'/y=0~.",
  "At ~y=2~, solve ~3+y'/2=0~ to get ~y'=-6~.");
ask("A sine of y","Find the gradient at ~(0,\\pi)~ on ~2x+\\sin y=0~.",
  exponential,start(2,0,0),2,"Use radians and the cosine of the ordinate.",
  "At the point ~2(0)+\\sin\\pi=0~. The derivative equation is ~2+(\\cos y)y'=0~.",
  "Since ~\\cos\\pi=-1~, we get ~2-y'=0~ and the gradient is 2.");
ask("Product and chain together","Find ~dy/dx~ at ~(2,0)~ on ~xe^y+y=2~.",
  exponential,start(0,0,1),"-1/3","Differentiate both the product and the separate y.",
  "The point satisfies ~2e^0+0=2~. The derivative equation is ~e^y+xe^yy'+y'=0~.",
  "Collect at the point to obtain ~1+3y'=0~, giving ~y'=-1/3~.");

section("Classify a tangent",undefined,12,[21,22,24,26],
  "For ~A+By'=0~, a horizontal tangent occurs when ~A=0,B\\ne0~. At a regular point with ~B=0,A\\ne0~, use x as a function of y to see the vertical tangent. If both vanish, this first derivative test is inconclusive. For a finite non-zero tangent slope m the normal slope is ~-1/m~.",
  ["Two directions at the vertex","On ~y^2=2x~ the origin gives ~2yy'=2~, with zero coefficient of the slope. Use ~x=y^2/2~, so ~dx/dy=y=0~ there. The tangent is the vertical line ~x=0~ and the normal is the horizontal line ~y=0~."]);
ask("A sideways parabola","Which tangent does ~y^2=2x~ have at the origin?",
  axes,start(0,1,1),"x = 0","Try using the ordinate as the independent variable.",
  "At the origin ~2yy'=2~ cannot give a finite slope. Instead ~dx/dy=y~ vanishes there.",
  "The tangent is vertical through the origin, with equation ~x=0~.",
  ["y = 0","x = 0","y = x","y = −x"]);
ask("A usual parabola","For ~x^2=2y~, find the gradient at the vertex.",
  axes,start(0,0,0),0,"The derivative coefficient on the y side is constant.",
  "Differentiate to get ~2x=2y'~, hence ~y'=x~.",
  "The vertex is the origin, so its tangent is horizontal and has gradient zero.");
ask("Horizontal tangents on a circle","For ~x^2+y^2=16~, give both y-coordinates at which the tangent is horizontal.",
  circle,start(6,2,1),[-4,4],"Set the numerator of the gradient to zero and check the denominator.",
  "Since ~2x+2yy'=0~, a horizontal tangent needs ~x=0~ and ~y\\ne0~.",
  "Substituting in the circle gives ~y^2=16~. Both ~-4~ and 4 are valid.");
ask("Vertical tangents on a tilted curve","Find both x-coordinates of vertical tangents to ~x^2+xy+y^2=12~.",
  mixed,start(0,0,1),[-4,4],"Set the coefficient of the slope to zero.",
  "In ~(2x+y)+(x+2y)y'=0~, set ~x+2y=0~. Substituting ~x=-2y~ gives ~3y^2=12~.",
  "Then ~y=\\pm2~ and ~x=\\mp4~. At both points ~2x+y=-3y\\ne0~, confirming vertical tangents.");
ask("Direction of a normal","Find the normal gradient at ~(3,4)~ on ~x^2+y^2=25~.",
  circle,start(4,2,1),"4/3","Use the negative reciprocal of the tangent gradient.",
  "Implicit differentiation gives ~2x+2yy'=0~, so the tangent slope at the point is ~-3/4~.",
  "The normal gradient is ~-1/(-3/4)=4/3~. It agrees with the slope of the radius.");
ask("When both coefficients vanish","For ~x^2-y^2=0~ at the origin, what does the curve actually look like near the point?",
  axes,start(0,0,1),"Two intersecting lines","The derivative equation gives zero on both sides. Factorise the original equation.",
  "The relation ~2x-2yy'=0~ gives no slope information at the origin.",
  "Factoring ~(x-y)(x+y)=0~ gives the two lines ~y=x~ and ~y=-x~. They have different directions at their intersection.",
  ["One horizontal line","One vertical line","Two intersecting lines","An isolated point"]);
ask("A normal intercept","At ~(2,1)~ on ~xy=2~, the normal has equation ~y=mx+c~. Give m then c.",
  product,start(3,0,1),[2,-3],"Find the tangent slope and then use the contact point.",
  "The tangent relation ~y+xy'=0~ gives ~y'=-1/2~. The normal has slope 2.",
  "Substitution into ~1=2(2)+c~ gives ~c=-3~.","ordered");

section("Check the contact and the direction",undefined,7,[28,29,30],
  "Verify the point first. Differentiate every term with respect to the same variable. Check whether the slope coefficient can be divided out before writing the tangent or normal.",
  ["Check with the radius","On ~x^2+y^2=10~ at ~(1,3)~, the tangent gradient is ~-1/3~ and the normal gradient is 3. Their product is ~-1~ and the normal passes through the centre, confirming both directions."]);
ask("Exit · a shifted circle","Find the gradient of ~(x-1)^2+(y+2)^2=25~ at ~(4,2)~.",
  circle,start(4,2,0),"-3/4","Keep the two coordinate shifts.",
  "The point gives ~3^2+4^2=25~. Differentiate to obtain ~2(x-1)+2(y+2)y'=0~.",
  "This gives ~6+8y'=0~, hence ~y'=-3/4~.");
ask("Exit · a mixed term","Find the normal gradient at ~(1,2)~ on ~x^2+xy+y^2=7~.",
  mixed,start(5,0,1),"5/4","Collect the slope terms and then change to the normal direction.",
  "The point satisfies the equation. The relation ~(2x+y)+(x+2y)y'=0~ gives ~y'=-4/5~.",
  "The normal gradient is ~-1/(-4/5)=5/4~.");
ask("Exit · an inner rate","Find the gradient at ~(1,0)~ on ~x^2+e^{2y}=2~.",
  exponential,start(0,0,0),-1,"The input to the exponential is twice the dependent variable.",
  "Substitution gives ~1+1=2~. Differentiate to get ~2x+2e^{2y}y'=0~.",
  "At the point ~2+2y'=0~, so the gradient is ~-1~.");

export const p3ImplicitDeck=assemble(advancedLessons.find(l=>l.id==="p3Implicit")!,groups,cards,{model:circle,seed:start(4,2,1)},{
  hook:"A vertical line can meet a curve twice. How can the same x-coordinate produce two different tangent directions?",
  objective:"Use product and chain rules on an implicit equation and interpret tangent and normal directions at a verified point.",
  success:"I can collect all slope terms, check a branch and explain when a tangent is horizontal, vertical or needs further investigation.",
  codes:"9709 P3 · 3.4 Differentiation · Implicit differentiation",
  homework:"Compare the gradients at the two points with ~x=2~ on ~x^2+y^2=20~. Find the normal to ~x+e^y=3~ at ~(2,0)~. Find both horizontal tangent points on ~x^2+xy+y^2=12~.",
  examples,notes:[
    ["Point","Substitute into the original equation before differentiating."],
    ["Chain","Each differentiated function of y includes its inner rate."],
    ["Product","The derivative of xy includes two terms."],
    ["Branches","Use the full coordinates, including the sign of the ordinate."],
    ["Direction","Inspect both coefficients before dividing. Special tangents have perpendicular normals too."]
  ]
});
