import {advancedLessons} from "./public-advanced-lessons";
import type {P1CirclesModel} from "./public-p1-circles-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1CirclesModel>();
const shift="p1CircleShift",probe="p1CircleProbe",expand="p1CircleExpand",recover="p1CircleRecover",locate="p1CircleLocate",touch="p1CircleTangent";
const start=(...v:number[])=>[...v,0];


section("From a distance to a circle",undefined,8,[1,2,4],
  "A circle consists of all points ~P(x,y)~ a fixed positive distance r from ~C(a,b)~. By Pythagoras, ~CP^2=(x-a)^2+(y-b)^2~. Equate this to ~r^2~. The centre makes both brackets zero, so it lies inside the circle.",
  ["A beacon with a fixed range","A beacon at ~(-2,3)~ reaches 4 units in every direction. Its boundary is ~(x+2)^2+(y-3)^2=16~. At height 3 the second square is zero, so ~x+2=\\pm4~. Its western and eastern limits are ~x=-6~ and ~x=2~."]);
ask("Read the bracket signs","Enter the centre of ~(x-3)^2+(y+2)^2=25~ in x, y order.",
  shift,start(3,-2,5),[3,-2],"Which coordinates make both squared terms zero?",
  "The x bracket vanishes when ~x=3~. The y bracket vanishes when ~y=-2~.",
  "The centre is therefore ~(3,-2)~. The positive number 25 fixes the squared radius independently.","ordered");
ask("Set a boundary","A transmitter is at ~(-1,-3)~ with range 4 units. Which equation describes the boundary of its range?",
  shift,start(-1,-3,4),"~(x+1)^2+(y+3)^2=16~","Subtract the centre coordinates, then square the distance.",
  "The horizontal and vertical changes from the transmitter are ~x+1~ and ~y+3~.",
  "The sum of their squares must be ~4^2=16~. For example the point ~(3,-3)~ is on this boundary.",
  ["~(x-1)^2+(y-3)^2=16~","~(x+1)^2+(y+3)^2=4~","~(x+1)^2+(y+3)^2=16~","~(x-1)^2+(y+3)^2=4~"]);
ask("Extreme heights","Give the lowest and then the highest y-coordinate on ~(x+4)^2+(y-1)^2=9~.",
  shift,start(-4,1,3),[-2,4],"Use the diameter through the centre parallel to the y-axis.",
  "The centre height is 1 and the radius is ~\\sqrt9=3~. The biggest vertical change occurs at ~x=-4~.",
  "Then ~y-1=\\pm3~, giving a minimum of −2 and maximum of 4.","ordered");
ask("Touch an axis","The centre is ~(3,-4)~. A circle touches the y-axis. What is the right-hand side k in ~(x-3)^2+(y+4)^2=k~?",
  shift,start(3,-4,3),9,"The shortest route to the y-axis changes only x.",
  "The nearest point on the y-axis is ~(0,-4)~. The radius is the horizontal gap ~|3-0|=3~.",
  "The right-hand side is the square of the radius, so ~k=9~. Putting ~x=0~ now gives only ~y=-4~.");

section("Test points and use symmetry",undefined,9,[5,7,9],
  "Compare ~CP^2~ with ~r^2~. Smaller means inside, equality means on the circle and larger means outside. For a point P on the circle, the opposite endpoint Q of the diameter satisfies ~Q=(2a-x,2b-y)~ because C is the midpoint of PQ.",
  ["A reflected point","Let the centre be ~(2,-1)~ and the radius 5. For ~P(-1,3)~, the squared distance is ~(-3)^2+4^2=25~. Reflect P in the centre to get ~Q=(4-(-1),-2-3)=(5,-5)~. The midpoint is ~(2,-1)~ and the diameter length is 10."]);
const positions=["Inside","On the circle","Outside"];
ask("Locate a sensor","A circular boundary has equation ~(x-1)^2+(y+1)^2=25~. Where is ~P(4,2)~?",
  probe,start(4,1,2),positions[0],"Use squared distances. There is no need to take a square root.",
  "The changes from the centre are ~4-1=3~ and ~2+1=3~. Thus ~CP^2=9+9=18~.",
  "Since ~18<25~, P lies inside the boundary.",positions);
ask("Find every point on the rim","Which of these points lie on ~(x+2)^2+(y-2)^2=13~? Select all that apply.",
  probe,start(1,2,4),"~(1,4)~|~(-4,-1)~","Measure the changes from ~(-2,2)~ for each point.",
  "At ~(1,4)~ the sum is ~3^2+2^2=13~. At ~(-4,-1)~ it is ~(-2)^2+(-3)^2=13~.",
  "At ~(0,4)~ it is 8, and at ~(1,5)~ it is 18. Only the two points giving 13 are on the rim.",
  ["~(1,4)~","~(0,4)~","~(-4,-1)~","~(1,5)~"]);
ask("Complete a diameter","The point ~(4,3)~ lies on ~(x-1)^2+(y+1)^2=25~. Enter the other endpoint of its diameter in x, y order.",
  probe,start(4,1,3),[-2,-5],"Use the centre as the midpoint of the diameter.",
  "The centre is ~(1,-1)~. The opposite point is ~(2(1)-4,2(-1)-3)=(-2,-5)~.",
  "Its displacement from the centre is ~(-3,-4)~, the reverse of ~(3,4)~, so both points are five units from the centre.","ordered");
ask("Two possible heights","Find every possible y if ~(2,y)~ lies on ~x^2+y^2=20~.",
  probe,start(2,3,4),[-4,4],"After substitution, keep both signs when taking a square root.",
  "Substitution gives ~4+y^2=20~, so ~y^2=16~.",
  "Thus ~y=-4~ or ~y=4~. The points are reflections in the x-axis, which passes through the centre.");
ask("Determine a missing radius","A circle has centre ~(3,1)~ and passes through ~(6,2)~. Choose its exact radius.",
  probe,start(6,4,2),"~\\sqrt{10}~","The two changes are 3 and 1. Use Pythagoras to find the length.",
  "The squared distance is ~(6-3)^2+(2-1)^2=9+1=10~.",
  "The radius is a positive length, so it is ~\\sqrt{10}~. The number 10 is the squared radius.",
  ["~4~","~10~","~\\sqrt{10}~","~\\sqrt{8}~"]);

section("Expand a circle equation",undefined,9,[10,11,13],
  "Expand both squares and collect terms on the left. The equation becomes ~x^2+y^2-2ax-2by+c=0~, where ~c=a^2+b^2-r^2~. Substituting the origin leaves just c, so the circle passes through the origin exactly when c is zero.",
  ["Read the constant geometrically","With centre ~(2,3)~ and radius 4, expand ~(x-2)^2+(y-3)^2=16~. Combining ~4+9-16=-3~ gives ~x^2+y^2-4x-6y-3=0~. The negative constant agrees with the origin lying inside since ~13<16~."]);
ask("Track the linear terms","Expand ~(x+3)^2+(y-2)^2=16~ with all terms on the left. Enter the coefficients of x and y in that order.",
  expand,start(-3,2,4),[6,-4],"The middle term of a squared bracket is twice the product of its two terms.",
  "The two squares expand to ~x^2+6x+9~ and ~y^2-4y+4~.",
  "Moving 16 only affects the constant, so the linear coefficients are 6 and −4.","ordered");
ask("Collect the constant","Write ~(x-4)^2+(y+1)^2=9~ as ~x^2+y^2-8x+2y+c=0~. Find c.",
  expand,start(4,-1,3),8,"The two squares contribute positive constants. Move the right-hand side across.",
  "Expanding gives ~x^2-8x+16+y^2+2y+1=9~.",
  "Collect ~16+1-9=8~, so ~c=8~. The origin is outside since its squared distance to the centre is 17.");
ask("Pass through the origin","A circle has centre ~(-3,4)~. What positive radius makes the expanded constant zero?",
  expand,start(-3,4,5),5,"Set the radius equal to the distance from the centre to the origin.",
  "The constant is ~(-3)^2+4^2-r^2=25-r^2~. Setting it equal to zero gives ~r^2=25~.",
  "Take the positive root ~r=5~. The origin then satisfies the circle equation.");
ask("Recognise equivalent equations","Select all equations for the circle of centre ~(1,-2)~ and radius 3.",
  expand,start(1,-2,3),"~x^2+y^2-2x+4y-4=0~|~2x^2+2y^2-4x+8y=8~","Expand once, then allow the entire equation to be multiplied by a common non-zero factor.",
  "From ~(x-1)^2+(y+2)^2=9~ obtain ~x^2+y^2-2x+4y=4~.",
  "Subtracting 4 gives the first form. Multiplying both sides by 2 gives the other valid form. Changing only a sign or only the constant changes the circle.",
  ["~x^2+y^2-2x+4y-4=0~","~x^2+y^2+2x-4y=4~","~2x^2+2y^2-4x+8y=8~","~x^2+y^2-2x+4y=9~"]);
ask("Translate the circle","A circle of radius 2 moves from centre ~(-2,1)~ to ~(1,3)~. By how much does c increase in ~x^2+y^2+2gx+2fy+c=0~?",
  expand,start(1,3,2),5,"The squared radius stays the same. Find the new constant minus the old constant.",
  "The old constant is ~4+1-4=1~. The new constant is ~1+9-4=6~.",
  "The increase is ~6-1=5~. Only the change in squared distance from the origin contributes.");

section("Complete both squares",undefined,11,[15,17,19],
  "In ~x^2+y^2+2gx+2fy+c=0~, add ~g^2+f^2~ to both sides after moving c. This gives ~(x+g)^2+(y+f)^2=g^2+f^2-c~. A circle needs a positive right-hand side. Zero gives a single point and a negative value gives no real points.",
  ["Undo the expansion","For ~x^2+y^2-8x+6y+5=0~, write ~x^2-8x=(x-4)^2-16~ and ~y^2+6y=(y+3)^2-9~. Hence ~(x-4)^2+(y+3)^2=20~. The centre is ~(4,-3)~ and the radius is ~2\\sqrt5~."]);
ask("Read g and f correctly","Find the centre of ~x^2+y^2+6x-4y-3=0~ in x, y order.",
  recover,start(-3,3,-2),[-3,2],"Halve each linear coefficient and reverse its sign for the centre.",
  "Here ~2g=6~ and ~2f=-4~, so ~g=3~ and ~f=-2~.",
  "Completing the squares gives ~(x+3)^2+(y-2)^2=16~. The centre is ~(-3,2)~.","ordered");
ask("Recover a squared radius","For ~x^2+y^2-2x-6y+4=0~, calculate the squared radius.",
  recover,start(4,-1,-3),6,"Add the squares of the half-coefficients after moving the constant.",
  "Move 4 to the right, then add ~1+9~ to both sides. This gives ~(x-1)^2+(y-3)^2=-4+1+9~.",
  "The right-hand side is 6. The radius would be ~\\sqrt6~, but the question asks for its square.");
ask("A circle collapses","What is the complete real solution set of ~x^2+y^2+4x-2y+5=0~?",
  recover,start(5,2,-1),"Only ~(-2,1)~","Complete the two squares and check if any positive squared radius remains.",
  "The equation becomes ~(x+2)^2+(y-1)^2=4+1-5=0~.",
  "Neither square can be negative, so both must be zero. Only the point ~(-2,1)~ works.",
  ["A circle of radius 5","No real points","Only ~(-2,1)~","Only ~(2,-1)~"]);
ask("Can it be drawn?","For ~x^2+y^2-4x+2y+8=0~, find the minimum possible value of the left-hand side over real x and y.",
  recover,start(8,-2,1),3,"Write the expression as two squares plus a constant.",
  "The expression is ~(x-2)^2+(y+1)^2+8-4-1~.",
  "Both squares are zero at ~(2,-1)~, giving a minimum of 3. The equation has no real solutions.");
ask("A strict bound on c","Find the greatest integer c for which ~x^2+y^2-6x+4y+c=0~ represents a circle of positive radius.",
  recover,start(12,-3,2),12,"The squared radius must be strictly positive.",
  "Completing both squares gives ~(x-3)^2+(y+2)^2=13-c~. Require ~13-c>0~.",
  "Thus ~c<13~ and the greatest integer allowed is 12. At 13 there would be only one point.");

section("Build a circle through two points",undefined,8,[20,21,23],
  "If A and B are distinct points on the same circle, its centre lies on the perpendicular bisector of AB. Two points alone allow many centres. An extra condition may fix one centre, or rule them all out. Always test both distances.",
  ["Use a third point","Take ~A(-2,0)~, ~B(4,0)~ and ~D(4,4)~. The perpendicular bisector of AB is ~x=1~. For BD it is ~y=2~. Their intersection ~(1,2)~ has squared distance ~3^2+2^2=13~ from all three points. The circle is ~(x-1)^2+(y-2)^2=13~."]);
ask("A horizontal chord","A circle passes through points ~(-3,1)~ and ~(5,1)~. Which x-coordinate must its centre have?",
  locate,start(-2,1,0),1,"Use the midpoint of the chord and its direction.",
  "The midpoint has x-coordinate ~(-3+5)/2=1~. The chord is horizontal, so its perpendicular bisector is vertical.",
  "Every possible centre lies on ~x=1~. Its height remains free.");
ask("Centre on a given line","A circle passes through ~(-2,-1)~ and ~(2,3)~. Its centre lies on ~y=3~. Enter the centre coordinates in x, y order.",
  locate,start(-2,2,0),[-2,3],"Find the perpendicular bisector. Then impose the specified height.",
  "The midpoint is ~(0,1)~ and the chord gradient is 1. The perpendicular bisector is ~y=1-x~.",
  "Put ~3=1-x~ to find ~x=-2~. The centre ~(-2,3)~ is four units from each endpoint.","ordered");
ask("Add a third point","A circle contains ~A(1,-4)~, ~B(1,2)~ and ~D(-3,2)~. Calculate its squared radius.",
  locate,start(-1,3,0),13,"Intersect the perpendicular bisectors of the vertical and horizontal chords.",
  "The bisectors are ~y=-1~ for AB and ~x=-1~ for BD. Their intersection is ~(-1,-1)~.",
  "Using B, the squared radius is ~2^2+3^2=13~. Using D gives ~(-2)^2+3^2=13~ as well.");
ask("Reject a candidate centre","A circle with centre ~(2,-2)~ passes through ~A(-3,1)~. Where is ~B(5,1)~ relative to this circle?",
  locate,start(-2,1,1),positions[0],"Compare the two squared distances to the proposed centre.",
  "The squared radius is ~(-3-2)^2+(1+2)^2=34~. The squared distance to B is ~3^2+3^2=18~.",
  "Since ~18<34~, B is inside. To pass through both endpoints the centre would have to lie on ~x=1~.",positions);

section("Draw a tangent at a known point",undefined,9,[24,25,27],
  "First check that T is on the circle. The tangent at T is perpendicular to CT. Use the negative reciprocal when the radius has a finite non-zero gradient. A horizontal radius gives a vertical tangent and a vertical radius gives a horizontal tangent.",
  ["Touch the circle at one point","For ~(x-2)^2+(y-1)^2=25~, take ~T(5,5)~. The radius changes by 3 and 4, giving squared length 25 and gradient ~4/3~. Thus ~y-5=-\\frac34(x-5)~, or ~3x+4y=35~. Every other point on this line is further from the centre by Pythagoras."]);
ask("Tangent gradient","For ~(x+2)^2+(y-1)^2=25~, find the gradient of the tangent at ~(2,4)~.",
  touch,start(1,1,1),"-4/3","Use the gradient from the centre to the contact point.",
  "The radius has run 4 and rise 3. Its squared length is ~16+9=25~ and its gradient is ~3/4~.",
  "The tangent has gradient ~-4/3~ because the product must be −1.");
ask("Write the whole tangent","At ~T(6,2)~ on ~(x-3)^2+(y+2)^2=25~, select every equation of the tangent.",
  touch,start(2,2,1),"~3x+4y=26~|~y-2=-\\frac34(x-6)~","Check both the direction and the point for each proposed line.",
  "The radius changes by ~(3,4)~ and has squared length 25. Its gradient ~4/3~ gives tangent gradient ~-3/4~.",
  "Use ~y-2=-\\frac34(x-6)~. Multiplying by 4 and collecting terms gives ~3x+4y=26~. A different constant misses T.",
  ["~3x+4y=26~","~4x-3y=18~","~y-2=-\\frac34(x-6)~","~3x+4y=25~"]);
ask("At the leftmost point","The circle ~(x-1)^2+(y-2)^2=25~ has a vertical tangent at its leftmost point. Give the constant k in ~x=k~.",
  touch,start(6,4,1),-4,"Move horizontally left by one radius from the centre.",
  "The radius is 5, so the leftmost point is ~(1-5,2)=(-4,2)~.",
  "Its radius is horizontal. The tangent is vertical through ~(-4,2)~, giving ~k=-4~.");
ask("Intercepts of a tangent","The circle ~x^2+y^2=100~ has a tangent at ~(6,8)~. Give its x-intercept and then its y-intercept as numbers.",
  touch,start(2,3,2),["50/3","25/2"],"Find the tangent equation and set each coordinate equal to zero in turn.",
  "The point is on the circle since ~36+64=100~. Its radius gradient is ~4/3~. Thus ~y-8=-\\frac34(x-6)~, giving ~3x+4y=50~.",
  "At ~y=0~ this gives ~x=50/3~. At ~x=0~ it gives ~y=50/4=25/2~.","ordered");

section("Exit check",undefined,6,[28,29,30],
  "Link the forms of the equation to the drawing. Verify an equation with the centre and one known point. Confirm a tangent using its point of contact and the radius.",
  ["Check a claim","A proposed tangent to ~x^2+y^2-2x-4y+1=0~ at ~(1,4)~ is ~x=1~. Completing the squares gives ~(x-1)^2+(y-2)^2=4~. The point is directly above the centre. The proposed line contains the radius, so the correct tangent is ~y=4~."]);
ask("Recover three values","For ~x^2+y^2+2x-4y-4=0~, enter the centre x-coordinate, centre y-coordinate and radius in order.",
  recover,start(-4,1,-2),[-1,2,3],"Complete both squares, then take the positive square root.",
  "The equation becomes ~(x+1)^2+(y-2)^2=4+1+4=9~. The centre is ~(-1,2)~.",
  "The positive radius is ~\\sqrt9=3~. The three requested values are −1, 2 and 3.","ordered");
ask("Centre on the x-axis","A circle passes through ~(-2,-1)~ and ~(2,3)~ and has its centre on the x-axis. Find the squared radius.",
  locate,start(1,2,0),10,"Write the centre as ~(h,0)~ and equate the two squared distances.",
  "Equating ~(h+2)^2+1=(h-2)^2+9~ gives ~8h=8~, so ~h=1~.",
  "The squared distance from ~(1,0)~ to ~(-2,-1)~ is ~3^2+1^2=10~. The other gives ~1^2+3^2=10~ too.");
ask("A horizontal tangent","Find k if the tangent to ~(x+2)^2+(y-1)^2=25~ at ~(-2,-4)~ is ~y=k~.",
  touch,start(9,1,1),-4,"Compare the x-coordinates of the centre and the contact point.",
  "The centre is ~(-2,1)~. The radius has zero horizontal change and falls by 5 units, so it is vertical.",
  "Its perpendicular at the contact point is horizontal, with the fixed height of that point. Thus ~k=-4~.");

export const p1CirclesDeck=assemble(advancedLessons.find(l=>l.id==="p1Circles")!,groups,cards,{model:shift,seed:start(-2,3,4)},{
  hook:"Two receivers sit on the same circular boundary. Can you locate the transmitter? Move its centre and test which extra measurement pins it down.",
  objective:"Connect centre and expanded forms, test points, locate a centre using chords and construct tangents from radius directions.",
  success:"I can tell a circle from a single point or an empty set, and justify a tangent using both its position and direction.",
  codes:"9709 P1 · 1.3 Coordinate geometry · Circles and tangents",
  homework:"Find the centre and radius of ~x^2+y^2-4x+6y-12=0~. Write the equation of the circle with diameter endpoints ~(-5,1)~ and ~(3,7)~. Find the tangent to ~(x+1)^2+(y-2)^2=25~ at ~(3,5)~ and check the point.",
  examples,notes:[
    ["Centre form","Read the signs by making the brackets zero. Take the positive square root of the right-hand side for the radius."],
    ["Symmetry","The centre is the midpoint of every diameter and lies on the perpendicular bisector of every chord."],
    ["Expanded form","For ~x^2+y^2+2gx+2fy+c=0~, the centre is ~(-g,-f)~ and the squared radius is ~g^2+f^2-c~ when positive."],
    ["Boundary cases","A sum of real squares can vanish only if each square vanishes. It cannot be negative."],
    ["Tangent","Verify the point of contact first. Use the perpendicular direction to the radius at that point."]
  ]
});
