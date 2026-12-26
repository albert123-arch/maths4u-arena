import {additionalLessons} from "./public-additional-lessons";
import type {AmCircleEquationsModel} from "./public-am-circle-equations-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmCircleEquationsModel>();
const orbit="amOrbitLocus",probe="amDiscTest",expand="amOpenSquares",recover="amCloseSquares",vary="amCircleThreshold";
const start=(...v:number[])=>[...v,0];

section("What stays fixed?",undefined,9,[1,2,4,5],
  "Pin one end of a string at ~C(a,b)~. Pull the other end tight at ~P(x,y)~ and turn. The horizontal and vertical changes are ~x-a~ and ~y-b~. Pythagoras gives ~CP^2=(x-a)^2+(y-b)^2~. For a fixed positive length r, the circle is exactly the set of points with ~CP^2=r^2~.",
  ["A moving pen","A pen is tied 4 units from ~C(-2,3)~. Its path is ~(x+2)^2+(y-3)^2=16~. At the top, the pen is at ~(-2,7)~. Substitution gives ~0^2+4^2=16~. Turning the pen changes both coordinates but keeps the sum of squares fixed."]);
ask("Read the two signs","For ~(x-4)^2+(y+3)^2=25~, enter the centre’s x-coordinate, its y-coordinate and the radius, in that order.",orbit,start(4,-3,5,2),[4,-3,5],
  "Find the values that make the two brackets zero.","The brackets vanish at ~x=4~ and ~y=-3~, so the centre is ~(4,-3)~.",
  "The radius is the positive square root of 25, which is 5.","ordered");
ask("A light on a rotating arm","A light moves 6 units from a pivot at ~(-5,1)~. Which equation describes the path of the light?",orbit,start(-5,1,6,1),"~(x+5)^2+(y-1)^2=36~",
  "Measure the displacement from the pivot.","The two changes from the pivot are ~x-(-5)=x+5~ and ~y-1~.",
  "The squared distance is ~6^2=36~, so the equation is ~(x+5)^2+(y-1)^2=36~.",
  ["~(x-5)^2+(y+1)^2=36~","~(x+5)^2+(y-1)^2=6~","~(x+5)^2+(y-1)^2=36~","~(x+5)^2+(y+1)^2=36~"]);
ask("A centre on an axis","The circle ~x^2+(y+4)^2=9~ has a vertical diameter. Enter the lower and upper y-coordinates of its ends, in that order.",orbit,start(0,-4,3,9),[-7,-1],
  "At both ends of this diameter the x-coordinate is zero.","The centre is ~(0,-4)~ and the radius is 3.",
  "Moving 3 down and up gives ~-4-3=-7~ and ~-4+3=-1~.","ordered");
ask("A quarter turn","The point ~(6,2)~ turns through ~90^\\circ~ anticlockwise around ~(1,2)~. Enter its new x- and y-coordinates, then the squared radius of the path.",orbit,start(1,2,5,0),[1,7,25],
  "Start five units to the right of the centre.","A quarter turn sends the displacement ~(5,0)~ to ~(0,5)~. Adding the centre gives ~(1,7)~.",
  "The radius is still 5, so its square is 25. Turn the model three steps to check.","ordered");
ask("Translate a track","A circular track ~x^2+y^2=49~ moves 3 units left and 2 units up. Write its new equation as ~(x-a)^2+(y-b)^2=k~. Enter a, b and k.",orbit,start(-3,2,7,4),[-3,2,49],
  "Track the centre separately from the length of the radius.","Translation moves the origin to ~(-3,2)~ and preserves every length.",
  "The equation becomes ~(x+3)^2+(y-2)^2=49~. Thus ~a=-3~, ~b=2~ and ~k=49~.","ordered");

section("Test a point",undefined,9,[6,8,10],
  "A circle is the boundary of a disc. Compare ~CP^2~ with ~r^2~ to decide if P lies inside, on or outside the circle. For a missing coordinate, isolate its squared difference from the centre. A positive square has two possible square roots.",
  ["Two buoys on a survey line","The boundary of a test zone is ~(x-1)^2+(y+2)^2=25~. On ~y=1~ we need ~(x-1)^2=25-9=16~. Hence ~x=1\\pm4~. The two buoys go at ~(-3,1)~ and ~(5,1)~. The midpoint ~(1,1)~ is inside the zone."]);
ask("A boundary reading","A sensor is at ~P(-1,3)~. The boundary has centre ~C(2,-1)~ and radius 5. Find ~CP^2~, then ~CP^2-r^2~.",probe,start(1,-1,3),[25,0],
  "Subtract the centre coordinates before squaring.","~CP^2=(-1-2)^2+(3+1)^2=9+16=25~.",
  "The difference is ~25-5^2=0~. The sensor is exactly on the boundary.","ordered");
ask("Check a proposed location","Does ~(-7,1)~ lie inside, on or outside ~(x+3)^2+(y-2)^2=20~?",probe,start(2,-7,1),"Inside",
  "Compare squared distances directly.","Substitution gives ~(-7+3)^2+(1-2)^2=16+1=17~.",
  "Since ~17<20~, the point is inside. It does not satisfy the equality.",["Outside","On the circle","Inside"]);
ask("Find both heights","A point with ~x=2~ lies on ~x^2+(y-3)^2=13~. Enter both possible y-coordinates.",probe,start(3,2,2),[0,6],
  "Subtract the known squared horizontal change.","~4+(y-3)^2=13~ gives ~(y-3)^2=9~.",
  "The vertical change is 3 or −3. Hence ~y=3\\pm3~, giving 0 and 6.");
ask("Which markers are on the rim?","Select every point on ~(x-1)^2+(y-1)^2=10~.",probe,start(4,-2,0),"~(-2,0)~|~(2,4)~",
  "The squared changes must add to 10.","The points ~(-2,0)~ and ~(2,4)~ give ~9+1~ and ~1+9~ respectively.",
  "The other two give ~2^2+2^2=8~ at ~(3,3)~ and ~4^2+0^2=16~ at ~(5,1)~.",
  ["~(3,3)~","~(-2,0)~","~(5,1)~","~(2,4)~"]);
ask("Two positions on a rail","A rail follows ~x=2~ across the circle ~(x+2)^2+(y+3)^2=17~. Give the lower y-value and then the distance between the two crossing points.",probe,start(5,2,-3),[-4,2],
  "Both crossings have the same x-coordinate.","~16+(y+3)^2=17~ gives ~y=-3\\pm1~. The lower value is −4 and the upper value is −2.",
  "The distance is ~-2-(-4)=2~ units. The two crossings are equally far above and below the centre level.","ordered");

section("Expand and collect",undefined,10,[11,13,14,15],
  "Expand the squares and move everything to the left. In ~x^2+y^2+Dx+Ey+F=0~, the coefficients are ~D=-2a~, ~E=-2b~ and ~F=a^2+b^2-r^2~. The same equation is often written with ~2g,2f,c~ in place of ~D,E,F~. Keep the signs attached.",
  ["An independent check at the origin","For ~(x-2)^2+(y+5)^2=29~, expansion gives ~x^2-4x+4+y^2+10y+25=29~. Collect to get ~x^2+y^2-4x+10y=0~. The constant vanishes, so the origin fits. Its squared distance from ~(2,-5)~ is indeed 29."]);
ask("Three coefficients","Write ~(x+3)^2+(y-4)^2=16~ as ~x^2+y^2+Dx+Ey+F=0~. Enter D, E and F.",expand,start(-3,4,16),[6,-8,9],
  "Each square contributes a linear term and a constant.","Expand to ~x^2+6x+9+y^2-8y+16=16~.",
  "The constant on the left is ~9+16-16=9~. The coefficients are ~6,-8,9~.","ordered");
ask("A missing linear term","A circle has centre ~(0,-3)~ and radius ~\\sqrt{14}~. Its equation is ~x^2+y^2+Ey+F=0~. Enter E and F.",expand,start(0,-3,14),[6,-5],
  "Write the equation with a squared y-bracket.","~x^2+(y+3)^2=14~ expands to ~x^2+y^2+6y+9=14~.",
  "Thus ~E=6~ and ~F=9-14=-5~. The x-term is absent because the centre is on the y-axis.","ordered");
ask("Translate between conventions","The circle with centre ~(5,-2)~ and squared radius 37 is written ~x^2+y^2+2gx+2fy+c=0~. Enter g, f and c.",expand,start(5,-2,37),[-5,2,-8],
  "The coefficients of x and y include a factor of two.","From ~(x-5)^2+(y+2)^2=37~ we get ~2g=-10~ and ~2f=4~.",
  "Divide both coefficients by 2. The constant is ~25+4-37=-8~, so ~g=-5~, ~f=2~ and ~c=-8~.","ordered");
ask("Reflection experiment","The equation ~x^2+y^2-8x-2y+5=0~ is reflected in the y-axis. Enter the new coefficients of x and y, then the new constant, keeping the squared terms unchanged.",expand,start(4,1,12),[8,-2,5],
  "Reflection in the y-axis changes the sign of x.","Replace x by ~-x~ in the equation. Its square is unchanged while ~-8(-x)=8x~.",
  "This gives ~x^2+y^2+8x-2y+5=0~. Only the linear x-coefficient changes sign.","ordered");
ask("Pass through the origin","A circle has centre ~(-4,-3)~. Choose all statements that must be true if the circle passes through the origin.",expand,start(-4,-3,25),"Its radius is 5.|Its expanded equation has zero constant.",
  "Substitute the origin in both forms.","The radius is the distance from the centre to the origin, so ~r^2=16+9=25~ and ~r=5~.",
  "At the origin every term containing x or y vanishes, leaving the constant equal to zero. The linear terms are ~8x+6y~.",
  ["Its radius is 5.","Its x-coefficient is −4 when both squared terms have coefficient 1.","Its expanded equation has zero constant.","Its radius is 25."]);

section("Complete both squares",undefined,14,[16,17,19,21],
  "First make the coefficients of both squares equal to 1 by dividing every term by their common coefficient. Now ~x^2+Dx=(x+D/2)^2-D^2/4~. Repeat for y. This gives ~a=-D/2~, ~b=-E/2~ and ~r^2=a^2+b^2-F~. A centre coordinate may be a fraction.",
  ["Two odd coefficients","For ~2x^2+2y^2+6x-14y+9=0~, divide by 2. Then ~x^2+3x+y^2-7y=-9/2~. Adding ~9/4+49/4~ gives ~(x+3/2)^2+(y-7/2)^2=10~. The centre is ~(-3/2,7/2)~ and the radius is ~\\sqrt{10}~."]);
ask("Reverse the expansion","Find the centre and radius of ~x^2+y^2-6x+8y+9=0~. Enter the two centre coordinates in order, then the radius.",recover,start(1,0),[3,-4,4],
  "Make a square from each pair of terms.","Write ~(x-3)^2-9+(y+4)^2-16+9=0~.",
  "This is ~(x-3)^2+(y+4)^2=16~. The centre is ~(3,-4)~ and the radius is 4.","ordered");
ask("Keep the radius exact","For ~x^2+y^2+10x-2y+13=0~, choose the correct centre and radius.",recover,start(2,0),"~(-5,1)~, ~\\sqrt{13}~",
  "The radius is the square root of the number on the right.","Moving the constant and completing squares gives ~(x+5)^2+(y-1)^2=25+1-13=13~.",
  "The centre is ~(-5,1)~. Its distance to each point on the circle is ~\\sqrt{13}~.",
  ["~(5,-1)~, ~\\sqrt{13}~","~(-5,1)~, ~13~","~(-5,1)~, ~\\sqrt{13}~","~(-10,2)~, ~\\sqrt{13}~"]);
ask("Divide by a negative number","The equation is ~-3x^2-3y^2-36y-33=0~. Enter the y-coordinate of its centre and then its radius.",recover,start(3,2),[-6,5],
  "Divide all four terms by −3.","This gives ~x^2+y^2+12y+11=0~. Completing the y-square gives ~x^2+(y+6)^2=25~.",
  "The centre has y-coordinate −6 and the radius is 5.","ordered");
ask("A half-unit centre","Write ~2x^2+2y^2-6x+10y+4=0~ in the form ~(x-a)^2+(y-b)^2=k~. Enter a, b and k as exact values.",recover,start(4,1),["3/2","-5/2","13/2"],
  "Divide by 2 before halving the linear coefficients.","We get ~x^2-3x+y^2+5y=-2~. Add ~9/4~ and ~25/4~ to both sides.",
  "Thus ~(x-3/2)^2+(y+5/2)^2=-2+34/4=13/2~. The centre is ~(3/2,-5/2)~.","ordered");
ask("Identify equivalent records","Which records describe the same circle as ~-3x^2-3y^2-12x+24y+15=0~? Select all that apply.",recover,start(5,2),"~(x+2)^2+(y-4)^2=25~|~x^2+y^2+4x-8y-5=0~",
  "Multiplying or dividing the entire equation by the same non-zero constant keeps its solutions.","Divide by −3 to get ~x^2+y^2+4x-8y-5=0~.",
  "Completing both squares gives ~(x+2)^2+(y-4)^2=5+4+16=25~. A sign error in just one term changes the circle.",
  ["~(x-2)^2+(y+4)^2=25~","~(x+2)^2+(y-4)^2=25~","~x^2+y^2+4x-8y+5=0~","~x^2+y^2+4x-8y-5=0~"]);
ask("A diameter from an equation","The vertical diameter of ~x^2+y^2-2x-6y+6=0~ has ends A and B. Enter their common x-coordinate, then the smaller and larger y-coordinates.",recover,start(6,0),[1,1,5],
  "Find the centre and move up and down by one radius.","The equation is ~(x-1)^2+(y-3)^2=1+9-6=4~. This gives centre ~(1,3)~ and radius 2.",
  "Both ends have ~x=1~ and ~y=3\\pm2~. The ends are ~(1,1)~ and ~(1,5)~.","ordered");

section("When does the circle vanish?",undefined,11,[22,24,26],
  "Keep the linear terms fixed and vary the constant F. In the completed equation, the sum of two squares must equal ~a^2+b^2-F~. A positive value gives a circle. Zero gives just the centre. A negative value gives no real points. Here a circle always means one of positive radius.",
  ["Testing three constants","For ~x^2+y^2+4x-6y+F=0~, complete the squares to get ~(x+2)^2+(y-3)^2=13-F~. At ~F=9~ the radius is 2. At ~F=13~ only ~(-2,3)~ fits. At ~F=14~ a sum of squares would have to be −1."]);
ask("The last possible integer","What is the largest integer F for which ~x^2+y^2-6x+4y+F=0~ describes a circle of positive radius?",vary,start(1,10),12,
  "Find the critical value at which the squared distance would be zero.","The completed equation is ~(x-3)^2+(y+2)^2=13-F~.",
  "We need ~13-F>0~, or ~F<13~. The greatest possible integer is 12.");
ask("What remains at equality?","The equation ~x^2+y^2+2x-8y+17=0~ has only one real point. Enter its x- and y-coordinates.",vary,start(2,17),[-1,4],
  "A sum of two real squares is zero only when both are zero.","~(x+1)^2+(y-4)^2=1+16-17=0~.",
  "Both brackets must vanish. Hence ~x=-1~ and ~y=4~.","ordered");
ask("A family about the origin","For ~x^2+y^2+F=0~, which condition is necessary and sufficient for a circle of positive radius?",vary,start(3,0),"~F<0~",
  "Isolate the squared distance from the origin.","The squared distance required is ~-F~. A positive radius requires ~-F>0~.",
  "This means ~F<0~. At zero the origin is the only point.",["~F\\leq0~","~F>0~","~F<0~","~F=0~"]);
ask("Specify the area","A circular disc has area ~18\\pi~ square units. Its boundary is ~x^2+y^2-4x-4y+F=0~. Find F.",vary,start(4,1),-10,
  "Read the squared radius from the area.","The area gives ~r^2=18~. Completing squares gives ~(x-2)^2+(y-2)^2=8-F~.",
  "Therefore ~8-F=18~, so ~F=-10~.");
ask("Test a claim about growth","In ~x^2+y^2+8x+6y+F=0~, F increases from 0 to 16. Find the decrease in radius and then the decrease in area divided by ~\\pi~.",vary,start(5,0),[2,16],
  "The squared radius decreases by 16. Compare the actual radii too.","The centre is ~(-4,-3)~ and ~r^2=25-F~. The radius falls from 5 to 3, a decrease of 2.",
  "The area falls from ~25\\pi~ to ~9\\pi~. The decrease divided by ~\\pi~ is 16.","ordered");
ask("No visible curve","A graphing screen is blank for ~x^2+y^2+6y+12=0~. Which explanation is correct?",vary,start(6,12),"The required sum of two squares is negative.",
  "Complete the square in y before changing the viewing window.","We have ~x^2+(y+3)^2=9-12=-3~.",
  "No pair of real coordinates fits. Enlarging the window cannot reveal a real point.",
  ["The radius is 3 and the centre is outside the window.","The only point is the origin.","The required sum of two squares is negative.","The y-term is missing."]);

section("Exit check",undefined,7,[28,29,30],
  "Start with the given form. Read the signs, keep the squared distance distinct from the distance, and check the answer with a point or an expansion.",
  ["Double check","From ~x^2+y^2-4x-10y+20=0~ we obtain ~(x-2)^2+(y-5)^2=9~. The rightmost point is ~(5,5)~. In the original equation it gives ~25+25-20-50+20=0~."]);
ask("Exit · reverse a sign","A circular boundary has centre ~(3,-5)~ and radius 4. In ~x^2+y^2+Dx+Ey+F=0~, enter D, E and F.",expand,start(3,-5,16),[-6,10,18],
  "Write both brackets before expanding.","~(x-3)^2+(y+5)^2=16~ expands to ~x^2-6x+9+y^2+10y+25=16~.",
  "Move 16 to the left. The coefficients are −6, 10 and ~9+25-16=18~.","ordered");
ask("Exit · a scaled equation","Find the centre and radius of ~2x^2+2y^2-8x+20y+8=0~. Enter the centre coordinates in order, then the radius.",recover,start(13,1),[2,-5,5],
  "Divide everything by 2.","From ~x^2-4x+y^2+10y=-4~ we get ~(x-2)^2+(y+5)^2=4+25-4=25~.",
  "The centre is ~(2,-5)~ and the radius is 5.","ordered");
ask("Exit · tune the constant","The equation ~x^2+y^2-2x+4y+F=0~ describes a circle through ~(4,0)~. Find F, then the squared radius.",vary,start(7,2),[-8,13],
  "Use the point first. Then complete both squares.","Substitution gives ~16-8+F=0~, so ~F=-8~.",
  "The equation becomes ~(x-1)^2+(y+2)^2=1+4+8=13~. The squared radius is 13.","ordered");

export const amCircleEquationsDeck=assemble(additionalLessons[56],groups,cards,{model:orbit,seed:start(-2,3,4,2)},{
  hook:"How can a moving point change both coordinates and still keep one number fixed?",
  objective:"Build a circle equation from a fixed distance and recover its centre and radius from either common form.",
  success:"I can test a point, expand or complete both squares and tell a circle from a single point or an empty set.",
  codes:"0606 · 8.1 · Equations of circles",
  homework:"A beacon at ~(4,-1)~ has range 6 units. Give the boundary equation in both forms and classify ~(0,3)~. Find the centre and radius of ~2x^2+2y^2+12x-4y-12=0~. For ~x^2+y^2+8x-2y+F=0~, find the F that gives radius 3 and describe all F that give no real points.",
  examples,notes:[
    ["Distance","~(x-a)^2+(y-b)^2=r^2~ with centre ~(a,b)~."],
    ["Point test","Compare the sum of squared changes with ~r^2~."],
    ["Expansion","~D=-2a~, ~E=-2b~, ~F=a^2+b^2-r^2~."],
    ["Reverse","Normalise the squares first. In the ~2g,2f,c~ convention the centre is ~(-g,-f)~."],
    ["Check","A positive right side after completing the squares gives a real circle."]
  ]
});
