import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import {add,enlarge,mirror,reflect,shapeAt,showPoint,subtract,turn,turnName,type Point} from "./public-simple-plane-transformations-tools";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const mirrors="tv-reflections",turns="tv-rotations",slides="tv-translations",scale="tv-positive-enlargements",
  lengths="geometry-similar-lengths",area="geometry-similar-areas-volumes";
const at=showPoint;
const vector=([x,y]:Point)=>"~\\begin{pmatrix}"+x+"\\\\"+y+"\\end{pmatrix}~";

section("Mirror and distance",mirrors,4,[1,5],"Join a point to its image. The mirror is perpendicular to the join and halfway along it.",
  ["A mirror at x = 2","From (−1, 4) move 3 squares right to the mirror. Continue 3 more squares to (5, 4). The vertical coordinate is unchanged."]);
function locate(title:string,p:Point,horizontal:number,k:number){
  const q=reflect(p,horizontal,k),t=p[horizontal],u=q[horizontal],axis=horizontal?"y":"x";
  ask(title,"A reflection sends A "+at(p)+" to A′ "+at(q)+". Give k in the mirror equation "+axis+" = k, then the perpendicular distance from A to the mirror.",
    "pmReflect",[...p,horizontal,k+1,0,1],[k,Math.abs(t-k)],"Find the midpoint of the changing coordinates.",
    "The "+axis+"-coordinates are "+t+" and "+u+". Their mean is ("+t+" + "+u+") ÷ 2 = "+k+".",
    "The mirror is "+axis+" = "+k+". Half the separation of "+Math.abs(t-u)+" is "+Math.abs(t-k)+".","ordered");
}
locate("A vertical fold",[-4,3],0,1);
locate("A horizontal crease",[2,7],1,3);
locate("The fold left of the origin",[-7,-1],0,-4);
locate("A fold below the axis",[5,-6],1,-1);
locate("Half a grid square",[1,3],0,3.5);
locate("Between two horizontal lines",[-3,-1],1,-2.5);
locate("Across the vertical axis",[6,-4],0,0);
locate("Across the horizontal axis",[-2,5],1,0);

section("Follow a perpendicular",mirrors,4,[10,15],"Move by a signed step to the line and repeat that step. Preserve the coordinate parallel to the mirror.",
  ["Below the mirror","Reflect (4, 6) in y = −1. The signed step is −7, so the reflected point is (4, −8)."]);
function flip(title:string,p:Point,axis:number,k:number,back=false){
  const q=reflect(p,axis,k),from=back?q:p,to=back?p:q,z=from[axis],line=mirror(axis,k);
  ask(title,(back?"A′ is "+at(from)+" after reflection in "+line+". Find the original A.":"Reflect A "+at(from)+" in "+line+". Give the image coordinates."),
    "pmReflect",[...from,axis,k,0,1],to,"Reflection in the same line twice returns the starting point.",
    "The changing coordinate goes from "+z+" to "+k+" at the mirror, a signed step of "+(k-z)+".",
    "Repeat this step and keep the other coordinate fixed. The point is "+at(to)+".","ordered");
}
flip("Lower edge",[-3,6],1,2);
flip("Right of the mirror",[6,-4],0,2);
flip("Over the origin line",[-5,1],0,0);
flip("Signed height",[0,-6],1,0);
flip("A negative mirror",[-1,-2],0,-3);
flip("A fixed input",[3,-4],1,-4);
flip("Half-unit mirror",[-3,-5],1,-1.5);
flip("Half-unit point",[1.5,4],0,3);
flip("Recover the starting point",[4,2],0,-1,true);
flip("Undo a horizontal reflection",[-6,-1],1,2,true);
ask("Separation of images","A point has x-coordinate 6. Its image after reflection in x = −2 has the same height. Give the image x-coordinate and the distance between the two points.",
  "pmReflect",[6,2,0,-2,0,1],[-10,16],"Measure the distance to the line first.",
  "The point is 8 units right of the line. Its image lies 8 units to the left, at −10.","The joining segment is 16 units long.","ordered");
ask("Halfway along the join","A horizontal reflection sends (−6, 4) to (−6, −9). Find the midpoint of the joining segment.",
  "pmReflect",[-6,4,1,-2.5,0,1],[-6,-2.5],"The horizontal coordinate is shared.",
  "The height of the mirror is ~(4-9)/2=-2.5~.","The midpoint is (−6, −2.5).","ordered");
ask("Choose the right-hand line","The point (1, −2) has a reflected image 14 units to its right. Give the mirror constant k for x = k and then the image x-coordinate.",
  "pmReflect",[1,-2,0,5,0,1],[8,15],"The mirror lies halfway across the gap.",
  "Move 7 units right from 1 to get 8.","The image is another 7 units right, at 15.","ordered");

section("Reflect a polygon",mirrors,4,[22,30],"Draw and label every vertex in order. Corresponding sides have equal lengths. A reflected shape reverses orientation.",
  ["Check the edge","A horizontal edge from (1, 1) to (5, 1) reflected in x = 3 has endpoints (5, 1) and (1, 1). Its direction reverses but its length remains 4."]);
function polygonFlip(title:string,p:Point,shape:number,axis:number,k:number,index:number){
  const pts=shapeAt(...p,shape),q=pts.map(t=>reflect(t,axis,k)),label="ABCDEFG"[index],line=mirror(axis,k);
  ask(title,"Plot "+"ABCDEFG".slice(0,pts.length)+" with vertices "+pts.map(at).join(", ")+" in order. Reflect it in "+line+". Enter "+label+"′.",
    "pmReflect",[...p,axis,k,shape,1],q[index],"Join each image point to its original with a segment perpendicular to the line.",
    label+" begins at "+at(pts[index])+". Double the mirror constant and subtract the changing coordinate.",
    "The image vertices in order are "+q.map(at).join(", ")+". The requested point is "+at(q[index])+".","ordered");
}
polygonFlip("A triangle crossing a fold",[-3,1],1,0,0,1);
polygonFlip("Triangle above the axis",[1,4],1,1,1,2);
polygonFlip("A rectangle to the left",[-7,-2],2,0,-1,3);
polygonFlip("A rectangle below the fold",[2,-6],2,1,-2,2);
polygonFlip("An arrow pointing back",[-5,-1],3,0,2,3);
polygonFlip("A fold through the base",[-2,3],1,1,3,2);
polygonFlip("Vertical line through a side",[3,1],2,0,3,0);
polygonFlip("Two halves of a rectangle",[-4,-3],2,0,-2.5,1);
polygonFlip("Whole arrow in a lower half-plane",[1,3],3,1,0,4);

section("Fixed points",mirrors,4,[31,35],"A fixed point has exactly the same coordinates after the transformation. Check individual vertices, then whole segments.",
  ["A fixed line","In reflection across y = 2, every point (x, 2) is fixed. Two endpoints can swap places even if their edge lies on top of its image."]);
ask("Fixed vertices of a triangle","Reflect A(−3, 2), B(1, 2), C(−3, 4) in y = 2. How many vertices are fixed?",
  "pmReflect",[-3,2,1,2,1,0],2,"Look for vertices on the mirror line.",
  "A and B both have height 2. C is above the mirror.","A and B stay fixed while C maps to (−3, 0). Two vertices are fixed.");
ask("The missing ordinate","P(7, h) stays in place when reflected in y = −3. Find h.",
  "pmReflect",[7,1,1,-3,0,1],-3,"A fixed point lies on the line of reflection.",
  "The second coordinate must equal the height of the mirror.","Thus ~h=-3~.");
ask("An unchanged rectangle","A rectangle has vertices (−3, 1), (0, 1), (0, 3), (−3, 3). Reflection in y = 2 puts the rectangle back on itself. How many vertices are individually fixed?",
  "pmReflect",[-3,1,1,2,2,1],0,"Distinguish the rectangle as a whole from its labelled vertices.",
  "The two top vertices exchange places with the two bottom vertices.","None is on y = 2, so no vertex stays fixed.");
ask("A fixed midpoint","A(−5, 1) and B(3, 1) exchange places in a reflection. Give the coordinates of the fixed point halfway between them.",
  "pmReflect",[-5,1,0,-1,0,1],[-1,1],"Average the two horizontal coordinates.",
  "The midpoint has x-coordinate ~(3-5)/2=-1~ and y-coordinate 1.","It lies on x = −1 and stays at (−1, 1).","ordered");
ask("Extended · a sloping mirror","Reflect P(−3, 5) in y = x + 2. Give the image coordinates.",
  "pmReflect",[-3,5,2,2,0,1],[3,-1],"Shift the mirror down by 2, swap the coordinates, then shift back.",
  "The point becomes (−3, 3), then (3, −3) in the shifted grid.","Restore 2 to the height to get (3, −1). The midpoint (0, 2) lies on the mirror.","ordered");
flip("Recover the left corner",[-5,0],0,1,true);
flip("Recover a point above a fold",[2,4],1,-1,true);
locate("A reverse fold",[-2,3],0,-4.5);
ask("Fixed points on a row","The integer points (x, 1) for ~-4\\le x\\le5~ are reflected in y = 1. How many are fixed?",
  "pmReflect",[2,1,1,1,0,0],10,"Include both endpoints.",
  "Every point is on the mirror.","Counting from −4 to 5 inclusive gives ~5-(-4)+1=10~ fixed points.");

section("Pin the centre",turns,4,[40,45],"Trace a radius from the centre. Turn it by the stated angle. Keep the same radius when you plot the image.",
  ["About the origin","A 90° clockwise turn sends (2, 5) to (5, −2). Check the direction using the point (1, 0), which must move to (0, −1)."]);
function rotate(title:string,p:Point,o:Point,k:number){
  const relative=subtract(p,o),after=turn(relative,[0,0],k),q=add(o,after);
  ask(title,"Rotate A "+at(p)+" through "+turnName(k)+" about "+at(o)+". Find A′.",
    "pmTurn",[...p,...o,k,0,1],q,"Describe the movement from the centre to A before turning.",
    "The offset from the centre is "+at(relative)+". The turn sends this offset to "+at(after)+".",
    "Add the centre "+at(o)+" to the new offset. A′ is "+at(q)+".","ordered");
}
rotate("Start on the positive axis",[6,0],[0,0],1);
rotate("A clockwise quarter",[3,5],[0,0],3);
rotate("Opposite through the centre",[-3,6],[0,0],2);
rotate("Third quadrant turn",[-2,-7],[0,0],1);
rotate("A half-grid radius",[2.5,-1],[0,0],3);
ask("Direction check","A quarter turn about the origin sends (−4, 0) to (0, −4). Which direction was used?",
  "pmTurn",[-4,0,0,0,1,0,1],"Anticlockwise","Face left along the starting radius.",
  "The negative horizontal axis turns to the negative vertical axis.","The radius goes left, then down. This is a 90° anticlockwise turn.",["Clockwise","Anticlockwise"]);

section("Turn a whole triangle",turns,4,[46,50],"Pin the tracing at a vertex or the midpoint of an edge. Turn every vertex by the same angle about the same point.",
  ["A fixed corner","With pivot (2, 1) a corner at (5, 1) starts 3 units to the right. A 90° anticlockwise turn puts it 3 units above the pivot at (2, 4)."]);
function triangle(title:string,a:Point,mid:boolean,k:number,index:number){
  const pts=shapeAt(...a,1),o=mid?add(a,[2,0]):a,qs=pts.map(p=>turn(p,o,k));
  ask(title,"Plot triangle ABC at "+pts.map(at).join(", ")+". Rotate it "+turnName(k)+" about "+(mid?"the midpoint of AB":"A")+". Enter "+"ABC"[index]+"′.",
    "pmTurn",[...a,...o,k,1,1],qs[index],"Pin the centre, then rotate the triangle without flipping it.",
    "The centre is "+at(o)+". The selected vertex has offset "+at(subtract(pts[index],o))+" from the centre.",
    "After turning and restoring the centre, the images in order are "+qs.map(at).join(", ")+".","ordered");
}
triangle("Turn about A",[1,2],false,1,1);
triangle("Turn the upright side",[-4,1],false,3,2);
triangle("Half turn at a corner",[3,0],false,2,1);
triangle("Pivot at the midpoint",[-3,-3],true,2,0);
triangle("The opposite vertex",[-4,-2],true,1,2);
triangle("Quarter turn about the base",[0,3],true,3,1);
triangle("Trace the high point",[1,-3],true,3,2);
triangle("Check the pinned corner",[-1,4],false,2,0);

section("Describe a rotation",turns,4,[54,55],"A full description includes centre, angle and direction. A half turn is its own inverse.",
  ["Centre of a half turn","If (−2, 1) maps to (4, 7), the pivot is the midpoint (1, 4). Check any second pair with the same midpoint."]);
ask("Name the angle","The origin is fixed. A turn sends (2, 1) to (−1, 2). Give the least positive anticlockwise angle in degrees.",
  "pmTurn",[2,1,0,0,1,0,1],90,"Compare the coordinates with the quarter-turn rule.",
  "A radius (x, y) becomes (−y, x).","This is one anticlockwise quarter turn, or 90°.");
ask("Extended · find the hidden pivot","A 90° anticlockwise turn sends (4, 2) to (1, 5). Find its centre.",
  "pmTurn",[4,2,0,0,1,0,1],[1,2],"Let the centre be (h, k). Rotate the relative position (4 − h, 2 − k).",
  "The new point is ~(h+k-2,k+4-h)=(1,5)~. Therefore ~h+k=3~ and ~k-h=1~.",
  "Adding gives ~2k=4~ and hence ~h=1~. From (1, 2) the radius turns from right to up.","ordered");
ask("Midpoint as centre","A 180° turn about the midpoint of an edge swaps endpoints (−4, 3) and (2, −1). Find the pivot.",
  "pmTurn",[-4,3,-1,1,2,0,1],[-1,1],"Average each pair of coordinates.",
  "The midpoint has coordinates ~((-4+2)/2,(3-1)/2)~.","The pivot is (−1, 1). Both endpoints are the same distance away.","ordered");

section("Extended · room planner",turns,4,[57,59],"Test the final position against four walls. Throughout the plan the room is 10 m by 8 m with lower left corner (0, 0).",
  ["Pivot near a wall","If a corner is 3 m to the right of a hinge, a quarter turn anticlockwise moves it 3 m above that hinge. Compare this height with the ceiling of the plan at y = 8."]);
ask("Desk in plan view","A desk has corners A(4, 2), B(9, 2), C(9, 4), D(4, 4). Turn it 90° anticlockwise about A. Find C′.",
  "pmRoom",[4,2,5,2,1,1],[2,7],"C begins 5 right and 2 up from A.",
  "The offset (5, 2) becomes (−2, 5).","Add it to (4, 2) to get (2, 7).","ordered");
ask("Clearance after turning","In the 10 by 8 room a table extends 4 m right and 3 m up from a pivot at (2, 3). After a 90° anticlockwise turn, how many metres does the table extend beyond the left wall x = 0?",
  "pmRoom",[2,3,4,3,1,1],1,"The original depth becomes the leftward extent.",
  "The new left edge lies at ~x=2-3=-1~.","It extends 1 m beyond x = 0, so the final position fails.");
ask("Place the pivot","A table extends 5 m right and 2 m up from (h, k). In a 10 by 8 room, both the initial and final outlines must fit. It turns 90° anticlockwise. Give the least possible h and greatest possible k.",
  "pmRoom",[3,2,5,2,1,1],[2,3],"Consider the leftmost and highest positions after turning. Touching a wall is allowed.",
  "The left edge becomes ~h-2~ and the top becomes ~k+5~. So ~h\\ge2~ and ~k\\le3~.",
  "At (2, 3) the original far corner (7, 5) fits too. The required bounds are 2 and 3.","ordered");
ask("Undo a turn about the origin","After a 90° clockwise turn about the origin, A′ is (−3, 4). What were the coordinates of A?",
  "pmTurn",[-3,4,0,0,1,0,1],[-4,-3],"Reverse the given turn.",
  "A 90° anticlockwise turn sends (x, y) to (−y, x).","Apply it to (−3, 4), obtaining (−4, −3).","ordered");

section("Read the movement",slides,4,[61,67],"Subtract starting coordinates from finishing coordinates. In a column vector the horizontal component is on top and the vertical component is underneath.",
  ["From A to A′","From (4, −2) to (1, 3), move 3 left and 5 up. The column vector is ~\\begin{pmatrix}-3\\\\5\\end{pmatrix}~."]);
function shiftBetween(title:string,p:Point,q:Point){
  const v=subtract(q,p);
  ask(title,"A translation sends A "+at(p)+" to A′ "+at(q)+". Give the vector components from top to bottom.",
    "pmShift",[...p,...v,0,1],v,"Use finish minus start, separately in each direction.",
    "Horizontal change = "+q[0]+" − ("+p[0]+") = "+v[0]+".",
    "Vertical change = "+q[1]+" − ("+p[1]+") = "+v[1]+". The vector is "+vector(v)+".","ordered");
}
shiftBetween("Across the river",[-5,2],[2,4]);
shiftBetween("From right to left",[4,1],[-2,1]);
shiftBetween("Straight down",[3,6],[3,-3]);
shiftBetween("South-west diagonal",[5,3],[-3,-1]);
shiftBetween("Back to the origin",[7,-3],[0,0]);
shiftBetween("To the positive axis",[-4,-6],[6,0]);
shiftBetween("Half-grid transfer",[1.5,-2],[4,3.5]);
shiftBetween("Move away from zero",[-2,1],[-6,6]);
section("Check another pair",slides,2,[70],"Use any pair of matching vertices to find the movement. Then test a second pair with the same vector.",
  ["Consistency","A moves 3 right and 4 up. If B starts at (−2, 5), B′ must be (1, 9). A different displacement rules out that translation."]);
ask("A common displacement","A(−1, 3) goes to (4, −2). The same translation moves B(3, 3). Give B′.",
  "pmShift",[-1,3,5,-5,1,1],[8,-2],"Find both changes for A.",
  "The movement is 5 right and 5 down.","From (3, 3) this gives (8, −2).","ordered");
ask("Find the original corner","P(1, −4) moves to (−3, 2). Q moves to (0, 2) by the same translation. Find Q.",
  "pmShift",[1,-4,-4,6,2,1],[4,-4],"Reverse the movement to recover Q.",
  "The translation is 4 left and 6 up.","Start at (0, 2), move 4 right and 6 down to (4, −4).","ordered");
ask("Match two missing numbers","A(1, 2) goes to A′(7, 0), while B(5, b) goes to B′(c, 0). Find b then c.",
  "pmShift",[1,2,6,-2,1,1],[2,11],"A shows a horizontal increase of 6 and a vertical decrease of 2.",
  "The vertical rule ~b-2=0~ gives ~b=2~.","The horizontal rule ~c=5+6~ gives 11.","ordered");
ask("Reverse the move","A translation sends (2, 3) to (−6, −1). Give the components of the return vector, horizontal first.",
  "pmShift",[-6,-1,8,4,0,1],[8,4],"Start the return at the image point.",
  "Compute ~2-(-6)=8~ and ~3-(-1)=4~.","The inverse movement is 8 right and 4 up.","ordered");
ask("A side is preserved","A horizontal side connects (−3, 5) to (1, 5). Its left endpoint translates to (−7, −1). Give the new right endpoint.",
  "pmShift",[-3,5,-4,-6,1,1],[-3,-1],"The side keeps its length and direction.",
  "The side extends 4 units right from the left endpoint.","Add 4 to −7 and keep the height −1 to get (−3, −1).","ordered");
ask("A vertical slide","A triangle at (2, 1), (6, 1), (2, 3) is translated so its highest point is now (2, −5). Give the vector components from top to bottom.",
  "pmShift",[2,1,0,-8,1,1],[0,-8],"Compare corresponding highest points.",
  "The x-coordinate stays at 2.","The height changes by ~-5-3=-8~, giving the vector "+vector([0,-8])+".","ordered");

section("Plot the translated shape",slides,4,[75,80],"Use the signed horizontal change, then the signed vertical change. Join image points in the original order.",
  ["A negative component","Adding the vector with entries −2 and 3 to (−4, −1) gives (−6, 2)."]);
function moveShape(title:string,p:Point,v:Point,shape:number,index:number,undo=false){
  const from=shapeAt(...p,shape),to=from.map(t=>add(t,v)),name="ABCDEFG"[index];
  ask(title,undo?"After translation by "+vector(v)+" the vertices in order are "+to.map(at).join(", ")+". Recover original "+name+".":
    "Draw the polygon "+"ABCDEFG".slice(0,from.length)+" at "+from.map(at).join(", ")+". Translate it by "+vector(v)+". Enter "+name+"′.",
    "pmShift",[...p,...v,shape,1],(undo?from:to)[index],undo?"Subtract each component of the given vector.":"Add the top entry to x and the bottom entry to y.",
    name+" moves from "+at(from[index])+" to "+at(to[index])+".",
    "The "+(undo?"original":"image")+" vertices are "+(undo?from:to).map(at).join(", ")+" in order.","ordered");
}
moveShape("Translate a triangle",[-4,-1],[5,3],1,2);
moveShape("Lower the base",[0,5],[2,-8],1,1);
moveShape("Cross both axes",[1,-4],[-6,7],2,2);
moveShape("Maintain the rectangle",[-5,2],[1,-6],2,3);
moveShape("Slide a direction marker",[-2,-3],[-4,5],3,3);
moveShape("Right and down by halves",[-1,0],[2.5,-1.5],1,2);
moveShape("Recover the first vertex",[-4,4],[6,-3],1,0,true);
moveShape("Reverse a rectangle move",[-7,-5],[7,6],2,2,true);
moveShape("Undo a diagonal slide",[1,1],[-2,-5],3,4,true);
moveShape("Move the base only horizontally",[-6,0],[10,0],1,1);

section("Locate the centre",scale,3,[85],"Join matching corners and extend their lines. The centre lies on every line. For a positive factor k multiply the directed distance from the centre by k.",
  ["A point off the origin","From C(1, 2) to A(4, 3) the offset is (3, 1). For factor 2, double the offset and add C to get A′(7, 4)."]);
ask("A centre on the base","A(2, 1) and B(6, 1) map to (3, 1) and (11, 1). The enlargement has factor 2. Find its centre.",
  "pmScale",[2,1,1,1,2,1,1],[1,1],"For factor 2, A is halfway from the centre to A′.",
  "Step back from A by the change from A to A′. This gives (1, 1).","From this centre the move to B is 5 right. Doubling gives 10 right to (11, 1).","ordered");
ask("Two construction lines","An enlargement takes (−2, 4) to (−2, 8) and (1, 2) to (7, 2). Find its centre.",
  "pmScale",[-2,4,-2,2,3,0,1],[-2,2],"Join the first pair vertically and the other horizontally.",
  "The lines are x = −2 and y = 2.","They meet at (−2, 2). Both original radii are tripled.","ordered");
ask("Similar side lengths","A rectangular flag with sides 4 and 8 cm is enlarged so its shortest side is 10 cm. Give the scale factor then the new longest side in cm.",
  "pmPrint",[4,8,250],[2.5,20],"Compare corresponding shortest sides.",
  "The length factor is ~10/4=2.5~.","Multiply 8 by 2.5 to obtain 20 cm.","ordered");
ask("A smaller image","From a centre C, A lies 12 cm along a ray. A′ lies 3 cm along the same ray. Give the positive scale factor.",
  "pmScale",[12,0,0,0,.25,0,1],.25,"Divide the new radius by the original radius.",
  "Both points are on the same ray from C.","The factor is ~3/12=1/4~.");
ask("Recover the original side","A corresponding side in an image of factor 1.5 measures 21 cm. Find its original length in cm.",
  "pmPrint",[14,8,150],14,"Work backwards using division.",
  "If the original side is x, then ~1.5x=21~.","Hence ~x=14~ cm. Check ~14(1.5)=21~.");

section("Scale the offset",lengths,4,[91,97],"Use the centre as a temporary origin. Apply the same scale factor in both directions, then restore the centre.",
  ["A reduction","With centre (−2, 1), the point (4, 5) lies 6 right and 4 up. Halving this displacement gives (1, 3)."]);
function resize(title:string,p:Point,o:Point,k:number,reverse=false){
  const q=enlarge(p,o,k),r=subtract(p,o),s=subtract(q,o);
  ask(title,"An enlargement has centre "+at(o)+" and scale factor "+k+". "+(reverse?"A′ is "+at(q)+". Find A.":"Find the image of A "+at(p)+"."),
    "pmScale",[...p,...o,k,0,1],reverse?p:q,reverse?"Divide the image displacement by the factor.":"Subtract the centre before multiplying.",
    reverse?"From the centre, the image offset is "+at(s)+". Dividing by "+k+" gives "+at(r)+".":"From the centre the offset is "+at(r)+". Scaling gives "+at(s)+".",
    "Restore the centre to obtain "+at(reverse?p:q)+".","ordered");
}
resize("Double at the origin",[-4,3],[0,0],2);
resize("Triple from a marked centre",[2,-1],[-1,2],3);
resize("Scale a vertical radius",[3,2],[3,-2],1.5);
resize("Take half a displacement",[-6,3],[2,-1],.5);
resize("Find the original above the centre",[1,4],[-2,0],2,true);
resize("Recover before shrinking",[6,-4],[2,2],.5,true);
resize("Coincident with the centre",[-2,3],[-2,3],4);
ask("Length factor on a grid","A rectangle 3 by 2 units becomes 9 by 6 units. Give the enlargement factor and the new perimeter.",
  "pmScale",[1,1,0,0,3,2,1],[3,30],"Compare matching sides, then add all four new edges.",
  "The length ratio is ~9/3=6/2=3~.","The enlarged perimeter is ~2(9+6)=30~ units.","ordered");

section("Enlarge each vertex",scale,4,[98,103],"Draw a ray from the centre through each vertex. Mark scaled distances, then connect matching vertices in order.",
  ["Check a side","An original horizontal side 3 units long becomes 4.5 units long with factor 1.5. A parallel image side confirms the direction."]);
function scaleShape(title:string,p:Point,o:Point,k:number,shape:number,index:number){
  const from=shapeAt(...p,shape),to=from.map(t=>enlarge(t,o,k));
  ask(title,"Enlarge "+"ABCDEFG".slice(0,from.length)+" at "+from.map(at).join(", ")+" from "+at(o)+" by factor "+k+". Plot the image and enter "+"ABCDEFG"[index]+"′.",
    "pmScale",[...p,...o,k,shape,1],to[index],"Draw one ray per vertex. Use the same factor on every ray.",
    "The requested corner starts at offset "+at(subtract(from[index],o))+". The scaled offset is "+at(subtract(to[index],o))+".",
    "Add the centre. The new vertices are "+to.map(at).join(", ")+" respectively.","ordered");
}
scaleShape("Stretch a triangle",[-2,1],[0,0],2,1,2);
scaleShape("Extend the base",[1,-1],[1,-1],3,1,1);
scaleShape("A smaller rectangle",[-4,2],[2,0],.5,2,2);
scaleShape("Non-integer scale",[-2,-2],[-1,0],1.5,2,3);
scaleShape("New arrow tip",[1,2],[2,1],2,3,3);
scaleShape("Reduce to a quarter",[0,0],[0,0],.25,1,2);

section("Scale a picture",area,4,[104,110],"Keep both dimensions in the same ratio. For Extended, compare areas by multiplying two length factors.",
  ["Length and area","At 150% a 6 by 4 print becomes 9 by 6. The area grows from 24 to 54, a factor of ~1.5^2=2.25~."]);
ask("A landscape print","A 16 cm by 10 cm photograph is resized to width 24 cm with no distortion. Give the new height in cm.",
  "pmPrint",[16,10,150],15,"Use the same factor for height as width.",
  "The width factor is ~24/16=1.5~.","The new height is ~10(1.5)=15~ cm.");
resize("A corner after resizing",[3,5],[1,1],2.5);
ask("Portrait orientation","A photograph 12 cm wide and 18 cm high is reduced to 75% of both dimensions. Give the new width and height in cm.",
  "pmPrint",[12,18,75],[9,13.5],"Use 0.75 as the multiplier.",
  "The width is ~12(0.75)=9~ cm.","The height is ~18(0.75)=13.5~ cm.","ordered");
ask("Fill the frame","A 20 by 12 print is enlarged to fit inside a 34 by 18 frame in the same orientation without cropping. Give the greatest scale factor and the resulting width.",
  "pmPrint",[20,12,150],[1.5,30],"Find the separate limits from width and height.",
  "The width allows ~34/20=1.7~, the height allows ~18/12=1.5~. Both constraints apply.","Choose 1.5. The width becomes ~20(1.5)=30~.","ordered");
ask("A missing original height","A picture is enlarged to 160% of its original width and height. The new height is 36 cm. Find the original height in cm.",
  "pmPrint",[16,22.5,160],22.5,"Divide by 1.6 to reverse the enlargement.",
  "~1.6h=36~.","The original height was 22.5 cm. Check ~22.5(1.6)=36~.");
ask("Extended · new area","A 14 cm by 8 cm photograph is enlarged by a length factor of 1.5. Give its new area in cm².",
  "pmPrint",[14,8,150],252,"The length factor applies twice in an area.",
  "The original area is ~14(8)=112~ cm².","Multiply by ~1.5^2=2.25~ to get 252 cm². The new sides are 21 and 12 cm.");
ask("Extended · reverse the area ratio","A print shrinks from 600 cm² to 216 cm². Find the positive length factor and the percentage decrease in width.",
  "pmPrint",[30,20,60],[.6,40],"Take the square root of the area ratio.",
  "The area factor is ~216/600=0.36~. The length factor is ~\\sqrt{0.36}=0.6~.","The new width is 60% of the original, a decrease of 40%.","ordered");

section("Exit check",mirrors,3,[111,112,113],"Label each image. Check the direction, the centre and the correct distance.");
ask("Exit · reflection","Reflect A(−5, −2) in the line x = 1. Give A′.",
  "pmReflect",[-5,-2,0,1,0,1],[7,-2],"The point is 6 units left of the line.",
  "Move 6 units right of x = 1 to obtain x = 7.","The height stays −2, so A′ is (7, −2).","ordered");
ask("Exit · turn","Rotate (4, −3) 90° anticlockwise about the origin. Find its image.",
  "pmTurn",[4,-3,0,0,1,0,1],[3,4],"Use (−y, x) for this quarter turn.",
  "The negative of the original height is 3.","The new height is the original x-coordinate 4. The point is (3, 4).","ordered");
ask("Exit · scale","A centre at (2, −1) sends (4, 2) to (8, 8) by enlargement. Give the factor.",
  "pmScale",[4,2,2,-1,2,0,1],3,"Compare the offsets from the centre.",
  "The original offset is (2, 3). The new offset is (6, 9).","Both components are tripled, so the factor is 3.");

export const planeMovesDeck=assemble(course[126],groups,cards,{model:"pmReflect",seed:[-3,1,0,2,3,1]},{
  hook:"A rectangle lands exactly on its original outline. Did every labelled corner stay still? Try a reflection and a half turn.",
  objective:"Draw and describe reflections, rotations, translations and positive enlargements using corresponding points on an equal-scale grid.",
  success:"I can specify a mirror, centre, angle, direction, vector or scale factor and confirm the transformation with a second vertex.",
  codes:"C7.1 / E7.1 · E7.1 · C4.4 / E4.4 · E4.4",
  homework:"Draw an asymmetric quadrilateral and give a complete description of two different transformations of it. Swap with a partner to reconstruct each image. For Extended, compare an area ratio and a corresponding length ratio.",
  examples,notes:[
    ["Core route","Use Q1–34, Q36–54, Q56, Q60–108 and Q111–113. Extended adds diagonal mirrors, general pivots and area factors."],
    ["Reflection","The mirror perpendicularly bisects every segment joining a point to its distinct image. On the mirror the point stays fixed."],
    ["Rotation","Give centre and angle, plus a direction for a quarter turn. A clockwise quarter is three anticlockwise quarters."],
    ["Translation","Give a column vector. Subtract original from image, horizontal first then vertical. Every point moves by this same vector."],
    ["Enlargement","Give the centre and scale factor. Measure from the centre. A positive factor below 1 makes a smaller similar image."],
    ["Extended · area","Multiplying each length by k multiplies the area by ~k^2~. Use a positive square root to recover the length factor here."]
  ]
});
