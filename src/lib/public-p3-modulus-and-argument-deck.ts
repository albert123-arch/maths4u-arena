import {advancedLessons} from "./public-advanced-lessons";
import type {P3ComplexAnglesModel} from "./public-p3-modulus-and-argument-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3ComplexAnglesModel>();
const length="p3CXLength",angle="p3CXQuadrant",range="p3CXAngleRange",polar="p3CXRebuild",step="p3CXStep";
const start=(...v:number[])=>[...v,0];

section("Use the distance from the origin",undefined,9,[1,3,5],
  "The point for ~z=a+b\\mathrm i~ has horizontal coordinate a and vertical coordinate b. The modulus ~|z|=\\sqrt{a^2+b^2}~ is the distance to the origin. It is never negative. Since ~zz^*=a^2+b^2~, this product is the square of the modulus. The origin has modulus zero.",
  ["A reflected point","For ~z=-5+12\\mathrm i~, the squared distance is ~25+144=169~, giving ~|z|=13~. Reflecting across the real axis gives ~z^*=-5-12\\mathrm i~ with the same modulus, because changing the sign of a component does not affect its square."]);
ask("Read a right triangle","Find ~|4+3\\mathrm i|~.",
  length,start(8,0,0),5,"Use the two perpendicular components as side lengths.",
  "The squared distance is ~4^2+3^2=25~.",
  "Take the non-negative square root to obtain 5.");
ask("Read a squared modulus","For ~z=-7-2\\mathrm i~, find ~|z|^2~.",
  length,start(2,1,0),53,"Check whether the question requests the square of the modulus.",
  "The squared components are 49 and 4.",
  "Thus ~|z|^2=49+4=53~. The square root would give a different quantity.");
ask("Complete the real coordinate","Let ~z=x-12\\mathrm i~ with x real and ~|z|=13~. Find both possible real parts.",
  length,start(7,1,0),[-5,5],"The same radius can reach either side of the imaginary axis.",
  "The equation ~x^2+144=169~ gives ~x^2=25~.",
  "Both ~x=-5~ and ~x=5~ are valid.");
ask("Stay on the negative real axis","A point z is on the negative real axis and satisfies ~zz^*=81~. Find its real part.",
  length,start(1,0,1),-9,"On this axis the imaginary part vanishes.",
  "For a real value x, ~zz^*=x^2=81~ gives ~x=\\pm9~.",
  "Only ~x=-9~ lies on the specified half-axis.");
ask("A shifted modulus","The distance of ~z=3+4\\mathrm i~ from the point for ~1+\\mathrm i~ is d. Find ~d^2~.",
  length,start(6,0,0),13,"Subtract the reference point first.",
  "The difference is ~(3+4\\mathrm i)-(1+\\mathrm i)=2+3\\mathrm i~.",
  "The squared distance is ~2^2+3^2=13~.");

section("Choose the quadrant first",undefined,11,[6,7,9,10],
  "For a non-zero z the argument measures the turn from the positive real axis to the ray through its point. Anticlockwise is positive. Use the principal interval ~-\\pi<\\theta\\le\\pi~ unless another interval is specified. When both components are non-zero, find a reference angle ~\\alpha~ from ~\\tan\\alpha=\\left|\\frac ba\\right|~ and use the quadrant to select the correct turn.",
  ["A negative tangent","For ~z=-\\sqrt3+\\mathrm i~, the point is in quadrant II. The reference angle is ~\\frac\\pi6~ because ~\\tan\\frac\\pi6=\\frac1{\\sqrt3}~. The principal argument is ~\\pi-\\frac\\pi6=\\frac{5\\pi}6~. A calculator returning a negative angle has missed the quadrant."]);
ask("Equal component magnitudes","For ~z=-2+2\\mathrm i~, write the principal argument as ~k\\pi~. Find k.",
  angle,start(2,0,0),"3/4","The point is left of the imaginary axis and above the real axis.",
  "The reference angle is ~\\frac\\pi4~ because the component magnitudes match.",
  "In quadrant II the argument is ~\\pi-\\frac\\pi4=\\frac{3\\pi}4~, so ~k=\\frac34~.");
ask("Both signs negative","For ~z=-\\sqrt3-\\mathrm i~, the principal argument is ~k\\pi~. Find k.",
  angle,start(1,1,0),"-5/6","Find the acute angle with the negative real axis.",
  "The reference angle is ~\\frac\\pi6~. The point lies in quadrant III.",
  "A clockwise turn of ~\\frac{5\\pi}6~ reaches it. Hence ~k=-\\frac56~.");
ask("A clockwise turn","For ~z=1-\\sqrt3\\mathrm i~, find k if ~\\arg z=k\\pi~ in the principal interval.",
  angle,start(5,1,0),"-1/3","Use the fourth quadrant.",
  "The reference angle has tangent ~\\sqrt3~, so it is ~\\frac\\pi3~.",
  "The turn is clockwise. Thus ~\\arg z=-\\frac\\pi3~ and ~k=-\\frac13~.");
ask("A non-standard angle","Find the principal argument of ~-2+3\\mathrm i~ in radians, correct to three decimal places.",
  angle,start(2,0,1),"2.159","Use radian mode and keep the full reference angle until the end.",
  "The reference angle is ~\\tan^{-1}\\left(\\frac32\\right)~. The point is in quadrant II.",
  "Hence ~\\arg z=\\pi-\\tan^{-1}\\left(\\frac32\\right)=2.1587989\\ldots~ radians. This rounds to 2.159.","precision");
ask("Why two answers differ","A student finds ~\\tan^{-1}1=\\frac\\pi4~ for ~z=-3-3\\mathrm i~. Give the correct principal argument in degrees.",
  angle,start(1,1,1),-135,"The tangent ratio alone does not identify the quadrant.",
  "The point lies in quadrant III, so the 45 degree reference angle must be measured relative to the negative real axis.",
  "The principal turn is ~-180^\\circ+45^\\circ=-135^\\circ~.");

section("Check the requested interval",undefined,10,[11,12,14,15],
  "Adding a whole turn changes an angle by ~2\\pi~ while keeping the point fixed. For ~0\\le\\theta<2\\pi~, add ~2\\pi~ to a negative principal argument. In ~-\\pi<\\theta\\le\\pi~, the negative real axis has argument ~\\pi~. The origin has no argument because it gives no direction.",
  ["The same point in two intervals","The negative imaginary axis has argument ~-\\frac\\pi2~ in the principal interval. Adding ~2\\pi~ gives ~\\frac{3\\pi}2~ in the non-negative interval. These turns stop on the same ray."]);
ask("Use the non-negative interval","For ~z=-2-2\\mathrm i~, write its argument in ~0\\le\\theta<2\\pi~ as ~k\\pi~. Find k.",
  range,start(2,0,0),"5/4","Find the principal angle and add one full turn.",
  "The principal argument is ~-\\frac{3\\pi}4~.",
  "Add ~2\\pi~ to obtain ~\\frac{5\\pi}4~, so ~k=\\frac54~.");
ask("Choose the included endpoint","The number z is −7. Give k for ~\\arg z=k\\pi~ with ~-\\pi<\\arg z\\le\\pi~.",
  range,start(1,1,0),1,"Check which of the two half-turns is included.",
  "Either a positive or negative half-turn reaches the negative real axis.",
  "The interval includes ~\\pi~ and excludes ~-\\pi~. Thus ~k=1~.");
ask("The positive real axis","State the argument of 8 in the interval ~0\\le\\theta<2\\pi~, in radians.",
  range,start(7,1,1),0,"The positive real axis is the starting direction.",
  "The point requires no turn from the starting ray.",
  "Zero is included, whereas ~2\\pi~ is excluded. The answer is 0.");
ask("Move to the origin","What happens to the argument at ~z=0~?",
  range,start(4,1,0),"It is not defined","Think about the direction of a ray from the origin to itself.",
  "The distance is zero. No single ray is determined by a zero displacement.",
  "Hence the argument has no defined value at zero.",["It is always zero","It is always pi","It is not defined"]);
ask("Reflect and normalise","A non-zero number has principal argument ~\\frac{5\\pi}6~. Find k if its conjugate has argument ~k\\pi~ in ~0\\le\\theta<2\\pi~.",
  range,start(2,0,1),"7/6","Reflect the turn in the real axis, then adjust by a full turn.",
  "The reflected principal angle is ~-\\frac{5\\pi}6~.",
  "Adding ~2\\pi~ gives ~\\frac{7\\pi}6~, hence ~k=\\frac76~.");

section("Rebuild the Cartesian point",undefined,10,[16,18,20],
  "A radius r and angle ~\\theta~ locate the point with real part ~r\\cos\\theta~ and imaginary part ~r\\sin\\theta~. The radius is positive when an argument is specified. Check both component signs against the quadrant. Keep exact values for standard angles.",
  ["A point in quadrant II","For ~r=6~ and ~\\theta=\\frac{2\\pi}3~, the real part is ~6\\left(-\\frac12\\right)=-3~ and the imaginary part is ~6\\left(\\frac{\\sqrt3}2\\right)=3\\sqrt3~. The squared length ~9+27=36~ checks the radius."]);
ask("Use a vertical radius","A number has modulus 4 and principal argument ~\\frac\\pi2~. Give its real and imaginary parts.",
  polar,start(9,1,0),[0,4],"The ray lies on the positive imaginary axis.",
  "The real part is ~4\\cos\\frac\\pi2=0~.",
  "The imaginary part is ~4\\sin\\frac\\pi2=4~, giving ~0,4~.","ordered");
ask("An exact angle of sixty degrees","For ~r=4~ and ~\\theta=\\frac\\pi3~, write ~z=a+b\\sqrt3\\mathrm i~ with a and b rational. Find ~a,b~.",
  polar,start(8,1,0),[2,2],"The answer fields ask for coefficients.",
  "The real part is ~4\\left(\\frac12\\right)=2~.",
  "The imaginary part is ~4\\left(\\frac{\\sqrt3}2\\right)=2\\sqrt3~. Therefore ~a=2~ and ~b=2~.","ordered");
ask("A negative angle with a surd radius","For modulus ~5\\sqrt2~ and principal argument ~-\\frac{3\\pi}4~, give the real and imaginary parts.",
  polar,start(2,1,0),[-5,-5],"Both components must be negative.",
  "Here ~\\cos\\theta=\\sin\\theta=-\\frac{\\sqrt2}2~.",
  "Multiplying each by ~5\\sqrt2~ gives ~-5,-5~. The squared distance is 50 as required.","ordered");
ask("Recover a missing radius","A non-zero complex number has argument ~\\frac{5\\pi}6~ and imaginary part 7. Find its modulus.",
  polar,start(11,0,0),14,"The imaginary part is the radius times sine.",
  "From ~r\\sin\\frac{5\\pi}6=7~ we get ~\\frac r2=7~.",
  "Thus ~r=14~. The real part is negative, consistent with quadrant II.");
ask("Match a horizontal coordinate","A point has argument ~-\\frac{2\\pi}3~ and real part −3. Find the coefficient b in its imaginary part ~b\\sqrt3~.",
  polar,start(10,1,1),-3,"First determine r using cosine.",
  "The equation ~r\\left(-\\frac12\\right)=-3~ gives ~r=6~.",
  "The imaginary part is ~6\\left(-\\frac{\\sqrt3}2\\right)=-3\\sqrt3~, hence ~b=-3~.");

section("Use a difference as a displacement",undefined,13,[21,22,24,27],
  "Let a and b represent points A and B. The displacement from A to B is ~b-a~. Its length is ~|b-a|~ and, for distinct points, its direction is ~\\arg(b-a)~. Reversing the order preserves the length and turns the direction by a half-turn. Translate both points by the same number and their difference stays fixed.",
  ["Reverse a step","From ~a=2-\\mathrm i~ to ~b=-1+2\\mathrm i~, the displacement is ~-3+3\\mathrm i~. It has length ~3\\sqrt2~ and principal argument ~\\frac{3\\pi}4~. Returning gives ~3-3\\mathrm i~, with the same length and principal argument ~-\\frac\\pi4~."]);
ask("Distance between two points","Let ~a=-2-\\mathrm i~ and ~b=2+2\\mathrm i~. Find ~|b-a|~.",
  step,start(6,0,0),5,"Read the horizontal and vertical changes.",
  "The displacement is ~2+2\\mathrm i-(-2-\\mathrm i)=4+3\\mathrm i~.",
  "The distance is ~\\sqrt{4^2+3^2}=5~.");
ask("Direction of a vertical step","A represents ~-2-\\mathrm i~ and B represents ~-2+2\\mathrm i~. Find k for the principal argument ~k\\pi~ of the step from A to B.",
  step,start(2,0,0),"1/2","Subtract the starting point from the destination.",
  "The difference is ~3\\mathrm i~, which points up the imaginary axis after translation to the origin.",
  "Its argument is ~\\frac\\pi2~, so ~k=\\frac12~.");
ask("Reverse the order","For ~a=1+\\mathrm i~ and ~b=4+4\\mathrm i~, give the principal argument of ~a-b~ in degrees.",
  step,start(5,0,1),-135,"The order of subtraction fixes the direction.",
  "The number is ~-3-3\\mathrm i~, which lies in quadrant III.",
  "The reference angle is 45 degrees. The principal argument is ~-135^\\circ~.");
ask("Find the destination","Start at ~a=-1+3\\mathrm i~. The displacement to B has length ~4\\sqrt2~ and argument ~-\\frac\\pi4~. Give the coordinates of B.",
  step,start(6,0,1),[3,-1],"Find the two components of the step and add them to the starting point.",
  "The components are ~4\\sqrt2\\cos(-\\frac\\pi4)=4~ and ~4\\sqrt2\\sin(-\\frac\\pi4)=-4~.",
  "Thus ~b=(-1+3\\mathrm i)+(4-4\\mathrm i)=3-\\mathrm i~, giving ~3,-1~.","ordered");
ask("The midpoint and the same length","The midpoint of A and B represents ~1-\\mathrm i~. A represents ~-2+3\\mathrm i~. Find the length AB.",
  step,start(8,1,0),10,"Find the distance from A to the midpoint first.",
  "The displacement to the midpoint is ~1-\\mathrm i-(-2+3\\mathrm i)=3-4\\mathrm i~.",
  "Its length is ~\\sqrt{9+16}=5~. The full distance is twice this, so ~AB=10~.");
ask("A common translation","Points representing ~2+\\mathrm i~ and ~-4+9\\mathrm i~ are both translated by ~7-2\\mathrm i~. Find the distance between the translated points.",
  step,start(1,0,0),10,"The same translation cancels in a difference.",
  "For translation c the displacement is ~(b+c)-(a+c)=b-a~.",
  "Here ~b-a=-6+8\\mathrm i~. The distance is ~\\sqrt{36+64}=10~.");
ask("A horizontal displacement","From ~a=-2-\\mathrm i~ to ~b=x-\\mathrm i~, with real x, the displacement has length 5 and principal argument ~\\pi~. Find x.",
  step,start(0,1,0),-7,"The step is real and points to the left.",
  "The displacement is ~x+2~. Its direction and length force ~x+2=-5~.",
  "Thus ~x=-7~. The other distance-only answer would point right.");

section("Exit check",undefined,7,[28,29,30],
  "Locate the point or displacement, then calculate its length and angle. Use the specified interval and check the signs against the diagram. Keep the argument of zero out of the calculation.",
  ["A final interval check","The number ~-4\\mathrm i~ has modulus 4. Its argument in ~0\\le\\theta<2\\pi~ is ~\\frac{3\\pi}2~. Using the principal interval instead gives ~-\\frac\\pi2~."]);
ask("Exit · radius and argument","For ~z=-4+4\\mathrm i~, give ~|z|^2~ and then k where ~\\arg z=k\\pi~ in the principal interval.",
  angle,start(1,0,1),[32,"3/4"],"The magnitudes are equal and the point lies in quadrant II.",
  "The squared radius is ~16+16=32~.",
  "The reference angle is ~\\frac\\pi4~, so the required angle is ~\\frac{3\\pi}4~. Thus ~k=\\frac34~.","ordered");
ask("Exit · return to coordinates","A point has radius ~6\\sqrt2~ and angle ~\\frac{7\\pi}4~. Give its real and imaginary parts.",
  polar,start(5,1,0),[6,-6],"Use the equivalent angle of negative forty-five degrees.",
  "Cosine is ~\\frac{\\sqrt2}2~ and sine is ~-\\frac{\\sqrt2}2~.",
  "Multiplying each by ~6\\sqrt2~ gives the components ~6,-6~.","ordered");
ask("Exit · translate the origin","Let ~a=3-2\\mathrm i~ and ~b=3-7\\mathrm i~. Give ~|b-a|~ and then k if ~\\arg(b-a)=k\\pi~ in ~0\\le\\theta<2\\pi~.",
  step,start(2,0,1),[5,"3/2"],"The real parts cancel.",
  "The displacement ~b-a=-5\\mathrm i~ has length 5.",
  "To point downwards in the specified interval requires ~\\frac{3\\pi}2~, giving ~k=\\frac32~.","ordered");

export const p3ComplexAnglesDeck=assemble(advancedLessons.find(l=>l.id==="p3ComplexAngles")!,groups,cards,{model:range,seed:start(2,0,0)},{
  hook:"Keep the point still and switch the angle interval. Why can a negative turn and a positive turn locate exactly the same number?",
  objective:"Read and reconstruct complex numbers using modulus and argument and apply them to a displacement between two points.",
  success:"I can choose the quadrant, handle the angle interval and explain why the origin has no argument.",
  codes:"9709 P3 · 3.9 Complex numbers · Modulus and argument",
  homework:"Find the modulus and principal argument of ~-3-3\\sqrt3\\mathrm i~. Rebuild the number with modulus 8 and argument ~\\frac{5\\pi}6~. From ~a=-1+\\mathrm i~ to ~b=2-2\\mathrm i~, find the length and direction in both standard intervals.",
  examples,notes:[
    ["Modulus","Take the non-negative distance."],
    ["Quadrant","Use both component signs."],
    ["Interval","Check which endpoint is included."],
    ["Components","Multiply the radius by cosine and sine respectively."],
    ["Direction","Subtract the starting point from the destination."]
  ]
});
