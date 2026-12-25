import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-area-distance";

const solids="lower-0862-s8-solids";
const strip="s8MetricStrip",scale="s8MileScale",compare="s8TwoTrips",drive="s8JourneyTime";
const rule=" Use 5 miles ≈ 8 km.";
section("First measure the strip",reader,5,[1,4,6],
  "Measure one distance in different units. Ten millimetres make one centimetre. A square centimetre contains ten rows of ten square millimetres.",
  ["A label","A rectangular label measures 70 mm by 3 cm. Rewrite 70 mm as 7 cm before multiplying. Its area is ~7\\times3=21~ cm²."]);
ask("An edge in centimetres","A card edge measures 146 mm. How many centimetres is this?",strip,[146,0],14.6,
  "Count full groups of ten and the remaining millimetres.","Fourteen groups of ten leave 6 mm.","The length is ~14+0.6=14.6~ cm.");
ask("A mark beyond the fold","A paper strip is folded at 8.7 cm. How many millimetres from the start is the fold?",strip,[80,1],87,
  "One tenth of a centimetre is 1 mm.","The 8 cm part contributes 80 mm.","Add 7 mm to get 87 mm.");
ask("A metre rule","A team cuts 375 mm off a metre of tape. Give the remaining length in centimetres.",strip,[375,0],62.5,
  "Convert a metre to millimetres before subtracting.","There are ~1000-375=625~ mm left.","Divide by 10 to obtain 62.5 cm.");
ask("A damaged ruler","One end of a wire lines up with 2.9 cm and the other with 15.3 cm. Find the length in mm.",strip,[153,1],124,
  "Find the gap between the readings.","The gap is ~15.3-2.9=12.4~ cm.","Multiply the gap by 10 to get 124 mm.");
ask("Two triangular flags","A 12 cm by 7 cm rectangle is cut along a diagonal. Find the area of one flag in cm².","s7BaseProof",[12,7,0,0],42,
  "Compare the two pieces by turning one halfway around.","The rectangle covers 84 cm².","The triangles have equal area, 42 cm² each.");
ask("Sliding the tip","A triangle has base 9 cm and perpendicular height 8 cm. Its tip slides 4 cm parallel to the base. Find its new area in cm².","s7BaseProof",[9,8,11,0],36,
  "Which two measurements determine the area?","The base and perpendicular height both stay fixed.","The area remains ~9\\times8\\div2=36~ cm².");
section("Check a solid",solids,4,[7,8],
  "Turn the block and identify a layer. Space inside is measured in cubic units. Covering the outside needs square units.",
  ["Twelve cubes","A block with a 3 by 2 base and two layers has ~6\\times2=12~ unit cubes. Its six faces cover ~2(6+6+4)=32~ squares."]);
ask("Inside the tray","A stack measures 5 cm by 3 cm by 4 cm. How many one-centimetre cubes fill it without gaps?","s7BuildVolume",[5,3,4,30,0],60,
  "Separate the top layer in the model.","One layer holds ~5\\times3=15~ cubes.","The four layers hold ~15\\times4=60~ cubes.");
ask("Outside the stack","A closed box measures 5 cm by 3 cm by 4 cm. What area of paper in cm² covers all six faces with no overlaps?","s7FacePairs",[5,3,4,0,0,25],94,
  "Match opposite faces on the net.","The three sizes are 15, 20 and 12 cm².","There are two of each, so double 47 to obtain 94 cm².");
section("Meet two road units",reader,4,[9,10],
  "Treat 5 miles as about 8 kilometres. This gives a convenient estimate. One mile is longer than one kilometre, so the same journey needs more kilometres than miles.",
  ["Follow the ticks","At the same point on a double scale, 5 miles matches 8 km and 10 miles matches 16 km. Halfway between those marks, 7.5 miles matches 12 km."]);
ask("Same road, new sign","A road measured in miles is relabelled in kilometres. What happens to the number for a non-zero length?",scale,[10,0,0],"It increases",
  "Picture five long units and eight shorter ones.","A kilometre covers less ground than a mile.","More of the shorter units are needed.",["It decreases","It increases","It stays the same"]);

ask("One mile","How many kilometres correspond to one mile on our approximate scale?"+rule,scale,[5,0,0],1.6,
  "Find one fifth of the kilometre reading.","Five equal parts cover about 8 km.","Each part is ~8\\div5=1.6~ km.");
section("Read road signs",reader,7,[11,14,17,20],
  "On a sign check the unit as carefully as the numeral. To compare routes convert them to a common unit before adding or subtracting.",
  ["Two villages","A sign shows Aster 15 miles and Birch 23 km. Use ~15\\times1.6=24~ km. Aster is about 1 km farther along the same road."]);
ask("Different languages","The same viewpoint is labelled 20 miles on one board. Which distance should appear on its kilometre board?"+rule,scale,[20,0,0],"32 km",
  "Look for four groups of 5 miles.","Four groups correspond to ~4\\times8~ km.","Choose 32 km.",["12.5 km","23 km","32 km","40 km"]);
function out(title:string,subject:string,m:number,k:number){
  ask(title,subject+" is "+m+" miles long. Estimate its length in kilometres."+rule,scale,[m,0,0],k,
    "Use 8 km for each group of 5 miles.","There are ~"+m+"\\div5="+m/5+"~ groups.",
    "Multiply by 8 to obtain about "+k+" km.");
}
function back(title:string,subject:string,k:number,m:number){
  ask(title,subject+" covers "+k+" km. Estimate the distance in miles."+rule,scale,[k,1,0],m,
    "Find the number of groups of 8 kilometres, including part groups.",
    "The route contains ~"+k+"\\div8="+k/8+"~ groups.","At 5 miles per group this gives about "+m+" miles.");
}
out("A path to the lighthouse","A coast path",35,56);
back("The first delivery","A morning delivery round",48,30);
ask("Beyond the junction","A farm is 12 miles beyond a junction, which is 6 km from the gate. Find the total from gate to farm in km."+rule,compare,[12,6,0],25.2,
  "Change the second leg to kilometres.","Twelve miles is about ~12\\times1.6=19.2~ km.","Add the first 6 km to obtain 25.2 km.");
ask("A missing unit","Two markers show the same distance, one as 50 miles and one as 80 with the unit lost. Which unit fits 80?"+rule,scale,[50,0,0],"Kilometres",
  "Decide which unit produces the larger number.","Fifty miles contains ten blocks of five miles.","Ten blocks correspond to 80 km.",["Metres","Kilometres","Miles"]);
ask("Nearer the park","A park has two entrances. Route A is 9 miles and B is 15 km. Which route is shorter?"+rule,compare,[9,15,0],"A",
  "Put the numbers on one scale.","A is about 14.4 km.","That is 0.6 km less than B.",["A","B","Equal"]);
ask("Which signs agree?","A board shows 25 miles. Select every estimate that matches this reading."+rule,scale,[25,0,0],"40 km|40 000 m",
  "Find the kilometre reading, then use 1000 metres in one kilometre.","Five groups of 8 km give 40 km.","The same distance is 40 000 m.",["16 km","40 km","4000 m","40 000 m"]);
ask("Vanishing numbers","At the start a clock tower is 18 miles away along a straight road. After travelling 8 km towards it, roughly how many miles remain?"+rule,compare,[18,8,0],13,
  "Turn the part already travelled into miles.","Eight kilometres is about 5 miles.","Subtract to find ~18-5=13~ miles.");
ask("Two signs at a fork","A sign points 16 miles to the river and 27 km to the lake. About how much farther is the longer journey, in km?"+rule,compare,[16,27,0],1.4,
  "Subtract the converted lengths.","The river is about 25.6 km away.","The lake is farther by ~27-25.6=1.4~ km.");
ask("Read in reverse","A tunnel sign says 6.4 km. A traveller thinks it is just over 10 miles. What should the mileage be?"+rule,scale,[6.4,1,0],4,
  "As miles are longer units, expect fewer of them.","The traveller multiplied by 1.6 instead of dividing.","Check that ~4\\times1.6=6.4~, giving about 4 miles.");
section("Change the scale in either direction",reader,8,[21,24,26,28],
  "Multiplication by 1.6 converts miles to kilometres. Its inverse is division by 1.6, which is the same as multiplying by five eighths.",
  ["A smaller unit","Start with 3 km. Divide by 8 and multiply by 5 to get ~15/8=1.875~ miles. Multiply by 1.6 to check you return to 3 km."]);
ask("A pair of machines","Which rule takes a distance in miles to kilometres?"+rule,scale,[5,0,0],"Multiply by 8/5",
  "Test each machine with 5 as input.","The output needs to be 8.","Multiplying by eight fifths works.",["Multiply by 5/8","Add 3","Multiply by 8/5"]);
out("Five groups and a half","A canal trip",27.5,44);
out("A single lap","A cycling lap",2.5,4);
ask("Reverse machine","Which rule converts kilometres into miles?"+rule,scale,[8,1,0],"Divide by 1.6",
  "See which machine takes 8 back to 5.","One mile takes up 1.6 km.","Count these units by dividing the number of kilometres by 1.6.",["Add 1.6","Divide by 1.6","Multiply by 1.6"]);
back("Kilometre marker","A walking group",22,13.75);
ask("One kilometre","What fraction of a mile does 1 kilometre represent on this scale?"+rule,scale,[1,1,0],"5/8",
  "Split the 5 miles into eight equal lengths.","Each eighth of that journey covers a kilometre.","One kilometre is about ~\\frac{5}{8}~ of a mile.");
ask("An invalid shortcut","Kai adds 3 to any number of miles because 5 miles is about 8 km. By how many kilometres is this estimate wrong for 15 miles?"+rule,scale,[15,0,0],6,
  "Compare adding a constant with keeping a constant ratio.","Kai gets 18 km. Three groups of 5 miles give 24 km.","The shortfall is ~24-18=6~ km.");
out("Below a mile","A harbour crossing",.75,1.2);
out("A country road","A ridge road",43,68.8);
out("A long ferry route","An overnight crossing",125,200);
out("Across the lake","A rowing course",6.25,10);
back("The seed delivery","A delivery van",5,3.125);
back("East of the city","An electric bus",36,22.5);
back("A long trail","A hiking party",180,112.5);
back("The last run","A runner cooling down",2.5,1.5625);

section("Compare journeys",reader,8,[36,39,42,44],
  "Choose a single unit before comparing distances. If a problem asks for a fraction, make sure its numerator and denominator measure lengths in the same unit.",
  ["A detour","A planned route is 30 miles and the detour adds 12 km. The plan was about 48 km. The extra part is ~12/48=1/4~ of the plan, or ~12/60=1/5~ of the new route."]);
ask("One direction","A chairlift rises along a cable for 3¾ miles. Find the approximate cable length in kilometres."+rule,scale,[3.75,0,0],6,
  "Change the mixed number to quarters.","Multiply ~15/4~ by ~8/5~.","Cancel to get 6 km.");
ask("The second leg","A trek of 7½ km is followed by a walk of 2½ km. Estimate the total in miles."+rule,scale,[10,1,0],6.25,
  "Combine the two parts first.","Together they cover 10 km.","Ten times five eighths is 6.25 miles.");
ask("Sharing a crossing","Three swimmers divide a 7.5-mile relay equally. Estimate each swimmer’s distance in kilometres."+rule,scale,[7.5,0,0],4,
  "Work in either order, sharing or converting first.","The whole relay covers about 12 km.","A third is about 4 km.");
ask("How far through?","At the 8 km post, what fraction of a 12.5-mile race is complete?"+rule,compare,[12.5,8,0],"2/5",
  "Express the race length in kilometres.","The whole race is about 20 km.","The completed fraction is ~8/20=2/5~.");
ask("Remaining stretch","A runner has completed 8 km of a 12.5-mile event. How many miles are left?"+rule,compare,[12.5,8,0],7.5,
  "Find the number of miles already covered.","The 8 km section is about 5 miles.","There are ~12.5-5=7.5~ miles left.");
ask("The direct path","Two routes between camps measure 4.5 miles and 7 km. Find the difference in metres."+rule,compare,[4.5,7,0],200,
  "First compare in kilometres.","The first route is about 7.2 km, longer by 0.2 km.","The gap is ~0.2\\times1000=200~ m.");
ask("Running twice","Nila runs 5.5 miles on Monday and 9 km on Tuesday. Estimate both runs together in kilometres."+rule,compare,[5.5,9,0],17.8,
  "Change Monday’s reading before adding.","Monday’s run was about 8.8 km.","The total is ~8.8+9=17.8~ km.");
ask("A fortnight target","A group wants to walk 40 miles. They have covered 52 km. Estimate how many more kilometres they need."+rule,compare,[40,52,0],12,
  "Convert the target to kilometres.","Forty miles is about 64 km.","The group needs another ~64-52=12~ km.");
ask("A fair comparison","Aisha walks 8 miles. Tim walks 16 km. What percentage of Tim’s distance does Aisha walk?"+rule,compare,[8,16,0],80,
  "The comparison is relative to Tim, so use his distance underneath.","Aisha travels about 12.8 km.","Calculate ~12.8/16\\times100=80~ per cent.");
section("Investigate the ratio",reader,8,[45,47,49,53],
  "Keep a record of both measurements in each trial. A scale factor preserves a ratio. Rounding at each step can spoil that pattern.",
  ["Return trip","A 14 km journey is about 8.75 miles. Rounding to 9 miles before doubling gives 18 miles. Doubling 8.75 first gives a more accurate estimate of 17.5 miles."]);
ask("Half the distance","A 70-mile ride is divided into two equal days. Find one day’s distance in kilometres."+rule,scale,[70,0,0],56,
  "Apply the same fraction to both scales.","Seventy miles corresponds to 112 km.","Half that distance is 56 km.");
ask("Twice the gap","A measures 6 miles and B measures 8 km. If both are doubled, how large is the new gap in km?"+rule,compare,[6,8,0],3.2,
  "Find the gap first and decide how it changes.","The original gap is ~9.6-8=1.6~ km.","Twice the gap is 3.2 km.");
ask("Any starting value","Choose every method that gives the same estimate for any number of kilometres converted to miles."+rule,scale,[32,1,0],"Multiply by 0.625|Divide by 8 then multiply by 5",
  "Compare the factors in the rules.","Five eighths is the decimal 0.625.","Both multiplication by 0.625 and dividing by 8 then multiplying by 5 use this factor.",["Subtract 3","Multiply by 0.625","Divide by 8 then multiply by 5","Multiply by 1.6"]);
ask("Six deliveries","Each of six deliveries takes a 1.25-mile round trip. Find the combined distance in km."+rule,scale,[1.25,0,0],12,
  "The distance given already includes the return.","Each delivery covers about 2 km.","Six journeys cover about 12 km.");
ask("A short circuit","One lap is 800 metres. How many complete laps make about 3 miles?"+rule,scale,[3,0,0],6,
  "Express both measurements in kilometres.","A lap is 0.8 km and the target is about 4.8 km.","Divide ~4.8\\div0.8=6~ laps.");
ask("Just inside the limit","A rescue station covers a radius of 14 miles. A boat is 22 km away. How many kilometres inside or outside the boundary is it? Give the positive difference."+rule,compare,[14,22,0],.4,
  "Convert the radius and locate the boat.","The boundary is about 22.4 km from the station.","The boat is about 0.4 km inside.");
ask("Rounding too soon","For nine separate 1 km walks, Jo records 0.6 miles each time. How many miles short of the unrounded scale estimate is Jo’s total?"+rule,scale,[9,1,0],.225,
  "Compare nine rounded answers with one conversion of nine.","Jo records 5.4 miles, while 9 km converts to 5.625 miles.","The shortfall is 0.225 miles.");
ask("Budget for a return","A vehicle can travel 72 km on one charge. What is its greatest outward journey in miles if it must return the same way on this charge?"+rule,scale,[72,1,0],22.5,
  "Allow half the range for coming back.","The outward leg can be at most 36 km.","Multiply by five eighths to obtain about 22.5 miles.");
ask("An uncertain sign","A sign says 30 miles, rounded to the nearest whole mile. Estimate the lower and upper boundaries in km, in that order."+rule,scale,[30,0,0],[47.2,48.8],
  "Find the half-mile boundaries before converting.","The original limits are 29.5 and 30.5 miles.","Multiplication by 1.6 gives 47.2 km and 48.8 km.","ordered");

section("Use a time graph and a map",reader,10,[54,55,57,58],
  "Time in hours is minutes divided by 60. At constant speed, multiply time in hours by distance per hour. On a map, convert the paper length to a real distance before changing units.",
  ["A morning boat","A boat travels at 20 miles per hour for 45 minutes. That is three quarters of an hour, so it travels 15 miles, about 24 km. At 3 km per centimetre this is 8 cm on the map."]);
ask("The airport bus","A bus travels at a steady 50 miles per hour for 30 minutes. Estimate the distance in kilometres."+rule,drive,[50,30,0],40,
  "Find how far the bus goes in half an hour.","The bus covers ~50\\times0.5=25~ miles.","This is about ~25\\times1.6=40~ km.");
ask("A slower train","A train travels at 64 km per hour for 75 minutes. Estimate the distance in miles."+rule,drive,[64,75,1],50,
  "Read the distance at one and a quarter hours.","The train travels ~64\\times1.25=80~ km.","Ten lots of 8 km correspond to 50 miles.");
ask("A scratched display","A runner sees 12.8 on a display after completing 8 miles. The display might be showing miles or kilometres. Which is consistent?"+rule,scale,[12.8,1,0],"Kilometres",
  "Work backwards from the number on the display.","Divide 12.8 by 1.6 to get 8.","This matches the known mileage, so the display is in kilometres.",["Miles","Kilometres","Either"]);
ask("A claim about gaps","Mona says the kilometre reading is always 3 more than the mileage. Find the difference between the two numerical readings for 40 miles."+rule,scale,[40,0,0],24,
  "Compare the numbers on the two scales.","Forty miles is about 64 km.","The readings differ by 24, which disproves the claim.");
ask("Place a weather station","On a map 1 cm represents 2 km. A station is 7.5 miles from a pier on a bearing of 125°. Find the map length in cm and the return bearing in degrees, in that order."+rule,"s8LakeSurvey",[125,4,2,0],[6,305],
  "Set the map length until the distance circle has the required radius. Reverse the direction.",
  "An estimated 12 km needs ~12\\div2=6~ cm.","Turn through 180° to obtain ~125°+180°=305°~. Other points on the circle have the same distance but different bearings.","ordered");
section("Exit check",reader,6,[59,60,61],"Use the units to choose the direction of conversion. Explain the size of each answer before checking.");
ask("Exit · Trail length","A nature trail is 18.75 miles long. Estimate its length in kilometres."+rule,scale,[18.75,0,0],30,
  "Expect a larger numerical answer.","There are ~18.75\\div5=3.75~ groups.","Multiply by 8 to get about 30 km.");
ask("Exit · The shortcut","A 28 km road replaces a 20-mile route. Estimate the saving in miles."+rule,compare,[20,28,0],2.5,
  "Convert the shorter route to miles.","The new road covers ~28\\times5/8=17.5~ miles.","The saving is about 2.5 miles.");
ask("Exit · Catch the ferry","A coach covers 54 miles at a steady 72 km per hour. Estimate the journey time in minutes."+rule,drive,[72,60,1],72,
  "Put distance and speed in matching units first.","The journey is about 86.4 km. At 72 km per hour it takes 1.2 hours.","Multiply by 60 to get 72 minutes.");

export const distanceUnits8Deck=assemble(lowerLessons[158],groups,cards,{model:scale,seed:[15,0,0]},{
  hook:"A runner’s watch shows 10 and the course sign shows 16. Could they both describe the same distance?",
  objective:"Use the approximate ratio of 5 miles to 8 kilometres in both directions to interpret signs, compare journeys and plot a position.",
  success:"I can estimate a sensible answer, use the reciprocal conversion and explain the effect of rounding.",
  codes:"8Gg.03 · 8Gp.01",
  homework:"Draw a map with 1 cm representing 4 km. Mark three sites 15 miles from your starting point on different bearings. Label both directions for each trip. Explain how to check another learner’s drawing.",
  examples,notes:[
    ["Approximation","Use ~5~ miles ~\\approx8~ km. The approximation sign means about the same."],
    ["Miles to kilometres","Multiply by ~8/5=1.6~."],
    ["Kilometres to miles","Multiply by ~5/8=0.625~ or divide by 1.6."],
    ["Compare","Express both lengths in the same unit and round only at the end."],
    ["Map","A fixed distance in different directions gives points on a circle."]
  ]
});
