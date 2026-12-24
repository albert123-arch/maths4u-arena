import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-straight-line-graphs";

section("Draw a walk",reader,10,[1],"Start at (0, 0). Take exactly four unit steps north, east, south or west. Retracing is allowed. Make a table of your positions.",
  ["One move at a time","Start at the origin. North, east, south, east gives (0, 1), (1, 1), (1, 0) and (2, 0). Draw the path. Mark the horizontal and vertical lines containing its segments."]);
ask("Deliver the message","A robot starts at (0, 0) and must finish at (−1, 1) in exactly four unit steps. Choose every working route. Sketch each one, then check the steps in the lab.","s7GridWalk",[3,2,1,3,0],"West, north, east, west|North, north, west, south|South, west, north, north",
  "Cancel opposite moves. You need one west and one north left over.","The first route has two west steps and one east step. The second and fourth routes have two north steps and one south step. Each gives (−1, 1).","The third route finishes at (1, 1) and the last at (−2, 2).",
  ["West, north, east, west","North, north, west, south","West, east, east, north","South, west, north, north","West, west, north, north"]);

section("Build a map of the finishes",reader,19,[2,3,4],"Work in pairs. Record a point once even if several routes reach it. Organise the points by horizontal lines before revealing the map.",
  ["Start with two moves","After two moves you can reach the origin, four points two units along an axis and four diagonal neighbours such as (1, 1). These nine endpoints can be reached by sixteen ordered routes."]);
ask("Build the first rows","After exactly four moves from the origin, count the distinct possible endpoints on each of the lines ~y=4~, ~y=3~, ~y=2~, ~y=1~ and ~y=0~, in that order.","s7WalkEnds",[4,0,4,0],[1,2,3,4,5],
  "At height 3 there must be three north moves. The remaining move is east or west.","On the top row only x equal to zero works. On successive rows the possible x-values are −1 and 1, then −2, 0 and 2, then −3, −1, 1 and 3.","At height zero use −4, −2, 0, 2 and 4. Cancelling pairs can use up any two spare steps.","ordered");
ask("Inside is not enough","Which points can be reached in exactly four unit moves from the origin? For each rejected point, decide whether it is too far away or leaves an odd number of moves unused.","s7WalkEnds",[4,1,2,0],"(2, −2)|(−1, −1)|(0, 0)",
  "Use the shortest horizontal and vertical journey first.","The three possible points need at least four, two and zero moves. Add pairs of opposite moves as needed.","The point (1, 2) needs three moves and has one spare. No single extra step returns to that point. The point (−3, 2) needs at least five.",
  ["(2, −2)","(1, 2)","(−1, −1)","(−3, 2)","(0, 0)"]);
ask("Explain the missing points","Colour the grid like a chessboard with the origin dark. Choose all statements that help explain the four-step pattern.","s7WalkEnds",[4,3,0,0],"Each unit step changes the colour|Four steps return to a dark square|Some dark squares are too far away|Two opposite steps use time without changing the finish",
  "Track the colour after every move. Then test a faraway dark point.","Four changes return to the starting colour. The dark point (4, 4) is still too far because it needs eight moves.","A pair of opposite steps returns to the same square, so an even number of spare moves can always be used.",
  ["Each unit step changes the colour","Four steps return to a dark square","Every dark square is reachable in four moves","Some dark squares are too far away","Two opposite steps use time without changing the finish"]);

section("Routes or destinations?",reader,14,[5,6],"Group routes by their first move and count without duplicates. Explain what changes when two moves swap places.",
  ["Move the unusual step","To reach (3, 1) in four moves, use three east and one north. The north move can be first, second, third or fourth. There are four different routes to the same endpoint."]);
ask("Reorder the moves","Use exactly two west moves and two north moves from the origin. Which properties are identical for every ordering?","s7GridWalk",[3,3,2,2,4],"The finishing point|The number of vertical steps|The total length walked",
  "Compare alternating directions with doing both west moves first.","Each path goes two west and two north in total, reaches (−2, 2) and has length four.","The number of turns and the position after two steps depend on the order.",
  ["The finishing point","The number of turns","The number of vertical steps","The total length walked","The point after two moves"]);
ask("Count them all","How many distinct four-step routes reach (2, 2) from (0, 0)? Give the number beginning north, the number beginning east and the total. List the routes to support your count.","s7GridWalk",[2,1,1,2,0],[3,3,6],
  "Only two north and two east moves can fit. If you start north, where can the second north move go?","Starting north gives NNEE, NENE and NEEN. Starting east gives EENN, ENEN and ENNE.","There are three in each group, giving six routes. No other first step can work.","ordered");

section("Defend the pattern",reader,10,[7],"Compare reflected rows and connect the boundary points to a straight-line rule.",
  ["A line along the edge","For a walk of exactly three moves using only west and north, each west move subtracts one from x and leaves one fewer north move. The endpoints (0, 3), (−1, 2), (−2, 1), (−3, 0) lie on ~y=x+3~."]);
ask("Close the map","For exactly four moves, give the number of endpoints strictly above the x-axis, the number on the axis and the total number on the entire grid. Then give the constant c for the upper left boundary ~y=x+c~ from (−4, 0) to (0, 4).","s7WalkEnds",[4,-2,2,0],[10,5,25,4],
  "Add the positive rows and reflect them. Count the middle row only once.","There are ~1+2+3+4=10~ above, five on the axis and ten below. This gives 25 endpoints.","Each point on the upper left edge satisfies ~y-x=4~, so c is 4. Plot the five whole-coordinate points to check.","ordered");

section("Independent check",reader,7,[8,9,10],"Transfer your strategy to a different start and a different number of moves.");
ask("Exit · move the start","A route from the origin uses north, east, east, south. Give its final coordinates, then the endpoint for those moves starting at (−3, 2).","s7GridWalk",[2,1,1,4,0],[2,0,-1,2],
  "Track the overall movement before translating.","North and south cancel. The net move is two east, giving (2, 0) from the origin.","From (−3, 2) it gives (−1, 2).","ordered");
ask("Exit · five steps","Which targets are reachable in exactly five unit steps from (0, 0)?","s7WalkEnds",[5,2,1,0],"(−4, 1)|(2, 1)|(0, −1)",
  "Check how many steps remain after a shortest path.","The possible targets require at least five, three or one moves. They leave an even number to use in pairs.","The origin would need an odd number of spare steps. The point (3, 4) is too far.",
  ["(−4, 1)","(0, 0)","(2, 1)","(0, −1)","(3, 4)"]);
ask("Exit · another boundary","The upper left edge of a five-step map joins (−5, 0) to (0, 5). Give the y-values at x equal to −4, −2 and −1, then the number of whole-coordinate points on this edge including its ends.","s7BuildLine",[5,0,-2,1,0],[1,3,4,6],
  "Each step right raises y by one.","The rule ~y=x+5~ gives 1, 3 and 4.","There are six inputs from −5 through 0 inclusive. Use only this part of the line.","ordered");

export const fourStepsDeck=assemble(lowerLessons[58],groups,cards,{model:"s7GridWalk",seed:[1,2,3,2,0]},{
  hook:"Four moves, four choices each time. Could two people follow completely different routes and deliver the same message to the same square?",
  objective:"Plot unit walks, organise all possible finishes by horizontal lines and connect an edge of the pattern to a linear rule.",
  success:"I can distinguish routes from endpoints, use colour and distance to justify exclusions and explain why my list is complete.",
  codes:"7As.05 · 7As.06 · TWM.02 · TWM.03",
  homework:"Make a table for zero through five moves. Count distinct finishes for each number of moves. Predict the count for six and defend it with a row-by-row sketch. Label the upper left edge and test one negative x-coordinate.",
  examples,notes:[
    ["Unit move","East and west change x by one. North and south change y by one."],
    ["Order","Swapping moves keeps the same final coordinates but may change intermediate points."],
    ["Reachability","Count horizontal and vertical moves to the target. Spare moves must come in pairs."],
    ["Completeness","Count by rows. Reflect positive rows across the x-axis and include the middle row just once."],
    ["Boundary","The upper left edge has a rise of one for each unit right. Check the allowed range of x before extending the rule."]
  ]
});
