import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-straight-line-graphs",functions="lower-0862-s7-functions",rates="lower-0862-s7-rate-graphs";

section("A table needs a rule",functions,10,[1,2,3],"Predict a new row, plot the points and justify which inputs make sense in the story.",
  ["Two possible patterns","For the pair (2, 6), the output could be four more than the input or three times it. At input 5 the two predictions are 9 and 15. Another point can separate the rules."]);
ask("Plot three labels","A machine prints 5 labels per minute from a starting total of zero. Give the label counts for 1, 3 and 5 whole minutes. On a graph with five labels per vertical square, how many squares up is the middle point?","s7BuildLine",[5,1,3,5,0],[5,15,25,3],
  "Use rate times elapsed time. Then convert the middle height to squares.","The points are (1, 5), (3, 15) and (5, 25).","For the middle point move three right and ~15/5=3~ squares up.","ordered");
ask("Which graph fits?","A stall gives two stamps per complete game played, for up to five games. Choose everything that fits the graph of stamps earned against games played.","s7GraphDomain",[2,2.5,0],"It includes (0, 0)|It contains six points|It includes (5, 10)",
  "Write the allowed game counts before plotting.","The inputs 0 through 5 give six whole-number pairs. Each output is twice the input.","Only complete games count, so there are no points between those six.",
  ["It includes (0, 0)","The line must include (2.5, 5)","It contains six points","It includes (5, 10)","It starts at (0, 2)"]);
ask("Find the missing label","A table contains (−2, 1), (0, 3) and (4, 7). The rule either multiplies the input by a fixed value or adds a fixed amount. Give the output expression in terms of x.","s7RateOrGap",[0,3,0,0],"x+3",
  "Test x equal to zero first.","A multiplication rule would give zero there. Instead the table gives 3.","Each output minus its input is 3. The rule ~y=x+3~ fits all three rows.","expression");

section("Sketch before calculating",reader,10,[4,5,6],"Check both possible placements of a square and use one fixed coordinate at a time.",
  ["An edge and its partner","The endpoints (−2, 1) and (1, 1) form a horizontal side of length 3. A square using this side can extend up to ~y=4~ or down to ~y=-2~."]);
ask("The square above","A horizontal segment from (−4, −2) to (2, −2) is the bottom edge of a square. Give the top edge’s y-coordinate, then the two coordinates of the centre.","s7SquareCentre",[-1,1,3,0],[4,-1,1],
  "The horizontal span is the side length.","The length is ~2-(-4)=6~, so the top is at ~-2+6=4~.","From the lower left corner move three right and three up to (−1, 1).","ordered");
ask("The square below","Another horizontal segment joins (−1, 2) and (3, 2). Build a square below it. Give the lower right coordinates, then the area and the perimeter.","s7GridBox",[-1,3,-2,2,0],[3,-2,16,16],
  "Check the sign of the vertical movement.","The side is 4. Move four units down from (3, 2) to (3, −2).","The area is ~4^2=16~ square units and the perimeter is ~4\\times4=16~ units. Their units differ.","ordered");
ask("Move both lines","A vertical line ~x=-4~ shifts two units right. A horizontal line ~y=5~ shifts eight units down. Give the new intersection, then the positive gap between the old and new horizontal lines.","lnAxis",[1,-2,-3],[-2,-3,8],
  "Only x changes for the first line. Only y changes for the second.","The new fixed coordinates are ~-4+2=-2~ and ~5-8=-3~.","The crossing is (−2, −3). The two horizontal lines are eight units apart.","ordered");

section("Two rules on one pair of axes",reader,12,[7,8,9,10],"Check points with substitution and use a shared input to compare heights.",
  ["Compare signed heights","At x equal to −2, the graph of ~y=3x~ has height −6 and ~y=x-1~ has height −3. The second is higher by three units."]);
ask("Catch every plotting mistake","A learner plots ~y=-2x~. Which points must be corrected? Select all incorrect pairs.","s7BuildLine",[-2,1,-1,2,0],"(-3, -6)|(0, 2)|(4, -6)",
  "Multiply each x by −2. Choose only the pairs that fail.","At −3 the output should be 6. At 0 it should be 0. At 4 it should be −8.","The pairs (−1, 2) and (2, −4) already fit.",
  ["(-3, -6)","(-1, 2)","(0, 2)","(2, -4)","(4, -6)"]);
ask("Predict the crossing","A is ~y=-x~ and B is ~y=x+4~. Which claims are true?","s7LineFamily",[3,-1,4,-1,0],"They meet at (−2, 2)|At x = 0, B is higher|At x = −4, A is higher",
  "Check the proposed crossing with both rules.","At −2 both heights equal 2. At zero they are 0 and 4.","At −4 they are 4 and 0. The order reverses as the graphs cross.",
  ["They meet at (−2, 2)","At x = 0, B is higher","The lines are parallel","At x = −4, A is higher"]);
ask("Signed outputs","At x equal to −3 find the heights on ~y=3x~ and ~y=x-2~ in order. Then give the vertical separation and the x-coordinate at which the graphs meet.","s7LineFamily",[3,3,-2,-3,0],[-9,-5,4,-1],
  "Use a positive length for the gap.","The heights are −9 and −5, four units apart.","Solve ~3x=x-2~ to obtain ~2x=-2~, hence ~x=-1~.","ordered");
ask("An unknown line","A straight line is parallel to ~y=x-3~. At x equal to 2 its height is 7. Write its output as an expression in x.","s7LineFamily",[1,-3,5,2,0],"x+5",
  "How much larger is the output than the input?","The parallel line rises by one for every step right. The difference between y and x is constant.","The difference is ~7-2=5~, so ~y=x+5~.","expression");

section("Interpret rates and growth",rates,19,[11,12,13,14,15,16],"Describe what the graph measures. Check your explanation with a particular time and an interval.",
  ["Growing and slowing","A depth of 8 cm becomes 14 cm over three minutes. The average rate is ~6/3=2~ cm per minute. You need the shape of the graph to decide whether it rose steadily."]);
ask("The seedling experiment","A straight segment gives the height of a seedling as 9 cm in week 1 and 21 cm in week 5. Give the growth over that interval, the weekly rate and the height in week 3.","s7SteadyTrace",[6,3,3,0],[12,3,15],
  "Count the intervals from 1 to 5.","The change is 12 cm over four weeks, so the rate is 3 cm per week.","Week 3 is two steps past week 1. The height is ~9+6=15~ cm.","ordered");
ask("Unknown starting height","At minute 2 the surface in a jar is 14 cm high. At minute 6 it is 22 cm high. Assuming steady filling from time zero, give the rise per minute, the initial depth and the minute the depth was 18 cm.","s7SteadyTrace",[10,2,4,0],[2,10,4],
  "Work backwards as well as forwards.","The rise is 8 cm in four minutes, or 2 cm per minute. At the start the depth was ~14-4=10~ cm.","Another 4 cm above 14 takes two minutes, reaching 18 cm at minute 4.","ordered");
ask("A changing rate","A drone’s heights in metres at seconds 0 through 6 are 0, 1, 2, 5, 8, 8, 10. It moves steadily between readings. Give the rise in metres per second from seconds 0 to 2 and from seconds 2 to 4, then the time in seconds spent at height 8.","s7IntervalStory",[2,2,4,0],[1,3,1],
  "The graph has different rates on different segments.","The first rise of 2 takes two seconds. The next rise of 6 also takes two seconds.","The rates are 1 and 3 m/s. The graph is level at 8 between seconds 4 and 5 for one second.","ordered");
ask("Does a flat line mean rest?","A speed graph is level at 4 m/s from second 2 to second 4. Give the elapsed seconds, the distance covered in metres on this interval and the change in speed.","s7IntervalStory",[1,2,4,0],[2,8,0],
  "The plotted quantity is speed.","The two-second interval gives ~4\\times2=8~ m of travel.","The speed itself is unchanged, so its change is zero.","ordered");
ask("Tell two stories","A graph rises steadily from zero to four, stays at four briefly and then drops steadily to zero. Time is horizontal. Choose all possible interpretations.","s7IntervalStory",[1,0,6,0],"A platform rises, waits and descends|A runner speeds up, keeps a steady speed and slows to rest",
  "Test each proposed quantity during the fall.","A platform’s height or a runner’s speed can fall back to zero.","The total amount ever collected and the number of completed laps cannot fall.",
  ["A platform rises, waits and descends","The total number of laps completed","A runner speeds up, keeps a steady speed and slows to rest","The total rain collected since the start, including water already emptied"]);
ask("A test of the model","A tank begins empty. A tap supplies 4 cm³ each second. The lower 3 cm of the tank has constant area 8 cm² and the next 3 cm has area 4 cm². Give the depth at second 5, the depth at second 7 and the time the tank fills.","s7FillingTank",[2,1,5,30],[2.5,4,9],
  "Find the time of the change in steepness.","The first chamber takes six seconds. At second 5 the depth is ~20/8=2.5~ cm. At second 7 it has risen one more centimetre above the join.","The volume is ~24+12=36~ cm³, enough for nine seconds of flow.","ordered");

section("Independent check",reader,9,[17,18,19],"Check a new rule, a rectangle and a rate.");
ask("Exit · a new rule","A line of the form ~y=mx~ passes through (−3, 12). Give the multiplier m, the output at x equal to 2 and the input that gives output 4.","s7BuildLine",[-4,1,-2,4,0],[-4,-8,-1],
  "Recover m from the given pair.","Divide 12 by −3 to obtain −4. Multiplying 2 by −4 gives −8.","Solve ~-4x=4~ by dividing by −4, giving −1.","ordered");
ask("Exit · sketch the boundary","A rectangle has boundaries ~x=-5~, ~x=1~, ~y=-4~ and ~y=2~. Give its centre coordinates and area.","s7GridBox",[-5,1,-4,2,0],[-2,-1,36],
  "Use the middle of each pair of boundaries.","Their averages give the point (−2, −1).","Both spans are 6, giving an area of 36 square units.","ordered");
ask("Exit · watch the sign","A thermometer graph is a straight line from (0, 7) to (6, −5), with time in hours and temperature in °C. Give the signed change per hour, the temperature after five hours and the number of hours until the temperature first reached zero.","s7SteadyTrace",[7,-2,5,0],[-2,-3,3.5],
  "The temperature passes through zero between two whole hours.","The change is ~(-5-7)/6=-2~ per hour. After five hours the temperature is ~7-10=-3~°C.","A fall of seven degrees takes ~7/2=3.5~ hours.","ordered");

export const graphsReviewDeck=assemble(lowerLessons[57],groups,cards,{model:"s7LineFamily",seed:[3,2,3,0,0]},{
  hook:"Two graphs can pass through the same point and tell very different stories. What extra information would you ask for?",
  objective:"Choose a graph from a context, test ordered pairs, locate crossings and interpret changing rates with correct units.",
  success:"I can predict and check a point, justify when a graph needs gaps and explain a rate using two readings.",
  codes:"7As.04 · 7As.05 · 7As.06 · 7As.07 · TWM.01 · TWM.02 · TWM.03 · TWM.05",
  homework:"Create a graph that passes through (2, 6). Give an addition rule and a multiplication rule passing through that point. Test your prediction for x equal to −1. Give each graph a story and decide whether the negative input makes sense in your story.",
  examples,notes:[
    ["Input","Identify the quantities and units before interpreting any reading."],
    ["Domain","When inputs count complete objects, plot separate points."],
    ["Fixed coordinate","A constant x produces a vertical line. A constant y produces a horizontal line."],
    ["Crossing","Check both equations at the proposed intersection."],
    ["Rate","Compare the change in height with the elapsed time. A horizontal speed graph can describe a moving object."]
  ]
});
