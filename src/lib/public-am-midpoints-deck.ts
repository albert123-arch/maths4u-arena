import {additionalLessons} from "./public-additional-lessons";
import type {AmMidpointsModel} from "./public-am-midpoints-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmMidpointsModel>();
const segment="amSegmentMeasure",mirror="amEndpointMirror",reach="amFixedReach",axis="amTriangleAxis";
const endpoints=(x:number,y:number,u:number,v:number,mark=0)=>[x,y,u,v,0,mark];
const triangle=(x:number,y:number,u:number,v:number,h:number,k:number,base=0)=>[x,y,u,v,h,k,base,0];

section("Measure a segment exactly",undefined,9,[1,2,5],
  "Join two points by a horizontal step and a vertical step. The segment is the hypotenuse when both steps are non-zero. The squared length is ~AB^2=(x_B-x_A)^2+(y_B-y_A)^2~. Take the non-negative square root for the length itself.",
  ["Use the coordinate changes","For ~A=(-3,4)~ and ~B=(2,-3)~, the changes are ~2-(-3)=5~ and ~-3-4=-7~. The squared length is ~5^2+(-7)^2=74~. Thus ~AB=\\sqrt{74}~. Since ~8^2<74<9^2~, a length between 8 and 9 makes sense."]);
ask("Cross both axes","Find the distance between ~A=(-4,5)~ and ~B=(4,-1)~.",segment,endpoints(-4,5,4,-1),10,
  "Subtract each coordinate of A from the corresponding coordinate of B. Square the changes before adding.","The changes are ~4-(-4)=8~ and ~-1-5=-6~. This gives ~AB^2=64+36=100~.",
  "Take the positive square root to obtain ~AB=10~. Choosing the other corner of the right triangle gives the same length.");
ask("Simplify a surd","Select the exact length from ~(-3,-2)~ to ~(1,6)~ in simplest surd form.",segment,endpoints(-3,-2,1,6),"~4\\sqrt5~",
  "Look for the largest square factor of the squared distance.","The changes are 4 and 8, so the squared distance is ~4^2+8^2=80~.",
  "Since ~80=16\\times5~, the length is ~\\sqrt{80}=4\\sqrt5~.",
  ["~2\\sqrt5~","~4\\sqrt5~","~8\\sqrt5~","~80~"]);
ask("Compare without rounding","For ~A=(-2,1)~, ~B=(3,4)~ and ~C=(1,-4)~, which sides have equal length?",axis,triangle(-2,1,3,4,1,-4,1),"~AB=AC~",
  "Compare squared distances so that you do not need decimal square roots.","Calculate ~AB^2=5^2+3^2=34~ and ~AC^2=3^2+(-5)^2=34~.",
  "The third squared length is ~BC^2=(-2)^2+(-8)^2=68~. Therefore ~AB=AC~ only.",
  ["~AB=BC~","~AC=BC~","~AB=AC~","All three sides are equal."]);
ask("A vertical segment","What is the length of the segment joining ~(-7,3)~ to ~(-7,-5)~?",segment,endpoints(-7,3,-7,-5),8,
  "The horizontal change is zero. A distance cannot be negative.","The signed vertical change is ~-5-3=-8~. We have ~AB^2=0^2+(-8)^2=64~.",
  "The length is ~\\sqrt{64}=8~. This also equals the absolute difference of the heights.");
ask("Convert the map scale","A straight cable joins map points ~(-2,-3)~ and ~(4,5)~. Each coordinate unit represents 50 metres. Find the cable length in metres.",segment,endpoints(-2,-3,4,5),500,
  "First calculate the distance in grid units. Apply the scale to the length.","The grid changes are 6 and 8. The length is ~\\sqrt{6^2+8^2}=10~ grid units.",
  "Multiplying by 50 gives ~10\\times50=500~ metres.");

section("Reverse the midpoint calculation",undefined,10,[6,7,8,9],
  "The midpoint M lies halfway along AB. Average the two x-coordinates and the two y-coordinates separately. If M and A are known, continue from M with the same signed step that took you from A to M.",
  ["Continue past the centre","Suppose ~A=(1,-4)~ and ~M=(4,2)~. From A to M the changes are 3 and 6. Add these to M to obtain ~B=(7,8)~. Equivalently, ~x_B=2x_M-x_A~ and ~y_B=2y_M-y_A~. Check by averaging the endpoints."]);
ask("Halfway between two points","Find the midpoint of the segment joining ~(-7,2)~ and ~(4,-3)~. Enter x, then y.",segment,endpoints(-7,2,4,-3),["-3/2","-1/2"],
  "Add the two values for each coordinate and halve each sum.","The x-coordinate is ~(-7+4)/2=-3/2~. The y-coordinate is ~(2-3)/2=-1/2~.",
  "Hence ~M=(-3/2,-1/2)~. The midpoint need not lie at an integer grid point.","ordered");
ask("Find the missing endpoint","A segment starts at ~A=(-5,6)~ and has midpoint ~M=(2,1)~. Find B, giving x then y.",mirror,[-5,6,2,1,1],[9,-4],
  "Move from A to M, then repeat that step from M.","The signed changes from A to M are ~2-(-5)=7~ and ~1-6=-5~.",
  "From M add the same changes. Then ~B=(2+7,1-5)=(9,-4)~. Averaging A and B recovers M.","ordered");
ask("Double a fractional midpoint","The midpoint of AB is ~(-1.5,2.5)~ and ~A=(2,-1)~. Find B, giving x then y.",mirror,[2,-1,-1.5,2.5,1],[-5,6],
  "Double each midpoint coordinate first. Take particular care when subtracting −1.","We require ~2+x_B=2(-1.5)=-3~ and ~-1+y_B=2(2.5)=5~.",
  "Thus ~x_B=-3-2=-5~ and ~y_B=5+1=6~. The endpoint is ~(-5,6)~.","ordered");
ask("Constrain the midpoint","The midpoint of ~A=(-3,1)~ and ~B=(k,7)~ lies on ~y=2x+1~. Find k. The model starts with a trial value.",segment,endpoints(-3,1,1,7,1),6,
  "Express both midpoint coordinates before substituting into the line equation.","The midpoint is ~((k-3)/2,4)~. The line condition gives ~4=2((k-3)/2)+1~.",
  "Simplify to ~4=k-2~, so ~k=6~. The midpoint ~(1.5,4)~ satisfies the equation.");
ask("Double a length, then square","For ~A=(-5,-2)~ and midpoint ~M=(-3,1)~, find ~AB^2~.",mirror,[-5,-2,-3,1,2],52,
  "Compare the length AB with AM. Squaring a factor of two changes it to four.","We have ~AM^2=2^2+3^2=13~. Since M is the midpoint, ~AB=2AM~.",
  "Therefore ~AB^2=4AM^2=4(13)=52~. The endpoint ~B=(-1,4)~ gives the same result.");

section("Find every point at a fixed distance",undefined,11,[11,12,13,15],
  "One known coordinate fixes one side of the right triangle. Subtract its square from the squared distance. A positive remainder gives two signed changes, zero gives one and a negative remainder gives no real point.",
  ["Two heights are possible","A point ~(5,y)~ is 5 units from ~(2,4)~. The horizontal gap is 3. Then ~9+(y-4)^2=25~, so ~(y-4)^2=16~. Taking both signs gives ~y=4\\pm4~, hence ~y=0~ or ~8~. The vertical line cuts the circle twice."]);
ask("Two positions on one row","The point ~(x,2)~ lies 5 units from ~(2,-1)~. Find both possible x-coordinates.",reach,[2,-1,5,0,3],[-2,6],
  "The vertical gap is 3. Find both signs of the horizontal change.","The distance condition gives ~(x-2)^2+3^2=25~. Thus ~(x-2)^2=16~.",
  "Taking both signs gives ~x=2\\pm4~, so the values are −2 and 6.");
ask("The same x-coordinate, two heights","Find both values of b if the distance between ~(-4,3)~ and ~(-9,b)~ is 13.",reach,[-4,3,13,1,-5],[-9,15],
  "Subtract the square of the horizontal change from the square of 13.","We obtain ~(-5)^2+(b-3)^2=169~, so ~(b-3)^2=144~.",
  "Then ~b-3=\\pm12~, giving ~b=-9~ or ~15~. Both points are exactly 13 units away.");
ask("One point of contact","The point ~(x,-2)~ is 6 units from ~(3,4)~. Find x.",reach,[3,4,6,0,-6],3,
  "Compare the full distance with the vertical gap.","The vertical change is −6, so ~(x-3)^2+36=36~. Hence ~(x-3)^2=0~.",
  "There is just one value, ~x=3~. The horizontal line touches the circle at ~(3,-2)~.");
ask("When the gap is too large","How many points on ~x=-6~ are 6 units from ~(1,-2)~?",reach,[1,-2,6,1,-7],0,
  "Even the shortest journey to this vertical line must cover the horizontal gap.","The horizontal gap is 7. The squared vertical change would have to be ~6^2-7^2=-13~.",
  "No real number has a negative square. The number of such points is zero.");
ask("Two exact answers","A point ~(x,2)~ is 4 units from ~(-1,4)~. Select both possible x-coordinates.",reach,[-1,4,4,0,-2],"~-1-2\\sqrt3~|~-1+2\\sqrt3~",
  "Use the centre coordinate −1 when you undo the square.","From ~(x+1)^2+4=16~ we have ~(x+1)^2=12~. Since ~\\sqrt{12}=2\\sqrt3~, the changes are ~\\pm2\\sqrt3~.",
  "Subtract 1 to get ~x=-1-2\\sqrt3~ or ~x=-1+2\\sqrt3~.",
  ["~-1-2\\sqrt3~","~1+2\\sqrt3~","~-1+2\\sqrt3~","~1-2\\sqrt3~"]);
ask("Use a direction restriction","A point on ~x=6~ is 5 units from ~(3,-2)~ and above that centre. Find the y-coordinate.",reach,[3,-2,5,1,3],2,
  "List both possible heights first. Keep the one larger than −2.","We have ~3^2+(y+2)^2=25~, hence ~y+2=\\pm4~. The possible heights are −6 and 2.",
  "Only 2 is above the centre, so ~y=2~.");

section("Derive the perpendicular bisector",undefined,11,[17,18,20],
  "For distinct points A and B, the perpendicular bisector consists of all points P with ~PA=PB~. Equate the squared distances. The terms in ~x^2~ and ~y^2~ cancel, leaving a linear equation that also handles vertical and horizontal cases.",
  ["Cancel the square terms","Let ~A=(0,-2)~, ~B=(4,0)~ and ~P=(x,y)~. Equal distances give ~x^2+(y+2)^2=(x-4)^2+y^2~. Expand to get ~4y+4=-8x+16~, hence ~2x+y=3~. The midpoint ~(2,-1)~ lies on this line, whose gradient −2 is perpendicular to the segment gradient ~1/2~."]);
ask("Cancel equal vertical changes","A point ~(x,y)~ is equally far from ~(-3,1)~ and ~(5,1)~. Find the fixed value of x.",axis,triangle(-3,1,5,1,1,5),1,
  "Both expressions for squared distance contain the same vertical term.","Cancel ~(y-1)^2~ to leave ~(x+3)^2=(x-5)^2~. Expanding and cancelling ~x^2~ gives ~6x+9=-10x+25~.",
  "Thus ~16x=16~ and ~x=1~. This is the vertical line through the midpoint.");
ask("Recognise the resulting equation","Which equation describes all points equally far from ~A=(-1,-2)~ and ~B=(5,2)~?",axis,triangle(-1,-2,5,2,0,3),"~3x+2y=6~",
  "Expand both squared distances, keeping all constant terms.","Use ~(x+1)^2+(y+2)^2=(x-5)^2+(y-2)^2~. Cancelling the common squares leaves ~2x+4y+5=-10x-4y+29~.",
  "Collect terms to get ~12x+8y=24~, or ~3x+2y=6~. The midpoint ~(2,0)~ is on this line.",
  ["~3x-2y=6~","~2x+3y=6~","~3x+2y=6~","~3x+2y=12~"]);
ask("Restrict a point to the y-axis","Point P on the y-axis is equidistant from ~(-5,-1)~ and ~(1,3)~. Find its y-coordinate. Move C in the model to test a value.",axis,triangle(-5,-1,1,3,0,0),-2,
  "Write P as ~(0,y)~ before finding either squared distance.","Set ~25+(y+1)^2=1+(y-3)^2~. Expanding gives ~26+2y=10-6y~.",
  "Then ~8y=-16~, so ~y=-2~. The common squared distance is 26.");
ask("A second line fixes the point","A point P lies on ~y=x-2~ and is equally far from ~(-2,-3)~ and ~(2,5)~. Find x, then y.",axis,triangle(-2,-3,2,5,2,0),[2,0],
  "First find the perpendicular bisector. P must satisfy this equation and the equation in the question.","The midpoint is ~(0,1)~ and the gradient of the segment is 2. The bisector has equation ~y=1-x/2~.",
  "Equate ~x-2=1-x/2~. Then ~3x=6~, so ~x=2~ and ~y=0~. Both squared distances are 25.","ordered");
ask("Solve directly for a parameter","The distances from ~(k,1)~ to ~(-3,-4)~ and ~(3,2)~ are equal. Find k. The model starts with a trial value.",axis,triangle(-3,-4,3,2,0,1),-2,
  "The horizontal changes involve opposite signs. Keep brackets when squaring.","Equate ~(k+3)^2+25=(k-3)^2+1~. Cancelling ~k^2+9~ leaves ~6k+25=-6k+1~.",
  "Thus ~12k=-24~ and ~k=-2~. Both squared distances are 26.");

section("Find an axis of symmetry",undefined,12,[22,23,25,27],
  "Compare squared side lengths to identify an isosceles triangle. The two equal sides meet at the apex. Reflection in the perpendicular bisector of the base swaps its endpoints and fixes the apex. Check that the three vertices form a triangle.",
  ["Choose the base from the data","Take ~A=(-2,0)~, ~B=(4,2)~ and ~C=(0,4)~. We have ~CA^2=20~, ~CB^2=20~ and ~AB^2=40~. The base is AB. Its midpoint is ~(1,1)~ and its gradient is ~1/3~. The symmetry axis has equation ~y-1=-3(x-1)~, or ~y=-3x+4~. It passes through C."]);
ask("Which side is the base?","For ~A=(-3,-1)~, ~B=(5,3)~ and ~C=(-1,5)~, identify the base of the isosceles triangle.",axis,triangle(-3,-1,5,3,-1,5),"~AB~",
  "Find the common endpoint of the two equal sides. The base lies opposite this vertex.","The squared lengths are ~AC^2=2^2+6^2=40~, ~BC^2=(-6)^2+2^2=40~ and ~AB^2=8^2+4^2=80~.",
  "The equal sides meet at C. Hence AB is the base. Its symmetry axis passes through C.",
  ["~BC~","~CA~","~AB~","The triangle has no equal sides."]);
ask("Find the tilted axis","An isosceles triangle has ~A=(-5,0)~, ~B=(1,2)~ and ~C=(-3,4)~, with ~CA=CB~. The symmetry axis is ~y=mx+c~. Enter m, then c.",axis,triangle(-5,0,1,2,-3,4),[-3,-5],
  "The symmetry axis passes through C and the midpoint of AB.","The midpoint of AB is ~(-2,1)~. The gradient from this midpoint to C is ~(4-1)/(-3+2)=-3~.",
  "Substitute C into ~y=-3x+c~ to obtain ~4=9+c~, so ~c=-5~. The gradient product with AB is ~(-3)(1/3)=-1~.","ordered");
ask("Measure the height","For ~A=(-3,-2)~, ~B=(3,-2)~ and ~C=(0,6)~, find the perpendicular height from C to AB.",axis,triangle(-3,-2,3,-2,0,6),8,
  "The base is horizontal. Find where the symmetry axis crosses it.","The midpoint of AB is ~(0,-2)~. The segment from C to this point is vertical, so it is perpendicular to AB.",
  "Its length is ~6-(-2)=8~ units. The equal sloping sides have a different length.");
ask("Choose the apex above the base","The base endpoints are ~A=(-4,1)~ and ~B=(2,1)~. The apex C lies above AB, with ~CA=CB=5~. Find the y-coordinate of C.",reach,[-4,1,5,1,3],5,
  "The apex lies above the midpoint of AB. Use a circle centred on A to find its possible heights.","The midpoint is ~(-1,1)~, so C has x-coordinate −1. The horizontal gap from A is 3. Thus ~9+(y-1)^2=25~.",
  "We obtain ~y=1\\pm4~, giving 5 or −3. Only ~y=5~ is above AB.");
ask("Check that a triangle exists","For ~A=(-4,0)~, ~B=(4,0)~ and ~C=(0,0)~, we have ~CA=CB~. Why do these points fail to form an isosceles triangle?",axis,triangle(-4,0,4,0,0,0),"C lies on AB, so the area is zero.",
  "Inspect the height of C above the line through A and B.","All three y-coordinates are zero, so the points are collinear. C is the midpoint of AB.",
  "The two distances are indeed equal, but the perpendicular height and area are zero. The three points do not form a triangle.",
  ["The two distances are unequal.","C lies on AB, so the area is zero.","A horizontal base is forbidden.","A midpoint cannot have integer coordinates."]);
ask("Recover the moving vertex","The endpoints of a base are ~A=(-4,2)~ and ~B=(2,-2)~. The point C moves along ~y=4-x~. Find the coordinates of C when ~CA=CB~, x first. The model shows a trial C.",axis,triangle(-4,2,2,-2,0,4),[1,3],
  "Find the symmetry axis using the midpoint and gradient of the base, then intersect it with the path.","The midpoint of AB is ~(-1,0)~ and the gradient is ~-2/3~. The perpendicular bisector is ~y=\\frac32(x+1)~.",
  "Equating with ~4-x~ gives ~3x+3=8-2x~, so ~x=1~ and ~y=3~. The squared side lengths are both 26.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "Distinguish a distance from its square, reverse a midpoint calculation and verify an axis with the original vertices. Keep exact fractions until the end.",
  ["Check a missing endpoint","If ~A=(0,2)~ and ~M=(3,-2)~, then ~B=(6,-6)~. The endpoint averages give M. Also ~AB^2=36+64=100~ and ~AM^2=9+16=25~, so ~AB=2AM~."]);
ask("Exit · recognise the length","Calculate the length of a segment with endpoints ~(-8,-2)~ and ~(4,3)~.",segment,endpoints(-8,-2,4,3),13,
  "Use the changes between the two endpoints. Finish with a square root.","The horizontal change is 12 and the vertical change is 5. Their squares add to ~144+25=169~.",
  "Thus the required length is ~\\sqrt{169}=13~.");
ask("Exit · reconstruct B","The midpoint of AB is ~(-2,3)~ and ~A=(3,-2)~. Find B, x first.",mirror,[3,-2,-2,3,0.5],[-7,8],
  "Double the coordinates of M and subtract the corresponding coordinates of A.","The x-coordinate is ~2(-2)-3=-7~. The y-coordinate is ~2(3)-(-2)=8~.",
  "The endpoint is ~(-7,8)~. Averaging with A gives ~(-2,3)~ as required.","ordered");
ask("Exit · intercept of the symmetry axis","A triangle has vertices ~A=(-6,1)~, ~B=(2,7)~ and ~C=(1,0)~. Given ~CA=CB~, find the exact y-intercept of its symmetry axis.",axis,triangle(-6,1,2,7,1,0),"4/3",
  "Use AB as the base. Check the line passes through C.","The midpoint is ~(-2,4)~. The base gradient is ~6/8=3/4~, so the axis has gradient ~-4/3~.",
  "Through C the equation is ~y=-\\frac43(x-1)~. At ~x=0~ this gives ~y=4/3~. At ~x=-2~ it gives 4, as required.");

export const amMidpointsDeck=assemble(additionalLessons[14],groups,cards,{model:segment,seed:endpoints(-3,4,2,-3)},{
  hook:"Two vertices are fixed and the third slides along a track. Where should it stop so that the triangle has a line of symmetry?",
  objective:"Calculate midpoints and exact lengths, solve fixed-distance problems and find and use a perpendicular bisector as a symmetry axis.",
  success:"I can recover an endpoint, account for every possible point at a given distance and justify a symmetry axis from the coordinates.",
  codes:"0606 · 7.3 · Midpoints, lengths and symmetry",
  homework:"Choose two points with different x and y coordinates. Find their perpendicular bisector and use it to choose an apex away from the midpoint. Prove the triangle is isosceles using squared lengths. Reflect the apex in the base to make a second triangle.",
  examples,notes:[
    ["Length","For changes ~u=x_B-x_A~ and ~v=y_B-y_A~, use ~AB=\\sqrt{u^2+v^2}~. Compare squared lengths directly when checking equality."],
    ["Midpoint","Average corresponding coordinates. To reconstruct B use ~x_B=2x_M-x_A~ and ~y_B=2y_M-y_A~."],
    ["Possible positions","If one gap is d and the length is r, the other squared gap is ~r^2-d^2~. Check both signs when this is positive."],
    ["Perpendicular bisector","For distinct endpoints set ~PA^2=PB^2~ and cancel the common square terms. Check the equation at the midpoint."],
    ["Symmetry","A symmetry axis of an isosceles triangle passes through the apex and the midpoint of its base at right angles. Exclude collinear vertices."]
  ]
});
