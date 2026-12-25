import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-straight-lines",linear="lower-0862-s8-linear-functions";

section("Commentate on a race",reader,10,[1,2,4,6,7,9],"Read time along the horizontal axis. At each time compare the two heights to find the leader. A steeper segment on the same distance–time axes means a greater speed.",
  ["A lead can shrink","At minute one runner P has reached 120 m and Q has reached 80 m. At minute two the readings are 220 and 210 m. P is still ahead, but the gap falls from 40 m to 10 m. Q ran faster during this minute."]);
const race="s8RaceTrace",road="s8RoadReturn",story="s8StoryPair",fee="s8OfferLines";
const track="A and B run 600 m. At minutes 0 to 6, A’s distances in metres are 0, 150, 270, 330, 420, 600, 600. B’s are 0, 90, 210, 390, 480, 540, 600. Join successive readings by straight segments. ";
const at=(n:number)=>[n,330,0];
ask("Start the commentary",track+"Which runner has the steeper first segment?",race,at(.5),"A",
  "Compare how far they travel in the first minute.","A covers 150 m while B covers 90 m.","Both start at zero. A’s graph rises more over the same time.",["A","B","The two segments are equally steep"]);
ask("At one minute",track+"Give A’s and B’s distances in metres at minute one.",race,at(1),[150,90],
  "Start at zero, then move to the first minute mark.","The solid graph reaches 150 m.","The dashed graph reaches 90 m.","ordered");
ask("At two minutes",track+"Give the leader’s distance and the size of the lead in metres at minute two.",race,at(2),[270,60],
  "Compare heights at the same time.","A is at 270 m and B is at 210 m.","The lead is ~270-210=60~ m.","ordered");
ask("A change of lead",track+"At minutes two and three, give the signed differences A minus B in metres.",race,at(3),[60,-60],
  "Use the same subtraction order twice.","At two minutes ~270-210=60~.","At three minutes ~330-390=-60~. The lead has changed hands.","ordered");
ask("Measure the next minute",track+"Give the metres run by A and by B during the third minute, in order.",race,at(2.5),[60,180],
  "Use changes from minute two to minute three.","A covers ~330-270=60~ m.","B covers ~390-210=180~ m.","ordered");
ask("First overtake",track+"Give the time in minutes and the distance in metres at their first meeting after the start.",race,at(2.5),[2.5,300],
  "During the third minute the gap changes from 60 m one way to 60 m the other way.","The gap closes at 120 m per minute, so closing 60 m takes half a minute.","At 2.5 minutes the distance is ~270+60/2=300~ m.","ordered");
ask("Read between data points",track+"At 3.5 minutes give the two distances in A, B order in metres.",race,at(3.5),[375,435],
  "Use the halfway point of each straight segment.","A reaches ~(330+420)/2=375~ m.","B reaches ~(390+480)/2=435~ m.","ordered");
ask("Parallel during a minute",track+"Give the speeds in metres per minute of A and B between minutes three and four.",race,at(4),[90,90],
  "Compare the rise in each graph over that minute.","A covers ~420-330=90~ m.","B covers ~480-390=90~ m. Their separation stays constant.","ordered");
ask("The last lead change",track+"Give the time in minutes and distance in metres of the next overtake after minute four.",race,at(4.5),[4.5,510],
  "A starts that minute 60 m behind and gains 120 m relative to B in a full minute.","The crossing occurs halfway, at 4.5 minutes.","A has reached ~420+180/2=510~ m and B is at ~480+60/2=510~ m.","ordered");

section("Use changes to explain the result",reader,8,[10,12,13,15,16],"Compare changes over the same interval. Separate a finish time from a flat segment after the finish. Explain what the graph does and does not tell you.",
  ["From metres per minute to metres per second","A gain of 120 m in 60 seconds gives a speed of ~120/60=2~ metres per second. A height of 120 m by itself would not give a speed."]);
ask("The final sprint",track+"During the fifth minute give both speeds in metres per second, A first.",race,at(4.5),[3,1],
  "A minute contains sixty seconds.","A covers ~600-420=180~ m, so ~180/60=3~ m/s.","B covers ~540-480=60~ m, so ~60/60=1~ m/s.","ordered");
ask("First reach the finish",track+"Give the finishing times for A and B in minutes.",race,at(5),[5,6],
  "Look for the first time each distance reaches 600 m.","A reaches the finish at five minutes.","B first reaches it at six minutes.","ordered");
ask("Average racing speeds",track+"Give each runner’s average speed over their own race in metres per minute, A then B.",race,at(6),[120,100],
  "Use each runner’s own finishing time.","A averages ~600/5=120~ m per minute.","B averages ~600/6=100~ m per minute.","ordered");
ask("The flat final segment",track+"Which interpretation of the final minute is supported?",race,at(5.5),"A has already finished and B is still running",
  "The finish is at the 600 m level.","A’s graph stays at that level. B climbs from 540 m to 600 m.","A finished earlier. Their matching final readings do not indicate a tie.",["B has stopped at 540 m","They finish together","A has already finished and B is still running"]);
ask("Change one reading",track+"Adjust A’s minute-three distance to 390 m. Give A’s new speeds in the third and fourth minutes in metres per minute.",race,[3,390,0],[120,30],
  "Keep A’s readings at minutes two and four fixed.","The new third-minute gain is ~390-270=120~ m.","The fourth-minute gain is now ~420-390=30~ m.","ordered");
ask("Test the advice",track+"Try A at 420 m at minute three with all other readings unchanged. Give A’s lead at minute three and speed in metres per minute during the fourth minute.",race,[3,420,0],[30,0],
  "The new height at minute three is also A’s height at minute four.","At minute three A leads by ~420-390=30~ m.","There is no gain in the fourth minute, so the speed there is zero.","ordered");
ask("What remains unknown?",track+"Which point could you not settle from the graph alone?",race,at(3),"Why A slowed in the third minute",
  "Separate measurements from explanations of motives.","Distances give speeds over each segment and show the first finisher.","The graph offers no evidence about fatigue, strategy or another cause.",["Who finished first","When B was ahead","Why A slowed in the third minute"]);

section("Position is different from total distance",reader,9,[17,18,20,21,23],"On a straight path a decrease in distance from the gate means travel towards the gate. Add the lengths of all the moving sections to find total distance covered.",
  ["Out and part way back","A walker moves from the 100 m marker to the 350 m marker, then back to the 200 m marker. The total walked is ~250+150=400~ m although the final position is only 100 m beyond the start."]);
const path="Along a straight path the positions in metres from a gate at 0, 5, 10, 15, 20, 25, 30 minutes are A (0, 400, 400, 800, 600, 300, 0) and B (600, 500, 400, 300, 300, 300, 300). Use straight segments. ";
ask("Where did they start?",path+"Give their starting positions in metres, A first.",road,[0,0],[0,600],
  "Use the height of each graph on the vertical axis.","A begins at the gate, at zero.","B begins at the 600 m marker.","ordered");
ask("Identify the pauses",path+"Give the lengths of the stationary periods for A and B, in minutes.",road,[7.5,0],[5,15],
  "Find segments of constant height.","A stays at 400 m from minute five to minute ten. This is five minutes.","B stays at 300 m from minute fifteen until minute thirty, for fifteen minutes.","ordered");
ask("A first encounter",path+"At what time in minutes and at which marker in metres do they first meet?",road,[10,0],[10,400],
  "Look for equal positions before A reaches the farthest point.","At minute five A is at 400 m and B is at 500 m.","B moves down to 400 m while A waits. They meet at minute ten.","ordered");
ask("The turning point",path+"When does A first start walking back towards the gate?",road,[15,0],15,
  "Look for an upward segment followed by a downward segment.","A moves out to 800 m at minute fifteen.","The position then falls. A turns at minute fifteen.");
ask("A descending segment",path+"Between minutes 15 and 20, how does A move?",road,[17.5,0],"Towards the gate at 40 m per minute",
  "The position decreases. Speed is the size of the position change per minute.","A goes from 800 to 600 m, travelling 200 m in five minutes.","The speed is ~200/5=40~ m per minute towards the gate.",["Away at 40 m per minute","Towards the gate at 40 m per minute","Towards the gate at 200 m per minute"]);
ask("A second meeting",path+"Give the time in minutes and position in metres of their second meeting.",road,[25,0],[25,300],
  "B stays at the 300 m marker from minute fifteen.","A reaches that marker on the return journey.","The graphs meet at ~(25,300)~.","ordered");
ask("Total distance walked",path+"Give the total distances travelled by A and B, in metres, over the full thirty minutes.",road,[30,1],[1600,300],
  "A comes all the way back. Count the outward and return lengths.","A walks 800 m out and 800 m back, giving 1600 m.","B walks from 600 m to 300 m and stops, giving 300 m.","ordered");

section("Tanks and temperatures",reader,9,[24,26,27,28,30,31],"Read labels before explaining a crossing. Two quantities can agree without describing objects in the same place. Compare values and rates separately.",
  ["Read the units first","Two temperature graphs cross at ~(5,18)~ with time in minutes and temperature in degrees Celsius. This says both samples reach 18 degrees at minute five. They may be in separate rooms."]);
const tanks="At minutes 0 to 6 two tanks contain A (10, 30, 50, 70, 90, 90, 90) and B (100, 90, 80, 70, 60, 50, 40) litres. Join consecutive readings with straight segments. ";
ask("Initial volumes",tanks+"Give the two starting volumes in litres, A then B.",story,[0,1,0],[10,100],
  "Use time zero.","The solid graph starts at 10 L.","The dashed graph starts at 100 L.","ordered");
ask("Two rates",tanks+"Give the signed changes per minute for A and B in the first two minutes.",story,[2,1,0],[20,-10],
  "Divide the signed volume changes by two.","A changes at ~(50-10)/2=20~ L per minute.","B changes at ~(80-100)/2=-10~ L per minute.","ordered");
ask("Halfway to a crossing",tanks+"Read both amounts in litres at 1.5 minutes, A first.",story,[1.5,1,0],[40,85],
  "The requested time is halfway between two readings.","A has ~(30+50)/2=40~ L.","B has ~(90+80)/2=85~ L.","ordered");
ask("Water levels agree",tanks+"Give the crossing time in minutes and the equal volume in each tank in litres.",story,[3,1,0],[3,70],
  "Read the heights when the graphs meet.","A gains 20 while B loses 10 per minute. The 90 L gap closes in three minutes.","At that point each tank holds 70 L. The rates are different.","ordered");
ask("After the tap stops",tanks+"Give the first time A reaches its steady volume and the difference in litres between A and B two minutes later.",story,[6,1,0],[4,50],
  "Find where A becomes horizontal.","A first reaches 90 L at minute four.","At minute six B holds 40 L, so the difference is 50 L.","ordered");
const heat="A warms steadily from 10°C by 4°C per minute. B cools steadily from 30°C by 1°C per minute. ";
ask("Two thermometers",heat+"Give both temperatures in degrees Celsius at three minutes.",story,[3,2,0],[22,27],
  "Follow a vertical guide at minute three.","A reads ~10+3(4)=22~.","B reads ~30-3=27~.","ordered");
ask("Equal temperatures",heat+"Give the time in minutes and temperature in degrees Celsius at the crossing.",story,[4,2,0],[4,26],
  "The 20-degree gap closes by five per minute.","~20/5=4~ minutes.","The graphs meet at 26 degrees since ~10+4(4)=30-4=26~.","ordered");
ask("Read across the crossing",heat+"Give A minus B in degrees Celsius at 3.5 minutes and at 4.5 minutes.",story,[3.5,2,0],[-2.5,2.5],
  "The readings are equal at four minutes.","Half a minute earlier A reads 24 and B reads 26.5, giving −2.5.","Half a minute later A reads 28 and B reads 25.5, giving 2.5.","ordered");

section("Compare readings across several intervals",reader,9,[32,34,36,38,39,41],"A graph of percentage charge uses percentage points for differences in vertical readings. Check if a rate changes during the interval before calculating an average.",
  ["A changing rate","A charge level rises from 40% to 70% in two hours and then to 80% in the next hour. The rates are 15 and 10 percentage points per hour. Across all three hours the average is ~40/3~ percentage points per hour."]);
const cells="At hours 0 to 6 the charge readings in per cent are A (20, 35, 50, 65, 80, 95, 100) and B (80, 75, 70, 65, 60, 55, 50). Use straight segments. ";
ask("Starting charge",cells+"Give the initial charge of A and its shortfall relative to B in percentage points.",story,[0,3,0],[20,60],
  "Use the first pair of readings.","A starts at 20%.","B starts at 80%, leaving A behind by 60 percentage points.","ordered");
ask("Compare initial rates",cells+"Give the signed changes in percentage points per hour over the first two hours, A then B.",story,[2,3,0],[15,-5],
  "Change in two hours must be divided by two.","A changes by ~30/2=15~ points per hour.","B changes by ~-10/2=-5~ points per hour.","ordered");
ask("Charge levels agree",cells+"Give the time in hours and the charge percentage shown by both at their crossing.",story,[3,3,0],[3,65],
  "The gap closes by 20 percentage points per hour.","Closing the initial gap of 60 takes three hours.","At that time both devices show 65%.","ordered");
ask("Two hours after the tie",cells+"At hour five give the readings in per cent, A then B.",story,[5,3,0],[95,55],
  "Go two columns past the shared 65%.","A gains 30 points and reaches 95%.","B loses ten points and reaches 55%.","ordered");
ask("A change in slope",cells+"Give A’s rates of change during the fifth and sixth hours respectively in percentage points per hour.",story,[5.5,3,0],[15,5],
  "Compare adjacent readings.","From hour four to hour five, A gains ~95-80=15~ points.","In the following hour it gains only ~100-95=5~ points.","ordered");
ask("Read the last half hour",cells+"Find the two readings in per cent at 5.5 hours.",story,[5.5,3,0],[97.5,52.5],
  "Use the last segment of each graph.","A is halfway between 95 and 100 at 97.5%.","B is halfway between 55 and 50 at 52.5%.","ordered");
ask("Check an extrapolation",cells+"Extend A’s first rate to hour six. Give that predicted percentage and the actual percentage.",story,[6,3,0],[110,100],
  "The first rate is 15 percentage points an hour.","Extending gives ~20+6(15)=110~ per cent.","The actual graph ends at 100%. The slope changed after hour five.","ordered");
ask("Average over the final stretch",cells+"Give A’s and B’s average signed changes from hour four to hour six in points per hour.",story,[6,3,1],[10,-5],
  "Use the total change over two hours.","A has an average rate of ~(100-80)/2=10~.","B has an average rate of ~(50-60)/2=-5~.","ordered");
ask("The same gap twice",cells+"How many percentage points apart are the readings at hour one and hour five respectively?",story,[1,3,0],[40,40],
  "Compare the two heights at each time.","At hour one B is higher by ~75-35=40~ points.","At hour five A is higher by ~95-55=40~ points.","ordered");
ask("Time above a threshold",cells+"Over the six hours, for how many hours is each device at or above 65%, A first?",story,[3,3,0],[3,3],
  "Use the common crossing at hour three.","A reaches 65% at three hours and stays at or above that until six.","B is at or above the threshold from zero to three. Each duration is three hours.","ordered");

section("Use the crossing to make a decision",linear,9,[42,43,44,45,47,49],"A crossing of cost graphs gives a common price at the same time. Read each side of the crossing and explain why the cheaper option changes.",
  ["A smaller rate and a larger fee","A hire costs 12 plus 4 per hour. Another costs 4 plus 6 per hour. At four hours each costs 28. Past four hours the smaller rate of 4 per hour saves money."]);
const hire="Studio A costs 8 credits plus 6 per hour. B costs 20 credits plus 3 per hour. Both allow proportional charges for part hours. ";
const quote=(h:number)=>[h,6,8,3,20,0];
ask("Choose for a short visit",hire+"Which studio costs less for one hour?",fee,quote(1),"Studio A",
  "Adding one hourly charge gives each total.","A costs 14 and B costs 23 credits.","For one hour A is cheaper.",["Studio A","Studio B","They cost the same"]);
ask("Read a half-hour booking",hire+"Give both charges for 2.5 hours, in A, B order.",fee,quote(2.5),[23,27.5],
  "Charge for half an hour proportionally.","~8+6(2.5)=23~ credits.","~20+3(2.5)=27.5~ credits.","ordered");
ask("Find the changeover",hire+"Give the time in hours and price in credits at which A and B charge the same amount.",fee,quote(4),[4,32],
  "A’s lower starting charge is offset by its higher rate.","~20-8=12~ and ~6-3=3~. The initial gap closes in ~12/3=4~ hours.","At four hours both cost 32 credits.","ordered");
ask("Explain B’s line",hire+"Enter the total charge for B as an expression in the number x of hours.",fee,quote(2),"3x+20",
  "The gradient is measured in credits per hour.","A rate of 3 gives the term ~3x~.","Add the fixed 20 once, giving ~3x+20~.","expression");
ask("Describe a longer booking",hire+"Which claim is true beyond the crossing?",fee,quote(5),"B saves another 3 credits with each extra hour",
  "Begin from equal payments at four hours.","A adds 6 and B adds 3 credits per hour.","B’s advantage grows by three credits each hour.",["A remains cheaper","B saves another 3 credits with each extra hour","B saves a fixed 12 credits"]);
ask("Move the crossing",hire+"Change B’s fixed fee to 23. At what time in hours do the charges now meet?",fee,[5,6,8,3,23,0],5,
  "The rates stay fixed.","The initial difference is now ~23-8=15~.","A gains on B by 3 per hour. They tie at ~15/3=5~ hours.");
ask("Remove the crossing",hire+"Instead change A’s hourly charge to 3. Can the two bills be equal?",fee,[3,3,8,3,20,0],"No, B always costs 12 credits more",
  "The two rates are identical.","Each extra hour adds three to both charges.","The fixed difference of ~20-8=12~ credits remains.",["Yes, after four hours","Yes, immediately","No, B always costs 12 credits more"]);
ask("Test the edge of the graph",hire+"Now set B’s fixed charge to 32. Keep the original hourly rates. Give the crossing time and price even if you cannot see the crossing in six hours.",fee,[6,6,8,3,32,0],[8,56],
  "Compare the initial gap with the difference in rates.","The gap is ~32-8=24~ credits and closes by 3 per hour. This takes 8 hours.","The charge then is ~8+6(8)=56~ credits. The intersection lies beyond the display.","ordered");

section("Exit · explain what meets",reader,6,[50,51,52],"Read a rate, distinguish equal heights from equal speeds and predict a new crossing.");
ask("Exit · moving back","A walker is at the 600 m marker after 20 minutes and the 300 m marker after 25 minutes. Give the speed in metres per minute and the signed change in position in metres.",road,[22.5,0],[60,-300],
  "Speed is non-negative. The position change can be negative.","The walker covers 300 m in five minutes at 60 m per minute.","The position change is ~300-600=-300~ m.","ordered");
ask("Exit · a race crossing","Two runners’ distance graphs cross at 300 m after 2.5 minutes. A is then covering 60 m per minute and B covers 180. What can you conclude?",race,at(2.5),"They are level there, and B moves ahead immediately afterwards",
  "Read the height first and the rates second.","At the crossing both have covered 300 m.","B’s line rises more steeply there, so B moves ahead.",["Their speeds must be equal","They are level there, and B moves ahead immediately afterwards","They finish together"]);
ask("Exit · a quote","A charges 6 credits plus 8 per hour. B charges 21 plus 5 per hour. Give the common booking time and charge at the intersection.",fee,[3,8,6,5,21,0],[5,46],
  "Close the 15 credit gap.","The rate difference is three per hour, giving five hours.","The common price is ~6+8(5)=21+5(5)=46~ credits.","ordered");

export const interpretGraphs8Deck=assemble(lowerLessons[140],groups,cards,{model:race,seed:at(2.5)},{
  hook:"Can you win a race after trailing with two minutes left? Use the graph as a commentator would. Name the instant when the lead changes.",
  objective:"Read graphs with more than one component. Interpret slopes, pauses and intersections with the right units and explain the limitations of each story.",
  success:"I can compare two readings at the same time, calculate a rate over an interval and describe a crossing without confusing equal readings with equal rates.",
  codes:"8As.07 · 8As.04 · TWM.05",
  homework:"Draw a race with two changes of leader. Include units, a finish distance and a clear winner. Write a three-sentence commentary using two crossings and one speed. Give one fact the graph cannot establish. Ask a partner to check both graphs.",
  examples,notes:[
    ["Read together","Compare heights at a shared input. Name the units on both axes."],
    ["Rate","Divide the vertical change by the elapsed time. A flat section gives no change in that reading."],
    ["Crossing","At a crossing the readings are equal. The slopes can differ."],
    ["Direction","A falling position graph can mean a return towards the starting marker. Add the lengths of the sections for total distance travelled."],
    ["Limits","A story can change its rule. Check for a corner in the graph before extending a prediction."]
  ]
});
