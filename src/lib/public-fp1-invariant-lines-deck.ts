import {advancedLessons} from "./public-advanced-lessons";
import type {FP1InvariantLinesModel} from "./public-fp1-invariant-lines-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1InvariantLinesModel>();
const a="fp1LineSlope",b="fp1LineVertical",c="fp1LineCollapse",d="fp1LineOffset",e="fp1LineParameter";
const start=(...v:number[])=>[...v,0];

section("Follow a direction",undefined,10,[1,2,4],
  "Use a column vector along a line through the origin O. Its image must be a non-zero multiple of that vector. A negative multiple is allowed.",
  ["The points move but the line stays","For ~X=3x+y, Y=x+3y~ a point ~(t,-t)~ goes to ~(2t,-2t)~. As t ranges over the real numbers the image covers the entire line ~y=-x~. Only O stays still on this line."]);
ask("Track a point on a diagonal","For ~X=2x+y, Y=x+2y~, give the image coordinates of ~(3,3)~ in order.",
  a,start(1,0),[9,9],"Use the same original coordinates in both equations.",
  "Substitute ~x=y=3~ to get ~X=6+3~ and ~Y=3+6~.",
  "The image is ~(9,9)~, still on the original diagonal.","ordered");
ask("Find both slopes","Find in increasing order the gradients of the invariant lines through O for ~M=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}~.",
  a,start(-1,0),[-1,1],"Require ~Y=mX~ on the image of ~(1,m)~.",
  "We need ~1+2m=m(2+m)~, so ~m^2=1~.",
  "Both roots ~-1,1~ give non-zero images. The vertical direction maps to ~(1,2)~, so there is no missing vertical line.","ordered");
ask("A line changes direction","The transformation ~X=2x+y, Y=x+2y~ acts on ~y=2x~. Find the gradient of the image.",
  a,start(2,0),"5/4","Map one non-zero point. O remains fixed.",
  "The point ~(1,2)~ goes to ~(4,5)~.",
  "The image passes through O and has gradient ~5/4~, so the original line is not invariant.");
ask("No real roots","How many real invariant lines through O does ~X=x-y, Y=x+y~ have?",
  a,start(1,1),0,"Check the vertical direction separately.",
  "For finite slope m we need ~1+m=m(1-m)~, or ~m^2=-1~.",
  "There is no real solution. The direction ~(0,1)~ maps to ~(-1,1)~, which is not vertical.");
ask("A reversed direction","A linear map takes ~(1,-1)~ to ~(-4,4)~. What happens to ~y=-x~?",
  a,start(-1,0),"The whole line is invariant and only O is fixed on it","Consider the image of every real multiple of the given point.",
  "The parameter t in ~(t,-t)~ is replaced by ~-4t~, which ranges over all real numbers.",
  "A fixed point requires ~-4t=t~, giving only ~t=0~. Reversing the direction still preserves the line.",["Every point is fixed","The whole line is invariant and only O is fixed on it","The line collapses to O","The image is a perpendicular line"]);

section("Include vertical lines",undefined,10,[6,7,9,10],
  "Write a vertical candidate as ~(h,t)~. Test the first coordinate for every t and check the range of the second.",
  ["An entire family","With ~X=x, Y=3x-2y~, the image of ~(h,t)~ is ~(h,3h-2t)~. For any target height r take ~t=(3h-r)/2~. Every vertical line is mapped onto itself."]);
ask("Slide on a vertical line","Under ~X=x, Y=x+y~, a point ~(2,-5)~ moves along ~x=2~. What is its new height?",
  b,start(2,0),-3,"The first coordinate stays unchanged.",
  "The height gains the original x-coordinate.",
  "It becomes ~2-5=-3~.");
ask("A preimage on the same line","Under ~X=x, Y=x+y~, which height on ~x=-1~ maps to height 6?",
  b,start(-1,0),7,"Write the original point as ~(-1,t)~.",
  "The new height is ~t-1~. Set ~t-1=6~.",
  "This gives ~t=7~, and the point ~(-1,7)~ maps to ~(-1,6)~.");
ask("Vertical becomes oblique","Under ~X=2x+y, Y=y~ find the Y-intercept of the image of ~x=1~.",
  b,start(1,1),-2,"Eliminate the starting height.",
  "Write ~X=2+t, Y=t~.",
  "Then ~Y=X-2~, so the intercept is ~-2~.");
ask("A hidden vertical solution","How many invariant lines through O are there for ~X=x, Y=4x+y~?",
  b,start(0,0),1,"Test the y-axis even if the slope equation has no roots.",
  "The slope equation ~4+m=m~ is impossible for finite m.",
  "For ~x=0~ we get ~(0,y)~ unchanged. The y-axis is the only solution.");
ask("One invariant vertical line","For ~X=-2x, Y=x+3y~ find h if ~x=h~ is invariant.",
  b,start(-2,0),0,"Compare the constant first coordinates.",
  "The image has ~X=-2h~, so ~-2h=h~ gives ~h=0~.",
  "The image height ~3t~ takes every real value, confirming the y-axis.");

section("Reject collapse",undefined,11,[11,12,14,15],
  "Solving the parallelism equation only gives candidates. Test that the image contains more than one point.",
  ["A spurious root","For ~X=2x-y, Y=6x-3y~ we have ~Y=3X~. The condition ~Y=mX~ gives ~(3-m)(2-m)=0~ at ~(1,m)~. Slope 2 maps to O. Only slope 3 gives the full line back."]);
ask("A vanished direction","For ~X=x-y, Y=2x-2y~ find the slope of the line through O whose image is a single point.",
  c,start(1,0),1,"Solve for the zero image.",
  "We need ~x-y=0~. The second coordinate is then automatically zero.",
  "Every point on ~y=x~ maps to O. This is the line of slope 1.");
ask("A surviving slope","Find the gradient of the invariant line through O for ~X=x-y, Y=2x-2y~.",
  c,start(2,0),2,"All images satisfy the same linear relation.",
  "Every image lies on ~Y=2X~. Along ~y=2x~ we get ~X=-x~.",
  "All values of X occur. The gradient is 2, whereas ~y=x~ gives just O.");
ask("Collapse away from O","Give the image point of the entire line ~y=3-x~ under ~X=x+y, Y=2x+2y~. Give X then Y.",
  c,start(-1,1),[3,6],"Substitute the equation of the line directly.",
  "On this line ~x+y=3~.",
  "Hence ~X=3, Y=6~ regardless of x.","ordered");
ask("Stretch on the surviving line","Under ~X=x+y, Y=2x+2y~, what signed multiplier takes ~(1,2)~ to its image?",
  c,start(2,1),3,"Compare the first coordinates and then confirm the second.",
  "The image of ~(1,2)~ is ~(3,6)~.",
  "Both entries are multiplied by 3.");
ask("A second collapse","A transformation has ~X=3x-y, Y=9x-3y~. How many real straight lines are mapped onto themselves?",
  c,start(0,0),0,"Identify the only line that could contain a whole image.",
  "All images lie on ~Y=3X~. The only candidate is ~y=3x~.",
  "Every point of this line maps to O, so no line is mapped onto itself.");

section("Test a parallel family",undefined,10,[16,17,19],
  "For ~y=mx+b~ substitute a general point into both image coordinates. Require ~Y-mX=b~ identically and ensure the image covers the line.",
  ["Reflection separates two cases","For ~X=-x, Y=y~, the line ~y=b~ is invariant for every b. In contrast ~x=h~ maps to ~X=-h~. Only ~h=0~ works for a vertical line."]);
ask("A moving point on a fixed line","For ~X=y, Y=2y-x~ give the image of ~(1,3)~ on ~y=x+2~. Enter X then Y.",
  d,start(2,0),[3,5],"Evaluate both expressions and compare the difference.",
  "Here ~X=3~ and ~Y=6-1=5~.",
  "The result ~(3,5)~ still satisfies ~Y-X=2~.","ordered");
ask("Read the displacement","For ~X=y, Y=2y-x~, every point on ~y=x-2~ moves by the same vector. Give its two components in order.",
  d,start(-2,0),[-2,-2],"Subtract the original point from its image.",
  "A point ~(t,t-2)~ goes to ~(t-2,t-4)~.",
  "Subtracting gives ~(-2,-2)~. The new first coordinate ranges over the real numbers.","ordered");
ask("Reflection changes the intercept","Find the intercept on the Y-axis of the image of ~y=x+5~ under ~X=y, Y=x~.",
  d,start(1,1),-5,"Compare ~Y-X~ with ~y-x~.",
  "We have ~Y-X=x-y=-5~.",
  "Hence ~Y=X-5~. The slope is preserved but the intercept is now ~-5~.");
ask("Which parallel lines survive?","Which lines of the form ~y=x+b~ are invariant under ~X=y, Y=x~?",
  d,start(0,1),"~b=0~ only","Require equality of both intercepts.",
  "The image line is ~Y=X-b~, since the two coordinates exchange places.",
  "Equality gives ~-b=b~, hence ~b=0~. Every point of that diagonal is fixed.",["All real b","Only non-zero b","~b=0~ only","No real b"]);
ask("An entire sliding family","Under ~X=3x-2y, Y=2x-y~, find the signed horizontal displacement on ~y=x-4~.",
  d,start(-1,0),8,"Calculate ~X-x~.",
  "Use ~y=x-4~ to get ~X=x+8, Y=x+4~.",
  "The horizontal displacement is 8 and ~Y-X=-4~, preserving the given line.");

section("Recover a missing parameter",undefined,12,[21,22,24,26],
  "Use the coefficient of the variable to match direction and the constant term to match position. Check both whenever the offset is non-zero.",
  ["Fit a non-central line","For ~X=3x, Y=kx+y~ on ~y=4x-2~, we get ~Y=(k+4)x-2~. We need ~Y=4X-2=12x-2~. Thus ~k=8~ and every X occurs."]);
ask("Fit the rising line","For which k does ~X=2x, Y=kx+y~ preserve ~y=2x+1~?",
  e,start(2,0),2,"Use ~Y=2X+1~ for all x on the line.",
  "Substitution gives ~(k+2)x+1=4x+1~.",
  "Hence ~k=2~. The first coordinate ~2x~ ranges over all real numbers.");
ask("Fit the falling line","For ~X=2x, Y=kx+y~ choose k so the image of ~y=1-x~ is itself.",
  e,start(-1,1),-1,"Use the slope of the falling line.",
  "The image satisfies ~Y=(k-1)x+1~. We need ~Y=-2x+1~.",
  "Thus ~k-1=-2~, so ~k=-1~. No point on the line is missed since ~X=2x~.");
ask("Measure a mismatch","For ~X=2x, Y=y~, find the gradient of the image of ~y=2x+1~.",
  e,start(0,0),1,"Replace x with half the new coordinate X.",
  "The height is ~Y=2(X/2)+1~.",
  "This reduces to ~Y=X+1~, of gradient 1.");
ask("First solve the slope equation","For which k is the line ~y=3x~ invariant under ~X=4x, Y=kx+2y~?",
  e,start(1,0),6,"There is no intercept condition for this line through O.",
  "On that line ~Y=(k+6)x~. This must equal ~3X=12x~.",
  "The result is ~k=6~ and the direction is scaled by 4.");
ask("Now test the intercept","How many real values of k preserve ~y=3x+1~ under ~X=4x, Y=kx+2y~?",
  e,start(1,0),0,"Test the point where x vanishes before solving for k.",
  "The point ~(0,1)~ goes to ~(0,2)~ independently of k.",
  "That image is off the given line. No choice of k can work.");
ask("Two missing entries","For ~X=ax, Y=6x+by~ the line ~y=-2x+3~ is invariant. Find a then b.",
  e,start(-2,1),[-2,1],"Compare the constant term before comparing coefficients.",
  "We need ~(6-2b)x+3b=-2ax+3~. Thus ~b=1~.",
  "Now ~4=-2a~, giving ~a=-2~. The non-zero first factor ensures full coverage.","ordered");
ask("Recover the family","For ~X=5x, Y=6x+y~, find the gradient m for which every line ~y=mx+b~ is invariant.",
  e,start(2,0),"3/2","Write the condition for arbitrary b.",
  "On the source line ~Y=(6+m)x+b~. Compare with ~mX+b=5mx+b~.",
  "Solving ~4m=6~ gives ~m=3/2~. Since ~X=5x~, each entire line is covered.");

section("Exit check",undefined,7,[28,29,30],
  "Decide whether the main risk is a missed vertical, a zero direction or an untested offset.",
  ["Two axes and no other lines","With ~X=2x, Y=-3y~, the finite slope condition ~-3m=2m~ gives only ~m=0~. A horizontal offset would require ~-3b=b~. The vertical condition is ~2h=h~. Thus only the axes are invariant."]);
ask("Exit · two finite slopes","Give in increasing order the invariant gradients through O for ~X=x+y, Y=6x+2y~.",
  a,start(-2,0),[-2,3],"Use the image of ~(1,m)~.",
  "The equation ~6+2m=m(1+m)~ simplifies to ~(m+2)(m-3)=0~.",
  "The roots are ~-2,3~. Both give non-zero directions and the vertical direction maps to ~(1,2)~.","ordered");
ask("Exit · a singular matrix","For ~X=2x+y, Y=-2x-y~ find the gradient of the only invariant straight line.",
  c,start(3,1),-1,"Identify the line containing all images.",
  "All images satisfy ~Y=-X~. On ~y=-x~ we have ~X=x~, so this whole line is fixed.",
  "The gradient is ~-1~. Slope ~-2~ would give a zero direction.");
ask("Exit · preserve an offset","For which k does ~X=y, Y=-x+ky~ map ~y=x+3~ onto itself?",
  d,start(1,1),2,"Substitute ~y=x+3~ into ~Y-X~.",
  "We need ~(k-2)x+3(k-1)=3~ for every x.",
  "This gives ~k=2~. The constant then agrees and ~X=x+3~ takes all real values.");

export const fp1InvariantLinesDeck=assemble(advancedLessons.find(l=>l.id==="fp1InvariantLines")!,groups,cards,{model:a,seed:start(1,0)},{
  hook:"Can a straight line keep its position even when none of its points stays in place?",
  objective:"Test finite and vertical directions, exclude point images and decide whether an offset line maps onto itself.",
  success:"I can check a whole line with a general point and justify that its image covers the line.",
  codes:"9231 Further Pure Mathematics 1 · 1.4 Matrices · Invariant lines",
  homework:"Find all invariant lines for ~X=2x+y, Y=3y~. Find the image of ~y=2x-5~ under ~X=2x-y, Y=4x-2y~. Find a and b if ~X=ax, Y=8x+by~ preserves ~y=4x-3~.",
  examples,notes:[
    ["Direction","A non-zero multiple of the direction vector is needed. Its sign may change."],
    ["Vertical case","Map ~(h,t)~ and require ~X=h~ for every t with all heights possible."],
    ["Collapse","A zero direction image gives a point, even if the slope equation holds."],
    ["Offset","Require ~Y-mX=b~ all along ~y=mx+b~."],
    ["Coverage","A non-zero coefficient of the line parameter ensures that the whole image line is reached."]
  ]
});
