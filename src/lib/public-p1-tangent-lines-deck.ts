import {advancedLessons} from "./public-advanced-lessons";
import type {P1TangentLinesModel} from "./public-p1-tangent-lines-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1TangentLinesModel>();
const touch="p1PointTangent",turn="p1RotateNormal",seek="p1PrescribedSlope",pass="p1OutsidePoint",fit="p1RecoverCurve";
const start=(...v:number[])=>[...v,0];


section("Build the line from two pieces of information",undefined,9,[1,2,4],
  "At ~x=a~ on ~y=f(x)~, the contact point is ~P=(a,f(a))~ and the tangent gradient is ~m=f'(a)~. Write ~y-f(a)=m(x-a)~. If asked for ~y=mx+c~, expand to get ~c=f(a)-ma~. Check that the point belongs to the proposed line and that the gradient is correct.",
  ["Check both conditions","On ~y=x^2+2x-5~ at ~x=2~, the height is 3 and the gradient is ~2(2)+2=6~. The tangent is ~y-3=6(x-2)~, or ~y=6x-9~. At 2 this line gives 3, while the parallel line ~y=6x-8~ misses the point."]);
ask("Height before slope","On ~y=x^2-4x+5~ at ~x=3~, give the height and the tangent gradient in that order.",
  touch,start(3,1,0),[2,2],"Use the original expression for the first number and its derivative for the second.",
  "Substituting into the curve gives ~9-12+5=2~.",
  "The derivative is ~2x-4~. At 3 it gives 2. Here the numbers coincide, although they measure different quantities.","ordered");
ask("Repair a parallel line","Someone proposes ~y=2x-3~ as the tangent to ~y=x^2-4x+5~ at ~x=3~. Find the correct vertical intercept.",
  touch,start(3,1,1),-4,"At the contact input compare the line height with the curve height.",
  "The point is ~(3,2)~ and the derivative ~2x-4~ gives slope 2. The proposed line gives 3 at the contact input.",
  "The intercept must be ~2-2(3)=-4~. The corrected tangent is ~y=2x-4~.");
ask("A tangent to a cubic","Write the tangent to ~y=x^3-3x+2~ at ~x=2~ as ~y=mx+c~. Enter m and then c.",
  touch,start(2,2,0),[9,-14],"The intercept is found after the point and gradient.",
  "The point is ~(2,4)~. The derivative ~3x^2-3~ gives ~m=9~.",
  "Thus ~y-4=9(x-2)~, which becomes ~y=9x-14~. Substituting 2 gives the required height 4.","ordered");
ask("Where the tangent meets the axis","Find the x-coordinate where the tangent to ~y=-x^2+2x+1~ at ~x=2~ meets the x-axis.",
  touch,start(2,3,0),"5/2","Find the line first. The x-axis is where its height vanishes.",
  "At 2 the height is 1 and the gradient is ~-2(2)+2=-2~. The tangent is ~y-1=-2(x-2)~.",
  "Set ~y=0~ in ~y=-2x+5~. The intercept on the x-axis is ~x=5/2~.");
ask("Test the supplied point","A tangent to ~y=2x^2+3x-1~ is wanted at ~x=-1~. Select all correct statements.",
  touch,start(-1,5,0),"The point is ~(-1,-2)~.|The tangent is ~y=-x-3~.","Check that the proposed point lies on the curve before using it.",
  "The height is ~2-3-1=-2~. The derivative ~4x+3~ gives ~-1~ there.",
  "The tangent satisfies ~y+2=-(x+1)~, so ~y=-x-3~. A point at height 2 would produce a parallel line.",
  ["The point is ~(-1,-2)~.","The point is ~(-1,2)~.","The tangent is ~y=-x-3~.","The tangent is ~y=x-1~."]);

section("Rotate the direction through a right angle",undefined,10,[6,7,9],
  "The normal is perpendicular to the tangent at the same point. With a finite non-zero tangent gradient m, the normal gradient is ~-1/m~. Their product is ~-1~. If ~m=0~, the tangent is horizontal and the normal has equation ~x=a~. A vertical line has no finite gradient.",
  ["A slope and its negative reciprocal","For ~y=x^2-3x~ at ~x=1~, the height is ~-2~ and the slope is ~-1~. The normal has gradient 1 and equation ~y+2=x-1~. The two lines cross at ~(1,-2)~ and the product of their gradients is ~-1~."]);
ask("A negative tangent gradient","Find the normal gradient on ~y=x^2-4x+5~ at ~x=1~.",
  turn,start(1,1,0),"1/2","Evaluate the tangent gradient, then solve for the perpendicular direction.",
  "At 1 the tangent gradient is ~2(1)-4=-2~.",
  "The normal gradient is ~-1/(-2)=1/2~. Check that ~(-2)(1/2)=-1~.");
ask("A full normal equation","The normal to ~y=2x^2+3x-1~ at ~x=1~ is ~y=mx+c~. Give m and c in that order.",
  turn,start(1,5,0),["-1/7","29/7"],"A normal starts at the same point as the tangent.",
  "The point is ~(1,4)~ and the tangent gradient is ~4(1)+3=7~. The normal therefore has slope ~-1/7~.",
  "Expanding ~y-4=-(x-1)/7~ gives ~y=-x/7+29/7~. Check the height is 4 at 1.","ordered");
ask("A convenient intercept","Find the y-intercept of the normal to ~y=x^3-3x+2~ at ~x=0~.",
  turn,start(0,2,0),2,"Where is the contact point in relation to the y-axis?",
  "The contact point is ~(0,2)~. The slope there is ~-3~, so the normal slope is ~1/3~.",
  "The normal is ~y-2=x/3~. It already passes through the y-axis at the contact point, so its intercept is 2.");
ask("Avoid dividing by zero","Which equation is the normal to ~y=x^2-4x+5~ at ~x=2~?",
  turn,start(2,1,0),"~x=2~","Test the derivative before taking a negative reciprocal.",
  "The point is ~(2,1)~. The gradient ~2x-4~ is zero there, so the tangent is ~y=1~.",
  "The perpendicular direction is vertical. Through this point the normal is ~x=2~.",
  ["~y=0~","~x=2~","~y=1~","~x=1~"]);
ask("A second point on the normal","At ~x=2~ on ~y=-x^2+2x+1~, what is the height of the normal at ~x=6~?",
  turn,start(2,3,0),3,"The normal has a positive gradient. Use the horizontal change from the contact.",
  "The contact is ~(2,1)~, the tangent gradient is ~-2~ and the normal gradient is ~1/2~.",
  "The line is ~y-1=(x-2)/2~. At 6 the height is ~1+4/2=3~.");

section("Find every point with a prescribed gradient",undefined,11,[11,12,14,15],
  "For tangent gradient p, solve ~f'(x)=p~. If a non-zero normal gradient q is specified, solve ~f'(x)=-1/q~. A vertical normal requires ~f'(x)=0~. Each valid solution is a contact input. Substitute into the original function for the corresponding height. Count a repeated input only once.",
  ["Two parallel tangents","For ~f(x)=x^3-6x+4~, a tangent parallel to ~y=6x+5~ needs ~3x^2-6=6~. Both ~x=-2~ and ~x=2~ work. The heights are 8 and 0 respectively. The tangents ~y=6x+20~ and ~y=6x-12~ have the required common gradient."]);
ask("Two contacts at the same slope","Find every x-coordinate where ~y=x^3-3x+2~ has a tangent of gradient 9.",
  seek,start(9,2,2),[-2,2],"Set the derivative equal to 9 and keep both square roots.",
  "The equation is ~3x^2-3=9~, so ~x^2=4~.",
  "Both ~x=-2~ and ~x=2~ give gradient 9. The corresponding points are ~(-2,0)~ and ~(2,4)~.");
ask("Keep the intercepts distinct","For ~y=x^3-3x+2~, two tangents have slope 9. Give their y-intercepts in order of increasing contact input.",
  seek,start(9,2,-2),[18,-14],"Use the same slope twice, but substitute the two different contact points.",
  "The equation ~3x^2-3=9~ gives ~x=-2,2~. On the curve the heights are 0 and 4.",
  "The first intercept is ~0-9(-2)=18~. The second is ~4-9(2)=-14~. Both lines have gradient 9.","ordered");
ask("No intersection with the target","How many real points on ~y=x^3-3x+2~ have a tangent parallel to ~4x+y=7~?",
  seek,start(-4,2,0),0,"Read the gradient from the line, then find the smallest possible derivative.",
  "The line is ~y=-4x+7~. The required derivative equation is ~3x^2-3=-4~.",
  "This would give ~3x^2=-1~, impossible for real x. There are no such points.");
ask("A prescribed normal gradient","The normal to ~y=x^2-4x+5~ has gradient ~-1/2~. Find the contact input and height in that order.",
  seek,start(2,1,3),[3,2],"Convert the normal gradient to a tangent gradient before solving.",
  "The tangent has gradient 2. Solve ~2x-4=2~ to get ~x=3~.",
  "Substitute in the original expression to get ~9-12+5=2~. The contact is ~(3,2)~.","ordered");
ask("Vertical normals on a cubic","Give all x-coordinates at which the normal to ~y=x^3-3x^2+1~ is vertical.",
  seek,start(0,4,0),[0,2],"A vertical normal is paired with a horizontal tangent.",
  "Set ~3x^2-6x=0~ and factor as ~3x(x-2)=0~.",
  "The inputs are 0 and 2. The contact heights are 1 and ~-3~, so the lines are ~x=0~ and ~x=2~.");

section("Distinguish the given point from the contact",undefined,13,[16,17,19,20],
  "A tangent can pass through a given point ~A=(h,j)~ elsewhere on the line. Put the contact at ~P=(t,f(t))~. The line at P gives height ~f(t)+f'(t)(h-t)~ when ~x=h~. Set that expression equal to j. Solve for all possible t and check each line at A.",
  ["Tangents through the origin","For ~y=x^2+4~, a tangent at t is ~y=2tx+4-t^2~. Passing through ~(0,0)~ requires ~4-t^2=0~. Thus ~t=\\pm2~ and the lines are ~y=4x~ and ~y=-4x~. Both pass through the origin. The contacts are ~(2,8)~ and ~(-2,8)~."]);
ask("Test a proposed contact","On ~y=x^2+1~, the tangent touches at ~x=2~. What height does this tangent have at ~x=1~?",
  pass,start(2,1,1),1,"Evaluate the tangent at 1, keeping the point of contact fixed at 2.",
  "The contact is ~(2,5)~ with gradient 4, so ~y-5=4(x-2)~.",
  "At 1 this gives ~5-4=1~. The original curve at 1 has height 2, so these are distinct points.");
ask("Two tangents through a fixed point","Find all contact inputs t for tangents to ~y=x^2+1~ passing through ~(1,-2)~.",
  pass,start(0,1,-2),[-1,3],"Evaluate the tangent at the given horizontal coordinate 1.",
  "At t the height is ~t^2+1~ and the slope is ~2t~. Thus ~-2=t^2+1+2t(1-t)~, giving ~t^2-2t-3=0~.",
  "Factoring gives ~(t+1)(t-3)=0~. The lines ~y=-2x~ and ~y=6x-8~ both give ~-2~ at 1.");
ask("One repeated contact","How many distinct tangents to ~y=x^2-2x+3~ pass through ~(1,2)~?",
  pass,start(1,3,2),1,"Test whether the specified point lies on the curve, then solve the contact equation.",
  "The curve is ~(x-1)^2+2~. At contact t the tangent height at 1 is ~2-(t-1)^2~.",
  "Set this equal to 2. The equation ~(t-1)^2=0~ has only one distinct root. Its tangent is ~y=2~.");
ask("Move the given height","The tangent at t to ~y=4-x^2~ crosses the y-axis at height 8. Find every possible t.",
  pass,start(0,2,8),[-2,2],"The point to test is ~(0,8)~. Differentiate the negative square carefully.",
  "The tangent gives ~8=4-t^2+(-2t)(0-t)=4+t^2~.",
  "Hence ~t^2=4~ and ~t=\\pm2~. Both contacts have height zero. Their slopes are 4 and ~-4~.");
ask("Decide feasibility before solving","For which listed values of j does at least one tangent to ~y=x^2+x~ pass through ~(-1,j)~?",
  pass,start(-1,5,0),"~-4~|~-1~|~0~","Find the largest possible tangent height at the fixed input.",
  "At ~x=-1~ the tangent from t has height ~t^2+t+(2t+1)(-1-t)=-(t+1)^2~.",
  "This is at most zero. Every non-positive height is reached by ~t=-1\\pm\\sqrt{-j}~. The matching choices are ~-4,-1,0~.",
  ["~-4~","~-1~","~0~","~1~","~4~"]);

section("Use contact conditions to recover a curve",undefined,11,[21,23,24,27],
  "For ~y=ax^2+bx+c~, a tangent at input t supplies two conditions. The height is ~at^2+bt+c~ and the gradient is ~2at+b~. A given normal determines the tangent direction. If a condition loses a parameter at a special input, decide whether the remaining equations are consistent before dividing.",
  ["Recover a and c","The curve ~y=ax^2+4x+c~ has tangent ~y=10x-1~ at ~x=1~. The slope condition ~2a+4=10~ gives ~a=3~. The height condition ~3+4+c=9~ gives ~c=2~. The curve and line both give 9 with slope 10 at 1."]);
ask("Recover two coefficients","A curve ~y=ax^2-2x+c~ passes through ~(2,7)~ with tangent gradient 6. Find a and c in that order.",
  fit,start(1,1,3),[2,3],"The gradient condition involves a alone.",
  "Differentiate to get ~2ax-2~. At 2, ~4a-2=6~, so ~a=2~.",
  "The height equation is ~4(2)-4+c=7~, giving ~c=3~. Both conditions hold.","ordered");
ask("Fit the tangent at a negative input","The curve ~y=ax^2+3x+c~ has tangent ~y=5x+5~ at ~x=-1~. Give a and c in that order.",
  fit,start(1,2,4),[-1,4],"Use the tangent to determine both the gradient and the height at minus one.",
  "At ~x=-1~, the line has height 0 and gradient 5. Solve ~-2a+3=5~ to get ~a=-1~.",
  "Then ~a-3+c=0~, so ~c=4~. Substitution gives ~-1-3+4=0~.","ordered");
ask("Use a normal as the evidence","The normal to ~y=ax^2+x+c~ at ~(1,4)~ has gradient ~-1/5~. Give a followed by c.",
  fit,start(2,3,0),[2,1],"Convert the given direction before setting up the slope equation.",
  "The tangent gradient must be 5. Thus ~2a+1=5~ and ~a=2~.",
  "The point gives ~2+1+c=4~, hence ~c=1~. The two gradients multiply to ~-1~.","ordered");
ask("A free parameter","The graph of ~y=ax^2+2x+c~ has tangent ~y=2x-3~ at ~x=0~. Select every possible pair ~(a,c)~ from the list.",
  fit,start(1,4,-3),"~(-2,-3)~|~(1,-3)~|~(4,-3)~","Consider which terms survive in the height and gradient conditions at zero.",
  "The height condition gives ~c=-3~. At zero the gradient is ~2a(0)+2=2~ for every a.",
  "Every listed pair with second entry ~-3~ works. The tangent cannot determine a here.",
  ["~(-2,-3)~","~(1,-3)~","~(4,-3)~","~(-3,1)~"]);
ask("An impossible tangent","How many real pairs ~(a,c)~ make ~y=5x+1~ tangent to ~y=ax^2+2x+c~ at ~x=0~?",
  fit,start(1,5,1),0,"Changing c can repair the height. Check whether a can repair the slope.",
  "The height requires ~c=1~. But the derivative at zero is ~2a(0)+2=2~.",
  "The required gradient is 5, so the gradient equation is inconsistent. No pair works.");
ask("Use a normal in point-slope form","For ~y=ax^2-x+c~, the normal through the contact ~(-2,4)~ is ~y-4=(x+2)/5~. Give a followed by c.",
  fit,start(-1,6,2),[1,-2],"A normal slope of one fifth requires a negative tangent slope.",
  "The tangent slope is ~-5~. At ~x=-2~, ~-4a-1=-5~, so ~a=1~.",
  "Use ~4a+2+c=4~. With ~a=1~, this gives ~c=-2~. The contact and the direction agree.","ordered");
ask("A second tangent on the recovered curve","The curve ~y=ax^2-2x+c~ has tangent ~y=6x-5~ at ~x=2~. Find the y-intercept of its tangent at ~x=-1~.",
  fit,start(2,1,3),1,"First use the given tangent to recover the curve. Then change the contact input.",
  "Solve ~4a-2=6~ and ~4a-4+c=7~ to obtain ~a=2,c=3~. At ~-1~ the curve has height ~2+2+3=7~.",
  "Its gradient there is ~4(-1)-2=-6~. The tangent is ~y-7=-6(x+1)~, or ~y=-6x+1~. The intercept is 1.");

section("Exit check",undefined,6,[28,29,30],
  "Use the curve for height and its derivative for direction. Convert normal information carefully. Check every recovered contact in the original line conditions, including any contact with zero gradient.",
  ["A vertical check","For ~y=(x+2)^2+5~ the derivative at ~-2~ is zero. The contact is ~(-2,5)~. The tangent is ~y=5~ and the normal is ~x=-2~. Both equations pass through the contact."]);
ask("A horizontal tangent height","Find the height of the horizontal tangent to ~y=-x^2+2x+1~.",
  touch,start(1,3,0),2,"Find the input from the derivative before finding the height.",
  "Set ~-2x+2=0~, giving ~x=1~.",
  "The original function gives ~-1+2+1=2~. The tangent line has equation ~y=2~.");
ask("A normal in intercept form","Write the normal to ~y=x^3-3x+2~ at ~x=2~ as ~y=mx+c~. Enter m and c.",
  turn,start(2,2,0),["-1/9","38/9"],"The contact is on the cubic. The normal is perpendicular to the line with slope given by the derivative.",
  "The point is ~(2,4)~ and the derivative gives ~3(2^2)-3=9~. The normal slope is ~-1/9~.",
  "Use ~y-4=-(x-2)/9~. Expanding gives ~y=-x/9+38/9~.","ordered");
ask("Tangents through a point below the curve","Find all contact inputs for tangents to ~y=x^2-2x+3~ through ~(1,-2)~.",
  pass,start(1,3,-2),[-1,3],"At a general contact t, evaluate the tangent at 1.",
  "The required height is ~t^2-2t+3+(2t-2)(1-t)=2-(t-1)^2~. Set it equal to ~-2~.",
  "Then ~(t-1)^2=4~, giving ~t=-1~ and ~t=3~. The lines ~y=-4x+2~ and ~y=4x-6~ both pass through ~(1,-2)~.");

export const p1TangentLinesDeck=assemble(advancedLessons.find(l=>l.id==="p1TangentLines")!,groups,cards,{model:touch,seed:start(3,1,1)},{
  hook:"A line has the right gradient at a chosen input. How can you tell whether it actually touches the curve there?",
  objective:"Construct tangents and normals, find all contacts for a given direction or point, and reconstruct curves from tangent data.",
  success:"I can verify the contact and direction separately and recognise a vertical normal, repeated solution or free parameter.",
  codes:"9709 P1 · 1.7 Differentiation · Tangents and normals",
  homework:"Find the tangent and normal to ~y=x^2+3x-1~ at ~x=-1~. Find all tangents to ~y=x^2+2~ through ~(0,-7)~. Recover a and c if ~y=ax^2+5x+c~ has tangent ~y=x+6~ at ~x=1~.",
  examples,notes:[
    ["Contact","A tangent at input a has equation ~y-f(a)=f'(a)(x-a)~."],
    ["Normal","Use the negative reciprocal for non-zero gradient. At a horizontal tangent the normal is ~x=a~."],
    ["Direction","For slope p solve ~f'(x)=p~ and substitute each input into f."],
    ["Given point","A tangent through ~(h,j)~ at t satisfies ~j=f(t)+f'(t)(h-t)~."],
    ["Parameters","Use the height and slope at the same contact. Check exceptional inputs before dividing."]
  ]
});
