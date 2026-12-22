import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const space="trigonometry-three-dimensional-trigonometry",right="trigonometry-pythagoras",rise="trigonometry-elevation-and-distance";

section("Project a diagonal onto the floor",right,10,[1,2,3],"Name a lower corner A and the opposite upper corner P. Drop P vertically to F. Calculate the diagonal AF before using triangle AFP.",
  ["A cord across a booth","A booth has a 4 m by 3 m floor and height 5 m. The floor diagonal is ~\\sqrt{4^2+3^2}=5~ m. The cord from one lower corner to the opposite top corner has length ~\\sqrt{5^2+5^2}=5\\sqrt2~ m. Its elevation is 45° because the run and rise are equal."]);
ask("Trace the shadow","A storage bay is 3 m wide, 4 m deep and 12 m high. A taut wire joins opposite corners, one on the floor and one at ceiling level. Find the length of its vertical projection on the floor in metres.",
  "stBox",[3,4,12,0,32,0],5,"Project the top corner straight down. Which two dimensions belong to the floor?",
  "~AF^2=3^2+4^2=25~.","The shadow is the floor diagonal AF, of length 5 m. The height has no effect on this length.");
ask("Measure the wire","A rectangular bay is 3 m by 4 m by 12 m high. What is the distance in metres from one floor corner to the opposite ceiling corner?",
  "stBox",[3,4,12,0,43,1],13,"The floor diagonal and the vertical height meet at a right angle.",
  "~AF=\\sqrt{3^2+4^2}=5~ m. Then ~AP^2=5^2+12^2=169~.",
  "The positive square root gives AP = 13 m. It must exceed the height.");
ask("Tilt to the floor","A cord joins opposite lower and upper corners of a cuboid with a 3 m by 4 m floor and height 12 m. Find its angle with the floor in degrees to 1 decimal place.",
  "stBox",[3,4,12,0,50,0],67.4,"Use the angle at A in the true-shape section. The horizontal run is 5 m.",
  "~\\tan(\\angle PAF)=12/5~. Equivalently, ~\\sin(\\angle PAF)=12/13~.",
  "The angle is about 67.3801°, which rounds to 67.4°. The angle with the vertical would be its complement.");

section("Choose the plane",space,13,[4,5,6,8,10],"Follow the same diagonal through different sections. The perpendicular to a vertical wall is horizontal.",
  ["Turn the section","A cuboid measures 8 m across, 6 m deep and 7.5 m high. Its space diagonal is ~\\sqrt{64+36+56.25}=12.5~ m. For the 8 by 7.5 wall the perpendicular is the 6 m depth. The inclination to this wall is ~\\sin^{-1}(6/12.5)\\approx28.7^\\circ~."]);
ask("Lighting cable · reach","A studio is 9 m wide, 12 m deep and 8 m high. A cable from a floor corner reaches the opposite ceiling corner. Give its floor projection and its actual length in metres, in that order.",
  "stBox",[9,12,8,0,29,0],[15,17],"Use Pythagoras twice, starting with the studio floor.",
  "The run is ~\\sqrt{9^2+12^2}=15~ m.","The actual length is ~\\sqrt{15^2+8^2}=17~ m.","ordered");
ask("Lighting cable · elevation","The diagonal cable in a 9 m wide, 12 m deep and 8 m high studio runs from floor to opposite ceiling corner. Find its angle with the floor in degrees to 1 decimal place.",
  "stBox",[9,12,8,0,310,0],28.1,"Project onto the 9 m by 12 m floor. The perpendicular is 8 m.",
  "The projection is 15 m. The tangent of the required angle is 8/15.",
  "~\\tan^{-1}(8/15)\\approx28.0725^\\circ~, giving 28.1°.");
ask("Lighting cable · wall","A studio measures 9 m across, 12 m deep and 8 m high. A cable joins diagonally opposite lower and upper corners. What angle does the cable make with the 9 m by 8 m wall through its lower end? Give degrees to 1 decimal place.",
  "stBox",[9,12,8,1,35,0],44.9,"The wall contains the width and height. The perpendicular is the depth.",
  "The cable length is ~\\sqrt{9^2+12^2+8^2}=17~ m. The perpendicular is 12 m.",
  "The angle is ~\\sin^{-1}(12/17)\\approx44.9009^\\circ~, giving 44.9°.");
ask("A cube · diagonal","A cube has edges of 6 cm. Give the length of a face diagonal and then the length of a space diagonal in cm, each to 2 decimal places.",
  "stBox",[6,6,6,0,14,0],[8.49,10.39],"A face spans two equal perpendicular edges. The full diagonal spans three.",
  "The lengths are ~6\\sqrt2~ cm and ~6\\sqrt3~ cm.",
  "Round separately to 8.49 cm and 10.39 cm.","ordered");
ask("A cube · equal inclinations","A space diagonal meets three faces at a corner of a cube. Find the angle it makes with any one of these faces in degrees to 1 decimal place.",
  "stBox",[6,6,6,2,33,0],35.3,"Imagine edge length s. The perpendicular is s and the space diagonal is s times the square root of 3.",
  "~\\sin\\theta=s/(s\\sqrt3)=1/\\sqrt3~.",
  "The angle is about 35.2644°, or 35.3°. Switching faces or enlarging the cube leaves it unchanged.");
ask("A cube · angle with an edge","A space diagonal and a vertical edge start at the same bottom corner of a cube. Find the angle between them in degrees to 1 decimal place.",
  "stBox",[6,6,6,0,48,1],54.7,"Use the complement of the angle with the floor, keeping it unrounded.",
  "An edge of length 6 and a diagonal of length ~6\\sqrt3~ give ~\\cos\\theta=1/\\sqrt3~.",
  "The angle is ~\\cos^{-1}(1/\\sqrt3)=54.7356\\ldots^\\circ~, or 54.7°.");
ask("Detect the missing dimension","A crate has a 5 cm by 12 cm base. Its space diagonal measures ~5\\sqrt{10}~ cm. Find the height in cm.",
  "stBox",[5,12,7,0,23,0],9,"Remove the squared floor diagonal from the squared space diagonal. Adjust the height to check.",
  "The base diagonal is 13 cm. Hence ~h^2=(5\\sqrt{10})^2-13^2=250-169~.",
  "The positive square root gives h = 9 cm.");

section("Anchor a flagpole",rise,12,[11,12,13,15],"Separate ground offsets from vertical height. Start with a plan view and then look along the vertical section.",
  ["A taut support","An anchor is 6 m east and 8 m north of a pole. The horizontal distance is 10 m. For a pole 24 m high, the wire from the anchor to the top measures ~\\sqrt{10^2+24^2}=26~ m. Its angle with the ground is ~\\tan^{-1}(24/10)\\approx67.4^\\circ~."]);
ask("School mast · plan view","A vertical flagpole stands at F. Anchor A is 12 m east and 9 m north of F on level ground. How far is A from F in metres?",
  "stPole",[12,9,20,28,0],15,"The two offsets are perpendicular in the horizontal plane.",
  "~AF^2=12^2+9^2=225~.","The direct ground distance is 15 m. Adding 12 and 9 would give the length of a route with a turn.");
ask("School mast · cable order","A wire joins the top of a 20 m vertical pole to an anchor 12 m east and 9 m north of its foot. Find the taut length and the length to order with 8% extra for fixings, both in metres, in that order.",
  "stPole",[12,9,20,40,0],[25,27],"Calculate the geometric length before adding the allowance.",
  "The 15 m ground run and 20 m height give ~AP=\\sqrt{225+400}=25~ m.",
  "The order is ~25\\times1.08=27~ m. Only 25 m forms the straight span.","ordered");
ask("School mast · safety angle","A 20 m vertical pole has a wire from its top to a ground anchor 12 m east and 9 m north of the foot. Find the angle between the wire and the ground in degrees to 1 decimal place.",
  "stPole",[12,9,20,18,0],53.1,"The required angle is at the anchor in the section.",
  "The run is ~\\sqrt{12^2+9^2}=15~ m. Hence ~\\tan A=20/15~.",
  "The wire is inclined at 53.1301…°, giving 53.1°.");
ask("School mast · top fitting","A pole has height 20 m. Its anchor lies 12 m east and 9 m north of the base. The fitting at the top spans the angle between pole and wire. Calculate this angle in degrees to 1 decimal place.",
  "stPole",[12,9,20,355,1],36.9,"Place the angle at the top. Swap the opposite and adjacent lengths.",
  "The ground run is 15 m. At P the tangent is 15/20.",
  "The angle is ~\\tan^{-1}(15/20)\\approx36.8699^\\circ~, giving 36.9°.");
ask("School mast · a lower attachment","An anchor is 12 m east and 9 m north of a vertical mast. A second wire must make an angle of 30° with level ground. At what height in metres should it attach to the mast? Give 2 decimal places.",
  "stPole",[12,9,10,52,1],"8.66","The horizontal distance remains 15 m. Treat the pole in the lab as ending at the attachment.",
  "~h=15\\tan30^\\circ=5\\sqrt3~ m.",
  "The fitting must be 8.66025… m above the base, or 8.66 m.","precision");

section("Select a triangle inside a solid",space,11,[16,17,18,19],"Distinguish a section through a corner from one through a midpoint. Draw the right angle in its true shape.",
  ["Follow the roof edge","The apex P of a square roof is 8 m above its centre O. The base side is 12 m. The horizontal distance to a corner V is ~OV=6\\sqrt2~ m. The roof edge is ~PV=\\sqrt{72+64}=\\sqrt{136}~ m. A section through a side midpoint would have a shorter run of 6 m."]);
ask("Glass pyramid · shadow","The apex P is 7 m directly above the centre O of an 8 m square. V is a corner. Find the projection length of PV on the base in metres to 2 decimal places.",
  "tpSlice",[8,7,1,27,0],"5.66","The projection OV is half a diagonal of the square.",
  "From O to V the two offsets are each 4 m. Hence ~OV=\\sqrt{4^2+4^2}~.",
  "The length is ~4\\sqrt2\\approx5.66~ m.","precision");
ask("Glass pyramid · sloping edge","A right square pyramid has base side 8 m and height 7 m. Find the length of an edge from its apex to a corner of the base, in metres.",
  "tpSlice",[8,7,1,62,1],9,"Use the exact squared length of half the diagonal.",
  "The projection has square ~4^2+4^2=32~ m². The edge has square ~32+49=81~ m².",
  "The edge is 9 m long.");
ask("Glass pyramid · line and plane","In a right square pyramid of height 7 m and base side 8 m, what angle does a sloping edge make with the base? Give degrees to 1 decimal place.",
  "tpSlice",[8,7,1,25,0],51.1,"The angle is at the base corner. Use a section through the apex and centre.",
  "The edge is ~\\sqrt{7^2+4^2+4^2}=9~ m. The sine of its inclination is 7/9.",
  "The angle is ~\\sin^{-1}(7/9)\\approx51.0576^\\circ~, giving 51.1°.");
ask("Mark the projection","P is directly above the centre O of a square. V is a corner and M is the midpoint of a base side. Which segment is the projection of PV onto the base?",
  "tpSlice",[16,8,1,36,0],"OV","Project the two endpoints separately.",
  "V is already in the base, so it stays fixed. P projects to O.",
  "Joining the projections gives OV.",["PO","OM","OV","PM"]);

section("Test the section",space,9,[20,22,24,25],"Check the named line, foot and plane before using a ratio. Test what changes when a solid is turned or enlarged.",
  ["A second cut","In a right square pyramid with base side 8 m and height 7 m, a line from the apex to a base side midpoint has horizontal run 4 m. Its inclination is ~\\tan^{-1}(7/4)\\approx60.3^\\circ~. The edge towards a corner has a longer run, so it is less steep."]);
ask("Name the inclination","P is the apex above centre O. V is a base corner. Which angle measures the inclination of PV to the horizontal base?",
  "tpSlice",[16,8,1,19,1],"PVO","Look for the intersection of the line and its projection.",
  "PV and its projection VO meet at V.",
  "The angle with V in the middle is PVO. POV is the right angle.",["VPO","POV","PVO"]);
ask("Select the run","A square pyramid has base side 16 cm and apex P above the centre O. For a section through P, O and side midpoint M, which length is OM?",
  "tpSlice",[16,8,0,48,0],"8 cm","The shortest line from the centre to a side meets it at its midpoint.",
  "The section crosses the square parallel to a pair of sides.",
  "OM is half a side, or 8 cm. The corner section would use half a diagonal.",["8 cm","16 cm","Half the diagonal"]);
ask("Compare two cuts","A right square pyramid has base side 16 cm and height 8 cm. Find the difference between the inclinations to the base of the line to a side midpoint and the edge to a corner. Give degrees to 1 decimal place.",
  "tpSlice",[16,8,0,28,0],9.7,"Switch the section. Both triangles have height 8 cm but different runs.",
  "The midpoint line makes 45°. The corner line makes ~\\tan^{-1}(8/(8\\sqrt2))\\approx35.2644^\\circ~.",
  "The difference is 9.7356…°, which rounds to 9.7°.");
ask("Move the camera","Turn a cuboid on the screen without changing its dimensions or the selected plane. Which quantity can change?",
  "stBox",[8,15,12,0,18,0],"The apparent angle on the screen","The three points in the section stay fixed within the cuboid.",
  "Rotating the view changes the projection onto the screen. It does not resize the actual section.",
  "Only the apparent screen angle can change. Use True shape before measuring.",["The diagonal length","The actual inclination","The apparent angle on the screen"]);
ask("Double the model","All three dimensions of a cuboid are doubled. What happens to the angle between a space diagonal and its base?",
  "stBox",[8,6,7.5,0,42,1],"It stays the same","Compare the ratio of height to floor diagonal.",
  "The height doubles and the floor diagonal doubles too.",
  "Their ratio stays fixed. The tangent and hence the inclination are unchanged.",["It doubles","It halves","It stays the same"]);
ask("Work backwards from a wall","A cuboid measures 12 m across, 16 m deep and 15 m high. A diagonal runs between opposite lower and upper corners. Find the length of its projection on a 12 m by 15 m wall and its angle with that wall. Give metres then degrees, each to 1 decimal place.",
  "stBox",[12,16,15,1,26,0],[19.2,39.8],"The 16 m depth is perpendicular to the selected wall.",
  "The projected length is ~\\sqrt{12^2+15^2}=\\sqrt{369}\\approx19.2094~ m. The space diagonal is 25 m.",
  "The angle is ~\\sin^{-1}(16/25)\\approx39.7918^\\circ~. Enter 19.2 and 39.8.","ordered");

section("Independent check",space,5,[26,27,28],"Check a diagonal, an inclination and a true-length section.");
ask("Exit · display case","A case has width 8 cm, depth 6 cm and height 7.5 cm. Find the length of its space diagonal in cm.",
  "stBox",[8,6,7.5,0,27,0],12.5,"Include all three squared dimensions.",
  "The floor diagonal is 10 cm.","~\\sqrt{10^2+7.5^2}=\\sqrt{156.25}=12.5~ cm.");
ask("Exit · tension wire","A 12 m vertical pole has a taut wire to a point 8 m east and 15 m north of its foot. Find the inclination to level ground in degrees to 1 decimal place.",
  "stPole",[8,15,12,20,0],35.2,"Combine the two ground offsets before using the height.",
  "The horizontal run is ~\\sqrt{8^2+15^2}=17~ m.",
  "~\\tan^{-1}(12/17)\\approx35.2176^\\circ~, giving 35.2°.");
ask("Exit · shortest face path","A right square pyramid has height 8 cm and base side 12 cm. Find the shortest distance along a triangular face from the apex to its base edge in cm.",
  "tpSlice",[12,8,0,56,0],10,"In an isosceles face the shortest path meets the base edge at its midpoint.",
  "The midpoint is 6 cm from the base centre. Use this as the horizontal run.",
  "The required distance is ~\\sqrt{8^2+6^2}=10~ cm.");

export const spatialTrigDeck=assemble(course[90],groups,cards,{model:"stPole",seed:[6,8,24,24,0]},{
  hook:"Why does a diagonal seem to change its angle as you walk around a box? Which angle would a builder use?",
  objective:"Choose a right triangle inside a solid, calculate a true length and find the angle between a line and a plane.",
  success:"I can mark the perpendicular foot, draw the section in its true shape and explain which lengths determine the inclination.",
  codes:"E6.6 · Pythagoras’ theorem and trigonometry in 3D",
  homework:"A display case measures 24 cm by 10 cm by 12 cm high. Draw the projection of a space diagonal on the base and then on a 10 cm by 12 cm wall. Calculate both angles and explain which must be larger.",
  examples,notes:[
    ["A line and a plane","A lies in the plane. Drop a perpendicular from P to the plane at F. The projection of AP is AF. The angle between the line and the plane is PAF."],
    ["True shape","Draw triangle AFP with a right angle at F. Use ~\\tan(\\angle PAF)=FP/AF~ or ~\\sin(\\angle PAF)=FP/AP~. A perspective sketch may hide the right angle."],
    ["Cuboids","With width w, depth d and height h, the floor diagonal is ~\\sqrt{w^2+d^2}~ and the space diagonal is ~\\sqrt{w^2+d^2+h^2}~."],
    ["Flagpole","On level ground combine perpendicular offsets by Pythagoras before using the pole height. The angle at the top is complementary to the inclination to the ground."],
    ["Square pyramids","With side s and apex above the centre, the horizontal run to a corner is ~s/\\sqrt2~ and the run to a side midpoint is ~s/2~."]
  ]
});
