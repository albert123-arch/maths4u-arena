import {advancedLessons} from "./public-advanced-lessons";
import type {FP1PolarExtremaModel} from "./public-fp1-polar-distances-tangents-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1PolarExtremaModel>();
const a="fp1PolarDistance",b="fp1PolarBoundary",c="fp1PolarCusp",d="fp1PolarSlope",e="fp1PolarPeak";
const start=(...v:number[])=>[...v,0];

section("Choose the quantity",undefined,10,[1,2,4],
  "For ~r\\ge0~, distance from O is r. Perpendicular distances from the horizontal and vertical axes are ~\\lvert y\\rvert~ and ~\\lvert x\\rvert~. All angles are in radians.",
  ["A point below the axis","A polar point ~(8,-\\pi/3)~ has ~x=4~ and ~y=-4\\sqrt3~. Its distance from O is 8, its distance from the horizontal axis is ~4\\sqrt3~ and its distance from the vertical axis is 4. The check ~4^2+(4\\sqrt3)^2=64~ confirms the two projections."]);
ask("Distance from the pole","On ~r=3+2\\sin\\theta~, find the distance from O at ~\\theta=-\\pi/2~.",
  a,start(-3,0),1,"Use the polar radius directly.",
  "The sine of the angle is ~-1~.",
  "The distance is ~3-2=1~.");
ask("A signed projection","At ~\\theta=-\\pi/6~ on ~r=3-2\\sin\\theta~, give the y-coordinate followed by the perpendicular distance from the horizontal axis.",
  a,start(-1,1),[-2,2],"Multiply r by the sine before taking the magnitude.",
  "The radius is ~3-2(-1/2)=4~ and the height is ~4(-1/2)=-2~.",
  "The distance is the magnitude of the height, so it equals 2.","ordered");
ask("Distance from the vertical axis","A point has polar coordinates ~(9,2\\pi/3)~. What is its perpendicular distance from the y-axis?",
  a,start(2,0),"9/2","Use the horizontal component.",
  "The x-coordinate is ~9\\cos(2\\pi/3)=-9/2~.",
  "Its magnitude is ~9/2~.");
ask("A maximum without calculus","Find the greatest perpendicular distance from the horizontal axis for ~r=3-2\\sin\\theta~ over a full turn.",
  a,start(-3,1),5,"Bound the distance by r and exhibit equality.",
  "Always ~\\lvert y\\rvert\\le r\\le5~.",
  "At ~\\theta=3\\pi/2~ the point is ~(0,-5)~, attaining the bound.");
ask("Recover the opposite extreme","On the full curve ~r=5+3\\sin\\theta~, find the difference between the greatest and least distances from O.",
  a,start(3,0),6,"The sine takes both endpoint values.",
  "The greatest radius is 8 and the least is 2.",
  "The difference is ~8-2=6~.");

section("Include the endpoints",undefined,10,[6,7,9,10],
  "Form the required projection as a function of θ and compare all candidates in the permitted interval.",
  ["A highest point before the end","For ~r=6\\cos\\theta~, ~0\\le\\theta\\le\\pi/3~, the height is ~y=3\\sin(2\\theta)~. Its derivative vanishes at ~\\pi/4~. The heights at the start, stationary point and end are ~0,3,3\\sqrt3/2~. Thus the highest point is ~(3,3)~, even though the radius is greatest at zero."]);
ask("Write the height","On ~r=4\\cos\\theta~, write ~y=k\\sin(2\\theta)~. Find k.",
  b,start(3,0),2,"Substitute for r in the vertical projection.",
  "The height is ~4\\cos\\theta\\sin\\theta~.",
  "The double-angle identity gives ~y=2\\sin(2\\theta)~.");
ask("Stationary height","For ~r=4\\cos\\theta~, ~0<\\theta<\\pi/2~, express the angle of greatest height as ~k\\pi~. Give k.",
  b,start(4,0),"1/4","Maximise the sine of twice the angle.",
  "The function ~2\\sin(2\\theta)~ reaches its upper bound at ~2\\theta=\\pi/2~.",
  "Dividing by two gives ~\\theta=\\pi/4~.");
ask("A shortened interval","Find the greatest y-coordinate of ~r=4\\cos\\theta~ for ~0\\le\\theta\\le\\pi/6~. Enter its square.",
  b,start(6,1),3,"The full-arc maximum is outside this interval.",
  "The derivative ~4\\cos(2\\theta)~ stays positive, so the endpoint wins.",
  "At ~\\pi/6~ the height is ~2\\sin(\\pi/3)=\\sqrt3~, whose square is 3.");
ask("Check the winning endpoint","For the same rule ~r=4\\cos\\theta~, calculate ~\\mathrm dy/\\mathrm d\\theta~ at ~\\pi/6~.",
  b,start(6,1),2,"An endpoint maximum need not have zero derivative.",
  "Differentiate ~y=2\\sin(2\\theta)~ to get ~4\\cos(2\\theta)~.",
  "At the endpoint this is ~4\\cos(\\pi/3)=2~.");
ask("Optimise a horizontal coordinate","For ~r=6\\sin\\theta~ with ~0\\le\\theta\\le\\pi/2~, give the Cartesian coordinates ~x,y~ at the greatest x-coordinate.",
  b,start(1,0),[3,3],"Write ~x=3\\sin(2\\theta)~.",
  "The maximum 3 occurs at ~\\theta=\\pi/4~.",
  "Here sine and cosine are equal, so y also equals 3.","ordered");

section("Differentiate a cardioid",undefined,11,[11,12,14,15],
  "Use ~x'=r'\\cos\\theta-r\\sin\\theta~ and ~y'=r'\\sin\\theta+r\\cos\\theta~. A prime denotes differentiation with respect to θ.",
  ["Locate the highest point","For ~r=2(1+\\cos\\theta)~ on ~[0,\\pi]~, ~y'=2(\\cos\\theta+\\cos2\\theta)=2(2\\cos\\theta-1)(\\cos\\theta+1)~. At ~\\pi/3~ the derivative changes from positive to negative. Both endpoints have zero height. The highest point is ~(3/2,3\\sqrt3/2)~ and its radius is 3."]);
ask("Recover the stationary cosine","For ~r=2(1+\\cos\\theta)~, solve ~y'=0~ at an interior point of ~0<\\theta<\\pi~. Give the value of ~\\cos\\theta~.",
  c,start(4,0),"1/2","Write the double-angle cosine in terms of the single cosine.",
  "Put ~u=\\cos\\theta~. The equation becomes ~2u^2+u-1=0~.",
  "Factoring gives ~(2u-1)(u+1)=0~. The root ~-1~ is an endpoint, leaving ~1/2~.");
ask("Compare radial and vertical maxima","For the upper half of ~r=2(1+\\cos\\theta)~, how much larger is the greatest radius than the radius at the highest point?",
  c,start(4,0),1,"Find the two different angles first.",
  "The greatest radius is 4 at zero. The highest point occurs when ~\\cos\\theta=1/2~ since ~y'=2(2\\cos\\theta-1)(\\cos\\theta+1)~ changes sign there.",
  "Its radius is 3, leaving a difference of one.");
ask("Find a slope","On ~r=2(1+\\cos\\theta)~, calculate ~\\mathrm dy/\\mathrm dx~ at ~\\theta=\\pi/2~.",
  c,start(6,0),1,"Find both parameter derivatives.",
  "Here ~r=2~ and ~r'=-2~, so ~x'=-2~ and ~y'=-2~.",
  "The gradient is ~y'/x'=1~.");
ask("When both derivatives vanish","What is the tangent at the cusp of ~r=2(1+\\cos\\theta)~ at ~\\theta=\\pi~?",
  c,start(12,0),"The x-axis","Consider the chord from the pole instead of dividing zero by zero.",
  "Near π, the chord has slope ~y/x=\\tan\\theta~.",
  "The limiting slope is zero through O, giving the x-axis.",["The y-axis","The x-axis","The line ~y=x~","No limiting tangent exists"]);
ask("Reflect the height problem","For ~r=2(1-\\cos\\theta)~ on ~[0,\\pi]~, at what value of ~\\cos\\theta~ does y reach its maximum?",
  c,start(8,1),"-1/2","Reflect the original cardioid in the y-axis.",
  "The derivative is ~2(\\cos\\theta-\\cos2\\theta)~. Its roots satisfy ~(1-\\cos\\theta)(2\\cos\\theta+1)=0~.",
  "The interior solution is ~-1/2~. Both endpoints give zero height.");

section("Classify the tangent",undefined,10,[16,17,19],
  "Check both parameter derivatives. A zero denominator with non-zero numerator gives a vertical tangent.",
  ["A point on a circle","For ~r=4\\sin\\theta~, write ~x=2\\sin2\\theta~ and ~y=2-2\\cos2\\theta~. Thus ~x'=4\\cos2\\theta~ and ~y'=4\\sin2\\theta~. At ~\\theta=\\pi/4~ the point is ~(2,2)~ with derivatives 0 and 4. Its tangent is ~x=2~ and its normal is ~y=2~."]);
ask("A vertical tangent","On ~r=4\\sin\\theta~ at ~\\pi/4~, give the constant k in the tangent line ~x=k~.",
  d,start(2,0),2,"A vertical tangent keeps x fixed.",
  "The derivatives are ~x'=4\\cos(\\pi/2)=0~ and ~y'=4~.",
  "The point has ~x=2\\sin(\\pi/2)=2~, so the line is ~x=2~.");
ask("A horizontal tangent","On ~r=4\\sin\\theta~ at ~\\pi/2~, give the constant k in the tangent ~y=k~.",
  d,start(4,0),4,"Check that the horizontal derivative is non-zero.",
  "At this angle ~x'=-4~ and ~y'=0~.",
  "The ordinate is ~4\\sin^2(\\pi/2)=4~.");
ask("A sloping tangent","Find the tangent gradient to ~r=4\\sin\\theta~ at ~\\theta=\\pi/8~.",
  d,start(1,0),1,"Use the ratio of the derivatives of the two projections.",
  "The gradient is ~4\\sin(2\\theta)/(4\\cos(2\\theta))~.",
  "At ~\\pi/8~ it is ~\\tan(\\pi/4)=1~.");
ask("Turn through a right angle","Find the normal gradient to ~r=4\\sin\\theta~ at ~\\theta=\\pi/8~.",
  d,start(1,1),-1,"First calculate the tangent gradient.",
  "At this angle ~y'/x'=\\tan(\\pi/4)=1~.",
  "A perpendicular line has gradient ~-1~.");
ask("Normal at a vertical tangent","For ~r=4\\sin\\theta~ at ~3\\pi/4~, give the equation of the normal.",
  d,start(6,1),"~y=2~","The normal goes through the centre and the point.",
  "The point is ~(-2,2)~ and the circle centre is ~(0,2)~.",
  "The connecting line is horizontal at ~y=2~.",["~x=-2~","~x=2~","~y=-2~","~y=2~"]);

section("Compare three extrema on a petal",undefined,12,[21,22,24,26],
  "For ~r=4\\sin(2\\theta)~, ~0\\le\\theta\\le\\pi/2~, find where r, x and y are greatest.",
  ["Optimise the vertical projection","Here ~y=8\\sin^2\\theta\\cos\\theta~ so ~y'=8\\sin\\theta(2-3\\sin^2\\theta)~. At the interior maximum ~\\sin^2\\theta=2/3~. The sign changes from positive to negative and both endpoint heights are zero. Substituting ~\\cos\\theta=1/\\sqrt3~ gives the maximum height ~16/(3\\sqrt3)~."]);
ask("Locate the tip","For the petal ~r=4\\sin2\\theta~, ~0\\le\\theta\\le\\pi/2~, find the greatest value of r.",
  e,start(3,0),4,"Look at the sine of twice the angle.",
  "The doubled angle ranges from zero to π.",
  "The sine reaches one at ~\\theta=\\pi/4~, giving radius 4.");
ask("Evaluate the stationary factor","At the highest point of the same first-quadrant petal ~r=4\\sin2\\theta~, find ~\\cos^2\\theta~.",
  e,start(4,0),"1/3","Use the interior root of ~y'=8\\sin\\theta(2-3\\sin^2\\theta)~.",
  "The positive sine satisfies ~\\sin^2\\theta=2/3~.",
  "Therefore ~\\cos^2\\theta=1-2/3=1/3~.");
ask("Place the rightmost point","At the rightmost point of ~r=4\\sin2\\theta~ in the first quadrant, find ~\\sin^2\\theta~.",
  e,start(2,1),"1/3","Form x first.",
  "Since ~x=8\\sin\\theta\\cos^2\\theta~, its derivative is ~8\\cos\\theta(1-3\\sin^2\\theta)~.",
  "It changes from positive to negative when ~\\sin^2\\theta=1/3~.");
ask("Test a tempting guess","At the tip ~\\theta=\\pi/4~ of ~r=4\\sin2\\theta~, what is the tangent gradient?",
  e,start(3,0),-1,"At a radial maximum ~r'=0~.",
  "Here ~x'=-r\\sin\\theta~ and ~y'=r\\cos\\theta~.",
  "At ~\\pi/4~ the ratio is ~-1~. The tip is not the highest point.");
ask("Keep the height exact","For ~r=4\\sin2\\theta~ in the first quadrant the maximum height is ~k/(3\\sqrt3)~. Find k.",
  e,start(4,0),16,"Use ~\\sin^2\\theta=2/3~ and positive cosine at the maximum.",
  "Substitute into ~y=8\\sin^2\\theta\\cos\\theta~.",
  "This gives ~8(2/3)(1/\\sqrt3)=16/(3\\sqrt3)~.");
ask("Check a numerical angle","Give the angle of the highest point on the first-quadrant petal ~r=4\\sin2\\theta~ to three decimal places in radians.",
  e,start(4,0),"0.955","Use the positive sine at the interior maximum.",
  "The condition ~\\sin^2\\theta=2/3~ gives ~\\theta=\\sin^{-1}\\sqrt{2/3}~.",
  "This is approximately 0.955317 radians, which rounds to 0.955.","precision");
ask("Put the points in order","For ~r=4\\sin2\\theta~ in the first quadrant, which point is reached first as the angle increases from zero?",
  e,start(2,1),"The rightmost point","Compare the squared sines of the three angles.",
  "The rightmost, tip and highest points give squared sines ~1/3,1/2,2/3~ respectively.",
  "The sine increases on this interval, so the rightmost point occurs first.",["The highest point","The rightmost point","The petal tip","All three coincide"]);

section("Exit check",undefined,7,[28,29,30],
  "Test an axis distance, a boundary maximum and a tangent.",
  ["An independent check","For ~r=6~ on ~0\\le\\theta\\le\\pi/6~, the radius is constant. The height ~6\\sin\\theta~ increases to 3, since ~6\\cos\\theta>0~. At the endpoint the slope is ~-6\\cos\\theta/(6\\sin\\theta)=-\\sqrt3~. A maximum on a restricted arc need not have a horizontal tangent."]);
ask("Exit · distance","A polar point is ~(12,-\\pi/3)~. Find its distance from the vertical axis.",
  a,start(-2,0),6,"The vertical axis has equation ~x=0~.",
  "The horizontal projection is ~12\\cos(-\\pi/3)=6~.",
  "Its magnitude is six.");
ask("Exit · maximum height","Find the greatest height on ~r=10\\cos\\theta~ for ~0\\le\\theta\\le\\pi/12~. Give an exact fraction.",
  b,start(6,1),"5/2","Check whether ~\\pi/4~ belongs to the interval.",
  "The height ~5\\sin2\\theta~ increases throughout the given interval.",
  "The maximum at ~\\pi/12~ is ~5\\sin(\\pi/6)=5/2~.");
ask("Exit · slope at O","Find the gradient at O on ~r=4\\sin\\theta~ using the parameter value ~\\theta=0~.",
  d,start(0,0),0,"A zero radius alone does not imply a cusp.",
  "At zero, ~x'=4~ and ~y'=0~.",
  "Their ratio is zero. The tangent is horizontal.");

export const fp1PolarExtremaDeck=assemble(advancedLessons.find(l=>l.id==="fp1PolarExtrema")!,groups,cards,{model:a,seed:start(-3,0)},{
  hook:"Is the tip of a petal also its highest point? Test the idea with a moving tangent and two projections.",
  objective:"Optimise distances and coordinates on polar curves and justify ordinary, vertical and limiting tangents.",
  success:"I can choose the right expression to differentiate, include the endpoints and check whether a slope ratio is valid.",
  codes:"9231 Further Pure Mathematics 1 · 1.5 Polar coordinates · Distances and tangents",
  homework:"For ~r=6\\sin\\theta~ on ~[0,\\pi]~, find the greatest height and the greatest distance from the y-axis. Determine both vertical tangents. Restrict the interval to ~[0,\\pi/6]~ and find the new greatest height.",
  examples,notes:[
    ["Distance","Use r for distance from O, ~\\lvert y\\rvert~ from the x-axis and ~\\lvert x\\rvert~ from the y-axis."],
    ["Candidates","Compare endpoints and stationary points of the chosen expression."],
    ["Horizontal","Require ~y'=0~ and ~x'\\ne0~ for the regular test."],
    ["Vertical","Require ~x'=0~ and ~y'\\ne0~ for the regular test."],
    ["Cusp","If both derivatives vanish, investigate the limiting chord direction."]
  ]
});
