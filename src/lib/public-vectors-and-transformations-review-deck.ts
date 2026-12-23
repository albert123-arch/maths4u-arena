import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const flip="tv-reflections",turn="tv-rotations",move="tv-translations",scale="tv-positive-enlargements",
  calc="tv-vector-arithmetic",length="tv-vector-magnitude",proof="tv-vector-proofs",
  extra="tv-extended-constructions",area="geometry-similar-areas-volumes";
const col=(x:number,y:number)=>"~\\begin{pmatrix}"+x+"\\\\"+y+"\\end{pmatrix}~";

section("Summary · name the movement",flip,5,[1,3,6],"A complete description lets another person reconstruct the image. Name the type, then specify the mirror, pivot and angle, displacement or centre and factor.",
  ["Read two endpoints","If (2, 4) and (2, 8) exchange places in a reflection, the mirror is y = 6. It bisects their vertical join at right angles."]);
ask("Mirror through a pair","A vertical reflection sends (−6, 8) to (4, 8). Find k for the mirror x = k.",
  "pmReflect",[-6,8,0,-1,0,1],-1,"Bisect the horizontal join.",
  "The mean x-coordinate is ~(-6+4)/2=-1~.","Both points are 5 units from x = −1.");
ask("Recover the height","A horizontal reflection in y = −3 sends P to (1, 5). Find P.",
  "pmReflect",[1,5,1,-3,0,1],[1,-11],"Reflect the image in the same line.",
  "The image lies 8 units above the line.","The original lies 8 units below it, at (1, −11).","ordered");
ask("Least clockwise angle","About O, a rotation sends (−2, 5) to (5, 2). Give the least positive clockwise angle in degrees.",
  "pmTurn",[-2,5,0,0,3,0,1],90,"Compare the new x-coordinate with the original height.",
  "The rule is (x, y) to (y, −x).","This is a 90° clockwise rotation about the origin.");
ask("A half turn at a vertex","Triangle A(−1, 2), B(3, 2), C(−1, 4) turns through 180° about A. Give B′.",
  "pmTurn",[-1,2,-1,2,2,1,1],[-5,2],"B lies 4 right of the pivot.",
  "A is the midpoint of BB′.","Move 4 left from A to find B′(−5, 2).","ordered");
ask("A copy lower down","A horizontal edge from (−2, 4) to (2, 4) moves to the edge from (1, −2) to (5, −2). Give the column entries of the translation.",
  "pmShift",[-2,4,3,-6,1,1],[3,-6],"Compare the two left endpoints.",
  "From −2 to 1 is 3 right. From 4 to −2 is 6 down.","Both right endpoints give the same movement "+col(3,-6)+".","ordered");
ask("A shorter radius","An enlargement centred at (−1, 2) maps (7, 6) to (1, 3). Find the factor.",
  "pmScale",[7,6,-1,2,.25,0,1],.25,"Subtract the centre before comparing.",
  "The offsets are (8, 4) and (2, 1).","Both components are multiplied by one quarter.");

section("Summary · point or vector?",calc,4,[7,9],"A position is measured from O. A displacement starts at the specified tail. A magnitude gives only a length.",
  ["Compare positions","For A(5, 1) and B(2, −3), the displacement AB has entries (−3, −4) and length 5."]);
ask("From B back to A","For A(−7, 4) and B(3, −1), give the entries of ~\\overrightarrow{BA}~.",
  "dvSegment",[-7,4,3,-1,1],[-10,5],"Start at B.",
  "Subtract 3 from −7 and subtract −1 from 4.","The displacement is "+col(-10,5)+".","ordered");
ask("Magnitude on a grid","Give the magnitude of the column vector "+col(12,-16)+".",
  "dvLength",[0,0,12,-16,1],20,"Use the two absolute components as legs.",
  "~12^2+(-16)^2=400~.","The non-negative square root is 20.");
ask("Complete a fourth corner","In parallelogram OACB, A is (−2, 6) and B is (7, −1). Find the position vector of C.",
  "dvProof",[-2,6,7,-1,1],[5,5],"The displacement AC equals OB.",
  "Go from O to A, then take the step (7, −1).","Their sum is (−2 + 7, 6 − 1) = (5, 5).","ordered");

section("Summary · compare images",move,5,[10,13,15],"Test each rule with a second vertex. To reverse a translation, change both component signs.",
  ["A line of fixed points","Reflection in x = 2 sends (1, 5) to (3, 5) but fixes (2, 5). Translation by 2 right would move both points."]);
ask("Fixed corner count","Reflect the triangle (2, −1), (6, −1), (2, 1) in x = 2. How many vertices stay fixed?",
  "pmReflect",[2,-1,0,2,1,0],2,"Only points on the mirror are fixed.",
  "Two vertices have x-coordinate 2.","The other vertex moves to (−2, −1), leaving exactly two fixed.");
ask("Midpoint pivot","A half turn exchanges (2, 1) and (6, 1). Find the centre.",
  "pmTurn",[2,1,4,1,2,1,0],[4,1],"Bisect the segment.",
  "Average 2 and 6 to obtain 4.","The shared height is 1, giving centre (4, 1).","ordered");
ask("A bigger triangle","A(1, −2), B(5, −2), C(1, 0) are enlarged from the origin by factor 2. Find B′.",
  "pmScale",[1,-2,0,0,2,1,1],[10,-4],"Multiply both coordinates by 2.",
  "B has position (5, −2).","Doubling gives B′(10, −4).","ordered");
ask("Reverse an enlargement","An enlargement of factor 3 about (1, 2) gives P′(−8, 8). Find P.",
  "pmScale",[-2,4,1,2,3,0,1],[-2,4],"Divide the offset of P′ by 3.",
  "The image offset is (−9, 6). The original offset is (−3, 2).","Add the centre to get (−2, 4).","ordered");
ask("Two consecutive shifts","A translation moves 3 left and 5 up, then another moves 8 right and 7 down. Give the equivalent column vector.",
  "dvPath",[-3,5,8,-7,1,1,0],[5,-2],"Combine the two signed steps.",
  "The horizontal component is −3 + 8 = 5.","The vertical component is 5 − 7 = −2.","ordered");
ask("The return movement","A translation sends (−5, −2) to (2, −6). Give the column entries for its inverse.",
  "dvSegment",[-5,-2,2,-6,1],[-7,4],"Trace the arrow from the image to the original.",
  "The original change is (7, −4).","Its reverse has entries −7 and 4.","ordered");

section("Summary · check the method",length,4,[16,18,19],"Decide whether the answer is a vector, a distance or a full transformation description.",
  ["Subtract a step","To calculate u − v, start with u and then follow v backwards. The result is a vector. A distance uses its magnitude."]);
ask("Signed subtraction","If ~\\mathbf a=~"+col(1,5)+" and ~\\mathbf b=~"+col(-3,2)+", give ~2\\mathbf a-\\mathbf b~.",
  "dvPath",[1,5,-3,2,2,-1,0],[5,8],"Scale a before subtracting.",
  "Twice a is (2, 10).","Subtract (−3, 2) to get (5, 8).","ordered");
ask("A non-integer length","Find the magnitude of "+col(-4,9)+" to two decimal places.",
  "dvLength",[0,0,-4,9,1],9.85,"Square both entries, keeping the negative number in brackets.",
  "The squared magnitude is 16 + 81 = 97.","Taking the root gives ~\\sqrt{97}=9.8488\\ldots~, or 9.85.");
ask("Ratio along a side","A is (−4, 1) and B is (6, 6). P divides AB internally in the ratio AP : PB = 3 : 2. Give the coordinates of P.",
  "dvRatio",[-4,1,6,6,3,2],[2,4],"Travel three fifths of AB from A.",
  "AB has entries (10, 5). Three fifths gives (6, 3).","Starting at A, add that step to get P(2, 4).","ordered");
ask("A complete rotation description","Which instruction describes a single rotation completely?",
  "pmTurn",[2,3,0,0,1,1,1],"90° anticlockwise about (0, 0)","Identify what a partner would have to mark on the grid.",
  "A quarter turn needs a centre, angle and direction.","Only the instruction naming the origin and the anticlockwise quarter turn supplies all three.",
  ["90° about (0, 0)","90° anticlockwise","90° anticlockwise about (0, 0)"]);

section("Exam-style · a single move",turn,5,[20,22,25],"Work from labelled vertices. One matching point alone may fit several different transformations.",
  ["Half-turn test","If A and A′ have midpoint (2, 1), test a second pair. A half turn about that point works only if every matching pair has the same midpoint."]);
const triangle="Triangle A(−2, −1), B(2, −1), C(−2, 1) ";
ask("Find a reflection line",triangle+"is reflected in x = k. Its vertex B maps to (8, −1). Find k then the x-coordinate of A′.",
  "pmReflect",[-2,-1,0,5,1,1],[5,12],"Use B and B′ to locate the line.",
  "The mirror lies at ~(2+8)/2=5~.","A is 7 units left of the mirror, so A′ is 7 right, at x = 12.","ordered");
ask("A second mirror",triangle+"is reflected in y = 3. Find C′.",
  "pmReflect",[-2,-1,1,3,1,1],[-2,5],"Measure from the horizontal mirror.",
  "C is at height 1, two units below the line.","C′ is two units above it and keeps its x-coordinate. It is (−2, 5).","ordered");
ask("Image under a quarter turn",triangle+"is rotated 90° clockwise about A. Give B′ then C′ as two coordinate pairs in order.",
  "pmTurn",[-2,-1,-2,-1,3,1,1],[-2,-5,0,-1],"Use A as the temporary origin.",
  "B is 4 right of A and turns to 4 below it. Hence B′ is (−2, −5).","C is 2 above A and turns to 2 right of it. Hence C′ is (0, −1).","ordered");
ask("A fixed midpoint",triangle+"turns 180° about the midpoint of AB. Find C′.",
  "pmTurn",[-2,-1,0,-1,2,1,1],[2,-3],"The centre is (0, −1).",
  "The offset from the centre to C is (−2, 2).","Negate this and restore the centre to obtain (2, −3).","ordered");
ask("Read an arrow from its image",triangle+"is translated so C becomes (4, −7). Give the column entries of the translation.",
  "pmShift",[-2,-1,6,-8,1,1],[6,-8],"Subtract the original C from its image.",
  "The horizontal change is ~4-(-2)=6~.","The vertical change is ~-7-1=-8~.","ordered");
ask("Restore the enlargement centre",triangle+"is enlarged by factor 2. A maps to (−5, −3). Find the centre.",
  "pmScale",[-2,-1,1,1,2,1,1],[1,1],"For factor 2 the original point is halfway from the centre to the image.",
  "The step from A to A′ is (−3, −2).","Reverse that step from A to obtain the centre (1, 1).","ordered");
ask("Reduced base",triangle+"is enlarged by factor 0.5 from A. Give B′ then the new base length A′B′.",
  "pmScale",[-2,-1,-2,-1,.5,1,1],[0,-1,2],"A stays fixed.",
  "Halve the step (4, 0) to get (2, 0).","B′ is (0, −1) and the new base length is 2.","ordered");

section("Exam-style · displacement and scale",calc,5,[27,29,31],"Identify a signed displacement, then distinguish moving every point by that displacement from multiplying its position.",
  ["Different starts","Moving (1, 2) and (4, 3) by the same vector preserves the difference (3, 1). Scaling from O by 2 would double this difference."]);
ask("Join two paths","For vectors a = "+col(-5,2)+" and b = "+col(3,4)+", give a + 2b.",
  "dvPath",[-5,2,3,4,1,2,0],[1,10],"Scale the second column first.",
  "Twice b has entries (6, 8).","The sum is (−5 + 6, 2 + 8) = (1, 10).","ordered");
ask("Opposite return leg","For vectors a = "+col(-5,2)+" and b = "+col(3,4)+", give 2a − b.",
  "dvPath",[-5,2,3,4,2,-1,0],[-13,0],"Reverse b.",
  "The signed terms are (−10, 4) and (−3, −4).","The resultant is (−13, 0).","ordered");
ask("Parallel from a common start","A(−2, 0), B(1, 2) and C satisfy ~\\overrightarrow{AC}=-2\\overrightarrow{AB}~. Find C.",
  "dvScale",[3,2,-2,1],[-8,-4],"Find the vector AB and scale it, then add A.",
  "AB has components (3, 2). The factor −2 gives (−6, −4).","Adding that to A gives C(−8, −4).","ordered");
ask("Across an oblique line","Reflect the point (5, −2) in y = x + 1. Give the image point.",
  "fmMirror",[5,-2,1,1,0],[-3,6],"The midpoint should lie on the mirror.",
  "The rule is (x, y) to (y − 1, x + 1).","This gives (−3, 6). The midpoint (1, 2) satisfies the line equation.","ordered");
ask("Image across the centre","Enlarge the point (5, −2) by factor −2 about (2, 1). Find the image point.",
  "fmSigned",[5,-2,2,1,2,1,0,1],[-4,7],"Start with the offset (3, −3).",
  "Multiply by −2 to get (−6, 6).","Add (2, 1) to find (−4, 7).","ordered");
ask("A different centre","A scale factor of 2 about (−1, 1) sends P to (7, −3). Give P.",
  "pmScale",[3,-1,-1,1,2,0,1],[3,-1],"The point P is the midpoint of the centre and the image.",
  "Average the x-coordinates to get 3.","Average the y-coordinates to get −1. Thus P is (3, −1).","ordered");

section("Exam-style · shape and area",area,4,[33,36],"Check whether a solution requires a length factor or an area factor.",
  ["A scale drawing","Tripling each length multiplies the area by 9. A copy with area 81 cm² came from an original of area 9 cm²."]);
ask("A point on the horizontal axis","Rotate (7, 0) 90° anticlockwise about O. Give the result.",
  "pmTurn",[7,0,0,0,1,0,1],[0,7],"The radius starts pointing right.",
  "A quarter turn anticlockwise sends it upward.","The new coordinates are (0, 7).","ordered");
ask("An axis as a mirror","Reflect the segment from (−3, −5) to (2, −5) in the horizontal axis. Give the new left endpoint.",
  "pmReflect",[-3,-5,1,0,0,1],[-3,5],"Change the sign of the height.",
  "The left endpoint keeps x-coordinate −3.","The new height is 5, so the point is (−3, 5).","ordered");
ask("Enlarging a right triangle","An enlargement maps legs of 4 and 6 units to legs of 10 and h units respectively. Give the scale factor and h.",
  "pmPrint",[4,6,250],[2.5,15],"Use the pair of known lengths.",
  "The factor is ~10/4=2.5~.","The second image leg has length ~6(2.5)=15~.","ordered");
ask("Extended · compare the areas","A right triangle has legs 4 and 6 cm. Every side is enlarged by a factor of 2.5. Give the new area in cm².",
  "pmPrint",[4,6,250],75,"The triangle occupies half its bounding rectangle.",
  "The original triangle has area 12 cm². The area factor is ~2.5^2=6.25~.","The image area is ~12(6.25)=75~ cm². This is half the new 10 by 15 rectangle.");

section("Exam-style · vector routes",proof,5,[37,39],"For a path from A to B, use the position of B minus the position of A. Take the magnitude only after combining the vectors.",
  ["A reversed path","If a route has vector (9, −12), its reverse has vector (−9, 12). Both have length 15."]);
ask("Position of an intersection","In parallelogram OACB, A(4, 7) and B(−6, 1) are known. Find the position vector of the diagonal intersection.",
  "dvProof",[4,7,-6,1,1],[-1,4],"The diagonals share a midpoint.",
  "Add A and B to get C(−2, 8).","Halve both entries of OC to find (−1, 4).","ordered");
ask("A path from A to B","A and B have position vectors "+col(4,7)+" and "+col(-6,1)+". Find AB as a directed vector.",
  "dvPath",[4,7,-6,1,-1,1,0],[-10,-6],"Use AO followed by OB.",
  "The change is (−4, −7) + (−6, 1).","AB has entries −10 and −6.","ordered");
ask("Straight-line distance","For points A(4, 7) and B(−6, 1), find the distance AB to two decimal places.",
  "dvLength",[4,7,-10,-6,1],11.66,"Use the legs 10 and 6.",
  "The squared distance is ~100+36=136~.","The length is ~\\sqrt{136}=11.6619\\ldots~, giving 11.66.");

section("Exam-style · recover a mirror",extra,5,[42,44,46],"A point and its image give a perpendicular bisector. Use a second pair to test the line.",
  ["An oblique bisector","The points (0, 3) and (2, 1) have midpoint (1, 2) and joining slope −1. Their mirror is y = x + 1."]);
ask("A horizontal change","A reflection maps (8, −1) to (−4, −1). Find the x-coordinate of its mirror.",
  "pmReflect",[8,-1,0,2,0,1],2,"The join is horizontal.",
  "A vertical mirror bisects the join.","The constant is ~(8-4)/2=2~.");
ask("A vertical change","A reflection maps (2, 7) to (2, −2). Find the y-coordinate of its mirror.",
  "pmReflect",[2,7,1,2.5,0,1],2.5,"The joining line is vertical.",
  "The mirror is horizontal through the midpoint.","The y-coordinate is ~(7-2)/2=2.5~.");
ask("An invariant side","A rectangle has vertices (−2, 1), (1, 1), (1, 3), (−2, 3). Reflect it in x = −2. How many full sides remain fixed point by point?",
  "pmReflect",[-2,1,0,-2,2,0],1,"All points on a fixed side must be on the mirror.",
  "The two left corners lie on the mirror along with the entire left edge.","That is the only complete side whose points all stay fixed.");
ask("Reverse the sign twice","A point (−6, −4) is reflected twice in the same line x = 2. Find the final point.",
  "pmReflect",[-6,-4,0,2,0,1],[-6,-4],"Each reflection sends x to 4 − x.",
  "The intermediate x-coordinate is 10.","The second x-coordinate is −6 and y never changes. The final point is (−6, −4).","ordered");
ask("Select the diagonal","A reflection sends (−1, 5) to (3, 1). Which mirror works?",
  "fmMirror",[-1,5,1,0,1],"y = x + 2","Find a line perpendicular to the join through its midpoint.",
  "The join has slope −1 and midpoint (1, 3).","The required slope is 1. With ~3=1+c~, the intercept is 2.",["y = x","y = −x + 4","y = x + 2"]);
ask("Check the construction","A point A and its distinct image A′ have the mirror as perpendicular bisector. Which segment must meet it at a right angle?",
  "fmMirror",[2,5,-1,2,1],"AA′","Trace the shortest path from A to the mirror.",
  "The perpendicular from A meets the mirror halfway to A′.","The full join AA′ therefore meets the mirror at 90°.",["The horizontal axis","AA′","Every image edge"]);
ask("Find two coefficients","A reflection takes (3, 7) to (−4, 0). Find m and c in the mirror equation ~y=mx+c~.",
  "fmMirror",[3,7,-1,1,1],[-1,3],"Use the gradient and midpoint of the join.",
  "The join has gradient 1, so the mirror slope is −1. The midpoint is (−0.5, 3.5).","Substitute to get ~3.5=0.5+c~. The intercept is 3.","ordered");
ask("Use the mirror on another point","Find the image of (−2, 0) under reflection in ~y=-x+3~.",
  "fmMirror",[-2,0,-1,3,1],[3,5],"The rule gives (3 − y, 3 − x).",
  "Subtract 0 from 3 and −2 from 3.","The image is (3, 5). Its midpoint with the original is (0.5, 2.5).","ordered");
ask("A proof in one line","O, A and B form a triangle. M and N bisect OA and OB. Which equality proves MN is parallel to AB?",
  "dvProof",[6,1,3,8,0],"~\\overrightarrow{MN}=\\frac12\\overrightarrow{AB}~","Use the directed segment from M to N.",
  "Subtract half the position of A from half the position of B.","The difference is half the vector from A to B, a non-zero scalar multiple.",
  ["~\\overrightarrow{MN}=\\frac12\\overrightarrow{AB}~","~\\overrightarrow{MN}=\\frac12\\overrightarrow{OA}~","~\\overrightarrow{MN}=\\overrightarrow{AB}~"]);

section("Timed · classify the move",extra,7,[49,51,53],"Choose a check for the proposed transformation. Compare distances to a centre, a join to a mirror or two signed offsets.",
  ["Check a negative factor","A scale factor −2 reverses each radius and doubles its length. It does not send both coordinates to their negatives unless the centre and factor make that rule valid."]);
ask("Net distance","A route consists of displacements "+col(11,3)+" and "+col(-3,12)+". Find the direct distance from the start to the finish.",
  "dvLength",[0,0,8,15,1],17,"Add corresponding entries before finding a length.",
  "The combined components are 8 and 15.","The length is ~\\sqrt{8^2+15^2}=17~.");
ask("Find the signed factor","An enlargement with centre (−2, 1) sends A(0, 5) to A′(−5, −5). Find the factor.",
  "fmSigned",[0,5,-2,1,1.5,1,0,1],-1.5,"Find offsets from the centre.",
  "The original offset is (2, 4) and the new offset is (−3, −6).","The common signed ratio is −1.5.");
ask("An external rotation","Rotate the point (4, −1) 90° anticlockwise about (−2, −3). Find the image.",
  "pmTurn",[4,-1,-2,-3,1,0,1],[-4,3],"First draw the radius from the centre.",
  "The displacement (6, 2) turns to (−2, 6).","The image is (−2, −3) + (−2, 6) = (−4, 3).","ordered");
ask("Two parallel mirrors","A point at (3, 4) is reflected in x = 1 and then x = 4. Find the final coordinates.",
  "fmTwo",[3,4,0,0,0,0],[9,4],"Complete the first reflection before starting the next.",
  "The first reflection changes x to −1.","The second gives ~8-(-1)=9~. The height stays at 4.","ordered");
ask("Two intersecting mirrors","First reflect (4, −3) in y = 0 and then in y = x. Give the final coordinates followed by the least positive anticlockwise angle of the equivalent rotation about O.",
  "fmTwo",[4,-3,2,0,0,0],[3,4,90],"Use a general point to justify the angle.",
  "The rule is ~(x,y)\\mapsto(x,-y)\\mapsto(-y,x)~.","Thus the image is (3, 4), and the combined action is 90° anticlockwise.","ordered");

section("Timed · prove collinearity",proof,6,[54,55,56],"A drawing suggests alignment. Compare two vectors from a common point to prove it.",
  ["A common start","If P differs from Q and ~\\overrightarrow{PR}=-2\\overrightarrow{PQ}~, then R is on the same line as P and Q, on the opposite side of P."]);
ask("Obtain the first vector","For P(−3, 4), Q(1, 2) and R(7, −1), give the vector from P to Q.",
  "dvSegment",[-3,4,1,2,0],[4,-2],"Use Q minus P.",
  "Compute ~1-(-3)=4~ and ~2-4=-2~.","The result is "+col(4,-2)+".","ordered");
ask("Compare the second vector","For P(−3, 4), Q(1, 2) and R(7, −1), find k such that ~\\overrightarrow{PR}=k\\overrightarrow{PQ}~.",
  "dvRatio",[-3,4,7,-1,2,3],2.5,"Compare from P in each case.",
  "The two vectors have components (10, −5) and (4, −2).","The ratio is ~10/4=(-5)/(-2)=2.5~. Both entries confirm k.");
ask("Justify the line","Distinct P, Q and R satisfy ~\\overrightarrow{PR}=2.5\\overrightarrow{PQ}~. Which conclusion follows?",
  "dvRatio",[-3,4,7,-1,2,3],"Q lies between P and R","A positive multiplier gives the same direction from P.",
  "The two displacements share P and are parallel, so the three points are collinear.","The step to R is 2.5 times as long as the step to Q. Q therefore lies between P and R.",
  ["P lies between Q and R","Q lies between P and R","R is the midpoint of PQ"]);

section("Exit check",scale,5,[57,58,59],"State a complete rule and test one additional property.");
ask("Exit · which factor?","An enlargement from (1, 3) takes (3, 4) to (9, 7). Give the scale factor.",
  "pmScale",[3,4,1,3,2,0,1],4,"Use the centre as a temporary origin.",
  "The starting offset is (2, 1), the new offset (8, 4).","Both ratios give 4.");
ask("Exit · translated point","Find the image of (−5, 7) under translation by "+col(3,-9)+".",
  "pmShift",[-5,7,3,-9,0,1],[-2,-2],"Add the vector rather than subtracting it.",
  "Add 3 horizontally to get −2.","The new height is ~7-9=-2~. The image is (−2, −2).","ordered");
ask("Exit · Extended midpoint","For endpoints (−5, 7) and (7, −9), find the distance from the first endpoint to the midpoint.",
  "dvLength",[-5,7,6,-8,1],10,"Take half the full displacement.",
  "The full change is (12, −16), so the midpoint step is (6, −8).","The distance is ~\\sqrt{36+64}=10~.");

export const vectorsReviewDeck=assemble(course[129],groups,cards,{model:"fmTwo",seed:[-2,-1,2,0,1,0]},{
  hook:"An image has the same side lengths as the original. Which checks will tell you whether it slid, turned or reflected?",
  objective:"Describe grid transformations unambiguously and choose displacement, magnitude or vector proof for a geometry problem.",
  success:"I can reconstruct an image, test its scale and explain why a shared start and a scalar multiple prove collinearity.",
  codes:"C7.1 / E7.1 · E7.1 · E7.2 · E7.3 · E7.4 · E4.4",
  homework:"Use a labelled triangle to write a transformation puzzle for a partner. Include one check from a second vertex. For Extended, design three collinear points and prove their order with vectors.",
  examples,notes:[
    ["Core route","Use Q1–6, Q10–13, Q15, Q19–26, Q32–35, Q40–43 and Q57–58 for basic transformations. The other questions develop Extended methods."],
    ["Full descriptions","Give the equation of a mirror, centre and angle of rotation with direction where needed, a translation vector, or a centre and scale factor."],
    ["Coordinates","Enter x before y. For a column vector give the top entry first. Unless specified, O denotes the origin."],
    ["Extended · sizes","A signed enlargement factor k gives a length factor |k| and area factor ~k^2~. A negative k maps points across the centre."],
    ["Extended · arrows","Subtract starting position from ending position. Use Pythagoras for magnitude, keeping the final length non-negative."],
    ["Extended · proof","To establish collinearity, choose a common start and compare both vector components with one multiplier."]
  ]
});
