import {additionalLessons} from "./public-additional-lessons";
import type {AmTwoCirclesModel} from "./public-am-two-circles-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmTwoCirclesModel>();
const move="amCircleMeetings",size="amCentreLimits",cancel="amCancelCircles",level="amSharedChord",tilt="amSlopingChord";
const start=(...v:number[])=>[...v,0];

section("Compare the two limits",undefined,8,[1,2,5],
  "We count points shared by the circular boundaries. For radii R and r with ~R\\geq r~, let d be the distance between the centres. Two crossings require ~R-r<d<R+r~. Equality at the sum gives external contact. Equality at a positive difference gives internal contact. Check separately for identical circles.",
  ["Two tracks on a field","Two circular tracks have radii 7 m and 4 m. The limiting distances are 3 m and 11 m. At 8 m the tracks cross twice. At 3 m the smaller track touches the larger from inside. At 2 m it lies wholly inside without touching."]);
ask("Between the limits","Two circles have radii 5 and 2. Their centres are 6 units apart. How many points do their boundaries share?",move,start(5,2,6),2,
  "Calculate both limits, even when the discs overlap.","The difference is ~5-2=3~ and the sum is ~5+2=7~.",
  "Since ~3<6<7~, the boundaries cross in two places.");
ask("A track inside a track","Two circles of radii 5 and 2 have centres 3 units apart. How do the circles meet?",move,start(5,2,3),"They touch internally.",
  "Compare 3 with both the sum and the difference.","The centre distance equals the difference ~5-2=3~. The farthest point of the smaller circle is ~3+2=5~ from the larger centre.",
  "There is one shared point, with the smaller circle inside the larger.",
  ["They cross twice.","They touch externally.","They touch internally.","They have no common point."]);
ask("Overlapping discs","One disc has radius 5 and another has radius 3. Their centres are 1 unit apart. How many points lie on both circular boundaries?",move,start(5,3,1),0,
  "Find the greatest distance from the first centre to any point on the smaller circle.","The largest possible distance is ~1+3=4~, less than 5.",
  "Every point on the smaller circle is strictly inside the larger disc. The two boundaries have no point in common.");
ask("A special case at zero","Two circles have the same centre and both have radius 3. Which statement is correct?",move,start(3,3,0),"Every point on either circle belongs to both.",
  "Imagine writing their equations with the same centre coordinates.","The two equations are identical because the centre and the radius are identical.",
  "The circles coincide, giving infinitely many shared points. Internal contact requires distinct centres.",
  ["They touch at their centre.","They share two points.","Every point on either circle belongs to both.","They are disjoint."]);
ask("Count possible separations","The centre distance d is a positive integer. Circles of radii 5 and 3 cross twice. Give the smallest possible d, the largest possible d and the number of possible values.",move,start(5,3,4),[3,7,5],
  "Contact at a single point must be excluded.","Two crossings require ~2<d<8~.",
  "The integers are 3, 4, 5, 6 and 7. The least is 3, the greatest is 7 and there are five choices.","ordered");

section("Use the centre coordinates",undefined,9,[6,8,9],
  "Find the squared distance ~d^2=(x_B-x_A)^2+(y_B-y_A)^2~. Compare it with the squares of the two limits to avoid rounding. At an external contact the point lies between the centres. At an internal contact it lies on the extension of the line of centres.",
  ["A point between two centres","The centres are ~A(1,2)~ and ~B(7,10)~ and the radii are 4 and 6. Since ~AB=10=4+6~, the contact lies 4 units along AB. Move ~4/10~ of the step ~(6,8)~ from A. The contact is ~(17/5,26/5)~."]);
ask("A shared point on a slope","Circle A has centre ~(0,0)~ and radius 2. Circle B has centre ~(3,4)~ and radius 3. Enter the coordinates of their shared point.",size,start(1,2,3),["6/5","8/5"],
  "Use a fraction of the movement from A to B.","The centre distance is ~\\sqrt{9+16}=5~, the sum of the radii. The contact is 2 units from A.",
  "Take ~2/5~ of the step ~(3,4)~ to obtain ~(6/5,8/5)~.","ordered");
ask("Compare without a drawing","Centres ~(-2,-2)~ and ~(4,6)~ have radii 7 and 4 respectively. Enter the centre distance, then the number of intersections.",size,start(2,7,4),[10,2],
  "Use the horizontal and vertical separations.","The changes are 6 and 8, so ~d=\\sqrt{36+64}=10~.",
  "The two limits are 3 and 11. Since ~3<10<11~, there are two points.","ordered");
ask("Find the correct extension","Circle A has centre ~(-3,2)~ and radius 7. Circle B has centre ~(1,-1)~ and radius 2. Which point belongs to both?",size,start(3,7,2),"~(13/5,-11/5)~",
  "The centre distance is 5. The contact lies beyond the centre of B as seen from A.","The vector from A to B has changes ~(4,-3)~. The distance is ~7-2=5~, giving internal contact.",
  "From A move ~7/5~ of that step, giving ~(-3+28/5,2-21/5)=(13/5,-11/5)~. Its distance from B is 2.",
  ["~(1,-1)~","~(-7,5)~","~(13/5,-11/5)~","~(7/5,-6/5)~"]);
ask("Two possible radii","A circle of radius 4 is centred at ~(-2,-1)~. A second circle is centred at ~(1,-1)~. Give both positive radii of the second circle for which there is exactly one shared point.",size,start(6,4,3),[1,7],
  "The second circle may be either the smaller or the larger circle.","The centres are 3 apart. External contact would require ~4+r=3~, which is impossible for a positive r.",
  "Internal contact requires a difference of 3. The possibilities are ~r=4-3=1~ and ~r=4+3=7~.");
ask("A small gap","Centres ~(0,0)~ and ~(2,2)~ have radii 4 and 1. How many common points are there?",size,start(5,4,1),0,
  "Compare the squares of positive distances.","The squared distance is ~2^2+2^2=8~. The squared difference of the radii is ~3^2=9~.",
  "Since ~8<9~, the centre distance is less than 3. The smaller circle lies strictly inside and there are no common points.");

section("Subtract to find the line",undefined,11,[11,13,14,15],
  "If two circles meet at P and Q, the straight segment PQ is their common chord. Write each equation with ~x^2+y^2~ on the left and zero on the right. Subtraction cancels both squares. The resulting line contains every common point. Substitute back to check that two real points actually exist.",
  ["A line of fixed x","Subtract the equations ~x^2+y^2-16=0~ and ~x^2+y^2-8x-8=0~. The difference gives ~8x-8=0~, so ~x=1~. Substitution gives ~y^2=15~. There are two real points, so ~x=1~ is the common chord line."]);
ask("An equal-radius pair","Find the constant k in the common chord line ~x=k~ for ~x^2+y^2=25~ and ~(x-6)^2+y^2=25~.",cancel,start(1,1),3,
  "Expand the second equation or use symmetry.","The second equation is ~x^2+y^2-12x+11=0~. Subtracting it from the first in zero form gives ~12x-36=0~.",
  "Thus ~x=3~. The two y-values are 4 and −4, so a chord does exist.");
ask("Cancel a shared y-term","The two circles are ~x^2+y^2+4x-2y-20=0~ and ~x^2+y^2-6x-2y-10=0~. Find the x-coordinate common to both intersections.",cancel,start(2,1),1,
  "Subtract the complete second left side, including the constant.","The difference is ~4x-(-6x)-20-(-10)=10x-10~.",
  "Hence ~10x=10~ and ~x=1~. Substitution gives ~y^2-2y-15=0~, with two roots.");
ask("A horizontal chord","For ~(x-1)^2+(y+3)^2=25~ and ~(x-1)^2+(y-4)^2=32~, find the line containing the common chord.",cancel,start(3,1),"~y=0~",
  "The full x-brackets cancel. Keep the two right sides in the same subtraction order.","~(y+3)^2-(y-4)^2=25-32~ gives ~14y-7=-7~.",
  "So ~y=0~. The remaining equation is ~(x-1)^2=16~, giving two common points.",
  ["~x=1~","~y=1/2~","~y=0~","~y=-1~"]);
ask("Normalise before subtracting","The equations are ~x^2+y^2=10~ and ~2x^2+2y^2-16x-16y+44=0~. The common chord lies on ~x+y=k~. Find k.",cancel,start(13,2),4,
  "First divide every term of the second equation by 2.","The normalised equations have constants −10 and 22. Subtraction gives ~8x+8y-32=0~.",
  "Dividing by 8 gives ~x+y=4~. The points ~(1,3)~ and ~(3,1)~ verify it.");
ask("Can subtraction mislead?","The circles ~x^2+y^2=4~ and ~(x-5)^2+y^2=4~ give the line ~x=5/2~ by subtraction. What does this mean?",cancel,start(11,1),"There are no real common points.",
  "Try the line in the first equation.","Substitution gives ~y^2=4-25/4=-9/4~.",
  "A real square cannot be negative. The line is necessary for a common point but has no real intersection with either circle.",
  ["The line is a diameter of both circles.","There are no real common points.","They touch at ~(5/2,0)~.","The line is a common chord."]);
ask("A line with two variables","Find m and c in the common chord line ~y=mx+c~ for ~(x-1)^2+(y+1)^2=13~ and ~(x-3)^2+(y-3)^2=5~.",cancel,start(15,1),["-1/2",3],
  "Write both in expanded form with zero on the right.","The linear and constant parts are ~-2x+2y-11~ and ~-6x-6y+13~. Their difference gives ~4x+8y-24=0~.",
  "So ~x+2y=6~, or ~y=-x/2+3~. The gradient is −1/2 and the intercept is 3.","ordered");

section("Substitute and measure",undefined,11,[17,18,19,21],
  "If the common chord lies on ~x=k~, substitute k into one circle to find both y-values. If the line is ~y=k~, find both x-values. Check the other circle. The line of centres bisects a common chord at right angles, even when the midpoint is outside the segment joining the centres.",
  ["Two crossings above and below","Take ~(x+1)^2+(y-1)^2=20~ and ~(x-3)^2+(y-1)^2=20~. The equal radii give the midpoint line ~x=1~. Then ~(y-1)^2=16~, so the points are ~(1,5)~ and ~(1,-3)~. The chord length is 8."]);
ask("Unequal radii","The common chord of ~(x+2)^2+(y-1)^2=25~ and ~(x-3)^2+(y-1)^2=20~ lies on ~x=1~. Give both y-coordinates.",level,start(2,0),[-3,5],
  "Substitute the fixed coordinate in the first equation.","~9+(y-1)^2=25~ gives ~y=1\\pm4~.",
  "The values are −3 and 5. In the second equation both give ~4+16=20~.");
ask("Length on the y-axis","Find the length of the common chord of ~(x+4)^2+y^2=25~ and ~(x-2)^2+y^2=13~.",level,start(4,0),6,
  "Subtract the equations to determine the common x-value.","Expanding and subtracting gives ~12x+12=25-13=12~, so ~x=0~.",
  "Then ~16+y^2=25~ gives ~y=\\pm3~. The distance from −3 to 3 is 6.");
ask("Beyond the centres","Two circles have equations ~x^2+y^2=25~ and ~(x-2)^2+y^2=45~. Enter the x-coordinate of their chord midpoint and then the chord length.",level,start(7,0),[-4,6],
  "The midpoint need not be between x-values 0 and 2.","Subtract to get ~4x-4=-20~, so ~x=-4~. This is on the extension of the line of centres at the midpoint ~(-4,0)~.",
  "The first equation gives ~y^2=9~. The endpoints are ~(-4,3)~ and ~(-4,-3)~, separated by 6.","ordered");
ask("An exact length","Find the length of the common chord of ~x^2+(y-2)^2=9~ and ~(x-4)^2+(y-2)^2=9~.",level,start(8,0),"~2\\sqrt5~",
  "For these equal radii the common chord is midway between the centres.","The line is ~x=2~ and ~4+(y-2)^2=9~ gives ~y=2\\pm\\sqrt5~.",
  "Subtracting the two y-values gives the full length ~2\\sqrt5~.",
  ["~\\sqrt5~","~2\\sqrt5~","~5~","~2\\sqrt{13}~"]);
ask("A diameter of one circle","For ~(x-1)^2+(y-1)^2=25~ and ~(x-4)^2+(y-1)^2=16~, give the common chord’s fixed x-coordinate and then its length.",level,start(10,0),[4,8],
  "Compare the constant x-value with each centre.","Subtracting gives ~6x-15=9~, so ~x=4~.",
  "The chord goes through the second centre. It is a diameter of that circle, of length ~2(4)=8~. Its ends have heights −3 and 5.","ordered");

section("A sloping common chord",undefined,14,[22,23,25,27],
  "For a sloping chord, use the linear equation to eliminate one coordinate. Solve the quadratic, recover the matching coordinate for each root and check both circles. With equal radii, the midpoint of the centres is also the midpoint of the common chord.",
  ["A line of gradient one","The circles ~x^2+y^2=13~ and ~(x-1)^2+(y+1)^2=13~ give ~2x-2y=2~. Substitute ~y=x-1~ to obtain ~x^2-x-6=0~. Thus the common points are ~(-2,-3)~ and ~(3,2)~. Both give 13 in each equation."]);
ask("Pair both roots","The circles ~x^2+y^2=10~ and ~(x-4)^2+(y-4)^2=10~ have common chord line ~x+y=4~. Select both shared points.",tilt,start(2,0),"~(1,3)~|~(3,1)~",
  "Replace y by ~4-x~.","~x^2+(4-x)^2=10~ gives ~x^2-4x+3=0~, so ~x=1~ or 3.",
  "The line pairs the first root with 3 and the second with 1. In the second circle both squared sums are also 10.",
  ["~(1,1)~","~(1,3)~","~(3,1)~","~(3,3)~"]);
ask("Recover a second point","The circles ~x^2+y^2=25~ and ~(x-4)^2+(y-2)^2=5~ meet at ~(5,0)~ and P. Give the coordinates of P.",tilt,start(1,0),[3,4],
  "Use the known point to help factor the quadratic after subtraction.","The common line is ~2x+y=10~. Substituting ~y=10-2x~ gives ~5x^2-40x+75=0~.",
  "Divide by 5 to obtain ~(x-5)(x-3)=0~. For the other root 3, the line gives ~y=4~. The second squared distance is ~1+4=5~.","ordered");
ask("A rising chord","Find the point with the larger y-coordinate common to ~(x-2)^2+(y+1)^2=10~ and ~(x+2)^2+(y-3)^2=10~. Give x and then y.",tilt,start(6,0),[1,2],
  "Subtract carefully to get a line with positive gradient.","The difference gives ~-8x+8y-8=0~, so ~y=x+1~. Substitution yields ~(x-2)^2+(x+2)^2=10~.",
  "Thus ~x^2=1~. The points are ~(-1,0)~ and ~(1,2)~, and the latter is higher.","ordered");
ask("Keep the fractional crossing","The circles ~(x-1)^2+(y+1)^2=13~ and ~(x-3)^2+(y-3)^2=5~ meet on ~x+2y=6~. Give the exact coordinates of the point with smaller x.",tilt,start(4,1),["4/5","13/5"],
  "Use ~y=3-x/2~ and multiply the resulting equation by 4.","The first equation becomes ~4(x-1)^2+(8-x)^2=52~, giving ~5x^2-24x+16=0~.",
  "Factor as ~(5x-4)(x-4)=0~. The smaller root is ~4/5~ and ~y=3-2/5=13/5~. The other point is ~(4,1)~.","ordered");
ask("Use symmetry instead","Two circles of radius 5 have centres ~(-1,-1)~ and ~(2,3)~. Find the squared length of their common chord.",tilt,start(5,0),75,
  "The common chord bisects the segment between these equal-radius centres.","The squared centre distance is ~3^2+4^2=25~. The squared distance from either centre to the chord is ~25/4~.",
  "The half-chord has squared length ~25-25/4=75/4~. The full chord has squared length 75.");
ask("A repeated common point","Circle A has centre ~(2,-2)~ and radius 3. Circle B has centre ~(-1,2)~ and radius 2. Give the coordinates of their only common point.",tilt,start(8,0),["1/5","2/5"],
  "The distance between the centres equals the sum of the radii.","The step from A to B is ~(-3,4)~, of length 5. Move three fifths of the step from A to the contact.",
  "We obtain ~(2-9/5,-2+12/5)=(1/5,2/5)~. The remaining distance to B is 2.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "Compare the distance with both limits. If there are two intersections, subtract equations with matching squared coefficients and solve the resulting line with one circle. Check the other equation before accepting your points.",
  ["A final check","The circles ~x^2+y^2=5~ and ~(x-2)^2+y^2=5~ give ~4x-4=0~. Then ~x=1~ and ~y=\\pm2~. In the second equation, both points give ~(-1)^2+4=5~."]);
ask("Exit · just touching","Two circles have radii 3 and 6 and centre distance 9. How many common points are there?",move,start(3,6,9),1,
  "Compare the distance with the sum.","The sum of the radii is ~3+6=9~, equal to the centre distance.",
  "The circles touch externally, so they have exactly one common point.");
ask("Exit · a horizontal chord","For ~(x-2)^2+y^2=10~ and ~(x-2)^2+(y-4)^2=10~, enter the y-coordinate of the chord and then the squared length of the chord.",level,start(9,0),[2,24],
  "The equal circles have centres 4 units apart vertically.","Their chord is on ~y=2~. Substituting gives ~(x-2)^2=6~.",
  "The endpoints are ~2\\pm\\sqrt6~ in x, so the squared length is ~(2\\sqrt6)^2=24~.","ordered");
ask("Exit · the lower point","Two circles are given by ~(x+3)^2+y^2=25~ and ~(x-1)^2+(y+2)^2=5~. Write their common chord line as ~2x-y=k~. Enter k, then the x- and y-coordinates of the lower crossing.",tilt,start(7,0),[4,0,-4],
  "Cancel both squared terms. Express y in terms of x.","Subtracting gives ~8x-4y=16~, so ~k=4~ and ~y=2x-4~. Substitute to obtain ~(x+3)^2+(2x-4)^2=25~.",
  "This reduces to ~5x(x-2)=0~. The points are ~(0,-4)~ and ~(2,0)~. The lower one gives ~1+4=5~ in the second equation.","ordered");

export const amTwoCirclesDeck=assemble(additionalLessons[60],groups,cards,{model:move,seed:start(5,3,7)},{
  hook:"Two radio receivers know their distances from a transmitter. Will those readings identify one location, two or none?",
  objective:"Classify the meetings of two circles and find the common chord line and both points when they cross.",
  success:"I can distinguish the two kinds of contact, subtract circle equations and verify my coordinates in both equations.",
  codes:"0606 · 8.4 · Two circles",
  homework:"Classify circles of radii 8 and 3 at centre distances 4, 5, 9 and 11. Find the common chord and its length for ~x^2+y^2=20~ and ~(x-4)^2+y^2=20~. Solve ~x^2+y^2=10~ together with ~(x-3)^2+(y-3)^2=16~ and check both points.",
  examples,notes:[
    ["Distance","Two crossings require ~|R-r|<d<R+r~."],
    ["Contact","Test the sum and the positive difference. Equal concentric circles coincide."],
    ["Subtract","Match the squared coefficients. A line alone does not establish that a chord exists."],
    ["Verify","Solve the line with one circle, then substitute into the other."],
    ["Length","For midpoint M and first centre A, ~L^2=4(r^2-AM^2)~."]
  ]
});
