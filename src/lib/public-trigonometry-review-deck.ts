import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const scale="geometry-scale-and-bearings",ratio="trigonometry-right-triangle-ratios",height="trigonometry-elevation-and-distance",
  graph="trigonometry-trig-graphs",sine="trigonometry-sine-rule",cosine="trigonometry-cosine-rule-and-area",
  space="trigonometry-three-dimensional-trigonometry",trip="trigonometry-bearings-and-two-dimensions";

section("Read a plan and a direction",scale,4,[1,4],"Use matching units and a north line at the starting point. Extended questions 2–3 compare parallel horizontals.",
  ["A footpath","At 1 : 5000, a 32 mm line represents 160 000 mm, or 160 m. If its outward bearing is 220°, reverse it by subtracting 180° to obtain 040°."]);
ask("Two marks on a plan","On a 1 : 2500 plan the ends of a track line up with 8 mm and 72 mm on a ruler. How long is the actual track in metres?",
  "sdRuler",[8,64,2500,0],160,"Find a difference before applying the scale.",
  "The drawing length is 72 − 8 = 64 mm.","64 × 2500 = 160 000 mm, which is 160 m.");
ask("From the lower platform","A side view at 1 : 200 shows a 60 mm horizontal run and a 30 mm rise. Find the angle of elevation in degrees to 1 decimal place.",
  "sdSight",[60,30,200,0],26.6,"Scaling both lengths by the same factor leaves their ratio unchanged.",
  "~\\tan x=30/60=0.5~.","~x=\\tan^{-1}(0.5)\\approx26.5651^\\circ~, so x is 26.6°.");
ask("Back from the lookout","The line from a path to a lookout rises 15 m over a 28 m horizontal distance. Find the angle of depression from the lookout to the path in degrees to 1 decimal place.",
  "sdSight",[56,30,500,1],28.2,"Draw a horizontal through the higher point.",
  "Parallel horizontals give the same acute angle at each end.","~\\tan^{-1}(15/28)\\approx28.1786^\\circ~, or 28.2°.");
ask("North of west","A trail heads 32° north of west. Give its three-figure bearing.",
  "brTurn",[3,32,1,0],"302","Start at west and turn towards north.",
  "West has bearing 270°. Moving northwards here is clockwise.","The bearing is 270° + 32° = 302°.","bearing");

section("From a triangle to a graph",ratio,5,[5,9],"Compare similar triangles and choose a ratio. For Extended, use a unit circle and a graph for questions 8–9.",
  ["Keep the reference angle","When a right triangle with legs 3 and 8 is enlarged by 4, the tangent at the end of the longer leg is still ~12/32=3/8~. A graph lets you look for the same ratio at other angles."]);
ask("A steeper-looking copy","A right triangle with horizontal base 20 cm and rise 9 cm is enlarged by a factor of 2.5. Give the enlarged rise in cm, then the tangent of the angle at the foot of the slope.",
  "rtSimilar",[20,9,2.5,0],[22.5,0.45],"Only lengths change under enlargement.",
  "The new rise is 9 × 2.5 = 22.5 cm. The new base is 50 cm.",
  "The tangent is 22.5/50 = 0.45, also 9/20.","ordered");
ask("Choose the inverse","The side opposite an acute angle is 20 cm and the adjacent leg is 21 cm. Find the angle in degrees to 1 decimal place.",
  "rtAngle",[0,20,21,0],43.6,"Neither length is the hypotenuse.",
  "~\\tan x=20/21~.","~x=\\tan^{-1}(20/21)\\approx43.6028^\\circ~, giving 43.6°.");
ask("Lift a ladder","A 24 m ladder makes an angle of 52° with horizontal ground. Find its vertical reach in metres to 1 decimal place.",
  "rtLength",[52,2,24,0],18.9,"The ladder is the hypotenuse and the rise is opposite the angle.",
  "~h/24=\\sin52^\\circ~.","~h=24\\sin52^\\circ\\approx18.9123~ m, giving 18.9 m.");
ask("Across the vertical axis","A unit radius turns anticlockwise through 120° from the positive horizontal axis. Give the horizontal coordinate of its endpoint.",
  "rtUnit",[120,1,0],-0.5,"The point lies to the left of the vertical axis.",
  "The reference angle is 60°.","~\\cos120^\\circ=-\\cos60^\\circ=-0.5~.");
ask("Read a negative level","Where does ~y=\\sin x~ first meet ~y=-0.5~ as x increases from 0° to 360°? Give x in degrees.",
  "tgCut",[0,-0.5,0],210,"Look just after the half-turn, in the third quadrant.",
  "The reference angle is 30°. The two crossings are at 180° + 30° and 360° − 30°.",
  "The first crossing is at 210°.");

section("Select a non-right triangle rule",cosine,4,[10,11],"For Extended, look for an opposite pair, two sides enclosing an angle or three known sides.",
  ["Read the given data","With sides 3 and 5 enclosing 120°, the opposite side has square ~3^2+5^2-30\\cos120^\\circ=49~. Its length is 7. Without the included angle you would need a different starting point."]);
ask("Keep the sign","Two sides measuring 6 cm and 10 cm enclose 120°. What is the square of the third length in cm²?",
  "srHinge",[6,10,120,0],196,"Subtracting a negative product increases the total.",
  "~a^2=36+100-120\\cos120^\\circ~.","Since the cosine is −0.5, the result is 136 + 60 = 196 cm².");
ask("Triangulate a marker","A = 38°, B = 70° and BC = 14 m in triangle ABC. Calculate AC in metres to 2 decimal places.",
  "srPair",[38,70,14,0],"21.37","Identify the angle opposite the side to be calculated.",
  "~AC/\\sin70^\\circ=14/\\sin38^\\circ~.","AC ≈ 21.36839 m, giving 21.37 m.","precision");
ask("Is the joint square?","A frame has three sides 7 cm, 9 cm and 14 cm. Find the cosine of the angle opposite the 14 cm side as a fraction in simplest form.",
  "srSides",[14,7,9,0],"-11/21","Subtract the largest square in the numerator.",
  "~\\cos A=(49+81-196)/(2\\times7\\times9)=-66/126~.","Divide both parts by 6 to get ~-11/21~. The angle must be obtuse.","simplest");
ask("Double the triangular patch","Two identical triangular patches each have sides 7 m and 18 m enclosing 150°. What is their combined area in m²?",
  "taAltitude",[18,7,150,0],63,"The factor of two cancels the half in the formula.",
  "Combined area = ~7(18)\\sin150^\\circ~.","The sine is 0.5, so the total is 63 m².");

section("Choose the reference angle",height,6,[14,18],"Check the horizontal in elevation problems. Mark the side opposite the chosen angle before writing any fraction.",
  ["One triangle, two views","If ABC is right-angled at B with AB = 8 and BC = 15, then AC = 17. The same side BC is opposite A and adjacent to C. This explains why ~\\sin A=15/17=\\cos C~."]);
ask("Sight a mast","A telescope is 20 m horizontally from a mast. The mast top is 9 m higher than the telescope. Give the elevation in degrees to 1 decimal place.",
  "rtAngle",[0,9,20,0],24.2,"The rise is given relative to the instrument.",
  "The required angle has tangent 9/20.","The inverse tangent gives about 24.2277°, or 24.2°.");
ask("Down to a pier","A camera 16 m above a horizontal pier looks down at a mark 30 m horizontally away. What is the depression angle in degrees to 1 decimal place?",
  "rtAngle",[0,16,30,0],28.1,"Measure from a horizontal through the camera.",
  "The magnitude of the fall is 16 m and the run is 30 m.","~\\tan^{-1}(16/30)\\approx28.0725^\\circ~, giving 28.1°.");
ask("Angle to the east line","A boat heads on 127°. Calculate the acute angle in degrees between its course and due east.",
  "brTurn",[1,37,1,0],37,"East is a quarter turn from north.",
  "The course is clockwise from 090°.","127° − 90° = 37°.");
ask("At the end of AB","ABC is right-angled at B with AB = 12 cm and BC = 5 cm. Find sin A as a reduced fraction.",
  "rtSides",[12,5,0,0],"5/13","The hypotenuse is AC.",
  "~AC=\\sqrt{144+25}=13~ cm.","BC is opposite A, so ~\\sin A=5/13~.","simplest");
ask("Move to C","ABC is right-angled at B with AB = 12 cm and BC = 5 cm. Find tan C as a reduced fraction.",
  "rtSides",[12,5,1,0],"12/5","Swap the roles of AB and BC when moving from A to C.",
  "AB is opposite C and BC is adjacent.","~\\tan C=AB/BC=12/5~.","simplest");
ask("The unchanged longest side","In right triangle ABC, B = 90°, AB = 12 cm and BC = 5 cm. Find cos A as a reduced fraction.",
  "rtSides",[12,5,0,1],"12/13","Do not replace the hypotenuse when the reference angle changes.",
  "AC = 13 cm by Pythagoras.","~\\cos A=AB/AC=12/13~.","simplest");
ask("Recover a slope","The hypotenuse of a right triangle is 25 cm. The side adjacent to angle x is 7 cm. Find x in degrees to 1 decimal place.",
  "rtAngle",[2,7,25,0],73.7,"Choose the ratio that includes the adjacent leg and the hypotenuse.",
  "~\\cos x=7/25~.","~x=\\cos^{-1}(7/25)\\approx73.7398^\\circ~, or 73.7°.");
ask("One right turn","A walker goes 20 m south then 21 m east. What is the straight-line distance back to the start in metres?",
  "srHinge",[20,21,90,0],29,"The two lengths are the legs of a right triangle.",
  "The squared distance is 400 + 441 = 841.","The distance is 29 m.");

section("Mixed Extended checks",sine,4,[22,24],"Use the domain of a graph and the location of the required length or angle.",
  ["Test the domain","If ~\\tan x=1~ on a complete turn, the first solution is 45° and the next is 225°. A period of 180° puts the next solution outside the interval."]);
ask("Both negative cosine angles","Solve ~2\\cos x+1=0~ for ~0^\\circ\\le x\\le360^\\circ~. Enter both angles in degrees.",
  "tgCut",[1,-0.5,0],[120,240],"Find the two places where the cosine graph meets −0.5.",
  "The reference angle is 60° and cosine is negative on the left of the unit circle.","The solutions are 180° − 60° = 120° and 180° + 60° = 240°.");
ask("Find the side between two angles","In triangle ABC, A = 55°, B = 85° and BC = 27 m. Find AB in metres to 1 decimal place.",
  "srPair",[55,85,27,0],21.2,"AB faces the remaining angle.",
  "C = 180° − 55° − 85° = 40°.","~AB=27\\sin40^\\circ/\\sin55^\\circ\\approx21.18687~ m, giving 21.2 m.");
ask("Floor shadow","A room is 6 m by 8 m and 24 m high. Find the angle between a space diagonal and the floor in degrees to 1 decimal place.",
  "stBox",[6,8,24,0,40,0],67.4,"Find the horizontal projection first.",
  "The floor diagonal is 10 m and the rise is 24 m.","~\\tan^{-1}(24/10)\\approx67.3801^\\circ~, or 67.4°.");
ask("Largest possible triangle","Two sides have lengths 13 cm and 16 cm. What is the largest area in cm² that can be enclosed by choosing the included angle?",
  "taAltitude",[13,16,57,0],104,"Maximise the height above the 13 cm base.",
  "The largest sine is 1, reached at 90°.","The maximum area is ~\\tfrac12(13)(16)=104~ cm².");

section("Roads and verges",height,5,[26,30],"Use a side view for slopes and a plan view for shortest distances. Label the right angle in each.",
  ["A cable to a road","The shortest run from a kiosk to a straight road is 5 m. Connecting to a point 12 m along the road from the nearest point takes 13 m of cable. Moving the connection to the nearest point saves 8 m."]);
ask("Cycle ramp","A cycle ramp rises 8 m in a horizontal distance of 15 m. Find the sine of its inclination as a fraction in simplest form.",
  "rtSides",[15,8,0,0],"8/17","The horizontal distance is adjacent to the angle.",
  "The ramp has length ~\\sqrt{225+64}=17~ m.","The sine is rise divided by ramp length, or 8/17.","simplest");
ask("A steep bank","A bank rises 15 m over a horizontal distance of 8 m. Find its inclination in degrees to 1 decimal place.",
  "rtAngle",[0,15,8,0],61.9,"Compare the rise with the horizontal run.",
  "The rise exceeds the run, so expect more than 45°.","~\\tan^{-1}(15/8)\\approx61.9275^\\circ~, or 61.9°.");
ask("Over the barrier","An observer is 18 m above a level road and sees a barrier 12 m away horizontally. Find the depression angle in degrees to 1 decimal place.",
  "sdSight",[40,60,300,1],56.3,"Use the upper horizontal as the starting direction.",
  "The angle equals the elevation from the barrier.","~\\tan^{-1}(18/12)\\approx56.3099^\\circ~, or 56.3°.");
ask("Drainage pipe","A tank is 12 m from a straight drain, measured at right angles. A pipe reaches the drain 9 m along it from the nearest point. How long is this pipe in metres?",
  "rtRibbon",[12,9,0],15,"The 12 m and 9 m lengths are perpendicular.",
  "The squared length is 144 + 81 = 225.","The pipe is 15 m long.");
ask("Save some pipe","A tank lies 12 m from a straight drain. An existing pipe of length 15 m reaches the drain. What percentage of this length could be saved by using the shortest route?",
  "rtRibbon",[12,9,1],20,"Divide the saving by the original length.",
  "A perpendicular connection saves 15 − 12 = 3 m.","~100\\times3/15=20~ per cent.");

section("Two sightings of a beacon",ratio,5,[31,33],"A beacon is between two ground markers. Decide when to add horizontal runs and when to add sloping lengths.",
  ["Use both sides","A 10 m vertical pole stands between markers that see its top at 45° and 30°. The markers are ~10/\\tan45^\\circ+10/\\tan30^\\circ\\approx27.3~ m apart. Both distances are measured along the ground."]);
const beacon="An 18 m beacon stands between L and R on a straight level path. Its top is seen at elevations of 35° from L and 52° from R. ";
ask("Decide which marker is nearer",beacon+"Which marker is closer to the base?",
  "rtLinked",[35,52,18,0],"R","The height is the same for both triangles.",
  "For a given height the ground run equals height divided by the tangent.",
  "The larger elevation at R means a larger tangent and a shorter run.",["L","R","Both are equally near"]);
ask("Find the left run",beacon+"How many metres separate L from the base? Give 2 decimal places.",
  "rtLinked",[35,52,18,1],"25.71","Use the tangent at L.",
  "~\\tan35^\\circ=18/x~.","~x=18/\\tan35^\\circ\\approx25.70666~ m, giving 25.71 m.","precision");
ask("Mark the full path",beacon+"Find LR in metres to 2 decimal places.",
  "rtLinked",[35,52,18,0],"39.77","The beacon is between the markers.",
  "Add the runs ~18/\\tan35^\\circ+18/\\tan52^\\circ~.",
  "The distance is 39.7698… m, giving 39.77 m.","precision");
ask("Right support cable",beacon+"Find the straight distance from R to the top in metres to 1 decimal place.",
  "rtLinked",[35,52,18,1],22.8,"The sloping distance is the hypotenuse.",
  "~\\sin52^\\circ=18/d~.","~d=18/\\sin52^\\circ\\approx22.8423~ m, or 22.8 m.");
ask("Cable over the top",beacon+"A cable goes in straight spans from L over the top to R. Give its total length in metres to 2 decimal places.",
  "rtLinked",[35,52,18,0],"54.22","Find each sloping span separately.",
  "The total is ~18/\\sin35^\\circ+18/\\sin52^\\circ~ m.",
  "Adding the unrounded lengths gives 54.22437… m, or 54.22 m.","precision");

section("A frame and a crate",space,4,[36,39],"Extended. Identify the included angle on a flat frame. On a box, identify the horizontal projection.",
  ["Check the sign","Two fixed rods make a larger gap at 110° than at 90°. In the cosine rule, subtracting the negative cosine term makes the squared gap larger than the sum of the two squares."]);
ask("Oblique frame · span","Two sides of a triangular frame are 18 cm and 12 cm and enclose 115°. Find the third side in cm to 1 decimal place.",
  "srHinge",[18,12,115,0],25.5,"The third side is opposite 115°.",
  "~a^2=18^2+12^2-432\\cos115^\\circ~.","Taking the square root gives 25.5063… cm, or 25.5 cm.");
ask("Oblique frame · face","A triangular frame has 18 cm and 12 cm edges meeting at 115°. What area does the face cover in cm² to 1 decimal place?",
  "taAltitude",[18,12,115,0],97.9,"Use the angle between the known lengths.",
  "The area is ~108\\sin115^\\circ~ cm².","The result is 97.88124… cm², or 97.9 cm².");
ask("Pack a rod","A rigid rod runs from one bottom corner to the opposite top corner in a crate of internal dimensions 12 cm by 16 cm by 9 cm high. Find its length in cm to 2 decimal places.",
  "stBox",[12,16,9,0,24,0],"21.93","First draw the rectangle on the bottom.",
  "The floor diagonal is 20 cm. The space diagonal is ~\\sqrt{400+81}~ cm.",
  "The length is about 21.93171 cm, giving 21.93 cm.","precision");
ask("Incline the rod","A crate has a 12 cm by 16 cm floor and is 9 cm high. What is the inclination of its space diagonal to the floor in degrees to 1 decimal place?",
  "stBox",[12,16,9,0,336,0],24.2,"The diagonal makes its angle with the 20 cm projection.",
  "~\\tan x=9/20~.","~x=\\tan^{-1}(9/20)\\approx24.2277^\\circ~, giving 24.2°.");

section("Graph crossings",graph,4,[40,42],"Extended. Check every crossing, including endpoints and tangency, on one full turn from 0° to 360°.",
  ["Read across","For ~\\cos x=0.5~ on one full turn the intersections are 60° and 300°. The second occurs at 360° − 60° because the horizontal coordinate of the unit radius is unchanged by reflection in the horizontal axis."]);
ask("First cosine crossing","Find the smaller solution of ~\\cos x=0.35~ on ~0^\\circ\\le x\\le360^\\circ~ in degrees to 1 decimal place.",
  "tgCut",[1,0.35,0],69.5,"Start at 0° and look for the downward crossing.",
  "~x=\\cos^{-1}(0.35)\\approx69.51268^\\circ~.","The smaller solution is 69.5°.");
ask("Return to the level","Find the larger solution of ~\\cos x=0.35~ on ~0^\\circ\\le x\\le360^\\circ~ in degrees to 1 decimal place.",
  "tgCut",[1,0.35,0],290.5,"Reflect the first crossing in x = 180°.",
  "The larger solution is ~360^\\circ-\\cos^{-1}(0.35)~.",
  "This is about 290.4873°, or 290.5°.");
ask("Contact without crossing","How many solutions does ~\\sin x=-1~ have from 0° to 360° inclusive?",
  "tgCut",[0,-1,0],"One","Check the lowest point of the curve.",
  "The level −1 touches the graph at one minimum.",
  "There is one solution, x = 270°.",["None","One","Two","Three"]);
ask("Count both ends","How many solutions does ~\\tan x=0~ have for ~0^\\circ\\le x\\le360^\\circ~?",
  "tgCut",[2,0,0],3,"The vertical asymptotes are not roots.",
  "The graph meets the axis at multiples of 180°.",
  "Both endpoints count. There are three solutions, 0°, 180° and 360°.");

section("Two boats from a harbour",trip,5,[44,48],"Extended. Draw both bearings from the same origin. Distinguish the interior angle from a direction measured from north.",
  ["Crossing north","From a lighthouse, one buoy lies on 350° and another on 025°. The smaller angle from the first ray to the second is ~10^\\circ+25^\\circ=35^\\circ~."]);
const harbour="From harbour O, boat A is 8 km away on 330° and boat B is 6 km away on 050°. ";
ask("Harbour · inside angle",harbour+"Calculate the smaller angle AOB in degrees.",
  "brJoin",[330,8,50,6,0],80,"The smaller angle passes through north.",
  "The first ray is 30° west of north. The second is 50° east of north.","The angle is 30° + 50° = 80°.");
ask("Harbour · separation",harbour+"Find the direct distance AB in km to 2 decimal places.",
  "brJoin",[330,8,50,6,0],"9.13","Use the included angle of 80° at O.",
  "~AB^2=8^2+6^2-96\\cos80^\\circ~.",
  "The square root gives 9.12851… km, or 9.13 km.","precision");
ask("Harbour · patrol area",harbour+"Find the area of triangle OAB in km² to 2 decimal places.",
  "brJoin",[330,8,50,6,1],"23.64","Keep both known sides and the 80° angle between them.",
  "~K=\\tfrac12(8)(6)\\sin80^\\circ~.",
  "The area is 23.63538… km², or 23.64 km².","precision");
ask("Harbour · angle on board",harbour+"Find angle OAB in degrees to 1 decimal place.",
  "brJoin",[330,8,50,6,1],40.3,"OAB faces the shortest side, so it is acute.",
  "Write ~d=\\sqrt{100-96\\cos80^\\circ}~. Then ~\\sin(\\angle OAB)=6\\sin80^\\circ/d~.",
  "Inverse sine gives about 40.338°, or 40.3°.");
ask("Harbour · steer to B",harbour+"Find the bearing of B from A to the nearest degree, using three digits.",
  "brJoin",[330,8,50,6,0],"110","From A, O lies on 150°. Turn anticlockwise from AO to AB.",
  "Write ~d=\\sqrt{100-96\\cos80^\\circ}~ km for AB. The interior angle at A is ~\\sin^{-1}(6\\sin80^\\circ/d)\\approx40.338^\\circ~.",
  "The bearing is about 150° − 40.338° = 109.662°, giving 110°.","bearing");

section("Timed challenge · construction checks",space,5,[51,54],"Start with two right triangles. Extended questions 51–54 test the number of solutions and a pyramid section.",
  ["Check the construction","When A = 30° and AC = 18 cm, the perpendicular distance from C to ray AB is 9 cm. A circle centred at C of radius 8 cm misses the ray. A radius of 9 cm gives just one contact."]);
ask("Guy line · horizontal reach","A guy line rises at 32° from level ground to a fixing 18 m above the ground. How far is the anchor from the foot of the vertical support in metres to 1 decimal place?",
  "rtLength",[32,1,18,0],28.8,"The 18 m height is opposite the angle at the anchor.",
  "~\\tan32^\\circ=18/x~.","~x=18/\\tan32^\\circ\\approx28.806~ m, or 28.8 m.");
ask("Guy line · cut length","A wire makes 35° with the ground and reaches a vertical height of 18 m. Calculate the straight length in metres to 2 decimal places.",
  "rtLength",[35,1,18,0],"31.38","The wire is the hypotenuse.",
  "~\\sin35^\\circ=18/L~.",
  "~L=18/\\sin35^\\circ\\approx31.38204~ m, or 31.38 m.","precision");
ask("Ambiguous frame","A triangular bracket has A = 30°, AC = 12 cm and BC = 8 cm. Give both possible angles at B in degrees to 1 decimal place, smaller first.",
  "srSwing",[30,8,12,0],[48.6,131.4],"A circle of radius 8 cm intersects the open ray twice.",
  "~\\sin B=12\\sin30^\\circ/8=0.75~. The acute candidate is about 48.5904°.",
  "Its supplement is about 131.4096°. Both leave room for C, giving 48.6° then 131.4°.","ordered");
ask("Three measured sides","The three lengths of a steel bracket are 11 cm, 15 cm and 20 cm. Find its largest angle in degrees to 1 decimal place.",
  "srSides",[11,15,20,0],99.4,"Place the angle opposite the longest side.",
  "~\\cos C=(11^2+15^2-20^2)/(2\\times11\\times15)=-54/330~.",
  "Inverse cosine gives approximately 99.4180°, or 99.4°.");
ask("Square roof · rafter","A square roof has side 20 m. Its apex is 12 m directly above the centre. Find the distance from the apex to a corner in metres to 2 decimal places.",
  "tpSlice",[20,12,1,30,0],"18.55","Combine two 10 m horizontal offsets with a 12 m height.",
  "The squared length is 100 + 100 + 144 = 344.",
  "The rafter length is ~\\sqrt{344}\\approx18.54724~ m, or 18.55 m.","precision");
ask("Square roof · angle","A right square pyramid has base edge 20 m and height 12 m. Find the angle of a sloping edge to the base in degrees to 1 decimal place.",
  "tpSlice",[20,12,1,60,1],40.3,"A sloping edge ends at a corner. Its projection runs to the centre.",
  "The projection measures ~10\\sqrt2~ m.",
  "~\\tan^{-1}(12/(10\\sqrt2))\\approx40.3155^\\circ~, giving 40.3°.");

section("Timed challenge · map and field",scale,4,[55,57],"Calibrate the grid and draw north at the correct station. Finish with an Extended area calculation.",
  ["A grid route","On a map where each interval represents 0.5 km, a journey 6 intervals east and 8 north has direct length ~0.5\\sqrt{6^2+8^2}=5~ km. Its bearing is ~\\tan^{-1}(6/8)\\approx37^\\circ~, written 037°."]);
const plan="On a north-up plan, C is eight grid intervals east and four north of A. Each interval represents 0.5 km. ";
ask("Town plan · length",plan+"Find AC in km to 2 decimal places.",
  "brMap",[1,3,1,0],"4.47","Turn the east and north offsets into kilometres first.",
  "The offsets are 4 km east and 2 km north.","~AC=\\sqrt{4^2+2^2}=\\sqrt{20}\\approx4.47~ km.","precision");
ask("Town plan · reference line",plan+"To measure the bearing of C from A, where should the centre of a protractor be placed?",
  "brMap",[1,3,0,0],"At A","The word ‘from’ identifies the starting point.",
  "The direction is measured at A from its own north line.",
  "Place the protractor at A and measure clockwise towards AC.",["At A","At C","At the midpoint of AC"]);
ask("Town plan · direction",plan+"Give the bearing of C from A to the nearest degree, using three digits.",
  "brMap",[1,3,1,0],"063","Measure from north, using east as the opposite side.",
  "~\\tan x=8/4=2~.","The angle is about 63.435°. Write 063°.","bearing");
ask("A triangular allotment","Two borders measuring 24 m and 15 m include a 30° angle. Find the area of the triangular allotment in m².",
  "taAltitude",[24,15,30,0],90,"Use the 24 m border as the base.",
  "The perpendicular height is ~15\\sin30^\\circ=7.5~ m.",
  "The area is ~\\tfrac12(24)(7.5)=90~ m².");

section("Independent check",ratio,5,[59,60,61],"Finish with a conversion, a slope and an Extended graph question.");
ask("Exit · path scale","A nature trail measures 52 mm on a plan at 1 : 12 500. How many metres does this represent?",
  "sdRuler",[3,52,12500,0],650,"The scale converts millimetres on the plan into actual millimetres.",
  "Multiply 52 by 12 500 to get 650 000 mm.",
  "Divide by 1000 to get 650 m.");
ask("Exit · lift arm","A 16 m arm pivots to 30° above horizontal. Find the vertical separation of its ends in metres.",
  "rtLength",[30,2,16,0],8,"Use the component opposite 30°.",
  "The rise is ~16\\sin30^\\circ~ m.",
  "Half of 16 is 8 m.");
ask("Exit · both crossings","Find the two angles in degrees for which ~\\sin x=0.6~ between 0° and 360°. Give each to 1 decimal place.",
  "tgCut",[0,0.6,0],[36.9,143.1],"Positive sine places the solutions in the upper half of the circle.",
  "The first is ~\\sin^{-1}(0.6)\\approx36.8699^\\circ~.",
  "The second is its supplement. Round to 36.9° and 143.1°.");

export const trigReviewDeck=assemble(course[91],groups,cards,{model:"brMap",seed:[1,3,0,0]},{
  hook:"You have a north arrow, a measuring tape and one sighting. What else would you need to locate a boat or measure a roof?",
  objective:"Review scale, bearings and right triangles, then use graphs, non-right triangles and sections through solids in Extended problems.",
  success:"I can justify my choice of triangle, name the reference line and use a second calculation or a model to check the result.",
  codes:"C4.3 / E4.3 · C6.1 / E6.1 · C6.2 / E6.2 · E6.4 · E6.5 · E6.6",
  homework:"Make a 1 : 1000 plan of a 60 m by 80 m rectangle with the longer sides pointing north. Calculate the diagonal length and its bearing from the south-west corner. For Extended, place a 24 m mast at the opposite corner and calculate the elevation of its top from your starting point.",
  examples,notes:[
    ["Core and Extended","For Core practice use questions 1, 4–7, 16–21, 26–27, 29–35, 49–50, 55–57 and 59–60. The other questions extend these skills."],
    ["Scale and bearings","Use the same unit on both sides of a scale. Measure directions clockwise from north. For a reverse bearing add or subtract 180°."],
    ["Right triangles","Mark the reference angle and the right angle. Sine compares opposite with hypotenuse, cosine compares adjacent with hypotenuse, and tangent compares opposite with adjacent."],
    ["Graphs","Read every intersection in the required interval. Check both endpoints. A vertical asymptote on a tangent graph does not give a solution."],
    ["Choosing a rule","Use the sine rule with an opposite pair. Check the supplementary angle. Use the cosine rule with three sides or an included angle. Two sides a and b meeting at C give area ~\\tfrac12ab\\sin C~."],
    ["True lengths","In a 3D problem, draw a right triangle using the line, its projection on the plane and the perpendicular. Keep intermediate values unrounded."]
  ]
});
