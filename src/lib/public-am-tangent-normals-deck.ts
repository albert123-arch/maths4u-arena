import {additionalLessons} from "./public-additional-lessons";
import type {AmTangentNormalsModel} from "./public-am-tangent-normals-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmTangentNormalsModel>();
const tangent="amTangentBuild",normal="amNormalRotate",flat="amVerticalNormals",hunt="amParallelHunt",wave="amWaveContacts",mix="amMixedContacts";
const start=(...v:number[])=>[...v,0];

section("Build the tangent from a point and a gradient",undefined,10,[1,2,3,5],
  "At the input ~x=a~, the point on the curve is ~P(a,f(a))~. Its tangent has gradient ~m=f'(a)~. Put ~b=f(a)~ and use ~y-b=m(x-a)~. In the model the grid follows P. Zoom in to compare the curve with its tangent on equal scales.",
  ["One input, two substitutions","For ~f(x)=x^2+2x~ at ~x=1~, the height is ~f(1)=3~ and the gradient is ~f'(1)=2(1)+2=4~. The tangent is ~y-3=4(x-1)~, so ~y=4x-1~. Substituting 1 in this line returns the required height 3."]);
ask("Separate the two substitutions","For ~f(x)=x^2-2x+3~ at ~x=2~, give the height and the tangent gradient in that order.",tangent,start(4,1,0,0),[3,2],
  "Use the function for the height and its derivative for the slope.","The height is ~f(2)=4-4+3=3~.",
  "The gradient function is ~2x-2~, so ~f'(2)=2~.","ordered");
ask("Write a tangent in slope form","The tangent to ~y=3x-x^2~ at ~x=1~ is ~y=mx+c~. Find m and c in order.",tangent,start(2,2,0,0),[1,1],
  "First check that the line must go through the point with height 2.","The derivative is ~3-2x~, so the gradient is 1. The point is ~(1,2)~.",
  "Hence ~y-2=x-1~, giving ~y=x+1~.","ordered");
ask("Use a negative contact coordinate","Where does the tangent to ~y=x^3-x+2~ at ~x=-1~ meet the y-axis? Give its y coordinate.",tangent,start(-2,3,0,0),4,
  "The horizontal change from −1 to zero is positive.","The point is ~(-1,2)~ and the gradient is ~3(-1)^2-1=2~.",
  "The line is ~y-2=2(x+1)~. At zero the height is 4.");
ask("Follow the line beyond the curve","For ~y=x^2-2x+3~, take the tangent at zero. What is the y coordinate on this tangent at ~x=3~?",tangent,start(0,1,0,0),-3,
  "Differentiate at zero and then use the line to travel to 3.","The point is ~(0,3)~ and the tangent gradient is −2. Its equation is ~y=3-2x~.",
  "At ~x=3~ this line gives ~3-6=-3~. Evaluating the original curve would answer a different question.");
ask("Can a tangent cross a curve?","At zero the tangent to ~y=x^3-x+2~ is ~y=2-x~. Which statement about the curve near zero is true?",tangent,start(0,3,0,1),"The curve crosses its tangent.",
  "Subtract the tangent height from the curve height.","The difference is ~x^3~, negative on the left and positive on the right.",
  "Both gradients at zero equal −1. A tangent can cross the curve at the point of contact.",
  ["The curve stays above the tangent.","The curve crosses its tangent.","The curve stays below the tangent."]);

section("Turn through a right angle",undefined,11,[6,8,10],
  "The normal passes through the same point P and is perpendicular to the tangent. If the tangent gradient m is non-zero, the normal gradient is ~-1/m~. The product of these two gradients is −1. Compare the solid tangent and dashed normal using the small right-angle marker.",
  ["A falling tangent","For ~y=5-x^2~ at ~x=1~, the point is ~(1,4)~ and the gradient is −2. The normal has gradient ~1/2~. Its equation is ~y-4=\\frac12(x-1)~, or ~2y=x+7~."]);
ask("Keep the same point","The normal to ~y=x^2+1~ at ~x=1~ is ~y=nx+c~. Give n and c in order.",normal,start(2,4,1,0),["-1/2","5/2"],
  "The tangent gradient is 2. Turn it through a right angle.","The normal passes through ~(1,2)~ and its gradient is ~-1/2~.",
  "Substitute in ~y-2=-\\frac12(x-1)~ to get ~y=-\\frac12x+\\frac52~.","ordered");
ask("Check a rising normal","For ~y=3x-x^2~, take the normal at ~x=2~. Give its gradient and y-intercept in order.",normal,start(4,2,1,0),[1,0],
  "The tangent is falling at this input.","The point is ~(2,2)~ and ~y'=3-2x=-1~ there. The normal gradient is 1.",
  "Hence ~y-2=x-2~, so ~y=x~ and the intercept is zero.","ordered");
ask("Meet the horizontal axis","At ~x=-1~ on ~y=x^3-x+2~, find the x coordinate where the normal meets the x-axis.",normal,start(-2,3,1,0),3,
  "Set y equal to zero in the normal equation.","The point is ~(-1,2)~. The tangent gradient is 2, so ~y-2=-\\frac12(x+1)~ is the normal.",
  "At the x-axis we have ~-2=-\\frac12(x+1)~, so ~x+1=4~ and ~x=3~.");
ask("Clear the fraction","The normal to ~y=x^2-2x+3~ at ~x=-1~ can be written ~4y=x+k~. Find k.",normal,start(-2,1,1,0),25,
  "Find the point and check that the proposed normal gradient is correct.","At ~(-1,6)~ the tangent gradient is ~2(-1)-2=-4~, so the normal gradient is ~1/4~.",
  "Substitute to get ~4(6)=-1+k~. Thus ~k=25~.");
ask("Recognise equivalent equations","Which equations describe the normal to ~y=x^2+1~ at ~x=-1~? Select all that apply.",normal,start(-2,4,1,0),"2y = x + 5|x − 2y = −5",
  "A correct answer must have the right direction and pass through the point.","The point is ~(-1,2)~ and the tangent gradient is −2. The normal is ~y-2=\\frac12(x+1)~.",
  "Multiplying by 2 gives ~2y=x+5~. Rearranging also gives ~x-2y=-5~.",
  ["2y = x + 5","2y = −x + 3","x − 2y = −5","2y = x + 3"]);

section("Handle a horizontal tangent",undefined,9,[11,12,13],
  "If ~f'(a)=0~, the tangent is horizontal and has equation ~y=f(a)~. A line perpendicular to it is vertical. Its equation is ~x=a~. A vertical line has no finite gradient, so do not try to divide by zero.",
  ["A vertical normal away from the origin","For ~y=(x+2)^2-3~ the derivative is ~2(x+2)~. At ~x=-2~ the tangent is ~y=-3~ and the normal is ~x=-2~. Check that both contain ~(-2,-3)~."]);
ask("Keep the constants in order","At ~x=1~ on ~y=x^2-2x+3~, the tangent is ~y=p~ and the normal is ~x=q~. Give p and q in order.",flat,start(2,1,1,0),[2,1],
  "Use the height in the horizontal equation and the input in the vertical one.","The gradient is ~2(1)-2=0~ and the height is ~1-2+3=2~.",
  "The tangent is ~y=2~ and the normal is ~x=1~.","ordered");
ask("Find a vertical line on a parabola","A vertical normal to ~y=3x-x^2~ has equation ~x=k~. Find k.",flat,start(3,2,1,0),"3/2",
  "A vertical normal requires a horizontal tangent.","Set ~3-2x=0~.",
  "The solution is ~x=\\frac32~, so the normal is ~x=\\frac32~.");
ask("Find two vertical normals","For ~y=x^3-3x~, give both x coordinates at which the normal is vertical. Enter them in either order.",flat,start(-2,5,1,0),[-1,1],
  "Find every zero of the derivative.","The derivative is ~3x^2-3~. Equating it to zero gives ~x^2=1~.",
  "The two vertical normals are ~x=-1~ and ~x=1~. Compare them using the opposite input.");
ask("Correct an invalid reciprocal","A learner uses ~-1/0~ as the normal gradient to ~y=x^2+1~ at zero. Which equation gives the normal?",flat,start(0,4,1,0),"x = 0",
  "Identify the line perpendicular to the tangent through the given point.","At ~(0,1)~ the tangent is ~y=1~.",
  "The perpendicular line through that point is the y-axis, with equation ~x=0~.",
  ["y = 0","x = 1","x = 0","y = 1"]);
ask("Follow a tangent to a second meeting","For ~y=x^3-3x~, take the tangent at ~x=-1~. At what other x coordinate does this line meet the curve?",flat,start(-2,5,0,0),2,
  "Find the horizontal line first. The point of contact gives a repeated factor.","The tangent at ~(-1,2)~ is ~y=2~. Solve ~x^3-3x-2=0~.",
  "Factorising gives ~(x+1)^2(x-2)=0~. The other intersection has ~x=2~.");

section("Work backwards from a direction",undefined,12,[16,17,18,20],
  "Parallel lines have the same gradient. A prescribed normal direction fixes the tangent direction too. Translate the geometric condition into an equation for ~f'(a)~, solve it and then find the contact point. In the model the dotted guide always represents the target tangent gradient.",
  ["Start with a normal","A normal to ~y=x^2-1~ is parallel to ~y=-x+4~. Its gradient is −1, so the tangent gradient must be 1. Solve ~2a=1~ to get ~a=1/2~. The contact point is ~(1/2,-3/4)~."]);
ask("Match a given line","At what x coordinate is the tangent to ~y=x^2-2x+3~ parallel to ~y=-3x+5~?",hunt,start(0,1,-3,0,0),"-1/2",
  "The constant 5 fixes the height of the given line. Only its slope matters here.","Set the gradient ~2x-2~ equal to −3.",
  "Then ~2x=-1~, giving ~x=-1/2~.");
ask("Search both sides","Find all x coordinates where the tangent to ~y=x^3-3x~ is parallel to ~y=9x+1~. Enter the two values in either order.",hunt,start(0,5,9,0,0),[-2,2],
  "The derivative is quadratic, so keep both roots.","Solve ~3x^2-3=9~ to get ~x^2=4~.",
  "Thus ~x=-2~ and ~x=2~. Both give the required gradient 9.");
ask("Convert a normal direction","A normal to ~y=3x-x^2~ is parallel to ~2y+x=8~. Find the x coordinate of contact.",hunt,start(0,2,2,1,0),"1/2",
  "Read the normal gradient before finding the tangent gradient.","The given line has gradient ~-1/2~, so the tangent gradient is 2.",
  "Set ~3-2x=2~. The contact input is ~x=1/2~.");
ask("Choose the constant for tangency","The line ~x+y=k~ is tangent to ~y=3x-x^2~. Find k.",hunt,start(0,2,-1,0,0),4,
  "The gradient fixes the contact input. Use the height to find the constant.","The line has gradient −1. Solving ~3-2x=-1~ gives ~x=2~, and the height there is 2.",
  "Since the line passes through ~(2,2)~, ~k=2+2=4~.");
ask("Two contacts from an outside point","Two tangents to ~y=x^2+1~ pass through ~(0,-3)~. Find their two contact x coordinates in either order. Try target gradients of 4 and −4 to check.",hunt,start(2,4,4,0,0),[-2,2],
  "Use a variable contact input a. Both tangent lines must have intercept −3.","At a the tangent is ~y-(a^2+1)=2a(x-a)~. Its intercept is ~1-a^2~.",
  "Set ~1-a^2=-3~. This gives ~a=\\pm2~. The two gradients are −4 and 4.");

section("Change the curve, keep the method",undefined,12,[21,23,25,27],
  "For any differentiable function use the original equation to locate P and its derivative to determine direction. Check logarithm arguments and denominators. Trigonometric inputs are in radians. Keep exact coordinates until the final calculation.",
  ["A normal to an exponential","For ~y=e^x~ at zero the point is ~(0,1)~ and the tangent gradient is 1. The normal gradient is −1, so the normal is ~y=1-x~."]);
ask("Cross the origin","For ~y=\\sin x~ at zero, give the tangent and normal gradients in that order.",wave,start(0,1,1,0),[1,-1],
  "Differentiate in radians.","The tangent gradient is ~\\cos0=1~.",
  "The perpendicular direction has gradient ~-1/1=-1~.","ordered");
ask("Keep π in the intercept","At ~x=\\frac{\\pi}{2}~ on ~y=\\cos x~, the normal has equation ~y=x+k\\pi~. Find k.",wave,start(6,2,1,0),"-1/2",
  "Use the exact input in the point-gradient equation.","At ~(\\pi/2,0)~ the tangent gradient is ~-\\sin(\\pi/2)=-1~, so the normal gradient is 1.",
  "Therefore ~y=x-\\pi/2~, giving ~k=-1/2~.");
ask("Locate the first vertical normal","For ~y=\\sin(2x)~, the first vertical normal to the right of zero is ~x=k\\pi~. Find k.",wave,start(3,3,1,0),"1/4",
  "Use the first positive zero of the gradient.","The derivative is ~2\\cos(2x)~. Its first positive zero occurs when ~2x=\\pi/2~.",
  "Thus ~x=\\pi/4~. The tangent there is horizontal, and ~k=1/4~.");
ask("Double the exponential rate","The normal to ~y=e^{2x}~ at zero meets the x-axis. Find the x coordinate of this meeting.",mix,start(0,1,1,0),2,
  "Keep the factor of 2 from the chain rule.","At ~(0,1)~ the gradient is ~2e^0=2~, so the normal is ~y=1-x/2~.",
  "Set ~y=0~ to find ~x=2~.");
ask("Use a logarithmic point","Give the gradient and y-intercept of the normal to ~y=\\ln(x+3)~ at ~x=-2~ in order.",mix,start(-4,2,1,0),[-1,-2],
  "The argument is 1, so the height is zero.","At ~(-2,0)~ the gradient is ~1/(x+3)=1~. The normal gradient is −1.",
  "Use ~y=-(x+2)~ to get intercept −2.","ordered");
ask("Find the flat product","For ~y=xe^x~, a vertical normal has equation ~x=a~. Find a.",mix,start(-2,3,1,0),-1,
  "Apply the product rule before setting the tangent gradient to zero.","The gradient is ~e^x+xe^x=(1+x)e^x~.",
  "The exponential factor is positive. Hence ~1+x=0~ and the normal is ~x=-1~.");
ask("Use the reciprocal curve","The normal to ~y=1/(x+3)~ at ~x=-1~ is ~y=nx+c~. Find n and c in order.",mix,start(-2,4,1,0),[4,"9/2"],
  "The tangent has a small negative gradient here.","At ~(-1,1/2)~ the tangent gradient is ~-1/(x+3)^2=-1/4~. The normal gradient is 4.",
  "Use ~y-1/2=4(x+1)~. The intercept is ~4+1/2=9/2~.","ordered");

section("Exit check",undefined,6,[28,29,30],
  "Check the point, then the direction. Substituting the point tests the intercept. Multiplying two finite perpendicular gradients tests the sign and reciprocal. Handle vertical normals separately.",
  ["Test a proposed equation","At ~(1,2)~ the curve ~y=x^2+1~ has tangent gradient 2. A proposed normal ~y=-x/2+1~ has the right slope but gives height ~1/2~ at 1. The correct intercept is ~5/2~."]);
ask("Exit · find a rising normal","At zero on ~y=x^3-3x~, what is the gradient of the normal?",normal,start(0,5,1,0),"1/3",
  "Check the direction of the tangent first.","The tangent gradient is ~3(0)^2-3=-3~.",
  "The normal gradient is ~-1/(-3)=1/3~.");
ask("Exit · a prescribed normal","A normal to ~y=x^2-2x+3~ is parallel to ~2x+4y=7~. Give the contact x coordinate and the y-intercept of the normal in order.",hunt,start(0,1,2,1,0),[2,4],
  "Convert the given line into slope form and find the required tangent gradient.","The normal gradient is ~-1/2~, so ~2x-2=2~. This gives ~x=2~ and the point ~(2,3)~.",
  "The normal is ~y-3=-\\frac12(x-2)~, so its y-intercept is 4.","ordered");
ask("Exit · a quotient at its zero","At ~x=-1~ on ~y=\\frac{x+1}{x+3}~, give the tangent gradient and the y-intercept of the normal in order.",mix,start(-2,5,1,0),["1/2",-2],
  "Use the quotient rule to find the tangent gradient.","The point is ~(-1,0)~ and the gradient is ~\\frac{(x+3)-(x+1)}{(x+3)^2}=\\frac12~.",
  "The normal slope is −2, so ~y=-2(x+1)~. Its intercept is −2.","ordered");

export const amTangentNormalsDeck=assemble(additionalLessons[97],groups,cards,{model:tangent,seed:start(2,1,0,0)},{
  hook:"A line can have the right gradient and still miss the curve at the chosen input. What else fixes it?",
  objective:"Use derivatives to determine gradients and equations of tangents and normals, including vertical normals and unknown points of contact.",
  success:"I can use both the point and gradient, handle a horizontal tangent and work backwards from a direction or an intercept.",
  codes:"0606 · 14.5 · Gradients, tangents and normals",
  homework:"Find both line equations for ~y=x^2+2x~ at 2. Find the contact points of the two horizontal tangents to ~y=x^3-12x~. Find the normal to ~y=\\ln x~ at 1.",
  examples,notes:[
    ["Point","Substitute into the original curve to find the height."],
    ["Tangent","Evaluate the derivative at the same input."],
    ["Normal","Use the negative reciprocal for a non-zero tangent gradient."],
    ["Vertical line","A horizontal tangent gives a vertical normal."],
    ["Reverse problems","Check every candidate point in the original condition."]
  ]
});
