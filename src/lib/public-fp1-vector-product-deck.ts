import {advancedLessons} from "./public-advanced-lessons";
import type {FP1VectorProductModel} from "./public-fp1-vector-product-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1VectorProductModel>();
const order="fp1CrossOrder",parts="fp1CrossComponents",normal="fp1UnitNormal",area="fp1ShearArea",flat="fp1VanishingArea";
const start=(...v:number[])=>[...v,0];

section("Choose a direction with your right hand",undefined,10,[1,2,4],
  "Use ~\\mathbf i,\\mathbf j,\\mathbf k~ for the positive x, y and z unit vectors. The vector product ~\\mathbf a\\times\\mathbf b~ points perpendicular to both non-parallel inputs. Curl your right fingers from the first towards the second through the smaller angle. Your thumb shows the positive normal. The cycle ~\\mathbf i\\to\\mathbf j\\to\\mathbf k\\to\\mathbf i~ gives the positive products. Reversing a pair changes the sign.",
  ["Read the cycle","The pair ~\\mathbf k,\\mathbf i~ occurs in that order round the cycle, so ~\\mathbf k\\times\\mathbf i=\\mathbf j~. Reversing gives ~\\mathbf i\\times\\mathbf k=-\\mathbf j~. The same direction crossed with itself gives zero."]);
ask("Choose the third axis","The first arrow is ~\\mathbf i~ and the second is ~\\mathbf j~. Give the x, y and z components of ~\\mathbf i\\times\\mathbf j~ in order.",
  order,start(2,3,0),[0,0,1],"Curl your fingers from positive x towards positive y.",
  "The product is perpendicular to the xy-plane. The right-hand rule selects positive z.",
  "Both inputs are perpendicular unit vectors, so the product is ~\\mathbf k~ with components 0, 0, 1.","ordered");
ask("Reverse the pair","If ~\\mathbf a\\times\\mathbf b=2\\mathbf i-5\\mathbf j+\\mathbf k~, give the three components of ~\\mathbf b\\times\\mathbf a~ in order.",
  order,start(7,3,1),[-2,5,-1],"Change the order in the model and watch the arrow to N.",
  "The magnitude stays the same, but the normal points to the other side.",
  "Negate each component to get ~-2\\mathbf i+5\\mathbf j-\\mathbf k~.","ordered");
ask("Include a negative scale","Find the x-component of ~3\\mathbf j\\times(-4\\mathbf k)~.",
  order,start(3,5,0),-12,"Move the scalar factors outside the product.",
  "The cycle gives ~\\mathbf j\\times\\mathbf k=\\mathbf i~.",
  "Multiplication by ~3(-4)~ gives ~-12\\mathbf i~, so the required component is −12.");
ask("Identify the operation","Two non-parallel vectors lie in a flat panel. Which operation gives a non-zero vector perpendicular to the panel?",
  order,start(4,1,0),"Their vector product","A normal must have a direction.",
  "A scalar product returns a number. A sum or difference of the two vectors still lies in the panel.",
  "The vector product points along a normal and is non-zero for this pair.",
  ["Their sum","Their scalar product","Their vector product","Their difference"]);
ask("Expand a short product","Give the three components of ~\\mathbf i\\times(\\mathbf j-2\\mathbf k)~ in order.",
  order,start(9,1,0),[0,2,1],"Distribute the product over the two terms.",
  "Use ~\\mathbf i\\times\\mathbf j=\\mathbf k~ and ~\\mathbf i\\times\\mathbf k=-\\mathbf j~.",
  "This gives ~\\mathbf k-2(-\\mathbf j)=2\\mathbf j+\\mathbf k~.","ordered");

section("Calculate from components",undefined,10,[6,7,9,10],
  "Write ~\\mathbf a=a_1\\mathbf i+a_2\\mathbf j+a_3\\mathbf k~ and similarly for b. For ~\\mathbf n=\\mathbf a\\times\\mathbf b~, the components are ~n_1=a_2b_3-a_3b_2~, ~n_2=a_3b_1-a_1b_3~ and ~n_3=a_1b_2-a_2b_1~. Follow the cycle 2,3 then 3,1 then 1,2. Check ~\\mathbf n\\cdot\\mathbf a=\\mathbf n\\cdot\\mathbf b=0~.",
  ["Catch the middle sign","Take ~\\mathbf a=2\\mathbf i+\\mathbf j~ and ~\\mathbf b=\\mathbf j+3\\mathbf k~. The components are ~1(3)-0(1)=3~, ~0(0)-2(3)=-6~ and ~2(1)-1(0)=2~. The result passes both checks since ~6-6=0~ and ~-6+6=0~."]);
ask("Work around the cycle","For ~\\mathbf a=\\mathbf i+2\\mathbf j-\\mathbf k~ and ~\\mathbf b=2\\mathbf i+\\mathbf j+\\mathbf k~, give the components of ~\\mathbf a\\times\\mathbf b~ in order.",
  parts,start(2,4,0),[3,-3,-3],"For the middle component use z times x minus x times z.",
  "The first two components are ~2(1)-(-1)1=3~ and ~(-1)2-1(1)=-3~.",
  "The third is ~1(1)-2(2)=-3~. Check the first dot product by ~3-6+3=0~.","ordered");
ask("Change only one input","Let ~\\mathbf a=\\mathbf i+2\\mathbf j-\\mathbf k~ and ~\\mathbf b=2\\mathbf i-\\mathbf j-\\mathbf k~. Find the y-component of ~\\mathbf a\\times\\mathbf b~.",
  parts,start(5,2,1),-1,"The y-components of a and b are unused in this calculation.",
  "Read ~a_3=-1, b_1=2, a_1=1, b_3=-1~.",
  "Then ~a_3b_1-a_1b_3=(-1)2-1(-1)=-1~.");
ask("Test a proposed answer","For ~\\mathbf a=\\mathbf i+2\\mathbf j-\\mathbf k~, a student proposes ~\\mathbf n=3\\mathbf i+3\\mathbf j-3\\mathbf k~ as a vector product with a as first input. Find ~\\mathbf a\\cdot\\mathbf n~ to test this.",
  parts,start(8,4,0),12,"A non-zero result rejects the proposal.",
  "Multiply corresponding components and add, keeping both negative signs in the last term.",
  "The sum is ~3+6+3=12~. This fails the perpendicularity check.");
ask("Recover a missing coordinate","For ~\\mathbf a=\\mathbf i+2\\mathbf j-\\mathbf k~ and ~\\mathbf b=2\\mathbf i+t\\mathbf j+\\mathbf k~, the z-component of ~\\mathbf a\\times\\mathbf b~ is −6. Find t.",
  parts,start(3,3,0),-2,"Only the x and y entries are needed.",
  "The z-component equals ~1(t)-2(2)=t-4~.",
  "Solving ~t-4=-6~ gives ~t=-2~.");
ask("Check the order as well","Non-zero vectors a and b are perpendicular to the same non-zero vector n. They are not parallel to each other. What must be true of n?",
  parts,start(11,5,0),"It is a non-zero multiple of a × b","Consider the length and both possible senses of a normal.",
  "The two independent directions determine a plane through the origin. All its normals are parallel.",
  "The dot product checks allow either orientation and any non-zero length, so they fix only the line of the normal.",
  ["It equals a × b","It is a non-zero multiple of a × b","It has length one","It equals b × a"]);

section("Construct a unit normal from points",undefined,11,[11,12,14,15],
  "From three non-collinear points P, A and B form ~\\mathbf u=\\overrightarrow{PA}~ and ~\\mathbf v=\\overrightarrow{PB}~. Their product ~\\mathbf n=\\mathbf u\\times\\mathbf v~ is normal to the plane. A hat denotes a unit vector. Divide by the positive length to get ~\\widehat{\\mathbf n}=\\mathbf n/|\\mathbf n|~. Negate it if the problem asks for the other side.",
  ["Select the upward normal","For ~P(1,1,1), A(3,1,1), B(1,4,1)~, the sides are ~2\\mathbf i~ and ~3\\mathbf j~. Their product is ~6\\mathbf k~. Dividing by 6 gives ~\\mathbf k~, the unit normal with positive z-component."]);
ask("Start at a shared corner","Let ~P(1,-1,1), A(2,0,1), B(2,-1,3)~. Give the components of ~\\overrightarrow{PA}\\times\\overrightarrow{PB}~ in order.",
  normal,start(2,4,0),[2,-2,-1],"Subtract the coordinates of P twice.",
  "The two sides are ~\\mathbf i+\\mathbf j~ and ~\\mathbf i+2\\mathbf k~.",
  "Their product is ~2\\mathbf i-2\\mathbf j-\\mathbf k~. It has zero scalar product with each side.","ordered");
ask("Choose positive z","A plane has normal ~2\\mathbf i-2\\mathbf j-\\mathbf k~. Enter the components of the unit normal with positive z-component in order.",
  normal,start(6,4,1),["-2/3","2/3","1/3"],"Reverse the given normal first.",
  "Choose ~-2\\mathbf i+2\\mathbf j+\\mathbf k~. Its magnitude is ~\\sqrt{4+4+1}=3~.",
  "Divide each component by 3 to obtain ~(-2\\mathbf i+2\\mathbf j+\\mathbf k)/3~.","ordered");
ask("Simplify a normal safely","A cross product is ~-6\\mathbf i+9\\mathbf j+12\\mathbf k~. Give the components, in order, of the shortest integer vector pointing in the same direction.",
  normal,start(1,2,1),[-2,3,4],"Divide by the greatest common positive factor.",
  "The greatest common divisor of 6, 9 and 12 is 3.",
  "Division by 3 gives ~-2\\mathbf i+3\\mathbf j+4\\mathbf k~. This is a direction vector and still needs normalising if a unit vector is required.","ordered");
ask("Find both possible offsets","The vectors ~\\mathbf u=\\mathbf i+\\mathbf j~ and ~\\mathbf v=t\\mathbf i+2\\mathbf k~ satisfy ~|\\mathbf u\\times\\mathbf v|=3~. Give both possible values of t.",
  normal,start(10,3,0),[-1,1],"Square the magnitude after forming the product.",
  "The product is ~2\\mathbf i-2\\mathbf j-t\\mathbf k~, whose squared length is ~8+t^2~.",
  "Hence ~8+t^2=9~ and ~t=\\pm1~. Both values give length 3.");
ask("Trace a perpendicular step","At ~P(1,-1,1)~ a probe moves 6 units in the direction of the normal ~2\\mathbf i-2\\mathbf j-\\mathbf k~. Give its final coordinates in order.",
  normal,start(4,4,0),[5,-5,-1],"Scale the normal to length 6 before adding it.",
  "The given vector has length 3, so double it to obtain the displacement ~4\\mathbf i-4\\mathbf j-2\\mathbf k~.",
  "Adding this to the position vector of P gives the endpoint ~(5,-5,-1)~.","ordered");

section("Measure a sloping panel",undefined,10,[16,17,19],
  "For vectors with angle ~\\theta~ between them, ~|\\mathbf a\\times\\mathbf b|=|\\mathbf a||\\mathbf b|\\sin\\theta~. The perpendicular height is ~|\\mathbf b|\\sin\\theta~, so this product measures the area of their parallelogram. A triangle on the same two sides has half the area.",
  ["See the height in a sloping side","Take adjacent sides ~2\\mathbf i~ and ~4\\mathbf i+3\\mathbf j+4\\mathbf k~. The part parallel to the base adds no height. The perpendicular part has length ~\\sqrt{3^2+4^2}=5~. The parallelogram area is ~2(5)=10~ square units."]);
ask("Measure the full panel","A parallelogram has sides ~3\\mathbf i~ and ~2\\mathbf i+3\\mathbf j+4\\mathbf k~ meeting at one vertex. Find its area in square units.",
  area,start(2,5,0),15,"Use the length of the product of the two sides.",
  "The vector product is ~-12\\mathbf j+9\\mathbf k~.",
  "The area equals ~\\sqrt{144+81}=15~ square units.");
ask("Use three survey points","Surveyors mark ~A(1,2,1), B(4,2,1), C(0,5,5)~. Find the area of triangle ABC in square units.",
  area,start(4,2,1),"15/2","Find two displacements with tail A, then halve the area.",
  "Use ~\\overrightarrow{AB}=3\\mathbf i~ and ~\\overrightarrow{AC}=-\\mathbf i+3\\mathbf j+4\\mathbf k~. Their vector product has length 15.",
  "The triangle occupies half the parallelogram. Its area is ~15/2~ square units.");
ask("Slide one edge","A parallelogram has adjacent sides a and b and area 13. Replace b by ~\\mathbf b-5\\mathbf a~. Find the new area.",
  area,start(10,6,0),13,"The extra displacement is parallel to the base.",
  "Expand ~\\mathbf a\\times(\\mathbf b-5\\mathbf a)=\\mathbf a\\times\\mathbf b-5(\\mathbf a\\times\\mathbf a)~.",
  "The second product vanishes, so the area remains 13.");
ask("Use an included angle","A triangular brace has sides of lengths 8 cm and 5 cm enclosing an angle of ~150^\\circ~. Find its area in square centimetres.",
  area,start(8,1,1),10,"Use the sine of the angle and the triangle factor.",
  "The magnitude of the vector product is ~8(5)\\sin150^\\circ=20~.",
  "The triangle area is half this, giving ~10\\text{ cm}^2~.");
ask("Recover the height","A triangular sign has vertices P, Q and R. Given ~|\\overrightarrow{PQ}\\times\\overrightarrow{PR}|=42~ and ~|\\overrightarrow{PQ}|=6~, find the perpendicular distance from R to the line PQ.",
  area,start(5,2,1),7,"The product gives base times height.",
  "Write h for the height above the line PQ. Then ~6h=42~.",
  "The perpendicular distance is 7. Halving both sides of the area equation would give the same result.");

section("Investigate a vanishing area",undefined,12,[21,22,24,26],
  "The vector product vanishes if either vector is zero or if two non-zero vectors are parallel, including opposite directions. In that case a pair of sides cannot determine a unique plane. To solve an area condition, form the product first, square its magnitude and check every possible parameter in the original problem.",
  ["Locate a collapse","Let ~\\mathbf a=\\mathbf i+2\\mathbf j~ and ~\\mathbf b=3\\mathbf i+t\\mathbf j~. Then ~\\mathbf a\\times\\mathbf b=(t-6)\\mathbf k~. At ~t=6~ the second vector is three times the first. The area is zero and the normal from the product cannot be made into a unit vector."]);
ask("Locate the flat position","Two sides are ~2\\mathbf i~ and ~\\mathbf i+t\\mathbf j~. Which value of t makes their parallelogram have zero area?",
  flat,start(1,5,0),0,"Set the entire product equal to the zero vector.",
  "The product is ~2t\\mathbf k~. The area is ~2|t|~.",
  "Zero area requires ~t=0~, when both sides point along positive x.");
ask("Allow either side of the base","For sides ~2\\mathbf i~ and ~\\mathbf i+t\\mathbf j~, the parallelogram area is 6. Give both possible values of t.",
  flat,start(6,3,0),[-3,3],"An area cannot distinguish above the base from below it.",
  "The length of ~2t\\mathbf k~ is ~2|t|=6~.",
  "It follows that ~|t|=3~, so the two possibilities are −3 and 3.");
ask("Tilt out of the plane","Now the sides are ~2\\mathbf i~ and ~\\mathbf i+2\\mathbf j+2\\mathbf k~. Find the square of the parallelogram area.",
  flat,start(4,5,1),32,"Add the squares of the product components.",
  "The product is ~-4\\mathbf j+4\\mathbf k~.",
  "Its squared magnitude is ~(-4)^2+4^2=32~.");
ask("Reason about collinearity","For three distinct points A, B and C, ~\\overrightarrow{AB}\\times\\overrightarrow{AC}=\\mathbf0~. What follows?",
  flat,start(9,3,1),"A, B and C lie on one line","The sides share a point and both have positive length.",
  "Zero area implies that the two non-zero displacements are parallel.",
  "As both start at A, the line through A and B also contains C.",
  ["AB and AC have equal length","The angle at A is 90°","There is exactly one plane through the points","A, B and C lie on one line"]);
ask("Distinguish two zero tests","Non-zero vectors u and v have zero scalar product. Their lengths are 7 and 3. Find the magnitude of their vector product.",
  flat,start(5,6,0),21,"The scalar product tells you the angle.",
  "Zero scalar product for non-zero inputs gives ~\\theta=90^\\circ~.",
  "Hence ~|\\mathbf u\\times\\mathbf v|=7(3)\\sin90^\\circ=21~.");
ask("Solve a tilted area constraint","A triangle has sides ~2\\mathbf i~ and ~\\mathbf i+t\\mathbf j+t\\mathbf k~ from the same corner. Its area is ~2\\sqrt2~. Find all real values of t.",
  flat,start(8,4,1),[-2,2],"Double the given area before equating magnitudes.",
  "The product is ~-2t\\mathbf j+2t\\mathbf k~. Its squared magnitude must be ~(4\\sqrt2)^2=32~.",
  "Thus ~8t^2=32~. Both ~t=-2~ and ~t=2~ give the stated area.");
ask("Test feasibility first","A parallelogram has adjacent sides of lengths 3 and 4. Which of these areas is impossible?",
  flat,start(10,1,0),"13","Bound the sine of the included angle.",
  "Its area is ~12\\sin\\theta~, so it cannot exceed 12.",
  "Areas 6, 9 and 12 are possible with a suitable angle. An area of 13 exceeds the bound.",
  ["6","13","9","12"]);

section("Check orientation, length and area",undefined,7,[28,29,30],
  "Start by identifying what the answer represents. An oriented product needs the correct order. A unit normal needs length one. An area needs a non-negative magnitude and a factor of one half for a triangle.",
  ["Audit the requested output","If ~\\mathbf a\\times\\mathbf b=4\\mathbf i-3\\mathbf k~, the reversed product is ~-4\\mathbf i+3\\mathbf k~. Its length is 5, so the triangle area is ~5/2~ in either order."]);
ask("Exit · preserve the orientation","For ~\\mathbf a=2\\mathbf i-\\mathbf j~ and ~\\mathbf b=\\mathbf j+\\mathbf k~, enter the components of ~\\mathbf b\\times\\mathbf a~ in order.",
  order,start(9,5,1),[1,2,-2],"Write b as the first row of components.",
  "The first component is ~1(0)-1(-1)=1~. The second is ~1(2)-0(0)=2~.",
  "The third is ~0(-1)-1(2)=-2~, giving ~\\mathbf i+2\\mathbf j-2\\mathbf k~.","ordered");
ask("Exit · use a unit normal","A normal to a roof is ~3\\mathbf i-4\\mathbf j+12\\mathbf k~. Give the z-component of the unit normal pointing downwards, where positive z points upwards.",
  normal,start(2,5,0),"-12/13","Select the sign after checking the length.",
  "The normal has magnitude ~\\sqrt{9+16+144}=13~.",
  "Negate it and divide by 13 to obtain the downward z-component ~-12/13~.");
ask("Exit · reconstruct an area","A triangle has vertices ~P(2,1,-1), Q(2,5,-1), R(5,3,3)~. Find its area in square units.",
  area,start(8,5,1),10,"A component of PR along PQ contributes no height.",
  "Here ~\\overrightarrow{PQ}=4\\mathbf j~ and ~\\overrightarrow{PR}=3\\mathbf i+2\\mathbf j+4\\mathbf k~. Their product is ~16\\mathbf i-12\\mathbf k~.",
  "This has length 20. The triangle area is ~20/2=10~.");

export const fp1VectorProductDeck=assemble(advancedLessons.find(l=>l.id==="fp1VectorProduct")!,groups,cards,{model:order,seed:start(2,3,0)},{
  hook:"Which way should a camera on a flat panel point? Use the order of two edges to choose between the two sides.",
  objective:"Build an oriented vector product, check a normal and use the magnitude to measure a triangle or parallelogram in space.",
  success:"I can justify the sign, test both dot products and explain a zero area before attempting to normalise.",
  codes:"9231 Further Pure Mathematics 1 · 1.6 Vectors · Vector product and applications",
  homework:"Use P(1, 2, 0), Q(3, 2, 1) and R(1, 5, 0). Find the vector product of PQ with PR in that order. Give the unit normal with positive z-component. Calculate the exact area of triangle PQR.",
  examples,notes:[
    ["Orientation","Curl from the first vector towards the second."],
    ["Components","Use the pairs 2 and 3, then 3 and 1, then 1 and 2."],
    ["Checks","Test perpendicularity to both inputs and check the order."],
    ["Area","A triangle uses half the product magnitude."],
    ["Zero product","Check for a zero input or parallel directions before dividing."]
  ]
});
