import {advancedLessons} from "./public-advanced-lessons";
import type {FP1SkewDistanceModel} from "./public-fp1-skew-line-distance-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1SkewDistanceModel>();
const lift="fp1SkewLift",normal="fp1SkewNormal",project="fp1ObliqueGap",join="fp1MovingJoin",parallel="fp1ParallelGap";
const start=(...v:number[])=>[...v,0];

section("Check whether the lines are skew",undefined,10,[1,2,4],
  "We use ~L:\\mathbf r=\\overrightarrow{OA}+s\\mathbf u~ and ~M:\\mathbf r=\\overrightarrow{OB}+t\\mathbf v~. The vector r gives the position of a point from the origin O. A and B are fixed points, u and v are non-zero directions, and s and t are independent real parameters. Skew lines are neither parallel nor intersecting. A shared position on a map does not guarantee a shared height.",
  ["Test the crossing","Take ~L:\\mathbf r=\\mathbf j+s\\mathbf i~ and ~M:\\mathbf r=3\\mathbf i+2\\mathbf k+t\\mathbf j~. The directions are not parallel. Matching x and y forces ~s=3, t=1~. The heights are 0 and 2, so the lines are skew. The vertical join between those positions has length 2 and is perpendicular to both."]);
ask("Check three coordinates","Classify ~L:\\mathbf r=\\mathbf k+s\\mathbf i~ and ~M:\\mathbf r=2\\mathbf i-\\mathbf j+3\\mathbf k+t\\mathbf j~.",
  lift,start(1,2,0),"Skew","Solve the x and y conditions and inspect z.",
  "The directions are not multiples. Matching x requires ~s=2~, and matching y requires ~t=1~.",
  "The heights are 1 and 3. Thus no meeting point exists, and the lines are skew.",
  ["Intersecting","Coincident","Skew","Parallel and distinct"]);
ask("Remove the vertical gap","The lines ~L:\\mathbf r=\\mathbf k+s\\mathbf i~ and ~M:\\mathbf r=2\\mathbf i-\\mathbf j+h\\mathbf k+t\\mathbf j~ meet. Find h.",
  lift,start(7,1,0),1,"Each line has a constant z-coordinate.",
  "The points determined by ~s=2~ and ~t=1~ agree in x and y.",
  "For the heights to agree we need ~h=1~. Then the intersection is ~(2,0,1)~.");
ask("Report the height difference","Find the shortest distance between ~L:\\mathbf r=\\mathbf k+s\\mathbf i~ and ~M:\\mathbf r=2\\mathbf i-\\mathbf j-2\\mathbf k+t\\mathbf j~.",
  lift,start(1,-3,0),3,"Match x and y to leave a vertical segment.",
  "Every join has a vertical change of −3. Its length is at least 3.",
  "At ~s=2, t=1~ there is no horizontal change, so the minimum length is 3.");
ask("Turn a horizontal track","The lines are ~L:\\mathbf r=\\mathbf k+s\\mathbf i~ and ~M:\\mathbf r=2\\mathbf i-\\mathbf j+3\\mathbf k+t(\\mathbf i+\\mathbf j)~. Find s and t in order where their x and y coordinates agree.",
  lift,start(5,2,1),[3,1],"A vertical join requires equal horizontal coordinates.",
  "Matching y gives ~0=-1+t~, so ~t=1~.",
  "Matching x then gives ~s=2+t=3~. The two heights are still different.","ordered");
ask("Choose a valid test","A student knows only that two lines in space have no common point. What else would prove they are skew?",
  lift,start(11,3,1),"The directions are not parallel","There are two reasons why lines can miss each other.",
  "Two distinct parallel lines also have no common point. That possibility must be eliminated.",
  "Once their directions are known to be non-parallel, the absence of an intersection proves skewness.",
  ["The directions are not parallel","Both directions have unit length","The starting points differ","Their separation is positive"]);

section("Find a common normal direction",undefined,10,[6,7,9,10],
  "For non-parallel directions use ~\\mathbf n=\\mathbf u\\times\\mathbf v~. This is a non-zero vector perpendicular to both. Check ~\\mathbf n\\cdot\\mathbf u=0~ and ~\\mathbf n\\cdot\\mathbf v=0~. A non-zero multiple is equally useful for measuring distance. You still need a point on each line to find their separation.",
  ["Check the product","Let ~\\mathbf u=\\mathbf i+\\mathbf k~, ~\\mathbf v=2\\mathbf j+\\mathbf k~. Then ~\\mathbf n=-2\\mathbf i-\\mathbf j+2\\mathbf k~. The two scalar products are ~-2+2=0~ and ~-2+2=0~. The length of n is 3."]);
ask("Calculate the normal","The directions are ~\\mathbf u=\\mathbf i+\\mathbf j~ and ~\\mathbf v=\\mathbf j+2\\mathbf k~. Give the three components of ~\\mathbf u\\times\\mathbf v~ in order.",
  normal,start(3,2,0),[2,-2,1],"Use the cyclic pairs of coordinates.",
  "The components are ~1(2)-0(1)=2~, ~0(0)-1(2)=-2~ and ~1(1)-1(0)=1~.",
  "So the common normal is ~2\\mathbf i-2\\mathbf j+\\mathbf k~. The dot products are ~2-2=0~ and ~-2+2=0~.","ordered");
ask("Normalise for a signed projection","A normal is ~-2\\mathbf i+2\\mathbf j-\\mathbf k~. Give the components of the unit vector in that same direction.",
  normal,start(4,2,1),["-2/3","2/3","-1/3"],"A unit vector retains the sign of each non-zero component.",
  "The magnitude is ~\\sqrt{4+4+1}=3~.",
  "Divide all entries by 3 to obtain ~(-2\\mathbf i+2\\mathbf j-\\mathbf k)/3~.","ordered");
ask("Recover a missing component","The vector ~\\mathbf n=3\\mathbf i+p\\mathbf j+\\mathbf k~ is perpendicular to both ~\\mathbf i+\\mathbf j~ and ~\\mathbf j+3\\mathbf k~. Find p.",
  normal,start(5,3,0),-3,"Use one dot product to solve and the other to check.",
  "Perpendicularity to ~\\mathbf i+\\mathbf j~ requires ~3+p=0~.",
  "Thus ~p=-3~. The other scalar product is ~p+3=0~, as required.");
ask("Read a zero product","For non-zero directions u and v, the vector ~\\mathbf u\\times\\mathbf v~ has zero length. Which distance method is now appropriate?",
  parallel,start(4,2,0),"Use a point on one line and its distance to the other","A normal created by this product would have zero length.",
  "The directions are parallel. A projection using the zero vector as a normal would involve division by zero.",
  "Choose a point on one line and find its distance to the other line. This also returns zero for coincident lines.",
  ["Divide by the product length","Use a point on one line and its distance to the other","Assume zero separation","Use the angle as the distance"]);
ask("Simplify without changing the distance","A common normal is ~6\\mathbf i-9\\mathbf j+6\\mathbf k~. Give the squared length of the shortest vector in the same direction with integer components.",
  normal,start(9,-2,1),17,"Divide the components by their greatest common divisor first.",
  "The primitive direction is ~2\\mathbf i-3\\mathbf j+2\\mathbf k~.",
  "Its squared length is ~2^2+(-3)^2+2^2=17~.");

section("Project one join onto the normal",undefined,11,[11,12,14,15],
  "Choose A on L and B on M. If n is a non-zero common normal to non-parallel lines, the distance is ~d=|\\overrightarrow{AB}\\cdot\\mathbf n|/|\\mathbf n|~. The numerator measures the component before normalisation. The absolute value removes orientation. A zero result for non-parallel lines means they meet.",
  ["Take a sloping join","Let L start at ~A(1,1,0)~ along ~\\mathbf i+\\mathbf j~, and M at ~B(2,0,3)~ along ~\\mathbf j+\\mathbf k~. Use ~\\mathbf n=\\mathbf i-\\mathbf j+\\mathbf k~. The numerator is ~|1+1+3|=5~, giving ~d=5/\\sqrt3~."]);
ask("Compute the numerator","For ~L:\\mathbf r=\\overrightarrow{OA}+s\\mathbf u~ and ~M:\\mathbf r=\\overrightarrow{OB}+t\\mathbf v~, let ~A(1,0,1)~, ~B(2,-1,3)~, ~\\mathbf u=\\mathbf i+\\mathbf j~, ~\\mathbf v=\\mathbf j+\\mathbf k~. Find ~\\overrightarrow{AB}\\cdot(\\mathbf u\\times\\mathbf v)~.",
  project,start(3,2,0),4,"Form AB as B minus A.",
  "The components of AB are 1, −1, 2. The normal has components 1, −1, 1.",
  "The scalar product is ~1(1)+(-1)(-1)+2(1)=4~.");
ask("Keep an exact squared distance","A has coordinates ~(1,0,1)~ on a line of direction ~\\mathbf i+\\mathbf j~. B has coordinates ~(2,-1,3)~ on a line of direction ~\\mathbf j+\\mathbf k~. Find the square of the shortest distance between the lines.",
  project,start(3,2,0),"16/3","Square the whole projection formula.",
  "Choose ~\\mathbf n=\\mathbf i-\\mathbf j+\\mathbf k~. Then ~\\overrightarrow{AB}\\cdot\\mathbf n=4~ and ~|\\mathbf n|^2=3~.",
  "The distance is ~4/\\sqrt3~, so its square is ~16/3~.");
ask("Use an integer length normal","Two non-parallel lines have common normal ~2\\mathbf i-2\\mathbf j+\\mathbf k~. A point on the first is ~A(0,1,0)~ and a point on the second is ~B(2,0,3)~. Find their shortest distance.",
  project,start(2,1,0),3,"The supplied normal already determines the projection direction.",
  "The scalar product of AB with the normal is ~2(2)+(-1)(-2)+3(1)=9~.",
  "Its absolute value divided by the normal length 3 gives distance 3.");
ask("Reverse the joining vector","For a pair of non-parallel lines ~\\overrightarrow{BA}\\cdot\\mathbf n=-10~, where A and B are points on different lines and n is a common normal of length 4. Calculate the distance.",
  project,start(4,3,1),"5/2","Distance is an unsigned component.",
  "Taking the join from B to A reverses the scalar product compared with the opposite join.",
  "The magnitude is unaffected. The distance is ~|-10|/4=5/2~.");
ask("Identify a hidden intersection","Take ~L:\\mathbf r=\\mathbf i+\\mathbf k+s(\\mathbf i+\\mathbf j)~ and ~M:\\mathbf r=2\\mathbf i-\\mathbf j-\\mathbf k+t(\\mathbf j+\\mathbf k)~. Give the coordinates of the point where the distance is zero.",
  project,start(10,-2,0),[2,1,1],"Find the point on L with x equal to 2.",
  "Matching x gives ~s=1~. Then y on L is 1, requiring ~-1+t=1~, so ~t=2~.",
  "Both heights are 1, giving intersection ~(2,1,1)~. These lines are not skew.","ordered");

section("Explain why the starting points do not matter",undefined,10,[16,17,19],
  "Move from A to P by ~s\\mathbf u~ on L and from B to Q by ~t\\mathbf v~ on M. Then ~\\overrightarrow{PQ}=\\overrightarrow{AB}+t\\mathbf v-s\\mathbf u~. Dotting with a common normal removes both extra terms. Every join has the same normal component. Extra sideways components increase its length. Since u and v span the plane perpendicular to n, suitable s and t cancel the sideways part.",
  ["Slide the starting point","Let ~\\mathbf u=\\mathbf i+\\mathbf j~, ~\\mathbf n=\\mathbf i-\\mathbf j+\\mathbf k~ and ~\\overrightarrow{AB}=2\\mathbf i+3\\mathbf k~. Move A through ~4\\mathbf u~. The new join has components −2, −4, 3. Its scalar product is ~-2+4+3=5~, the same as before."]);
ask("Move the two endpoints","Start at ~A(0,1,0)~ on L and ~B(1,0,1)~ on M. Move P from A by ~s(\\mathbf i+\\mathbf j)~ and Q from B by ~t(\\mathbf j+\\mathbf k)~. Give the components of PQ for ~s=2,t=-1~ in order.",
  join,start(3,2,-1),[-1,-4,0],"Compute each point before subtracting.",
  "The positions are ~P(2,3,0)~ and ~Q(1,-1,0)~.",
  "Subtract P from Q to obtain ~\\overrightarrow{PQ}=-\\mathbf i-4\\mathbf j~, with components −1, −4, 0.","ordered");
ask("Measure the fixed component","Two lines have directions ~\\mathbf i+\\mathbf j~ and ~\\mathbf j+\\mathbf k~. A join from one to the other is ~-\\mathbf i-4\\mathbf j~. Find its scalar product with ~\\mathbf n=\\mathbf i-\\mathbf j+\\mathbf k~.",
  join,start(2,2,-1),3,"Both directions are perpendicular to n.",
  "The join gives ~(-1)1+(-4)(-1)+0(1)=3~.",
  "Any change by a multiple of either direction has zero dot product with n, so this value stays 3.");
ask("Separate the excess length","For one pair of skew lines, ~PQ^2=17~ for a chosen join and the shortest distance is ~\\sqrt3~. Find the squared length of the part of PQ perpendicular to the common normal.",
  join,start(4,2,-1),14,"Separate the vector into its component along the normal and the remaining perpendicular part.",
  "The normal component has squared length 3.",
  "Pythagoras gives the remaining squared length as ~17-3=14~.");
ask("Certify the shortest segment","P and Q are points on skew lines with directions u and v. Which test proves that PQ is the shortest join?",
  join,start(3,0,0),"PQ has zero dot product with both u and v","A join perpendicular to both lines has no sideways part.",
  "Each join has the same component along the common normal. The length is smallest when all other components vanish.",
  "That happens exactly when PQ is perpendicular to both independent directions.",
  ["PQ is perpendicular to u alone","The two parameters are equal","PQ has zero dot product with both u and v","PQ is parallel to u"]);
ask("Recover a sideways length","A joining segment between skew tracks has length 13 m. The shortest distance is 5 m. Find the length in metres of its component perpendicular to the common normal.",
  join,start(2,-2,2),12,"The normal and sideways components are perpendicular.",
  "Write w for the sideways length. Then ~w^2+5^2=13^2~.",
  "Hence ~w=\\sqrt{169-25}=12~ metres.");

section("Handle parallel directions and unknown heights",undefined,12,[21,22,24,26],
  "If ~\\mathbf u\\times\\mathbf v=\\mathbf0~, the common-normal projection formula for a non-parallel pair is unavailable. Instead find the distance from B to L using ~d=|\\overrightarrow{AB}\\times\\mathbf u|/|\\mathbf u|~. This works because translating B along its own parallel line adds a multiple of u, leaving the product unchanged. When solving for an unknown height remember both signs of a projection.",
  ["Use a point on a parallel line","Let ~L:\\mathbf r=s\\mathbf i~ and ~M:\\mathbf r=\\mathbf i+3\\mathbf j+4\\mathbf k-2t\\mathbf i~. Every point on M has sideways coordinates 3 and 4. The distance is ~\\sqrt{3^2+4^2}=5~. A non-zero direction scale has no effect."]);
ask("Find a parallel separation","Find the distance between ~L:\\mathbf r=s\\mathbf i~ and ~M:\\mathbf r=\\mathbf i-3\\mathbf j-2t\\mathbf i~.",
  parallel,start(4,-3,0),3,"The directions are parallel, so take a point on M and drop a perpendicular to L.",
  "At ~t=0~, the point ~B(1,-3,0)~ lies on M. Its foot on L is ~H(1,0,0)~.",
  "The displacement BH has length 3, the distance between the lines.");
ask("Allow two offsets","Take ~L:\\mathbf r=s\\mathbf i~ and ~M:\\mathbf r=\\mathbf i+3\\mathbf j+2\\mathbf k-2t\\mathbf i~. Find the square of the shortest distance.",
  parallel,start(0,3,1),13,"The x-coordinates can be matched freely.",
  "The perpendicular displacement has y and z components 3 and 2.",
  "The squared distance is ~3^2+2^2=13~.");
ask("Distinguish coincidence","For ~L:\\mathbf r=s\\mathbf i~ and ~M:\\mathbf r=\\mathbf i+h\\mathbf j-2t\\mathbf i~, which h makes the lines coincide?",
  parallel,start(7,1,0),0,"Make the second starting point lie on the first line.",
  "The directions are proportional. The second starting point is ~(1,h,0)~.",
  "It lies on the x-axis exactly when ~h=0~. Both equations then cover the whole axis.");
ask("Solve for a skew offset","Let L pass through ~A(1,0,1)~ along ~\\mathbf i+\\mathbf j~, and M through ~B(2,-1,1+h)~ along ~\\mathbf j+\\mathbf k~. The distance is ~1/\\sqrt3~. Find all real values of h.",
  project,start(10,-2,0),[-3,-1],"Form the common normal and keep the absolute value.",
  "The normal ~\\mathbf i-\\mathbf j+\\mathbf k~ has length ~\\sqrt3~. The scalar product of AB with it is ~2+h~.",
  "Thus ~|2+h|=1~, giving ~h=-3~ or ~h=-1~. Neither gives intersection.");
ask("Compare a line with its parallel translate","A line of direction ~\\mathbf u=\\mathbf i+2\\mathbf j+2\\mathbf k~ is translated by ~\\mathbf w=2\\mathbf i-\\mathbf j~. Find the squared distance between the original and translated lines.",
  parallel,start(10,1,1),5,"Check whether the translation is already perpendicular to the line.",
  "The dot product ~\\mathbf u\\cdot\\mathbf w=2-2=0~. This translation is a shortest join.",
  "The squared distance equals ~|\\mathbf w|^2=4+1=5~.");
ask("Find two parallel positions","For ~L:\\mathbf r=s\\mathbf i~ and ~M:\\mathbf r=\\mathbf i+h\\mathbf j+2\\mathbf k-2t\\mathbf i~, the distance is ~\\sqrt8~. Find both possible h.",
  parallel,start(5,0,1),[-2,2],"The two directions have zero vector product. Work in the yz-plane.",
  "The perpendicular gap has squared length ~h^2+2^2~.",
  "Solving ~h^2+4=8~ gives ~h=\\pm2~. Both choices give the same length.");
ask("Choose a reliable method","The direction vectors of two non-parallel lines are fixed. An equation has been solved and the projection of AB onto the common normal is zero. What follows?",
  project,start(9,-2,1),"The lines intersect","The non-zero normal is perpendicular to the plane spanned by both directions.",
  "The join AB has no component out of that plane. The two lines therefore lie in one plane.",
  "Two non-parallel lines in a plane meet at one point.",
  ["The lines coincide","They are parallel and distinct","The lines are skew","The lines intersect"]);

section("Select and verify the method",undefined,7,[28,29,30],
  "Check direction vectors first. For a non-parallel pair, find a non-zero normal and project a joining vector onto it. For a parallel pair, use a point-to-line distance. Classify zero separation according to the directions.",
  ["Check the scale","If a common normal has length 3 and the scalar product with a join is −12, the distance is 4. Doubling the normal gives numerator 24 and denominator 6. The distance is still 4."]);
ask("Exit · choose the normal","The directions of two lines are ~2\\mathbf i+\\mathbf j~ and ~\\mathbf j+2\\mathbf k~. A common normal has first component 1. Give its remaining y and z components in order.",
  normal,start(3,1,0),[-2,1],"Set both scalar products equal to zero.",
  "Write the normal as ~\\mathbf i+b\\mathbf j+c\\mathbf k~. The first direction gives ~2+b=0~, hence ~b=-2~.",
  "The second gives ~b+2c=0~, so ~c=1~.","ordered");
ask("Exit · compute a skew distance","Take ~L:\\mathbf r=\\mathbf j+s(\\mathbf i+2\\mathbf j)~ and ~M:\\mathbf r=3\\mathbf i+2\\mathbf j+4\\mathbf k+t(\\mathbf j+\\mathbf k)~. Give the squared distance.",
  project,start(4,1,1),"27/2","The direction product is ~2\\mathbf i-\\mathbf j+\\mathbf k~.",
  "A join between the starting points has components 3, 1, 4. Its scalar product with the normal is ~6-1+4=9~.",
  "The normal has squared length 6, so the squared distance is ~9^2/6=27/2~.");
ask("Exit · identify a parallel case","Find the distance between ~L:\\mathbf r=\\mathbf k+s\\mathbf j~ and ~M:\\mathbf r=4\\mathbf i+2\\mathbf j+4\\mathbf k-3t\\mathbf j~.",
  parallel,start(0,2,1),5,"The line directions are parallel to the y-axis.",
  "Match y to leave perpendicular displacement ~4\\mathbf i+3\\mathbf k~.",
  "The shortest distance is ~\\sqrt{16+9}=5~.");

export const fp1SkewDistanceDeck=assemble(advancedLessons.find(l=>l.id==="fp1SkewDistance")!,groups,cards,{model:join,seed:start(4,2,-1)},{
  hook:"A moving cable and a pipe can look as if they cross. How can you measure the clearance without guessing the nearest pair of points?",
  objective:"Identify skew lines, project a joining vector onto a common normal and choose a separate method when directions are parallel.",
  success:"I can explain why moving either starting point leaves the projection unchanged and check whether zero separation means intersection or coincidence.",
  codes:"9231 Further Pure Mathematics 1 · 1.6 Vectors · Shortest distance between skew lines",
  homework:"Take L through A(0, 1, 0) along i + j and M through B(1, 0, 1) along j + k. Calculate a common normal. Find the exact distance. Replace A by (3, 4, 0) and verify that the distance is unchanged.",
  examples,notes:[
    ["Skew","Show both non-parallel directions and absence of a crossing."],
    ["Normal","Check the vector product against both directions."],
    ["Projection","Divide the absolute scalar product by the normal length."],
    ["Sliding","The normal component of every join is the same."],
    ["Parallel case","Use the distance from one point to the opposite line."]
  ]
});
