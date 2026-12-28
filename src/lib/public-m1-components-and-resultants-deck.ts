import {advancedLessons} from "./public-advanced-lessons";
import type {M1ForceComponentsModel} from "./public-m1-components-and-resultants-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<M1ForceComponentsModel>();
const axis="m1Reference",signs="m1Signs",net="m1Net",triangle="m1Triangle",equilibrium="m1Equilibrant";
const start=(...v:number[])=>[...v,0];

section("Choose a reference direction",undefined,10,[1,3,4,5],
  "Resolving a force means finding its signed effects in two perpendicular directions. With angle ~\\theta~ measured above the rightward horizontal, a force P has horizontal part ~H=P\\cos\\theta~ and vertical part ~V=P\\sin\\theta~. The component along the reference axis uses cosine. Mark the angle on the diagram first. Components replace the original force in a calculation.",
  ["Measure from the vertical","A cable pulls upwards and to the right with 36 N at ~30^\\circ~ to the vertical. The vertical component is adjacent to the angle, so ~V=36\\cos30^\\circ=18\\sqrt3\\,\\mathrm N~. The horizontal component is ~H=36\\sin30^\\circ=18\\,\\mathrm N~. Check that ~H^2+V^2=36^2~."]);
ask("Find the rise","A force of 50 N acts ~30^\\circ~ above the rightward horizontal. Find its upward component in newtons.",
  axis,start(3,0,1),25,"The upward component is opposite the marked angle.",
  "The vertical component is ~50\\sin30^\\circ~.",
  "Using ~\\sin30^\\circ=\\frac12~ gives ~25\\,\\mathrm N~.");
ask("Find the run","A force of 25 N acts ~60^\\circ~ above the rightward horizontal. Calculate the horizontal component in newtons.",
  axis,start(6,0,0),"25/2","The marked angle touches the horizontal axis.",
  "Use the adjacent side, ~H=25\\cos60^\\circ~.",
  "Thus ~H=25\\times\\frac12=12.5\\,\\mathrm N~.");
ask("Switch the reference","A 40 N pull is directed ~30^\\circ~ to the right of the upward vertical. Find the rightward component in newtons.",
  axis,start(3,1,0),20,"A vertical reference makes the horizontal part the opposite side.",
  "The angle to the horizontal is ~90^\\circ-30^\\circ=60^\\circ~.",
  "The rightward component is ~40\\cos60^\\circ=40\\sin30^\\circ=20\\,\\mathrm N~.");
ask("Use a slope ratio","A 60 N force points up and right. Its angle ~\\theta~ above the horizontal satisfies ~\\tan\\theta=\\frac34~. Give its horizontal and vertical components in newtons, in that order.",
  axis,start(4,0,1),[48,36],"Sketch a triangle with rise 3 and run 4.",
  "The hypotenuse is 5, so ~\\cos\\theta=\\frac45~ and ~\\sin\\theta=\\frac35~.",
  "Multiply by 60 to obtain ~H=48\\,\\mathrm N~ and ~V=36\\,\\mathrm N~.","ordered");
ask("Rotate the axes","A ramp rises to the right at ~15^\\circ~. A rope pulls up and right at ~45^\\circ~ above the horizontal with 18 N. Find the component perpendicular to and away from the ramp, in newtons.",
  axis,start(3,0,0),9,"Find the angle between the rope and the ramp first.",
  "The rope is ~45^\\circ-15^\\circ=30^\\circ~ above the ramp.",
  "The component perpendicular to it is ~18\\sin30^\\circ=9\\,\\mathrm N~.");

section("Give each component its sign",undefined,9,[6,8,9],
  "Take right and up as positive. A leftward component has a negative sign, as does a downward one. If the direction is given anticlockwise from the right, cosine and sine already carry these signs. Magnitude is always non-negative.",
  ["Down and left","A force of 26 N acts left and down along a line with horizontal and vertical distances in the ratio ~5:12~. The triangle has hypotenuse 13. Hence ~H=-26\\times\\frac5{13}=-10\\,\\mathrm N~ and ~V=-26\\times\\frac{12}{13}=-24\\,\\mathrm N~."]);
ask("Pull to the left","A 40 N force acts ~60^\\circ~ above the leftward horizontal. Taking right as positive, give H in newtons.",
  signs,start(6,1,0),-20,"Find the size along the horizontal before choosing its sign.",
  "The horizontal magnitude is ~40\\cos60^\\circ=20\\,\\mathrm N~.",
  "The pull is leftward, so ~H=-20\\,\\mathrm N~.");
ask("Choose the quadrant","A force points ~35^\\circ~ below the leftward horizontal. With right and up positive, which signs describe H and V?",
  signs,start(4,1,1),"Both negative","Look at the arrowhead relative to its tail.",
  "The arrowhead is farther left, so the horizontal component is negative.",
  "It is also lower, so the vertical component is negative too.",
  ["Both positive","Only H negative","Only V negative","Both negative"]);
ask("Resolve a descending cable","A 35 N tension acts ~25^\\circ~ below the rightward horizontal. Taking upwards as positive, give the signed vertical force in newtons to two decimal places.",
  signs,start(3,0,1),"-14.79","Use degree mode and include the downward sign.",
  "The vertical component is ~V=-35\\sin25^\\circ~.",
  "This is ~-14.7916\\ldots\\,\\mathrm N~, so the answer is ~-14.79\\,\\mathrm N~.","precision");
ask("Use the missing side","A 50 N force points up and left. Its vertical component is 14 N upwards. With right positive, find the signed horizontal component in newtons.",
  signs,start(2,1,0),-48,"Pythagoras gives two possible signs for the missing component.",
  "The horizontal component satisfies ~H^2=50^2-14^2=2304~.",
  "Its magnitude is 48 N. The force points left, so ~H=-48\\,\\mathrm N~.");
ask("Recognise an axial force","A force of magnitude 9 N acts at ~270^\\circ~ anticlockwise from the right. Give H and V in newtons, taking right and up as positive.",
  signs,start(9,0,1),[0,-9],"A three-quarter turn from the right points straight down.",
  "The horizontal component is ~9\\cos270^\\circ=0~.",
  "The vertical component is ~9\\sin270^\\circ=-9\\,\\mathrm N~.","ordered");

section("Reconstruct a resultant",undefined,11,[11,12,13,15],
  "Add the signed horizontal components to obtain H and the signed vertical components to obtain V. The single equivalent force has magnitude ~R=\\sqrt{H^2+V^2}~. For ~H\\ne0~, a reference angle is ~\\tan^{-1}\\left(\\frac{|V|}{|H|}\\right)~. Use the signs to place the direction. Check the axes and the zero case separately.",
  ["Choose the correct quadrant","If ~H=-5\\,\\mathrm N~ and ~V=-12\\,\\mathrm N~, then ~R=13\\,\\mathrm N~. The reference angle is ~\\tan^{-1}\\left(\\frac{12}{5}\\right)\\approx67.38^\\circ~. The arrow points down and left, so the anticlockwise angle from the right is ~180^\\circ+67.38^\\circ=247.38^\\circ~ to two decimal places."]);
ask("Combine perpendicular totals","The total components are 40 N right and 30 N up. Calculate the resultant magnitude in newtons.",
  net,start(8,0,0),50,"Use a right triangle with the two component lengths.",
  "The squared magnitude is ~40^2+30^2=2500~.",
  "Taking the positive root gives ~R=50\\,\\mathrm N~.");
ask("Find a second-quadrant angle","A resultant has components 40 N left and 30 N up. Give its direction in degrees anticlockwise from the right, to one decimal place.",
  net,start(0,0,0),"143.1","Find the acute angle above the leftward horizontal.",
  "The reference angle is ~\\tan^{-1}\\left(\\frac{30}{40}\\right)=36.8698\\ldots^\\circ~.",
  "Subtract this from ~180^\\circ~ to give ~143.1^\\circ~ to one decimal place.","precision");
ask("Resolve four forces first","Four forces on a ring act 23 N right, 38 N left, 10 N up and 18 N down. Find the resultant magnitude in newtons.",
  net,start(2,1,0),17,"Cancel opposite effects separately on each axis.",
  "Taking right and up as positive gives ~H=23-38=-15~ and ~V=10-18=-8~ in newtons.",
  "Thus ~R=\\sqrt{(-15)^2+(-8)^2}=\\sqrt{289}=17\\,\\mathrm N~.");
ask("Use the vertical axis directly","A force of 17 N to the right balances a horizontal 17 N pull to the left. A further force acts 8 N downwards. Find the direction of the resultant in degrees anticlockwise from the right, in the interval ~0^\\circ\\le\\theta<360^\\circ~.",
  net,start(4,1,0),270,"Check the horizontal total before using tangent.",
  "The horizontal total is zero and the vertical total is ~-8\\,\\mathrm N~.",
  "The downward direction corresponds to ~270^\\circ~. No division by a horizontal component is needed.");
ask("Check complete cancellation","The forces on a particle have horizontal total zero and vertical total zero. Which statement describes the resultant?",
  net,start(4,0,1),"Zero magnitude with no unique direction","Try to draw the arrow with its tip exactly at its tail.",
  "The magnitude is ~\\sqrt{0^2+0^2}=0~.",
  "A zero force selects no direction, so no unique angle can be assigned.",
  ["Zero magnitude pointing right","Zero magnitude with no unique direction","Unknown magnitude pointing up","A non-zero force in equilibrium"]);

section("Join two pulls head to tail",undefined,10,[16,17,20],
  "Slide the second force arrow without turning it until its tail meets the tip of the first. The resultant joins the initial tail to the final tip. Use the diagram to predict the direction and calculate the size from components. For P to the right and Q at angle ~\\theta~ above it, ~H=P+Q\\cos\\theta~ and ~V=Q\\sin\\theta~.",
  ["Equal pulls at right angles","A 14 N pull acts right and another 14 N pull acts upwards. The head-to-tail sketch makes a right isosceles triangle. Its diagonal has length ~\\sqrt{14^2+14^2}=14\\sqrt2\\,\\mathrm N~ at ~45^\\circ~ above the horizontal."]);
ask("Avoid rounding intermediate parts","One force is 30 N right and another is 20 N at ~60^\\circ~ above the rightward horizontal. Find the square of their resultant magnitude, in square newtons.",
  triangle,start(3,0,0),1900,"Keep the sine of sixty degrees exact.",
  "The horizontal total is ~30+20\\cos60^\\circ=40~. The vertical total is ~20\\sin60^\\circ=10\\sqrt3~ in newtons.",
  "Thus ~R^2=40^2+(10\\sqrt3)^2=1600+300=1900\\,\\mathrm N^2~.");
ask("Equal pulls with a wide angle","Two forces each have magnitude 28 N. One acts to the right and the second is directed ~120^\\circ~ anticlockwise from the first. Calculate their resultant magnitude in newtons.",
  triangle,start(6,1,0),28,"The second pull has a negative horizontal component.",
  "The components in newtons are ~H=28-14=14~ and ~V=14\\sqrt3~.",
  "The magnitude is ~\\sqrt{14^2+3(14^2)}=28\\,\\mathrm N~.");
ask("Exploit reflection","Two 20 N forces act symmetrically, one ~30^\\circ~ above and one ~30^\\circ~ below the rightward horizontal. Give the resultant magnitude in newtons to two decimal places.",
  triangle,start(3,1,1),"34.64","The two vertical components are opposite.",
  "The vertical total is zero. The horizontal total is ~2(20\\cos30^\\circ)=20\\sqrt3~ in newtons.",
  "The resultant is rightward with magnitude ~34.6410\\ldots\\,\\mathrm N~, or 34.64 N.","precision");
ask("Bound the resultant","Two forces have magnitudes 17 N and 28 N. As the included angle varies, find the smallest and largest possible resultant magnitudes in newtons, in that order.",
  triangle,start(9,0,0),[11,45],"Compare opposite and identical directions.",
  "With opposite directions the arrows cancel as far as possible, giving ~28-17=11\\,\\mathrm N~.",
  "With identical directions their lengths add to ~28+17=45\\,\\mathrm N~. The triangle inequality places every other result between these bounds.","ordered");
ask("Recover the angle between pulls","Two forces of magnitudes 9 N and 12 N have a resultant of magnitude 15 N. Find the smaller angle between the two force directions in degrees.",
  triangle,start(5,0,0),90,"Expand the squared resultant using perpendicular components.",
  "Taking the first force as horizontal gives ~15^2=(9+12\\cos\\theta)^2+(12\\sin\\theta)^2~.",
  "This simplifies to ~225=225+216\\cos\\theta~. Hence ~\\cos\\theta=0~ and the included angle is ~90^\\circ~.");

section("Find the balancing force",undefined,13,[21,23,25,27],
  "The equilibrant is the single force which, when added, produces equilibrium. If the existing totals are H and V, the balancing components are ~-H~ and ~-V~. It has the same magnitude as the resultant and the opposite direction when the resultant is non-zero. Check the sums on both axes.",
  ["Balance a force below the axis","A system has totals ~H=12\\,\\mathrm N~ and ~V=-5\\,\\mathrm N~. The balancing force acts 12 N left and 5 N up. Its magnitude is 13 N and its direction is ~180^\\circ-\\tan^{-1}\\left(\\frac5{12}\\right)\\approx157.38^\\circ~ from the right. Both totals now vanish."]);
ask("Reverse both totals","A system has totals 20 N left and 30 N up. Give the signed horizontal and vertical components of its equilibrant in newtons, with right and up positive.",
  equilibrium,start(2,0,0),[20,-30],"Use the opposite of each total separately.",
  "The existing signed totals are ~H=-20~ and ~V=30~ in newtons.",
  "Adding 20 N right and 30 N down makes both sums zero. The signed components are ~20,-30~.","ordered");
ask("Check the magnitude","The combined force on a particle has components 21 N right and 20 N down. Find the magnitude in newtons of one force that would balance it.",
  equilibrium,start(6,1,1),29,"Reversal leaves the length unchanged.",
  "The balancing force has components 21 N left and 20 N up.",
  "Its magnitude is ~\\sqrt{21^2+20^2}=\\sqrt{841}=29\\,\\mathrm N~.");
ask("Turn through half a revolution","The resultant of three forces has direction ~318^\\circ~ anticlockwise from the right. Find the direction of the equilibrant in degrees using the interval ~0^\\circ\\le\\theta<360^\\circ~.",
  equilibrium,start(7,1,1),138,"Either add or subtract a half turn.",
  "Opposite directions differ by ~180^\\circ~.",
  "Calculate ~318^\\circ-180^\\circ=138^\\circ~, which is already in the required interval.");
ask("Combine before reversing","A particle experiences forces of 12 N left, 5 N right, 4 N down and 9 N up. Write the horizontal and vertical components of its equilibrant in newtons, right and up positive.",
  equilibrium,start(1,0,1),[7,-5],"Work with signed sums rather than four separate magnitudes.",
  "The current totals are ~5-12=-7~ and ~9-4=5~ in newtons.",
  "The missing force must contribute 7 N right and 5 N down. This gives ~7,-5~.","ordered");
ask("Recover an unknown inclined force","A pull P at ~60^\\circ~ above the rightward horizontal is balanced by a 17 N force to the left and a vertical downward force. Find P in newtons.",
  axis,start(6,0,1),34,"Only two forces have horizontal components.",
  "Horizontal equilibrium gives ~P\\cos60^\\circ=17~.",
  "Since ~\\cos60^\\circ=\\frac12~, the magnitude is ~P=34\\,\\mathrm N~. The downward force balances the vertical component.");
ask("Resolve parallel to a slope","A particle weighing 80 N is held at rest on a smooth ramp inclined at ~30^\\circ~ by a string parallel to the ramp. Find the tension in newtons.",
  axis,start(3,1,1),40,"The reaction has no component along the ramp.",
  "Weight makes an angle of ~30^\\circ~ with the inward normal. Its downhill component is ~80\\sin30^\\circ~.",
  "The uphill tension balances this component, so ~T=40\\,\\mathrm N~.");
ask("Check a proposed balance","A system has components 24 N right and 7 N up. A proposed balancing force acts 24 N left and 7 N up. Find the remaining resultant magnitude in newtons.",
  equilibrium,start(8,0,0),14,"Check both component sums even if the two magnitudes match.",
  "The two horizontal components cancel. The vertical components both point upwards.",
  "The vertical total is ~7+7=14\\,\\mathrm N~, so the proposed force leaves a 14 N resultant.");

section("Check the direction and the units",undefined,7,[28,29,30],
  "Check that a magnitude is non-negative and the signs agree with your sketch. Separate a resultant from the extra force required to balance it. Round once, at the end, using the requested units and precision.",
  ["One direction check","A 10 N force to the right combines with 24 N downwards. The magnitude is 26 N. The direction is ~\\tan^{-1}\\left(\\frac{24}{10}\\right)\\approx67.38^\\circ~ below the rightward horizontal. The equilibrant points up and left."]);
ask("Exit · vertical reference","A pull of 38 N acts ~30^\\circ~ to the left of the upward vertical. Give the signed horizontal component in newtons with right positive.",
  signs,start(6,1,0),-19,"A leftward horizontal component is negative.",
  "The horizontal magnitude is ~38\\sin30^\\circ=19\\,\\mathrm N~.",
  "The pull is to the left, giving ~H=-19\\,\\mathrm N~.");
ask("Exit · pin down the quadrant","A resultant has components 13 N left and 13 N down. Give its direction in degrees anticlockwise from the right in the interval ~0^\\circ\\le\\theta<360^\\circ~.",
  net,start(1,1,0),225,"The equal component magnitudes identify the acute angle.",
  "The reference angle is ~\\tan^{-1}(1)=45^\\circ~.",
  "The force is below the leftward horizontal. Add the reference angle to a half turn, giving ~225^\\circ~.");
ask("Exit · restore equilibrium","Three forces act 31 N right, 16 N left and 20 N down. Give the signed horizontal and vertical components in newtons of a fourth force that balances them, right and up positive.",
  equilibrium,start(6,1,0),[-15,20],"Add the first three components along each axis.",
  "The resultant acts 15 N right and 20 N down.",
  "The fourth force must act 15 N left and 20 N up. Its signed components are ~-15,20~.","ordered");

export const m1ForceComponentsDeck=assemble(advancedLessons.find(l=>l.id==="m1ForceComponents")!,groups,cards,{model:axis,seed:start(3,0,1)},{
  hook:"Two cables both make a marked angle of thirty degrees. Why might their horizontal pulls differ even if the tensions are equal?",
  objective:"Resolve a force in chosen directions and calculate the magnitude and direction of a resultant and its equilibrant.",
  success:"I can use the angle reference and component signs, select the correct quadrant and verify equilibrium along two axes.",
  codes:"9709 Mechanics · 4.1 Forces and equilibrium · Components and resultants",
  homework:"Resolve a 32 N pull acting up and left at ~30^\\circ~ to the vertical. For totals of 8 N right and 15 N down, find the resultant magnitude and direction. Two 18 N forces at ~60^\\circ~ above and below the rightward horizontal act on a ring. Find the force that balances them.",
  examples,notes:[
    ["Reference","Cosine belongs to the chosen reference axis."],
    ["Signs","Label the positive directions before resolving."],
    ["Resultant","Sum the signed components first."],
    ["Direction","Check the quadrant and the axes."],
    ["Equilibrant","Reverse both totals and add again to check."]
  ]
});
