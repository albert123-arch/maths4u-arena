import {additionalLessons} from "./public-additional-lessons";
import type {AmCircleConditionsModel} from "./public-am-circle-conditions-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmCircleConditionsModel>();
const pin="amPinAndPoint",diameter="amDiameterEnds",slide="amBisectPair",two="amPossibleCentres",three="amCircumcircle";
const start=(...v:number[])=>[...v,0];

section("A centre and a point",undefined,8,[1,3,5],
  "Use ~O(a,b)~ for the centre. If ~P(u,v)~ is on the circle, then ~r^2=(u-a)^2+(v-b)^2~. Put this value straight into ~(x-a)^2+(y-b)^2=r^2~. A square root is needed only if you want r itself.",
  ["Map a transmitter","The transmitter is at ~(-1,3)~. A receiver at ~(4,1)~ is exactly at the limit of reception. The squared range is ~5^2+(-2)^2=29~. The boundary is ~(x+1)^2+(y-3)^2=29~. It also passes through ~(-6,5)~, the point opposite the receiver."]);
ask("One point fixes the range","A circle with centre ~(2,-3)~ passes through ~(6,0)~. Find its squared radius, then the constant F in ~x^2+y^2-4x+6y+F=0~.",pin,start(1,6,0),[25,-12],
  "Use the displacement from the centre.","The squared radius is ~(6-2)^2+(0+3)^2=16+9=25~.",
  "Expand ~(x-2)^2+(y+3)^2=25~. The constant is ~4+9-25=-12~.","ordered");
ask("Select the boundary","A circular platform is centred at ~(-4,1)~ and its edge includes ~(-1,-4)~. Which equation describes the edge?",pin,start(2,-1,-4),"~(x+4)^2+(y-1)^2=34~",
  "Read the signs from the centre. Find the right side by substitution.","The coordinate changes from the centre are ~3~ and ~-5~. Their squares add to 34.",
  "The equation is ~(x+4)^2+(y-1)^2=34~. The radius itself is ~\\sqrt{34}~.",
  ["~(x-4)^2+(y+1)^2=34~","~(x+4)^2+(y-1)^2=34~","~(x+4)^2+(y-1)^2=\\sqrt{34}~","~(x+1)^2+(y+4)^2=34~"]);
ask("Two possible heights","A circle has centre ~(0,-2)~ and radius 5. If ~(3,t)~ is on the circle, enter both possible values of t.",pin,start(3,3,0),[-6,2],
  "The known horizontal change is 3. Find the size of the vertical change.","~9+(t+2)^2=25~, so ~t+2=\\pm4~.",
  "Subtract 2 on both branches to obtain ~t=-6~ or ~t=2~.");
ask("The opposite end of a radius","A circle has centre ~(3,4)~ and contains the origin on its boundary. Enter the coordinates of the point on the circle directly opposite the origin.",pin,start(4,0,0),[6,8],
  "Repeat the movement from the origin to the centre.","The displacement from ~(0,0)~ to ~(3,4)~ is ~(3,4)~.",
  "Another equal displacement in the same direction gives ~(6,8)~. Both ends are 5 units from the centre.","ordered");
ask("Recover the linear terms","A circle is centred at ~(-2,-1)~ and goes through ~(4,1)~. Write its equation as ~x^2+y^2+Dx+Ey+F=0~. Enter D, E and F.",pin,start(5,4,1),[4,2,-35],
  "Find the squared length of the radius from the centre to the given point.","The squared length is ~6^2+2^2=40~, giving ~(x+2)^2+(y+1)^2=40~.",
  "Expanding yields ~x^2+y^2+4x+2y+5-40=0~, so the three values are 4, 2 and −35.","ordered");

section("Opposite ends of a diameter",undefined,10,[6,7,8,10],
  "When AB is a diameter, the centre is its midpoint. The radius is half of AB, so ~r^2=AB^2/4~. For an ordinary chord the centre can be elsewhere. Look for the word diameter before using this shortcut.",
  ["A circular dial","The farthest marks on a dial are ~(-5,2)~ and ~(3,-4)~. Their midpoint is ~(-1,-1)~. The diameter squared is ~8^2+(-6)^2=100~, so ~r^2=25~. The dial has equation ~(x+1)^2+(y+1)^2=25~."]);
ask("Across the dial","A and B are ~(-4,1)~ and ~(2,5)~. If AB is a diameter, enter the centre coordinates in order, then the squared radius.",diameter,start(2,2,5),[-1,3,13],
  "Average corresponding coordinates. Then use just one end.","The midpoint is ~((-4+2)/2,(1+5)/2)=(-1,3)~.",
  "From there to B the changes are 3 and 2, so ~r^2=3^2+2^2=13~.","ordered");
ask("Midway between grid lines","A diameter has endpoints ~(3,4)~ and ~(4,-1)~. Find a, b and k in ~(x-a)^2+(y-b)^2=k~. Give exact values in that order.",diameter,start(4,4,-1),["7/2","3/2","13/2"],
  "A midpoint need not have integer coordinates.","Averaging gives ~a=7/2~ and ~b=3/2~. The squared diameter is ~1^2+(-5)^2=26~.",
  "Halving a length divides its square by four. Thus ~k=26/4=13/2~.","ordered");
ask("Find the missing endpoint","One end of a diameter is ~A(2,-3)~ and the centre is ~O(-2,1)~. Enter the x- and y-coordinates of the other end B.",diameter,start(1,0,0),[-6,5],
  "Undo the midpoint formula. Use the model to try your proposed end B.","From ~(2+x_B)/2=-2~ we get ~x_B=-6~.",
  "From ~(-3+y_B)/2=1~ we get ~y_B=5~. Both displacements AO and OB are ~(-4,4)~.","ordered");
ask("Which facts follow?","The origin and ~(6,-2)~ are opposite ends of a diameter. Select every correct statement.",diameter,start(7,6,-2),"The centre is ~(3,-1)~.|The equation is ~x^2+y^2-6x+2y=0~.",
  "An equation through the origin must have zero constant in expanded form.","The midpoint is ~(3,-1)~ and ~r^2=3^2+1^2=10~.",
  "Expand ~(x-3)^2+(y+1)^2=10~. This gives ~x^2+y^2-6x+2y=0~. The diameter squared is 40.",
  ["The centre is ~(3,-1)~.","The radius is 10.","The equation is ~x^2+y^2-6x+2y=0~.","The diameter squared is 20."]);
ask("Check the constant twice","A diameter has ends ~(-2,-1)~ and ~(4,-5)~. Find the squared radius, then the constant after expansion with both square coefficients equal to 1 and all terms on the left.",diameter,start(5,4,-5),[13,-3],
  "Compute the squared diameter and divide by four.","~AB^2=6^2+(-4)^2=52~ gives ~r^2=13~. The midpoint is ~(1,-3)~.",
  "The constant is ~1^2+(-3)^2-13=-3~. Substituting ~(-2,-1)~ into ~x^2+y^2-2x+6y-3~ gives zero.","ordered");

section("Where can the centre move?",undefined,12,[11,13,14,16],
  "For any chord AB with distinct ends, the centre O satisfies ~OA=OB~. It lies on the perpendicular bisector of AB, the line through the midpoint at right angles to AB. Equating squared distances gives the same line without using gradients. A second condition may locate one centre, many or none.",
  ["Two readings with one distance","A circle goes through ~(-2,0)~ and ~(2,4)~. Its centre lies on ~y=3~. The midpoint is ~(0,2)~. The chord gradient is 1, so its perpendicular bisector is ~y=2-x~. At ~y=3~ this gives ~x=-1~. The squared radius from ~(-1,3)~ to ~(-2,0)~ is 10."]);
ask("Horizontal chord","A circle passes through ~(-3,1)~ and ~(3,1)~. Its centre lies on ~y=4~. Find the centre’s x-coordinate and then the squared radius.",slide,start(1,1),[0,18],
  "The perpendicular bisector of a horizontal chord is vertical.","The midpoint is ~(0,1)~, so the centre must have ~x=0~. The given line fixes it at ~(0,4)~.",
  "The squared distance to ~(3,1)~ is ~3^2+(-3)^2=18~.","ordered");
ask("A centre on the y-axis","A circle passes through ~(-2,-3)~ and ~(-2,5)~. Its centre is on the y-axis. Find the centre’s y-coordinate and then the squared radius.",slide,start(2,0),[1,20],
  "This chord is vertical. Its midpoint gives the level of the centre.","The perpendicular bisector is horizontal at ~y=(-3+5)/2=1~. It meets the y-axis at ~(0,1)~.",
  "The squared radius is ~(-2)^2+(5-1)^2=20~.","ordered");
ask("A diagonal chord","A and B are ~(-3,-1)~ and ~(1,3)~. The centre of a circle through them is on ~y=3~. Enter its x-coordinate and then its radius.",slide,start(3,1),[-3,4],
  "Find a line through the midpoint perpendicular to AB.","The midpoint is ~(-1,1)~ and the chord gradient is 1. The perpendicular bisector is ~y=-x~.",
  "At ~y=3~ the centre is ~(-3,3)~. Its distance from ~(-3,-1)~ is 4.","ordered");
ask("Equal distances without gradients","A circle passes through ~(0,-2)~ and ~(4,0)~. Its centre has the form ~(t,t)~. Find t and then the squared radius.",slide,start(4,0),[1,10],
  "Set the two squared distances from the centre equal.","~t^2+(t+2)^2=(t-4)^2+t^2~ reduces to ~4t+4=-8t+16~.",
  "Thus ~12t=12~ and ~t=1~. The squared radius is ~1^2+3^2=10~.","ordered");
ask("Smallest possible circle","A variable circle passes through ~(-1,3)~ and ~(5,-3)~. Find its least possible squared radius.",slide,start(5,2),18,
  "Write the squared radius as a sum involving half the chord.","For midpoint M, ~OA^2=OM^2+AM^2~. The least value occurs when ~O=M~.",
  "Here ~M=(2,0)~ and ~AM^2=3^2+3^2=18~. AB is then a diameter.");
ask("A conflicting constraint","A proposed circle passes through ~(-4,2)~ and ~(2,2)~. Its centre must satisfy ~x=2~. How many such circles exist?",slide,start(6,-1),0,
  "Check which x-coordinate every centre must have.","The chord is horizontal with midpoint ~(-1,2)~. Its perpendicular bisector is ~x=-1~.",
  "The lines ~x=-1~ and ~x=2~ never meet, so there is no suitable circle.");

section("Two, one or no centres",undefined,10,[17,19,21],
  "For a prescribed radius r and chord AB, find midpoint M. Then ~OM^2=r^2-AB^2/4~. A positive result puts a centre on either side of AB. Zero gives the midpoint alone. A negative result is impossible. Draw a trial circle of radius r around each end to see where both conditions hold.",
  ["Two possible antenna sites","Two receivers at ~(0,-2)~ and ~(8,-2)~ must each be exactly 5 units from an antenna. Half their separation is 4, so ~OM^2=25-16=9~. Move 3 units vertically from ~(4,-2)~ in either direction. The sites are ~(4,1)~ and ~(4,-5)~."]);
ask("Two circular routes","Two routes of radius 5 go through ~(-3,1)~ and ~(3,1)~. Find the two possible y-coordinates of the centres.",two,start(1,5),[-3,5],
  "Work on the vertical line through the midpoint.","The midpoint is ~(0,1)~ and the half-chord has length 3. The centre is ~\\sqrt{25-9}=4~ units from the midpoint.",
  "The heights are ~1-4=-3~ and ~1+4=5~.");
ask("Choose the western site","A circle of radius 5 goes through ~(-2,-3)~ and ~(-2,5)~. Of the possible centres, choose the one with the smaller x-coordinate. Enter its x- and y-coordinates.",two,start(2,5),[-5,1],
  "The midpoint is reached by travelling 4 units along the chord.","The midpoint is ~(-2,1)~ and the horizontal offset is ~\\sqrt{25-16}=3~.",
  "Move 3 units left to ~(-5,1)~. The other centre is ~(1,1)~.","ordered");
ask("Exactly one centre","For the points ~(-3,-4)~ and ~(3,4)~, which positive radius gives exactly one possible circle?",two,start(7,4),5,
  "One solution occurs when the required offset is zero.","The distance between the points is ~\\sqrt{6^2+8^2}=10~.",
  "The radius must be half this distance, 5. Then the only centre is the origin.");
ask("An impossible measurement","An engineer records radius 2 for a track through ~(-3,-1)~ and ~(1,3)~. Which comparison disproves the record?",two,start(3,2),"~AB^2=32>16=(2r)^2~",
  "The longest chord of a circle is its diameter.","The chord would have squared length ~4^2+4^2=32~. The proposed diameter has squared length ~4^2=16~.",
  "Since ~32>16~, the stated chord is longer than the entire diameter.",
  ["~AB^2=8<16=(2r)^2~","~AB^2=32>16=(2r)^2~","~AB^2=32=2r^2~","~AB^2=16=(2r)^2~"]);
ask("A tilted pair of possible centres","A circle has radius 5 and passes through ~(0,-2)~ and ~(4,0)~. Find the centre above the x-axis. Enter its x- and y-coordinates.",two,start(4,5),[0,3],
  "The centre lies on the perpendicular bisector through ~(2,-1)~. A step of 1 left and 2 up follows that line.","The half-chord has squared length ~2^2+1^2=5~. We need ~OM^2=25-5=20~. One step has squared length 5, so take two steps.",
  "From ~(2,-1)~ move by ~(-2,4)~ to ~(0,3)~. The opposite move gives ~(4,-5)~ below the axis.","ordered");

section("A circle through three points",undefined,13,[22,23,26,27],
  "Three distinct non-collinear points fix one circle. Its centre is the intersection of the perpendicular bisectors of two sides of the triangle. Alternatively, let ~O(a,b)~ and expand ~OA^2=OB^2~ and ~OA^2=OC^2~. In each equality, cancel the common squared terms. Solve the two linear equations. Check the third distance.",
  ["A circle through three stations","Take ~A(0,0)~, ~B(6,0)~ and ~C(2,4)~. The first bisector gives ~a=3~. From ~OA^2=OC^2~, ~4a+8b=20~, so ~b=1~. All three squared distances from ~(3,1)~ are 10. Thus ~(x-3)^2+(y-1)^2=10~."]);
ask("A symmetric triangle","A circle passes through ~(-3,0)~, ~(3,0)~ and ~(0,3)~. Find the y-coordinate of the centre and then the radius.",three,start(1,3),[0,3],
  "The first two points force the centre onto the y-axis.","For centre ~(0,b)~, equate ~9+b^2=(3-b)^2~. Cancelling gives ~6b=0~.",
  "So ~b=0~ and each point is 3 units from the centre.","ordered");
ask("One horizontal side","The points ~A(-2,1)~, ~B(4,1)~ and ~C(2,5)~ lie on one circle. Enter its centre coordinates in order, then its squared radius.",three,start(2,5),[1,2,10],
  "Use the perpendicular bisector of AB before expanding anything.","The centre is ~(1,b)~. Equating squared distances to A and C gives ~9+(b-1)^2=1+(b-5)^2~.",
  "Expansion gives ~8b=16~, so ~b=2~. The squared radius is ~9+(2-1)^2=10~.","ordered");
ask("A centre between grid lines","A circle contains ~(1,-3)~, ~(1,5)~ and ~(5,3)~ on its boundary. Enter the centre’s x-coordinate and then the squared radius.",three,start(3,3),["3/2","65/4"],
  "The centre has y-coordinate 1. Write its x-coordinate as a.","Equating distances squared gives ~(a-1)^2+16=(a-5)^2+4~. Thus ~8a=12~.",
  "The centre is ~(3/2,1)~ and the squared radius is ~1/4+16=65/4~.","ordered");
ask("Why is the longest side a diameter?","For ~A(-4,0)~, ~B(0,4)~ and ~C(4,0)~, select all true statements about the circle through A, B and C.",three,start(4,0),"The centre is the origin.|AC is a diameter.|AB is perpendicular to BC.",
  "Look for a point equally far from all three vertices.","The origin is 4 units from each vertex. It lies on AC, so AC is a diameter.",
  "The gradients of AB and BC are 1 and −1. Their product is −1, so they meet at right angles. The radius is 4.",
  ["The centre is the origin.","AC is a diameter.","The radius is 8.","AB is perpendicular to BC."]);
ask("Two sloping sides","A circle passes through ~(-2,-1)~, ~(2,1)~ and ~(0,5)~. Find a, b and k in ~(x-a)^2+(y-b)^2=k~.",three,start(5,5),[-1,2,10],
  "The first two points have midpoint ~(0,0)~. Use their perpendicular bisector.","The chord has gradient ~1/2~, giving ~b=-2a~. Equating distances to ~(2,1)~ and ~(0,5)~ gives ~-4a+8b=20~.",
  "Substituting gives ~-20a=20~. Hence ~a=-1~, ~b=2~ and ~k=(-1)^2+(2-5)^2=10~.","ordered");
ask("When the construction fails","A surveyor requests a circle through ~(0,0)~, ~(4,2)~ and ~(2,1)~. What happens to the perpendicular bisectors of the two segments from the origin?",three,start(6,1),"They are distinct parallel lines.",
  "Compare the gradients of the segments and the locations of their midpoints.","Both segments have gradient ~1/2~. Their midpoints are ~(2,1)~ and ~(1,1/2)~.",
  "The two perpendicular bisectors have gradient −2 but different intercepts, 5 and ~5/2~. They never meet, so there is no circle.",
  ["They coincide.","They meet at the origin.","They are distinct parallel lines.","They meet at ~(2,1)~."]);

section("Exit check",undefined,7,[28,29,30],
  "Identify exactly what is fixed. A diameter gives a midpoint. A chord gives a perpendicular bisector. A third non-collinear point gives another bisector. Test every original condition.",
  ["Reject an incorrect centre","A circle passes through ~(1,1)~ and ~(7,1)~. A proposed centre ~(3,5)~ gives squared distances 20 and 32. It fails. The centre must lie on ~x=4~. At the same height, ~(4,5)~ gives 25 for both."]);
ask("Exit · a diameter","The ends of a diameter are ~(1,1)~ and ~(-5,3)~. Enter the coordinates of the centre, then the squared radius.",diameter,start(6,-5,3),[-2,2,10],
  "Average the coordinates and use the distance to either end.","The midpoint is ~((1-5)/2,(1+3)/2)=(-2,2)~.",
  "From the midpoint to ~(1,1)~ the changes are 3 and −1. Therefore ~r^2=10~.","ordered");
ask("Exit · count the routes","How many circles of radius 5 pass through ~(1,2)~ and ~(7,2)~? Give the number, then the distance between their centres.",two,start(8,5),[2,8],
  "The midpoint of the chord is halfway between the two centres.","The half-chord has length 3. The offset is ~\\sqrt{25-9}=4~, so there are two distinct centres.",
  "They are ~(4,6)~ and ~(4,-2)~, separated by 8 units.","ordered");
ask("Exit · three survey points","Find the circle through ~(0,0)~, ~(4,2)~ and ~(2,6)~. Enter the centre coordinates a and b, then the squared radius.",three,start(6,6),[1,3,10],
  "Use the origin to write ~r^2=a^2+b^2~ and cancel these squares from the other two equations.","Equating distances to the origin and ~(4,2)~ gives ~8a+4b=20~. The third point gives ~4a+12b=40~.",
  "Solve ~2a+b=5~ and ~a+3b=10~ to get ~a=1~, ~b=3~. Then ~r^2=1+9=10~. Both other squared distances are also 10.","ordered");

export const amCircleConditionsDeck=assemble(additionalLessons[57],groups,cards,{model:slide,seed:start(3,2)},{
  hook:"Two fixed pegs lie on the rim of a hoop. Could a larger hoop touch the same pegs? What would a third peg decide?",
  objective:"Construct a circle equation from points, a diameter or constraints on the centre and decide how many solutions are possible.",
  success:"I can justify the centre with equal distances, calculate the radius and check all the original points.",
  codes:"0606 · 8.1 · Conditions for a circle",
  homework:"A diameter runs from ~(-3,2)~ to ~(5,6)~. Find its circle. Find both centres for radius 5 through ~(-2,-1)~ and ~(6,-1)~. Finally, find the circle through ~(0,0)~, ~(6,0)~ and ~(4,6)~. Check all three points by substitution.",
  examples,notes:[
    ["Known centre","A point on the circle gives ~r^2~ directly."],
    ["Diameter","Use the midpoint and ~r^2=AB^2/4~."],
    ["Chord","All possible centres lie on the perpendicular bisector."],
    ["Fixed radius","~OM^2=r^2-AB^2/4~ for midpoint M."],
    ["Three points","Intersect two bisectors and verify all three distances."]
  ]
});
