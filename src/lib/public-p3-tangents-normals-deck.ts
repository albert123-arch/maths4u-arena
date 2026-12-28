import {advancedLessons} from "./public-advanced-lessons";
import type {P3TangentsNormalsModel} from "./public-p3-tangents-normals-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3TangentsNormalsModel>();
const explicit="p3ExplicitContact",implicit="p3NormalLine",match="p3MatchContact",turning="p3TurningTest",parameter="p3ParameterLine";
const start=(...v:number[])=>[...v,0];


section("Write a tangent line",undefined,10,[1,3,5],
  "At ~x=a~, calculate the actual height ~f(a)~ and the local rate ~m=f'(a)~ separately. For a finite slope the tangent is ~y-f(a)=m(x-a)~. Its intercept is ~f(a)-ma~. Check the point in both the curve and the line.",
  ["A logarithmic contact","For ~y=\\ln(2x-1)~ at ~x=1~, the point is ~(1,0)~. The derivative ~2/(2x-1)~ gives slope 2. The tangent is ~y=2(x-1)~. Its intercept is ~-2~, although the curve is defined only for ~x>1/2~."]);
ask("An exponential at zero","Find m then c for the tangent ~y=mx+c~ to ~y=e^x-1~ at ~x=0~.",
  explicit,start(0,0,0),[1,0],"Find the height and the gradient independently.",
  "The height is ~e^0-1=0~. The derivative is ~e^x~, giving slope one.",
  "The line is ~y-0=1(x-0)~, so ~m=1,c=0~.","ordered");
ask("A logarithmic intercept","Find the y-intercept of the tangent to ~y=\\ln(x+2)~ at ~x=-1~.",
  explicit,start(-4,1,0),1,"The specified point lies on the horizontal axis.",
  "The point is ~(-1,0)~. The derivative ~1/(x+2)~ equals one there.",
  "The tangent is ~y=x+1~, so its y-intercept is 1.");
ask("Check the sign of the constant","For ~y=2e^{-x}+3x~ at ~x=0~, find the gradient followed by the y-intercept of its tangent.",
  explicit,start(0,0,1),[1,2],"The exponential contributes a negative rate.",
  "The derivative is ~-2e^{-x}+3~, which gives 1 at zero. The height there is 2.",
  "The tangent passes through ~(0,2)~ with slope 1. Thus ~y=x+2~.","ordered");
ask("Restore a missing coordinate","The tangent to ~y=x\\ln x~ at ~x=1~ crosses the line ~x=4~. Find the y-coordinate of that crossing.",
  explicit,start(4,1,0),3,"Evaluate the tangent line at the new input.",
  "The contact point is ~(1,0)~ and the derivative ~\\ln x+1~ gives slope 1 there.",
  "On the tangent ~y=x-1~, substitute ~x=4~ to obtain 3.");
ask("A tangent parallel to a given line","The tangent to ~y=e^{2x}~ is parallel to ~y=6x-7~. Write the contact input as ~k\\ln3~ and give k.",
  explicit,start(2,0,0),"1/2","Parallel lines have equal slopes.",
  "Set the derivative ~2e^{2x}=6~. This gives ~e^{2x}=3~.",
  "Taking logarithms gives ~2x=\\ln3~, hence ~k=1/2~.");

section("Find the normal",undefined,11,[6,7,8,10],
  "A normal is perpendicular to the tangent at the contact point. For non-zero finite tangent slope m use ~-1/m~. For a horizontal tangent write a vertical normal, and for a vertical tangent write a horizontal normal.",
  ["A line through a circle centre","For ~x^2+y^2=25~ at ~(4,3)~, differentiation gives ~2x+2yy'=0~ and slope ~-4/3~. The normal has gradient ~3/4~. Its equation ~y-3=(3/4)(x-4)~ simplifies to ~y=3x/4~, passing through the centre."]);
ask("A circle normal","Find the normal gradient to ~x^2+y^2=10~ at ~(-1,3)~.",
  implicit,start(7,0,1),-3,"Check the point and use the radius as a second check.",
  "The squares add to 10. The tangent gradient is ~-x/y=1/3~.",
  "The negative reciprocal is ~-3~, also the gradient from the origin to the point.");
ask("A horizontal tangent on an ellipse","Which line is the normal to ~4x^2+9y^2=36~ at ~(0,2)~?",
  implicit,start(6,1,1),"x = 0","Check which direction the tangent takes.",
  "Differentiation gives ~8x+18yy'=0~. At the point ~36y'=0~, so the tangent is horizontal.",
  "The perpendicular through ~(0,2)~ is the vertical line ~x=0~.",
  ["x = 0","y = 2","x = 2","y = 0"]);
ask("An off-axis ellipse normal","At ~(3,2)~ on ~4x^2+9y^2=72~, find the normal slope then its y-intercept.",
  implicit,start(3,1,1),["3/2","-5/2"],"The ellipse normal need not pass through the centre.",
  "The point gives ~36+36=72~. Implicit differentiation gives ~y'=-8x/(18y)=-2/3~, so the normal slope is ~3/2~.",
  "Use ~2=(3/2)3+c~ to find ~c=-5/2~.","ordered");
ask("A vertical tangent","The normal to ~x^2+4y^2=16~ at ~(-4,0)~ is ~y=c~. Find c.",
  implicit,start(12,1,1),0,"Read the coefficient of the derivative before dividing.",
  "From ~2x+8yy'=0~ the derivative coefficient vanishes while ~2x=-8~. The tangent is vertical.",
  "The normal through ~(-4,0)~ is horizontal, with equation ~y=0~.");
ask("A normal meets the axis","At ~(1,3)~ on ~xy=3~, find the x-intercept of the normal.",
  implicit,start(5,0,1),-8,"Differentiate the product before evaluating the point.",
  "The tangent relation ~y+xy'=0~ gives slope ~-3~. The normal is ~y-3=(x-1)/3~.",
  "At ~y=0~, solve ~-9=x-1~ to get ~x=-8~.");

section("Test both contact conditions",undefined,10,[11,12,14,15],
  "If ~y=mx+c~ is tangent at ~x=a~, both ~f(a)=ma+c~ and ~f'(a)=m~ must hold. One tests position, the other direction. Use both to recover unknown constants.",
  ["Recover an exponential model","Suppose ~f(x)=Ae^x+B~ has tangent ~y=3x+7~ at zero. Since ~f'(0)=A=3~, the gradient fixes A. The point condition gives ~A+B=7~, hence ~B=4~. The original function and line agree in height and slope."]);
ask("Tune the line","For a tangent ~y=mx+c~ to ~y=x^2~ at ~x=2~, find m then c.",
  match,start(2,4,-3),[4,-4],"Require the correct height as well as the correct slope.",
  "The derivative ~2x~ gives ~m=4~. The contact point is ~(2,4)~.",
  "Use ~4=4(2)+c~ to find ~c=-4~.","ordered");
ask("A parallel line misses the point","The line ~y=-2x+3~ has the right gradient for contact with ~y=x^2~ at ~x=-1~. By how many units must the line move down for tangency there?",
  match,start(-1,-2,3),4,"Compare the two heights at the same input.",
  "At ~-1~ the line has height 5, while the parabola has height 1. Both slopes are ~-2~.",
  "The height excess is ~5-1=4~. The shifted line ~y=-2x-1~ has the required contact.");
ask("Match a logarithmic curve","The tangent to ~y=A\\ln x+B~ at ~x=1~ is ~y=4x-1~. Find A then B.",
  match,start(1,4,-1),[4,3],"The derivative fixes one coefficient and the contact fixes the other.",
  "The derivative is ~A/x~, so ~A=4~ at the required slope.",
  "At ~x=1~, ~A\\ln1+B=B~ and the line gives 3. Thus ~B=3~.","ordered");
ask("Recover the inner coefficient","The graph ~y=Ae^{kx}~ is tangent to ~y=6x+3~ at zero. Give A then k.",
  match,start(0,2,3),[3,2],"At zero the exponential factor equals one.",
  "From the point condition ~A=3~. The gradient condition gives ~Ak=6~.",
  "Substitution gives ~3k=6~, so ~k=2~.","ordered");
ask("Two parallel tangents","Find all x where the tangent to ~y=x^3-3x~ is parallel to ~y=9x+1~.",
  match,start(2,4,-4),[-2,2],"The given line supplies a slope. Its intercept is irrelevant to parallelism.",
  "Set ~3x^2-3=9~, giving ~x^2=4~.",
  "Both ~-2~ and 2 give gradient 9. They specify two distinct parallel tangents.");

section("Use the sign of the derivative",undefined,10,[16,17,19],
  "At a stationary point the first derivative vanishes. A change from positive to negative indicates a local maximum and the reverse indicates a local minimum. A factor that is positive throughout the domain can be removed from a sign comparison.",
  ["A positive factor","For ~y=(x-2)e^x~, the derivative is ~e^x(x-1)~. Since the exponential stays positive, the derivative changes from negative to positive at 1. The local minimum is at ~(1,-e)~."]);
ask("Find both stationary inputs","Give the stationary x-coordinates of ~y=x^3-3x~.",
  turning,start(-4,0,0),[-1,1],"Set the factorised derivative equal to zero.",
  "The derivative is ~3x^2-3=3(x-1)(x+1)~.",
  "Either factor can vanish. The stationary inputs are ~-1~ and 1.");
ask("Classify the left-hand point","What type of point occurs at ~x=-1~ on ~y=x^3-3x~?",
  turning,start(-4,0,1),"Local maximum","Compare the sign of the derivative on either side of the point.",
  "The derivative ~3(x-1)(x+1)~ is positive just below ~-1~ and negative just above it.",
  "The curve rises and then falls, giving a local maximum at ~(-1,2)~.",
  ["Local minimum","Local maximum","Stationary inflection","Vertical tangent"]);
ask("A flat crossing","What best describes the origin on ~y=x^3~?",
  turning,start(0,1,1),"Stationary inflection","Compare the signs of the derivative and check how the curve meets its tangent.",
  "The derivative ~3x^2~ vanishes at zero but is positive on both sides.",
  "The curve crosses its horizontal tangent and changes concavity at zero. The point is a stationary inflection.",
  ["Local maximum","Local minimum","Stationary inflection","Vertical tangent"]);
ask("Locate a maximum","For ~y=(3-x)e^{2x}~, find the x-coordinate of the local maximum.",
  turning,start(-4,0,0),"5/2","Factor out the positive exponential.",
  "The derivative is ~-e^{2x}+2(3-x)e^{2x}=e^{2x}(5-2x)~.",
  "Only the linear factor changes sign. It changes from positive to negative at ~x=5/2~, giving a local maximum.");
ask("Check a logarithmic minimum","For ~y=x-2\\ln x~ on ~x>0~, give the input at which the minimum occurs.",
  turning,start(4,0,0),2,"The sign of the derivative is determined by its numerator.",
  "The derivative is ~1-2/x=(x-2)/x~. The denominator is positive on the domain.",
  "The numerator changes from negative to positive at 2. The curve decreases then increases, giving a minimum at 2.");

section("Use the parameter at contact",undefined,12,[21,22,24,26],
  "For a parametrised curve, obtain the point and the pair of rates at the same t. At a regular point, either use their ratio or identify a horizontal or vertical direction. If the contact input is unknown, solve the slope condition and check every resulting point.",
  ["A tangent through a specified parameter","Let ~x=t^2+1,\\ y=4t~. At ~t=2~ the contact is ~(5,8)~ and the rates are 4 and 4. The tangent has slope one, so ~y-8=x-5~ or ~y=x+3~. The normal is ~y=-x+13~."]);
ask("Read the contact first","For ~x=t^2-1,\\ y=2t~, write the tangent at ~t=1~ as ~y=mx+c~. Give m then c.",
  parameter,start(4,0,0),[1,2],"The parameter and the x-coordinate differ.",
  "The contact is ~(0,2)~. The rates are ~2t~ and 2, so at 1 the tangent slope is 1.",
  "Substitute the point to give ~y=x+2~. The intercept is 2.","ordered");
ask("Change branch for the normal","For ~x=t^2-1,\\ y=2t~, find the normal gradient followed by its y-intercept at ~t=-1~.",
  parameter,start(-4,0,1),[1,-2],"Choose the contact point with a negative ordinate.",
  "At ~-1~ the point is ~(0,-2)~ and the tangent gradient is ~2/(-2)=-1~.",
  "The normal has slope 1 and passes through ~(0,-2)~, giving ~y=x-2~.","ordered");
ask("A vertical contact","Find the constant a in the vertical tangent ~x=a~ to ~x=t^2-1,\\ y=2t~.",
  parameter,start(0,0,1),-1,"Locate the zero horizontal rate before finding the coordinate.",
  "The rates are ~2t~ and 2. Only the horizontal rate vanishes at zero.",
  "The contact is ~(-1,0)~. Its tangent is ~x=-1~, so ~a=-1~.");
ask("Recover a parameter from a normal","At which parameter does the normal to ~x=t^2-1,\\ y=2t~ have slope ~3/2~?",
  parameter,start(-6,0,1),"-3/2","Use the negative reciprocal of the tangent slope for non-zero t.",
  "The tangent gradient is ~1/t~ for non-zero t and the normal slope is ~-t~. At zero the normal is horizontal.",
  "Solve ~-t=3/2~ to get ~t=-3/2~. The tangent slope there is ~-2/3~.");
ask("Check an exponential contact","For ~x=e^t,\\ y=te^t~, find the normal gradient then the normal y-intercept at ~t=0~.",
  parameter,start(2,0,1),[-1,1],"Apply the product rule to the second coordinate.",
  "The contact is ~(1,0)~. The rate ratio is ~e^t(1+t)/e^t=1+t~, giving slope 1 at zero.",
  "The normal has slope ~-1~ and passes through ~(1,0)~, so ~y=1-x~.","ordered");
ask("Two tangents from a slope","For ~x=t,\\ y=t^3-3t~, find the y-intercepts of both tangents having gradient 9.",
  parameter,start(8,0,0),[-16,16],"Solve the gradient condition first, then find both lines.",
  "The gradient is ~3t^2-3~. Setting this to 9 gives ~t=\\pm2~, with points ~(2,2)~ and ~(-2,-2)~.",
  "Use ~c=y-9x~ at each point. This gives ~2-18=-16~ and ~-2+18=16~.");
ask("A normal at a horizontal point","For ~x=3\\cos t,\\ y=2\\sin t~, find the constant a in the normal ~x=a~ at ~t=\\pi/2~.",
  implicit,start(6,1,1),0,"Evaluate the two parameter rates in radians.",
  "The rates are ~-3\\sin t~ and ~2\\cos t~, giving ~-3~ and 0. This is a horizontal tangent.",
  "The contact is ~(0,2)~. The normal is vertical with equation ~x=0~.");

section("Verify the line",undefined,7,[28,29,30],
  "Use the original curve to verify the contact. Check that the tangent has the required direction and that the normal is perpendicular there. A stationary point needs a sign check before classification.",
  ["Separate contact and parallelism","At ~x=1~ on ~y=x^2+1~, the slope is 2 and the height is 2. The tangent is ~y=2x~. The parallel line ~y=2x+1~ has the right slope but misses the point by one vertical unit."]);
ask("Exit · two matching conditions","The tangent at zero to ~y=Ae^{2x}+B~ is ~y=-4x+1~. Give A then B.",
  match,start(0,-4,1),[-2,3],"Use the derivative at zero for the first equation.",
  "Since ~y'=2Ae^{2x}~, the slope condition gives ~2A=-4~, hence ~A=-2~.",
  "The contact condition ~A+B=1~ gives ~B=3~.","ordered");
ask("Exit · an implicit normal","Find the normal gradient and y-intercept, in order, at ~(2,1)~ on ~x^2+xy+y^2=7~.",
  implicit,start(2,1,1),["4/5","-3/5"],"Check the product derivative before changing the direction.",
  "At the given point ~4+2+1=7~. From ~2x+y+(x+2y)y'=0~ the tangent slope is ~-5/4~.",
  "The normal slope is ~4/5~. Thus ~c=1-(4/5)(2)=-3/5~.","ordered");
ask("Exit · signs around a stationary point","For ~y=(x+2)e^{-x}~, find the x-coordinate where the gradient changes from positive to negative.",
  turning,start(-4,0,0),-1,"Factor the derivative before deciding the sign.",
  "Differentiating gives ~e^{-x}-(x+2)e^{-x}=(-1-x)e^{-x}~.",
  "The exponential stays positive. The linear factor changes from positive to negative at ~x=-1~, giving the required maximum.");

export const p3TangentsNormalsDeck=assemble(advancedLessons.find(l=>l.id==="p3TangentsNormals")!,groups,cards,{model:match,seed:start(1,2,0)},{
  hook:"Two lines share the right slope. Which one actually touches the curve at the required point? Match the position and direction independently.",
  objective:"Use first derivatives to construct and verify tangent and normal lines, recover contact parameters and classify stationary points.",
  success:"I can find the contact on an explicit, implicit or parametric curve and justify a line or a turning point with the appropriate checks.",
  codes:"9709 P3 · 3.4 Differentiation · Tangents, normals and curve problems",
  homework:"Find the normal to ~y=\\ln x~ at ~x=1~. Recover A and B if ~y=Ae^{-x}+B~ has tangent ~y=3x-2~ at zero. For ~x=t^2+2,y=3t~, find the tangent and normal at ~t=-1~.",
  examples,notes:[
    ["Contact","Check the point and the slope independently."],
    ["Normal","Pair each horizontal or vertical direction with its perpendicular."],
    ["Constants","Separate the height equation from the gradient equation."],
    ["Classification","Test the signs of the derivative on either side."],
    ["Parameter","Use one value of the parameter for both coordinates and both rates."]
  ]
});
