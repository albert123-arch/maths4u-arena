import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {TriangleRulesModel} from "./public-triangle-rules-tools";

const {groups,cards,examples,section,ask}=lessonCards<TriangleRulesModel>();
const sine="trigonometry-sine-rule",cosine="trigonometry-cosine-rule-and-area",trip="trigonometry-bearings-and-two-dimensions";

section("Match an angle with its opposite side",sine,13,[1,3,4,6,10,17],"Label BC as a, CA as b and AB as c. Find one known opposite pair before writing a proportion.",
  ["A diagonal brace","A triangular bracket has A = 30°, B = 80° and BC = 9 cm. Since BC faces A, ~9/\\sin30^\\circ=b/\\sin80^\\circ~. The brace AC has length ~18\\sin80^\\circ\\approx17.7~ cm. It faces the largest angle, so it must also be the longest side."]);
ask("Across from BC","In triangle ABC, A = 40°, B = 65° and BC = 12 cm. Which angle in degrees goes under 12 in the sine rule?",
  "srPair",[40,65,12,0],40,"Which letter is missing from BC?",
  "The segment BC faces vertex A.","Its opposite angle is 40°, so write ~12/\\sin40^\\circ~.");
ask("Finish the labels","At two corners of a triangular panel, A = 62° and B = 74°. What angle in degrees is opposite edge AB?",
  "srPair",[62,74,21,0],44,"AB is the side that does not touch C.",
  "Angles at A and B total 136°.","The angle at C is 180° − 136° = 44°.");
ask("A shared height","In triangle ABC, A = 30°, AC = 10 cm and B = 30°. Drop a perpendicular from C to AB. What is its length in cm?",
  "srPair",[30,30,10,0],5,"Use AC as the hypotenuse of the right triangle at A.",
  "The height is ~10\\sin30^\\circ=5~ cm.","From the other end it is also ~a\\sin30^\\circ~. Equating these expressions gives the sine rule.");
ask("Span a stream","A and B are on a straight bank. C is on the opposite bank. A = 40°, B = 65° and BC = 12 m. Find AC in metres to 1 decimal place.",
  "srPair",[40,65,12,0],16.9,"AC faces B. Start with BC over the sine of A.",
  "~AC/\\sin65^\\circ=12/\\sin40^\\circ~.","~AC=12\\sin65^\\circ/\\sin40^\\circ=16.919\\ldots~ m, or 16.9 m. It exceeds BC as expected.");
ask("Where a circle touches","AC = 10 cm. A ray from A makes 30° with AC. A circle centred on C just touches this ray. Find its radius in cm.",
  "srSwing",[30,5,10,0],5,"The radius to a point of contact is perpendicular to the ray.",
  "The shortest distance to the ray is the height ~10\\sin30^\\circ~.","This is 5 cm. The two possible intersections have merged into one.");
function both(title:string,context:string,A:number,a:number,b:number,B:number,answer:number[],hint:string){
  ask(title,context+" In triangle ABC, A = "+A+"°, BC = "+a+" cm and AC = "+b+" cm. Give every possible value of B in degrees to 1 decimal place.",
    "srSwing",[A,a,b,0],answer,hint,
    "The sine rule gives ~\\sin B="+b+"\\sin "+A+"^\\circ/"+a+"~. The acute angle is about "+B+"°.",
    "Its supplement also fits since "+A+"° + "+answer[1]+"° < 180°. Rounding separately gives "+answer[0].toFixed(1)+"° and "+answer[1].toFixed(1)+"°.");
}
both("Two positions for a peg","A peg at B slides along a ray.",30,7,10,45.585,[45.6,134.4],"Use the opposite pair A and BC. Reflect the acute answer in 90°.");
both("Swing a longer arm","A pivot at C holds a rigid arm CB.",40,8,11,62.108,[62.1,117.9],"Draw the circle with centre C and radius 8. Which two triangles can you see?");
ask("Choose the third angle","In a triangular sail ABC, A = 105°, B = 46° and BC = 19 m. Give angle C in degrees and the longest side in metres, in that order.",
  "srPair",[105,46,19,0],[29,19],"The only obtuse angle must be the largest.",
  "C = 180° − 105° − 46° = 29°.","The longest side faces A. It is BC, measuring 19 m.","ordered");
ask("A repeated angle","A frame ABC has A = 54°, B = 72° and BC = 15 cm. Find AB in cm without evaluating a sine.",
  "srPair",[54,72,15,0],15,"Compare A and C.",
  "C = 180° − 54° − 72° = 54°.","The sides facing equal angles are equal, so AB = BC = 15 cm.");
ask("Sine of an obtuse angle","For A = 47°, B = 94° and BC = 13 cm, which acute angle has the same sine as B? Give it in degrees.",
  "srPair",[47,94,13,0],86,"Reflect 94° across 90°.",
  "The two angles add to 180°.","180° − 94° = 86°. The sine rule works for B = 94° itself.");
ask("Use the obtuse clue","A = 30°, BC = 7 cm, AC = 10 cm. B is obtuse. Give B in degrees to 1 decimal place.",
  "srSwing",[30,7,10,0],134.4,"The inverse sine key returns an acute angle here.",
  "~\\sin B=10\\sin30^\\circ/7=5/7~. The acute angle is about 45.585°.","B ≈ 180° − 45.585° = 134.415°, giving 134.4°. This leaves a positive angle at C.");
function measure(title:string,context:string,A:number,B:number,a:number,side:"b"|"c",answer:number,hint:string){
  const angle=side==="b"?B:180-A-B,name=side==="b"?"AC":"AB";
  ask(title,context+" A = "+A+"°, B = "+B+"° and BC = "+a+" m. Find "+name+" in metres to 2 decimal places.",
    "srPair",[A,B,a,0],answer.toFixed(2),hint,
    "C = "+(180-A-B)+"°. The side "+name+" faces "+angle+"°, while BC faces "+A+"°.",
    "~"+name+"="+a+"\\sin "+angle+"^\\circ/\\sin "+A+"^\\circ\\approx"+answer.toFixed(2)+"~ m.","precision");
}
measure("Market awning","A triangular cover has corners A, B and C.",62,74,21,"b",22.86,"The edge opposite 74° must be longer than 21 m.");
measure("Garden rail","Posts A, B and C enclose a triangle.",105,46,19,"c",9.54,"Start by finding the angle opposite the rail AB.");
measure("Lake markers","Three floating buoys form a triangle ABC.",28,72,22,"b",44.57,"The length opposite the small angle goes in the known pair.");
measure("Baseline at a bend","A survey team marks a triangle ABC around a bend.",112,35,41,"c",24.08,"The side opposite 112° is the longest. Check your result against 41 m.");
measure("Fence across a field","Three gates form triangle ABC.",56,81,35,"b",41.70,"Retain both decimal places even if the second digit is zero.");
measure("Joining two paths","A triangular trail has junctions A, B and C.",40,75,26,"c",36.66,"A and B are both known, but the length AB faces neither of them.");
ask("Diagnose an inverted ratio","In triangle ABC, A = 68°, B = 34° and BC = 24 m. Ravi gets AC greater than 24 m. Calculate the corrected AC in metres to 1 decimal place.",
  "srPair",[68,34,24,0],14.5,"AC faces the smaller angle. Its length must be smaller than 24 m.",
  "Keep matching pairs together: ~AC/24=\\sin34^\\circ/\\sin68^\\circ~.","~AC\\approx14.4746~ m, which rounds to 14.5 m.");

section("Decide which angles are possible",sine,15,[19,21,25,28,30,34],"Calculate the acute candidate and its supplement. Keep only angles that leave a positive third angle.",
  ["A tempting second value","For A = 70°, a = 11 and b = 9, ~\\sin B=9\\sin70^\\circ/11~. The candidates are about 50.25° and 129.75°. The second would make A + B exceed 180°. Only B ≈ 50.25° is possible."]);
ask("A fixed wide corner","A hinge fixes A at 115°. BC = 13 cm and AC = 8 cm. Find B in degrees to 1 decimal place.",
  "srSwing",[115,13,8,0],33.9,"The other two angles together must make 65°.",
  "~B=\\sin^{-1}(8\\sin115^\\circ/13)\\approx33.899^\\circ~.","The supplement exceeds 65°. The only angle at B is 33.9°.");
both("Adjust a strut","A triangular support can fold in two ways.",43,10,13,62.449,[62.4,117.6],"Compare each angle with the space remaining after 43°.");
both("A clasp on a rail","The clasp B can move along a straight rail from A.",42,8,10,56.763,[56.8,123.2],"The 8 cm side is opposite 42°. Draw both positions of the clasp.");
both("Narrow opening","A folding ruler has a fixed angle at A.",25,11,19,46.884,[46.9,133.1],"Find the sine of B before pressing the inverse sine key.");
both("Two assembly positions","A small linkage joins three points.",55,9,10,65.529,[65.5,114.5],"Check the larger candidate against the upper limit of 125°.");
both("A near tangent","A pin at C turns a 10 cm arm towards the ray AB.",65,10,11,85.516,[85.5,94.5],"Do not round the sine to 1. The two possible angles are close to 90°.");
ask("Buy the full perimeter","A triangular enclosure ABC has A = 42°, B = 83° and BC = 35 m. How many whole metres of edging must be bought to cover the perimeter if there is no waste?",
  "srPair",[42,83,35,0],130,"Find C and keep both calculated sides unrounded. Buy enough edging.",
  "C = 55°. AC = ~35\\sin83^\\circ/\\sin42^\\circ~ and AB = ~35\\sin55^\\circ/\\sin42^\\circ~.",
  "The total is about 35 + 51.9168 + 42.8471 = 129.7639 m. Round up to 130 m.");
ask("Two support cables","A triangular rig ABC has A = 32°, B = 54° and BC = 16 m. Find the difference in length between AB and AC in metres to 2 decimal places.",
  "srPair",[32,54,16,0],"5.69","The third angle is slightly obtuse. AB is the longer cable.",
  "C = 94°. Use the same denominator for both lengths.",
  "~AB-AC=16(\\sin94^\\circ-\\sin54^\\circ)/\\sin32^\\circ\\approx5.69285~ m, or 5.69 m.","precision");
ask("A reach that falls short","A = 30°, AC = 12 cm and BC = 5 cm. How many triangles can be made?",
  "srSwing",[30,5,12,0],0,"Check how close a point on the ray can get to C.",
  "The perpendicular distance is ~12\\sin30^\\circ=6~ cm.","A 5 cm radius falls short. Equivalently, sin B would have to be 1.2. There are no triangles.");
ask("Equal arms","A = 30° and BC = AC = 10 cm. Which value can B take?",
  "srSwing",[30,10,10,0],"30°","Compare the angles opposite equal sides.",
  "The sine equation gives 30° or 150°.","The latter leaves C = 0°. The intersection at A is excluded, so B = 30°.",["30°","150°","Both values","Neither value"]);
ask("Allow the wide angle","A = 28°, BC = 6 cm and AC = 10 cm. Of the two possible triangles, take the one with obtuse B. Find C in degrees to 1 decimal place.",
  "srSwing",[28,6,10,0],23.5,"Subtract the acute candidate from 180° to get B.",
  "Write ~u=\\sin^{-1}(10\\sin28^\\circ/6)\\approx51.4857^\\circ~. Then B = 180° − u.",
  "C = u − 28° ≈ 23.4857°, or 23.5°.");
ask("The other assembly","With A = 28°, BC = 6 cm and AC = 10 cm, choose acute B. Calculate AB in cm to 2 decimal places.",
  "srSwing",[28,6,10,0],"12.57","Do not round B before using it to find the third angle.",
  "~B=\\sin^{-1}(10\\sin28^\\circ/6)~. Then C = 180° − 28° − B ≈ 100.5143°.",
  "~AB=6\\sin C/\\sin28^\\circ\\approx12.56574~ cm. The longer base is 12.57 cm.","precision");
ask("Check a label","The label on a frame reads A = 54°, BC = 13 cm and AC = 11 cm. How many choices are there for B?",
  "srSwing",[54,13,11,0],1,"Compare angles opposite the 11 cm and 13 cm sides.",
  "The smaller side forces B < 54°. Its sine is ~11\\sin54^\\circ/13~.","B ≈ 43.2° fits. Its supplement is too large, giving one choice.");
ask("Between the pins","A ray from A makes 40° with AC, which is 12 cm long. Mark both points on the ray that are 9 cm from C. How far apart are these points in cm to 1 decimal place?",
  "srSwing",[40,9,12,0],9.3,"The perpendicular from C bisects the chord joining the two pins.",
  "The height is ~12\\sin40^\\circ~. Half the chord is ~\\sqrt{9^2-(12\\sin40^\\circ)^2}~.",
  "Double this unrounded length to get 9.274… cm, or 9.3 cm.");
ask("Smallest radius","A ray makes 35° with AC, where AC = 12 cm. Find the smallest possible BC for B on that ray, in cm to 2 decimal places.",
  "srSwing",[35,6.9,12,0],"6.88","Imagine shrinking the circle until it just touches the ray. The slider is only an estimate.",
  "At contact CB is perpendicular to the ray.","~BC=12\\sin35^\\circ=6.8829\\ldots~ cm, giving 6.88 cm.","precision");
ask("Place the boundary values","AC = 10 cm and A = 30°. For two distinct triangles the condition is ~m<BC<n~ in cm. Enter m, then n.",
  "srSwing",[30,7.5,10,0],[5,10],"Find the radius for tangency and the radius for which the nearer point reaches A.",
  "At radius ~10\\sin30^\\circ=5~ cm there is one contact. At radius 10 cm one intersection is A itself.",
  "Only ~5<BC<10~ gives two points strictly on the ray.","ordered");

section("Use the included angle or three sides",cosine,12,[35,36,38,41,43],"Use the cosine rule for two lengths and their included angle, or for three lengths. Identify the angle opposite the required side.",
  ["Open a gate","Two arms of length 4 and 6 meet at 60°. Resolve the shorter along and perpendicular to the longer. The separation squared is ~(6-4\\cos60^\\circ)^2+(4\\sin60^\\circ)^2=6^2+4^2-48\\cos60^\\circ=28~. The separation is ~\\sqrt{28}\\approx5.29~."]);
ask("Open to a right angle","Two rods, 15 cm and 8 cm, meet at 90°. How far apart are their free ends in cm?",
  "srHinge",[15,8,90,0],17,"Evaluate the cosine of 90° first.",
  "The product term vanishes, so the square of the gap is 225 + 64 = 289.","The gap is 17 cm. This is Pythagoras’ theorem.");
ask("Find the included angle","AC and AB are known, and you want BC using the cosine rule. Which angle is needed?",
  "srHinge",[9,14,65,0],"BAC","Find the letter shared by AC and AB.",
  "The two given sides meet at A.","A must be the middle letter in the angle name BAC.",["ABC","BCA","BAC"]);
ask("Connect two posts","Two straight wires of lengths 9 m and 14 m run from A to posts C and B, enclosing 65°. Find BC in metres to 2 decimal places.",
  "srHinge",[9,14,65,0],"13.06","There is no known opposite pair. Join the ends.",
  "~BC^2=9^2+14^2-2(9)(14)\\cos65^\\circ~.","Take the positive square root. BC = 13.05757… m, or 13.06 m.","precision");
ask("An open compass","The legs of a large compass are 7 and 11 cm and enclose 124°. Find the distance between the tips in cm to 2 decimal places.",
  "srHinge",[7,11,124,0],"16.00","The cosine is negative, so the product increases the square of the distance.",
  "~d^2=7^2+11^2-154\\cos124^\\circ~.","d = 16.0036… cm, giving 16.00 cm. It is less than 7 + 11 = 18 cm.","precision");
ask("A triangle almost flat","Three sticks have lengths 4 cm, 9 cm and 13 cm. How many non-degenerate triangles can they form?",
  "srSides",[13,4,9,0],0,"Try placing the shorter sticks end to end.",
  "4 + 9 equals 13.","The sticks can only lie in a line. The angles do not form a triangle.");
ask("Isolate the cosine","A frame has BC = 13 cm, AC = 14 cm and AB = 15 cm. Calculate cos A as a decimal.",
  "srSides",[13,14,15,0],0.6,"The square of the side opposite A is subtracted in the numerator.",
  "~\\cos A=(14^2+15^2-13^2)/(2\\times14\\times15)~.","The numerator is 252 and the denominator is 420. The ratio is 0.6.");
ask("Recover the corner","The sides of triangle ABC are a = 13, b = 14 and c = 15. Calculate A in degrees to 1 decimal place.",
  "srSides",[13,14,15,0],53.1,"Use the inverse cosine key in degree mode.",
  "~A=\\cos^{-1}((14^2+15^2-13^2)/420)=\\cos^{-1}(0.6)~.","A ≈ 53.1301°, or 53.1°. The shortest side faces the smallest angle.");
ask("A negative numerator","Classify the largest angle of a triangle with sides 8 cm, 12 cm and 17 cm.",
  "srSides",[17,8,12,0],"Obtuse","Compare 17² with the sum of the two smaller squares.",
  "8² + 12² − 17² = −81, so the cosine of the largest angle is negative.","An interior angle with negative cosine is obtuse.",["Acute","Right","Obtuse","Impossible triangle"]);
ask("Measure the wide corner","What is the largest angle in a triangle with sides 8 cm, 12 cm and 17 cm? Give the nearest whole degree.",
  "srSides",[17,8,12,0],115,"Use the side of length 17 opposite this angle.",
  "~\\cos A=-81/(2\\times8\\times12)=-81/192~.","~A=\\cos^{-1}(-81/192)\\approx114.953^\\circ~. Round to 115°.");
ask("Test a carpenter’s square","Three marked distances are 13 cm, 15 cm and 20 cm. By how many degrees does the largest angle differ from a right angle? Give 1 decimal place.",
  "srSides",[20,15,13,0],0.9,"The angle is close to 90°. Avoid rounding its cosine.",
  "~\\cos A=(13^2+15^2-20^2)/(2\\times13\\times15)=-6/390~.","A ≈ 90.8815°, so the discrepancy is 0.9°.");

section("Solve whole triangles and return voyages",trip,15,[45,49,52,54,55,56],"Carry unrounded lengths from one rule to the next. At a turn, reverse the incoming bearing before finding the inside angle.",
  ["Two equal legs","From O, travel 12 km on 070° to P and 12 km on 190° to Q. From P, O lies on 250°, so OPQ = 60°. The triangle is equilateral. From Q the direction back to P is 010°. O is 60° anticlockwise from that line, so the return bearing is 310°."]);
ask("Build the third edge","The 12 m and 16 m sides of a triangular plot enclose 60°. Find the square of the third length in m², then its length in m to 1 decimal place.",
  "srHinge",[12,16,60,0],[208,14.4],"Stop before taking the square root for your first entry.",
  "~a^2=12^2+16^2-2(12)(16)\\cos60^\\circ=400-192=208~.","The length is ~\\sqrt{208}\\approx14.4~ m.","ordered");
ask("Insulate the frame","A triangular window has sides 18 dm and 22 dm enclosing 115°. Find the total length of seal around all three edges in dm to 1 decimal place.",
  "srHinge",[18,22,115,0],73.8,"Calculate the missing side before adding all three lengths.",
  "~a=\\sqrt{18^2+22^2-2(18)(22)\\cos115^\\circ}\\approx33.80405~ dm.","The perimeter is 18 + 22 + 33.80405… ≈ 73.8 dm.");
ask("Find the two extremes","A triangle has side lengths 7 cm, 8 cm and 9 cm. Give the smallest and then the largest angle, each in degrees to 1 decimal place.",
  "srSides",[7,8,9,0],[48.2,73.4],"Use the shortest side opposite the first angle and the longest opposite the second.",
  "~\\cos A=(64+81-49)/144=2/3~. Also ~\\cos C=(49+64-81)/112=2/7~.",
  "Inverse cosine gives A ≈ 48.2° and C ≈ 73.4°. The third angle is between them.","ordered");
ask("Stadium canopy · tie","A canopy has triangular cross-section ABC with A = 52°, AC = 14 m and AB = 20 m. Find tie BC in metres to 2 decimal places.",
  "srHinge",[14,20,52,0],"15.85","Both given edges meet at A.",
  "~BC^2=14^2+20^2-560\\cos52^\\circ~.","The positive root is 15.85022… m, giving 15.85 m.","precision");
ask("Stadium canopy · lower joint","With A = 52°, AC = 14 m and AB = 20 m, find B in degrees to 1 decimal place.",
  "srHinge",[14,20,52,1],44.1,"Find BC first. Since it exceeds AC, B must be smaller than A.",
  "~a=\\sqrt{596-560\\cos52^\\circ}~. Use ~\\sin B=14\\sin52^\\circ/a~.",
  "B ≈ 44.10895°, giving 44.1°. The supplement exceeds the available 128°.");
ask("Stadium canopy · top joint","For A = 52°, AC = 14 m and AB = 20 m find C, the angle opposite the longest side, in degrees to 1 decimal place.",
  "srHinge",[14,20,52,1],83.9,"Find the smaller angle B first to avoid choosing the wrong supplement.",
  "With ~a=\\sqrt{596-560\\cos52^\\circ}~, ~B=\\sin^{-1}(14\\sin52^\\circ/a)\\approx44.10895^\\circ~.",
  "C = 180° − 52° − B ≈ 83.9°. The largest angle can still be acute.");
ask("Roof plate · apex","A plate has edges a = 17 cm, b = 10 cm and c = 9 cm. Find the apex angle A to 1 decimal place in degrees.",
  "srSides",[17,10,9,0],126.9,"Calculate the largest angle directly to decide whether it is obtuse.",
  "~\\cos A=(100+81-289)/180=-0.6~.","The inverse cosine of −0.6 is about 126.8699°, giving 126.9°.");
ask("Roof plate · base corner","For a = 17 cm, b = 10 cm and c = 9 cm, find B in degrees to 1 decimal place.",
  "srSides",[17,10,9,0],28.1,"Find A and use its sine. The two remaining angles must be acute.",
  "~\\cos A=-0.6~ so ~\\sin A=0.8~. This gives ~\\sin B=10(0.8)/17~.",
  "B ≈ 28.07249°, so B = 28.1° to 1 decimal place.");
ask("Roof plate · tilt","A triangular plate with a = 17 cm, b = 10 cm and c = 9 cm rests on BC. Find the angle between AC and the base at C in degrees to 1 decimal place.",
  "srSides",[17,10,9,0],25.1,"The required angle faces the shortest side.",
  "~\\cos C=(17^2+10^2-9^2)/(2\\times17\\times10)=308/340~.",
  "C ≈ 25.0576°, or 25.1°. Rounded angles need not add to exactly 180°.");
ask("Survey launch · turn","From O a launch sails 16 km on 040° to P and 12 km on 155° to Q. Find the interior angle OPQ in degrees.",
  "srVoyage",[40,16,155,12,0],65,"Imagine standing at P and looking back at O.",
  "The bearing of O from P is 040° + 180° = 220°.","The interior angle is 220° − 155° = 65°. The change of heading is 115°.");
ask("Survey launch · fuel","From O travel 16 km on 040°, then 12 km on 155°. How far is the direct return to O in km to 2 decimal places?",
  "srVoyage",[40,16,155,12,0],"15.42","The interior angle at the turn is 220° − 155°.",
  "~OQ^2=16^2+12^2-2(16)(12)\\cos65^\\circ~.","OQ = 15.41799… km. The direct return is 15.42 km.","precision");
ask("Steer back to the marina","A boat sails from O for 10 km on 305° to P, then 18 km on 055° to Q. Give the bearing of O from Q to the nearest degree, using three digits.",
  "srVoyage",[305,10,55,18,0],"202","From P the marina is on 125°. At Q turn anticlockwise from QP towards O.",
  "OPQ = 125° − 55° = 70°. Put ~d=\\sqrt{10^2+18^2-360\\cos70^\\circ}~. The smallest angle is ~OQP=\\sin^{-1}(10\\sin70^\\circ/d)\\approx32.8^\\circ~.",
  "From Q the bearing of P is 235°. The home bearing is about 235° − 32.8° = 202.2°, giving 202°.","bearing");
ask("Predict before opening","A pair of 9 cm and 12 cm arms can open from 90° to 120°. By how much does the gap between the tips increase, in cm to 2 decimal places?",
  "srHinge",[9,12,120,0],"3.25","At 90° the opening is the hypotenuse of a right triangle.",
  "The initial distance is 15 cm. At 120° the squared distance is ~225-216\\cos120^\\circ=333~.",
  "The increase is ~\\sqrt{333}-15=3.2482\\ldots~ cm, or 3.25 cm.","precision");

section("Independent check",sine,5,[58,59,60],"Choose a rule, test possible angles and check the size of each result.");
ask("Exit · opposite pair","A = 35°, B = 83° and BC = 22 cm. Find AC in cm to 1 decimal place.",
  "srPair",[35,83,22,0],38.1,"Match BC with A and AC with B.",
  "~AC=22\\sin83^\\circ/\\sin35^\\circ~.","AC ≈ 38.06993 cm, or 38.1 cm.");
ask("Exit · the second solution","A = 60°, AC = 9 cm, BC = 8 cm. Give all possible angles B in degrees to the nearest whole degree.",
  "srSwing",[60,8,9,0],[77,103],"Calculate an inverse sine and check its supplement too.",
  "~\\sin B=9\\sin60^\\circ/8~ gives angles of about 76.977° and 103.023°.",
  "Both leave a positive third angle. The two answers are 77° and 103°.");
ask("Exit · an angle from three sides","BC = 25 cm, AC = 11 cm and AB = 19 cm. Find A in degrees to the nearest degree.",
  "srSides",[25,11,19,0],110,"The subtracted square is the one belonging to BC.",
  "~\\cos A=(11^2+19^2-25^2)/(2\\times11\\times19)=-143/418~.",
  "A ≈ 110.005°, so A rounds to 110°. Its cosine is negative, as expected.");

export const triangleRulesDeck=assemble(course[88],groups,cards,{model:"srSwing",seed:[30,7,10,0]},{
  hook:"A rigid arm swings towards a rail. How can the same three measurements give two different triangles?",
  objective:"Select the sine or cosine rule, resolve the ambiguous case and use a triangle to plan a return voyage.",
  success:"I can match opposite pairs, reject impossible angles and check a calculated distance or bearing against my sketch.",
  codes:"E6.5.1 · non-right triangles, including the ambiguous case",
  homework:"Two paths from a gate run 18 m on 025° and 26 m on 135°. Sketch the triangle and calculate the distance between their ends. Find the bearing from the end of the shorter path to the end of the longer one.",
  examples,notes:[
    ["Opposite pairs","In ABC use a = BC, b = AC and c = AB. A perpendicular gives the same height from either side, so ~a/\\sin A=b/\\sin B=c/\\sin C~."],
    ["Two lengths and a non-included angle","Calculate ~s=b\\sin A/a~. If s exceeds 1 there is no triangle. Otherwise test ~B=\\sin^{-1}s~ and ~180^\\circ-B~. Count 90° only once and require A + B < 180°."],
    ["Included angle","For the angle between b and c use ~a^2=b^2+c^2-2bc\\cos A~. An obtuse angle makes the last term positive after subtraction."],
    ["Three sides","Check that the two shorter lengths add to more than the longest. Then use ~\\cos A=(b^2+c^2-a^2)/(2bc)~. Start with the angle facing the longest side."],
    ["Voyages","Measure bearings clockwise from north. At the turn use the reverse of the first bearing. Keep full precision until rounding your final answer."]
  ]
});
