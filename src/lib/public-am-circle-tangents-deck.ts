import {additionalLessons} from "./public-additional-lessons";
import type {AmCircleTangentsModel} from "./public-am-circle-tangents-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmCircleTangentsModel>();
const turn="amNormalTurn",trial="amTangentTest",pair="amParallelTouch",foot="amContactFoot",outside="amOutsideTangent";
const start=(...v:number[])=>[...v,0];

section("Turn through a right angle",undefined,8,[1,3,5],
  "A tangent touches a circle at exactly one point P. It is perpendicular to the radius OP at that point. For a sloping radius of gradient m the tangent gradient is ~-1/m~. A horizontal radius gives a vertical tangent and a vertical radius gives a horizontal tangent.",
  ["A straight guide for a wheel","A wheel has centre ~O(-1,2)~. Its rim touches a guide at ~P(3,5)~. The radius has horizontal change 4 and vertical change 3, so its gradient is ~3/4~. A step along the guide can go 3 right and 4 down. Its gradient is ~-4/3~. The product of the gradients is −1."]);
ask("Two gradients","A circle has centre ~O(0,0)~ and passes through ~P(4,3)~. Give the gradient of OP and then the gradient of the tangent at P.",turn,start(1,1),["3/4","-4/3"],
  "Use vertical change divided by horizontal change, then take the negative reciprocal.","The radius has gradient ~(3-0)/(4-0)=3/4~.",
  "The tangent gradient is ~-1/(3/4)=-4/3~. Multiplying the two gradients gives −1.","ordered");
ask("A negative radius gradient","The point ~(-1,3)~ lies on the circle with centre ~(2,-1)~ and radius 5. Find the tangent gradient there.",turn,start(2,4),"3/4",
  "Take the coordinate differences in the same order.","The radius gradient is ~(3+1)/(-1-2)=-4/3~.",
  "The negative reciprocal is ~3/4~. The tangent rises from left to right.");
ask("Rightmost contact","A wheel is centred at ~(-3,2)~ with radius 5. Which line is tangent at its rightmost point?",turn,start(3,0),"~x=2~",
  "Moving right from the centre changes only the x-coordinate.","The rightmost point is ~(-3+5,2)=(2,2)~. Its radius is horizontal.",
  "The tangent is vertical through that point, so its equation is ~x=2~.",
  ["~y=2~","~x=-3~","~x=2~","~y=7~"]);
ask("Lowest point","The circle ~(x-1)^2+(y-3)^2=25~ touches a horizontal line at its lowest point. In the equation ~y=k~, what is k?",turn,start(4,9),-2,
  "Move down by one radius.","The centre is ~(1,3)~. Its lowest point has y-coordinate ~3-5=-2~.",
  "The vertical radius meets a horizontal tangent. Every point on that tangent has ~y=-2~.");
ask("Follow the turning point","A circle with centre ~(-2,-2)~ passes through ~(-6,-5)~. Rotate this point a quarter turn anticlockwise about the centre. Give the new point’s coordinates in order, then the new tangent gradient.",turn,start(5,7),[1,-6,"3/4"],
  "A quarter turn anticlockwise sends a step ~(u,v)~ to ~(-v,u)~.","The step ~(-4,-3)~ becomes ~(3,-4)~. Adding the centre gives ~(1,-6)~.",
  "The new radius gradient is ~-4/3~. The tangent gradient is ~3/4~. Use Quarter turn to test the result.","ordered");

section("Pin down the equation",undefined,13,[6,7,9,11],
  "A direction alone leaves a whole family of parallel lines. Use the contact point ~P(p,q)~ to fix the correct line. With tangent gradient n, write ~y-q=n(x-p)~. Alternatively, if OP has changes u and v, use ~u(x-p)+v(y-q)=0~. This is the perpendicular condition, and it works for vertical lines too.",
  ["Test both conditions","A circle has centre ~(1,-2)~ and contact point ~(4,2)~. The radius changes are 3 and 4. Thus ~3(x-4)+4(y-2)=0~, giving ~3x+4y=20~. It passes through ~(4,2)~ and has gradient ~-3/4~. The parallel line ~3x+4y=21~ misses that point."]);
ask("Build the equation","For centre ~(2,-1)~ and contact ~P(5,3)~, the tangent is ~3x+4y=c~. Find c and then the tangent gradient.",trial,start(2,2,2),[27,"-3/4"],
  "The radius changes are 3 and 4. Use the point to find the constant.","Substitution gives ~c=3(5)+4(3)=27~.",
  "Rearrange to ~y=-3x/4+27/4~. Its gradient ~-3/4~ is perpendicular to the radius gradient ~4/3~.","ordered");
ask("A line through the wrong point","Which equation is the tangent to ~(x+3)^2+(y-2)^2=25~ at ~(1,-1)~?",trial,start(3,11,6),"~4x-3y=7~",
  "Check both the gradient and the contact point.","The radius changes are 4 and −3. Its gradient is ~-3/4~, so the tangent gradient is ~4/3~.",
  "Use ~y+1=4(x-1)/3~. Collecting terms gives ~4x-3y=7~. The parallel line with constant −7 fails the point test.",
  ["~4x-3y=-7~","~3x+4y=-1~","~4x-3y=7~","~4x+3y=1~"]);
ask("A contact in the third quadrant","A circle has centre ~(1,3)~ and contact point ~(-2,-1)~. Find m and c in the tangent equation ~y=mx+c~.",trial,start(4,8,0),["-3/4","-5/2"],
  "The two coordinate changes along the radius are both negative.","The radius gradient is ~(-1-3)/(-2-1)=4/3~. Hence ~m=-3/4~.",
  "Substitute ~(-2,-1)~ into ~y=mx+c~. We get ~-1=3/2+c~, so ~c=-5/2~.","ordered");
ask("Intercepts of the tangent","The circle ~x^2+y^2=25~ has tangent at ~(3,-4)~. Enter the x-intercept and then the y-intercept as signed numbers.",trial,start(1,10,2),["25/3","-25/4"],
  "Turn the radius direction into a perpendicular equation.","Use ~3(x-3)-4(y+4)=0~, giving ~3x-4y=25~.",
  "Setting ~y=0~ gives ~x=25/3~. Setting ~x=0~ gives ~y=-25/4~.","ordered");
ask("Check a proposed tangent","The proposed tangent at ~(0,2)~ to ~x^2+(y+3)^2=25~ is ~y=x+2~. Select all true statements.",trial,start(7,3,7),"The proposed line passes through the point.|The correct tangent is ~y=2~.",
  "A line can go through the point and still cut the circle again.","At ~x=0~ the proposed line gives ~y=2~. The radius from ~(0,-3)~ is vertical.",
  "The tangent must be horizontal, so it is ~y=2~. The proposed line has gradient 1 and also passes through ~(-5,-3)~ on the circle.",
  ["The proposed line passes through the point.","The proposed line touches only once.","The correct tangent is ~x=0~.","The correct tangent is ~y=2~."]);
ask("Find the hidden centre first","For ~x^2+y^2-6x-16=0~, find the tangent at ~(-1,3)~. Enter the gradient and the y-intercept.",trial,start(6,5,7),["4/3","13/3"],
  "Complete the square in x to locate the centre.","The circle is ~(x-3)^2+y^2=25~. The radius gradient is ~3/(-4)=-3/4~.",
  "Thus ~y-3=4(x+1)/3~, so ~y=4x/3+13/3~. Substituting ~x=-1~ returns 3.","ordered");

section("The other parallel tangent",undefined,10,[12,14,15,16],
  "Parallel tangents touch opposite ends P and Q of a diameter. If O is the centre, recover Q by making O the midpoint of PQ. Keep the same gradient and use Q to find the second equation. The shortest distance between the two tangents is the diameter.",
  ["Two edges of a channel","A circle of centre ~(2,1)~ touches a channel wall at ~(5,5)~. Its opposite contact is ~(4-5,2-5)=(-1,-3)~. The wall equations are ~3x+4y=35~ and ~3x+4y=-15~. Their separation is ~2\\sqrt{3^2+4^2}=10~."]);
ask("Opposite contact","A tangent touches a circle of centre ~(2,-1)~ at ~(6,2)~. Give the coordinates of the other point of contact for a parallel tangent.",pair,start(2,1,0),[-2,-4],
  "Reflect the contact point in the centre.","Double the centre coordinates and subtract the given point.",
  "The result is ~(4-6,-2-2)=(-2,-4)~. The midpoint of the two contacts is ~(2,-1)~.","ordered");
ask("Keep the left side fixed","The line ~3x+4y=24~ touches a circle of centre ~(-3,2)~ at ~(0,6)~. Its other parallel tangent is ~3x+4y=c~. Find c.",pair,start(3,2,0),-26,
  "Use the opposite endpoint of the diameter.","The opposite contact is ~(2(-3)-0,2(2)-6)=(-6,-2)~.",
  "So ~c=3(-6)+4(-2)=-26~. The two constants average to −1, the value of ~3x+4y~ at the centre.");
ask("Vertical sides of a frame","The circle ~(x-1)^2+(y-3)^2=25~ fits exactly between two vertical tangents. Give the two constants k in ~x=k~.",pair,start(4,0,2),[-4,6],
  "Move horizontally by the radius in each direction.","The centre has x-coordinate 1 and the radius is 5.",
  "The two vertical lines have ~x=1-5=-4~ and ~x=1+5=6~.");
ask("Two boundary constants","Find both constants k for which ~3x-4y=k~ is tangent to ~(x+2)^2+(y+2)^2=25~.",pair,start(5,10,2),[-23,27],
  "A step of ~(3,-4)~ is perpendicular to each line and has length 5.","Starting from ~(-2,-2)~, add and subtract that step. The contacts are ~(1,-6)~ and ~(-5,2)~.",
  "The constants are ~3(1)-4(-6)=27~ and ~3(-5)-4(2)=-23~.");
ask("Do the constants give the width?","A circle of radius 5 touches the lines ~4x-3y=-16~ and ~4x-3y=34~. Give the distance between the lines and then the difference between their constants, larger minus smaller.",pair,start(7,5,2),[10,50],
  "Draw the diameter perpendicular to both lines.","The shortest distance is the diameter, ~2(5)=10~.",
  "The constants differ by ~34-(-16)=50~. A unit step normal to the lines changes ~4x-3y~ by ~\\sqrt{4^2+3^2}=5~.","ordered");

section("Recover the point of contact",undefined,12,[17,18,20,22],
  "Draw the perpendicular from O to a proposed tangent and call its foot M. Find M by solving the two line equations together. If ~OM=r~, the line touches at M. If ~OM<r~, the line crosses twice. If ~OM>r~, the line misses. In the model the square marker shows M.",
  ["Check a survey line","The circle has centre ~(1,1)~ and radius 5. Test ~4x+3y=32~. The perpendicular through the centre is ~y-1=3(x-1)/4~. Substitution gives ~16x+9x+3=128~, so ~x=5~ and ~y=4~. The length from ~(1,1)~ is ~\\sqrt{16+9}=5~. The line touches at ~(5,4)~."]);
ask("Find the foot","The line ~4x+3y=25~ is tangent to ~x^2+y^2=25~. Give the coordinates of the contact point.",foot,start(1,1,0),[4,3],
  "The perpendicular through the origin has gradient ~3/4~.","Use ~y=3x/4~ in the tangent equation. Multiplying by 4 gives ~16x+9x=100~.",
  "Hence ~x=4~ and ~y=3~. The squared distance from the origin is 25.","ordered");
ask("A shifted perpendicular","Find the point where ~4x-3y=-14~ touches ~(x-2)^2+(y+1)^2=25~. Enter x, then y.",foot,start(2,5,0),[-2,2],
  "The tangent gradient is ~4/3~. Draw the perpendicular through ~(2,-1)~.","The perpendicular is ~y+1=-3(x-2)/4~, or ~3x+4y=2~.",
  "With ~4x-3y=-14~ this gives ~25x=-50~, so ~x=-2~ and ~y=2~. The radius has changes −4 and 3.","ordered");
ask("The line moves inwards","A circle of centre ~(-3,2)~ has radius 5. The perpendicular foot on ~3x+4y=-21~ is ~(-27/5,-6/5)~. Find the perpendicular distance and then the number of crossings.",foot,start(3,8,-5),[4,2],
  "The foot is the nearest point of the line to the centre.","The changes from the centre are ~-12/5~ and ~-16/5~. Their squared sum is ~400/25=16~.",
  "The distance is 4, less than the radius 5. Hence the line crosses twice.","ordered");
ask("Recover a missing radius","A circle centred at ~(1,3)~ touches ~3x-4y=16~. Enter the two coordinates of contact, then the radius.",foot,start(4,10,0),[4,-1,5],
  "The radius through the contact has gradient ~-4/3~.","Use ~3(y-3)=-4(x-1)~, or ~4x+3y=13~. Together with ~3x-4y=16~ this gives ~25x=100~.",
  "Thus the foot is ~(4,-1)~. Its distance from ~(1,3)~ is ~\\sqrt{3^2+(-4)^2}=5~.","ordered");
ask("A vertical tangent","A circle centred at ~(-2,-2)~ touches ~x=-7~. Enter the y-coordinate of contact and the squared radius.",foot,start(5,6,0),[-2,25],
  "The shortest path to a vertical line runs horizontally.","The radius lies on ~y=-2~, so the point of contact is ~(-7,-2)~.",
  "The horizontal distance is 5. The squared radius is 25.","ordered");
ask("Choose the correct side","A tangent to ~(x-3)^2+y^2=25~ has equation ~4x+3y=k~. The contact point has positive x-coordinate. Enter k, then the contact point’s x-coordinate.",foot,start(6,1,1),[37,7],
  "The possible radius steps are ~(4,3)~ and ~(-4,-3)~.","From ~(3,0)~ the possible contacts are ~(7,3)~ and ~(-1,-3)~. Only the first has positive x-coordinate.",
  "Substitution gives ~k=4(7)+3(3)=37~. The requested x-coordinate is 7.","ordered");

section("Tangents from an outside point",undefined,10,[23,25,26],
  "For an external point E and contact T, the radius OT is perpendicular to ET. Pythagoras gives ~ET^2=OE^2-r^2~. The two tangents from E have equal lengths to their contacts. To find their equations, substitute a line through E into the circle equation and require a repeated root. Check separately whether a vertical tangent is possible.",
  ["Cables from one anchor","An anchor E lies 13 m from the centre of a circular tank of radius 5 m. Two straight cables run to the points where they just touch the tank. Each cable measures ~\\sqrt{13^2-5^2}=12~ m. The two cables together use 24 m, excluding any length wrapped round the tank."]);
ask("Shortest route to contact","A straight path from ~E(5,0)~ is tangent to ~x^2+y^2=9~ at T. Find ET.",outside,start(1,3,5),4,
  "The hypotenuse of triangle OTE is OE.","The circle has radius 3 and ~OE=5~. So ~ET^2=25-9=16~.",
  "The length ET is 4. The second tangent from E gives the same length.");
ask("Count and measure","From ~E(7,-1)~ tangents are drawn to ~(x-2)^2+(y+1)^2=16~. Give the number of tangents, then the sum of the two lengths from E to their contacts.",outside,start(2,4,5),[2,6],
  "Compare the distance to the centre with the radius.","The centre is ~(2,-1)~. The distance 5 exceeds the radius 4, so there are two tangents.",
  "Each length is ~\\sqrt{25-16}=3~. Their sum is 6.","ordered");
ask("Find both slopes","Two tangents through ~(5,0)~ touch ~x^2+y^2=9~. Enter their two gradients.",outside,start(1,3,5),["-3/4","3/4"],
  "A non-vertical line through the point has equation ~y=m(x-5)~. The line ~x=5~ misses the circle.","Substituting gives ~(1+m^2)x^2-10m^2x+25m^2-9=0~. Its discriminant is ~100m^4-4(1+m^2)(25m^2-9)=36-64m^2~.",
  "For tangency ~36-64m^2=0~, so ~m^2=9/16~ and ~m=\\pm3/4~.");
ask("Walk round the triangle","A circle centred at ~O(-3,2)~ has radius 6. A tangent from ~E(7,2)~ touches at T. Find the perimeter of triangle OTE.",outside,start(3,6,10),24,
  "Find OE from the coordinates. The right angle is at T.","~OE=10~ and ~OT=6~, so ~ET=\\sqrt{100-36}=8~.",
  "The perimeter is ~10+6+8=24~.");
ask("Move onto the rim","The circle has centre ~(1,3)~ and radius 5. Which statement describes tangents through ~E(-4,3)~?",outside,start(4,5,-5),"One tangent, ~x=-4~.",
  "Find the distance from E to the centre.","The distance is 5, so E is on the circle. Only the tangent at E passes through it.",
  "The radius is horizontal. The tangent is therefore the vertical line ~x=-4~.",
  ["No tangent.","One tangent, ~y=3~.","One tangent, ~x=-4~.","Two different tangents."]);

section("Exit check",undefined,7,[28,29,30],
  "Make two checks on a proposed tangent. Does it pass through the specified contact? Is it perpendicular to the radius there? For an outside point, use the right triangle and check which length is its hypotenuse.",
  ["Repair a parallel line","A circle has centre ~(0,1)~ and a point ~P(4,4)~. The proposed line ~4x+3y=25~ has the correct direction. At P the left side is 28, so the actual tangent is ~4x+3y=28~."]);
ask("Exit · tangent at a point","Find m and c for the tangent ~y=mx+c~ to ~x^2+(y+3)^2=25~ at ~(3,1)~.",trial,start(7,2,7),["-3/4","13/4"],
  "The radius starts at ~(0,-3)~.","The radius gradient is ~4/3~. Use ~y-1=-3(x-3)/4~ for the tangent.",
  "Expanding gives ~y=-3x/4+13/4~, so the gradient and intercept are ~-3/4~ and ~13/4~.","ordered");
ask("Exit · second wall","A wall touches a circular court centred at ~(2,-1)~ at the point ~(-1,-5)~. The opposite parallel wall has equation ~3x+4y=k~. Find k.",pair,start(2,8,0),27,
  "Reflect the point of contact in the centre.","The other contact is ~(4-(-1),-2-(-5))=(5,3)~.",
  "The constant is ~k=3(5)+4(3)=27~. The normal step from the centre is ~(3,4)~.");
ask("Exit · locate the contacts","Two tangents from ~E(8,0)~ touch ~(x-3)^2+y^2=16~. Enter the length of one tangent from E to its contact, then the common x-coordinate of the two contacts.",outside,start(6,4,5),[3,"31/5"],
  "For a contact ~(x,y)~, use the squared distances to E and the centre.","The tangent length is ~\\sqrt{5^2-4^2}=3~. Hence ~(x-8)^2+y^2=9~ and ~(x-3)^2+y^2=16~.",
  "Subtract the second equation from the first to get ~-10x+55=-7~. Thus both contacts have ~x=62/10=31/5~.","ordered");

export const amCircleTangentsDeck=assemble(additionalLessons[59],groups,cards,{model:turn,seed:start(2,1)},{
  hook:"A wheel must touch a straight guide without cutting across it. How can you fix both the direction and the position of the guide?",
  objective:"Construct and check tangent equations using perpendicular radii, parallel lines and right triangles.",
  success:"I can handle vertical tangents, find the other parallel tangent and locate a contact from a line or an outside point.",
  codes:"0606 · 8.3 · Tangents to a circle",
  homework:"Find the tangent at ~(5,1)~ to ~(x-2)^2+(y+3)^2=25~ and its parallel partner. Find the contact of ~x=-8~ with the circle of centre ~(-2,4)~ and radius 6. Two tangents run from ~(10,0)~ to ~x^2+y^2=36~. Find the length and gradient of each.",
  examples,notes:[
    ["Direction","A tangent is perpendicular to the radius at the contact."],
    ["Through P","Use ~y-q=m(x-p)~ or ~x=p~ for a vertical tangent."],
    ["Opposite contact","The centre is the midpoint of the two contacts."],
    ["Foot","A line is tangent exactly when its perpendicular distance from O equals r."],
    ["From E","At contact T, ~ET^2=OE^2-r^2~."]
  ]
});
