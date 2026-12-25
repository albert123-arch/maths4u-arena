import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-rigid-moves";

const segment="s9DivideLine",kite="s9KitePoints",tower="s9ShrinkTower";
const leg=(x:number,y:number,u:number,v:number,d=2,i=1)=>[x,y,u,v,d,i,0,0];
const xy=" Give x then y.";
section("Divide a straight segment",reader,12,[1,2,3,5,6,7],
  "From A to B subtract the coordinates of A from those of B. Split both signed changes into the same number of equal parts. To locate P with AP to PB in the ratio m to n, move m of the m + n equal parts from A.",
  ["Three equal gaps","From (−2, 1) to (7, 7) the movement is 9 right and 6 up. Each third moves 3 right and 2 up. The points one and two thirds of the way along are (1, 3) and (4, 5)."]);
ask("A signed journey","From A(−5, 7) to B(7, −2), give the signed horizontal and vertical changes in that order.",segment,leg(-5,7,7,-2,3),[12,-9],
  "Subtract starting values from finishing values.","The horizontal change is 7 − (−5) = 12.","The vertical change is −2 − 7 = −9. This movement goes down.","ordered");
ask("Length from two changes","A(−5, 7) and B(7, −2) are endpoints. Find the segment length in grid units.",segment,leg(-5,7,7,-2,3),15,
  "Use a right triangle with legs 12 and 9.","The squared length is 12² + 9² = 225.","The positive length is 15.");
ask("The first third","Find the point one third of the way from (−5, 7) to (7, −2)."+xy,segment,leg(-5,7,7,-2,3),[-1,4],
  "Divide both signed changes by three.","One step is (4, −3).","Add it to the start to get (−1, 4).","ordered");
ask("Change the starting end","Travel one third of the way from (7, −2) towards (−5, 7). Where do you arrive?"+xy,segment,leg(7,-2,-5,7,3),[3,1],
  "The direction has reversed.","A third of (−12, 9) is (−4, 3).","Add to (7, −2) to reach (3, 1).","ordered");
ask("Split in a ratio","Let A = (−7, −1) and B = (8, 9). Find P on AB if AP to PB is 2 to 3."+xy,segment,leg(-7,-1,8,9,5,2),[-1,3],
  "Two plus three gives five equal gaps.","Each fifth moves (3, 2). Two fifths move (6, 4).","Add to (−7, −1) to obtain (−1, 3).","ordered");
ask("Vertical division","A vertical segment joins (4, 12) to (4, −8). Find the point three quarters of the way from the upper end."+xy,segment,leg(4,12,4,-8,4,3),[4,-3],
  "Only the vertical value changes.","Three quarters of −20 is −15.","The x value stays at 4. The new y value is 12 − 15 = −3.","ordered");
ask("Fill a row","Equally spaced points lie on a line. The first, third and fifth columns of a table are (−3, 11), (1, 5) and (5, −1). Fill column four."+xy,segment,leg(-3,11,5,-1,4,3),[3,2],
  "Take the midpoint of the third and fifth columns.","Average 1 and 5 to obtain 3.","Average 5 and −1 to obtain 2. The point is (3, 2).","ordered");

section("Recover an endpoint",reader,15,[8,10,11,14,17,18,19],
  "At a midpoint each coordinate is the mean of the endpoints. A missing endpoint is one more equal step beyond the midpoint. In a kite, use the stated line of symmetry to decide which diagonal is bisected.",
  ["Double and subtract","A is (1, 8) and the midpoint is (4, 3). The step to the midpoint is (3, −5). Repeat it to obtain (7, −2). Check that the means are 4 and 3."]);
ask("Cross the axes","Find the midpoint of (−9, 3) and (5, −7)."+xy,segment,leg(-9,3,5,-7),[-2,-2],
  "Take the mean of each coordinate pair.","The sums are −4 and −4.","Halving gives (−2, −2).","ordered");
ask("Half units","Find the midpoint of (−4, −2) and (7, 5)."+xy,segment,leg(-4,-2,7,5),[1.5,1.5],
  "A midpoint may fall between grid lines.","Both coordinate sums equal 3.","Half of 3 is 1.5, giving (1.5, 1.5).","ordered");
ask("Which end is missing?","One endpoint is (−3, 6) and the midpoint is (4, 1). Find the other endpoint."+xy,segment,leg(-3,6,4,1,1,2),[11,-4],
  "Move from the known end to the midpoint.","The step is (7, −5).","Repeat from (4, 1) to get (11, −4).","ordered");
ask("A longer final section","A is (−1, 8) and P is (3, 6). P lies on AB with AP to PB equal to 1 to 3. Find B."+xy,segment,leg(-1,8,3,6,1,4),[15,0],
  "There are four copies of AP in the full segment.","One copy moves (4, −2).","From A add (16, −8) to reach (15, 0).","ordered");
const origin="O is the origin. Points O, A and B are equally spaced on a straight line in that order. ";
ask("Double an origin step",origin+"A is (3, −5). Find B."+xy,segment,leg(0,0,3,-5,1,2),[6,-10],
  "The step starts at zero.","OA changes the coordinates by (3, −5).","Two steps give (6, −10).","ordered");
ask("A negative horizontal step",origin+"A is (−4, 2). Find B."+xy,segment,leg(0,0,-4,2,1,2),[-8,4],
  "Moving left makes x more negative.","Repeat (−4, 2) twice.","B is (−8, 4).","ordered");
ask("Recover A",origin+"B is (−9, 13). Find A."+xy,segment,leg(0,0,-9,13),[-4.5,6.5],
  "A is halfway from the origin.","Divide both coordinates of B by 2.","A is (−4.5, 6.5).","ordered");
ask("A horizontal case",origin+"B is (−14, 0). Find A."+xy,segment,leg(0,0,-14,0),[-7,0],
  "Stay on the horizontal axis.","The horizontal step is −14 ÷ 2.","A is (−7, 0).","ordered");
ask("A vertical case",origin+"A is (0, −6). Find B."+xy,segment,leg(0,0,0,-6,1,2),[0,-12],
  "The x value never changes.","Two steps of −6 give −12.","B is (0, −12).","ordered");
ask("Put O in the middle","The origin is the midpoint of a segment with one endpoint (−11, 4). Find the opposite endpoint."+xy,segment,leg(-11,4,0,0,1,2),[11,-4],
  "Both coordinate sums must be zero.","Negate both endpoint coordinates.","The second point is (11, −4).","ordered");
const kiteText="A kite is symmetric about its diagonal from (2, 8) to (2, −3). The right vertex is (7, 1). ";
ask("Intersect the diagonals",kiteText+"Find the crossing of the diagonals."+xy,kite,[2,1,5,7,4,0],[2,1],
  "The horizontal diagonal is perpendicular to the vertical axis.","The axis has x = 2. The horizontal line has y = 1.","They meet at (2, 1). This need not be halfway along the vertical diagonal.","ordered");
ask("Complete the kite",kiteText+"Find the left vertex."+xy,kite,[2,1,5,7,4,0],[-3,1],
  "Reflect the right vertex across x = 2.","The right vertex is 5 units from the axis.","Move 5 units left from (2, 1) to get (−3, 1).","ordered");

section("Beyond the endpoints",reader,16,[20,22,25,28,30,31],
  "On a straight path with equal spacing, count gaps between known positions. Divide the total signed changes by this count. A negative number of steps moves backwards. A point can lie on the straight line without lying on the original segment.",
  ["Count gaps first","Positions 3 and 7 are at (2, 9) and (10, 5). The four gaps give a step of (2, −1). Position 8 is one further step from (10, 5), so it is (12, 4)."]);
const path="Start at (0, 0) and label equally spaced points along one ray A, B, C, … in English alphabetical order. A is (−2, 3). ";
ask("A path of letters",path+"Find C."+xy,segment,leg(0,0,-2,3,1,3),[-6,9],
  "The origin is step zero and A is step one.","C is three steps from the origin.","Three copies of (−2, 3) give (−6, 9).","ordered");
ask("Travel to H",path+"Find H, the eighth letter."+xy,segment,leg(0,0,-2,3,1,8),[-16,24],
  "Use eight steps from the origin.","The x coordinate is 8 × (−2) = −16.","The y coordinate is 8 × 3 = 24.","ordered");
ask("Find a named point",path+"Give the coordinates of T, the twentieth letter."+xy,segment,leg(0,0,-2,3,1,20),[-40,60],
  "There are 20 gaps from the origin to the point with label T.","Multiply (−2, 3) by 20.","T is (−40, 60).","ordered");
ask("A reverse lookup",path+"Which step number labels the point (−34, 51)?",segment,leg(0,0,-2,3,1,5),17,
  "Divide one coordinate by the corresponding change.","−34 ÷ (−2) = 17.","Check 17 × 3 = 51. The point has label Q.");
ask("Between the letters",path+"Find the midpoint of D and E."+xy,segment,leg(-8,12,-10,15),[-9,13.5],
  "D and E correspond to four and five steps.","D is (−8, 12) and E is (−10, 15).","The means are −9 and 13.5. This point lies between two labels.","ordered");
ask("Test a proposed label",path+"Which point is on the ray but between labelled points?",segment,leg(0,0,-2,3,2,5),"(-5, 7.5)",
  "Each position has the form (−2t, 3t).","The point (−5, 7.5) needs t = 2.5.","It lies between B and C. The point (−6, 9) is C itself and (−6, 8) misses the ray.",["(-6, 9)","(-5, 7.5)","(-6, 8)"]);
ask("Find the first of five","A segment from (11, −8) to (−4, 12) is divided into five equal parts. Find the first division point from (11, −8)."+xy,segment,leg(11,-8,-4,12,5),[8,-4],
  "Divide the changes by 5.","One step is (−15/5, 20/5) = (−3, 4).","Add one step to get (8, −4).","ordered");
ask("Past the far end","A segment runs from (11, −8) to (−4, 12). Extend beyond the second point by one fifth of the original length. Find the new point."+xy,segment,leg(11,-8,-4,12,5,6),[-7,16],
  "Keep the direction when passing the endpoint.","A fifth of the signed movement is (−3, 4).","From (−4, 12) this reaches (−7, 16).","ordered");
ask("Back past the start","Travel from (2, 3) towards (14, 7) in four equal steps. Instead take one of those steps backwards from (2, 3). Where are you?"+xy,segment,leg(2,3,14,7,4,-1),[-1,2],
  "Find the forward step first.","It is (3, 1). The backward step is (−3, −1).","The new coordinate is (−1, 2).","ordered");
ask("Use a fixed rise","On the line through (−4, −5) and (2, 4), what is y at x = 0?",segment,leg(-4,-5,2,4,3,2),1,
  "Split the horizontal change into steps of 2.","Every step adds 3 to y.","From x = −4 take two steps. The new y value is −5 + 6 = 1.");
ask("Use a fixed run","On the same straight line through (−4, −5) and (2, 4), what is x at y = 10?",segment,leg(-4,-5,2,4,3,5),6,
  "The pattern continues beyond the second endpoint.","An increase of 6 in y takes two steps of (2, 3).","From (2, 4), move 4 right to x = 6.");
ask("Line or segment?","Classify (6, 10) relative to the segment joining (−4, −5) to (2, 4).",segment,leg(-4,-5,2,4,3,5),"On the line beyond the segment",
  "Use the step (2, 3).","Five such steps reach (6, 10) from (−4, −5).","Only the first three steps form the original segment. The point lies on its extension.",["Inside the segment","On the line beyond the segment","Off the line"]);

section("A tower of shrinking squares",reader,12,[32,34,36,38,39],
  "Place the first square with its lower left corner at the origin and its sides along the positive axes. Stack each smaller square immediately above the previous one with all left edges on the y-axis. Each new side is half the previous one. Trace the lower right corners.",
  ["Try a short tower","If the first side is 10, the lower right corners start at (10, 0), (5, 10) and (2.5, 15). The horizontal change halves each time, as does the vertical change."]);
const pile="Stack squares against the y-axis starting at the origin, with successive sides 16, 8, 4, 2, 1, … . ";
ask("Locate the second square",pile+"Find the lower right corner of square 2."+xy,tower,[16,1,0,0],[8,16],
  "Its width is half the original width.","The base is at height 16.","The lower right corner is (8, 16).","ordered");
ask("Locate the third square",pile+"Find the lower right corner of square 3."+xy,tower,[16,2,0,0],[4,24],
  "Add the first two heights.","The new width is 4 and its base is 16 + 8 = 24.","The point is (4, 24).","ordered");
ask("A fourth point",pile+"Find the lower right corner of square 4."+xy,tower,[16,3,0,0],[2,28],
  "Add the heights below the fourth square.","16 + 8 + 4 = 28.","The fourth width is 2, giving (2, 28).","ordered");
ask("Approach the axis",pile+"Find the total height of the first five squares.",tower,[16,5,0,0],31,
  "Add the five lengths.","The first four total 30.","Adding the fifth side of 1 gives 31 units.");
ask("One signed step",pile+"Give the horizontal and vertical changes from the lower right corner of square 2 to that of square 3.",tower,[16,3,1,0],[-4,8],
  "Use (8, 16) followed by (4, 24).","4 − 8 = −4.","24 − 16 = 8. This step goes left and up.","ordered");
ask("A constant ratio",pile+"What is the change in y divided by the change in x between consecutive lower right corners?",tower,[16,4,1,0],-2,
  "When a side has length s, the next is s/2.","The change in x is −s/2 and the change in y is s.","Their ratio is −2 for every pair. This explains why the corners are collinear.");
ask("The limiting point",pile+"Extend the line through the lower right corners to x = 0. Find its y coordinate.",tower,[16,5,1,0],32,
  "Start at (16, 0) and move left 16.","Each unit left raises y by 2.","The intercept is 32. The top of a finite tower stays below this value.");
ask("A statement about every corner",pile+"Which equation holds at all lower right corners?",tower,[16,6,1,0],"y = 32 − 2x",
  "Use the ratio of changes and the vertical intercept.","The slope is −2 and the intercept is 32.","The rule y = 32 − 2x passes through (16, 0) and each subsequent step preserves it.",["y = 16 − x","y = 32 − 2x","y = 32 + 2x"]);

section("Exit check",reader,5,[40,41,42],
  "Check starting direction, the number of gaps and whether your point lies inside the segment or on an extension.");
ask("Exit · Divide in five","P divides the segment from A(−6, 9) to B(9, −1) in the ratio AP to PB of 3 to 2. Locate P."+xy,segment,leg(-6,9,9,-1,5,3),[3,3],
  "Take three of five equal steps from A.","One step is (3, −2).","Move (9, −6) from A to reach (3, 3).","ordered");
ask("Exit · Missing endpoint","The midpoint of XY is (−2, 4) and X is (7, 1). Find Y."+xy,segment,leg(7,1,-2,4,1,2),[-11,7],
  "Double the midpoint coordinates.","Twice the midpoint gives (−4, 8).","Subtract X to get (−11, 7).","ordered");
ask("Exit · A new tower","A stack of squares against the y-axis starts at the origin with a side of 12 units. Every next square has half the previous side. Give the lower right corner of square 4."+xy,tower,[12,3,0,0],[1.5,21],
  "Find the side and sum the heights below it.","The widths are 12, 6, 3 and 1.5.","The base of square 4 is at 12 + 6 + 3 = 21, so the point is (1.5, 21).","ordered");

export const segments9Deck=assemble(lowerLessons[230],groups,cards,{model:segment,seed:leg(-2,1,7,7,3)},{
  hook:"How can one step tell you where to find a point twenty places beyond the start?",
  objective:"Use coordinates to locate and divide segments, recover missing endpoints and investigate extensions with equal or shrinking steps.",
  success:"I can divide both signed changes in the same ratio and explain why a predicted point lies on the required straight line.",
  codes:"9Gp.02",
  homework:"Choose two grid points whose coordinates change by multiples of 4. Mark the three quarter points and extend the pattern two steps beyond each end. Start a tower of side 20 and justify an equation through its lower right corners.",
  examples,notes:[
    ["Direction","Subtract the start from the finish."],
    ["Ratio","Add the two ratio numbers to count all equal parts."],
    ["Midpoint","Take the mean of each coordinate pair."],
    ["Endpoint","Double the midpoint then subtract the known endpoint."],
    ["Straight line","Both signed changes scale by the same factor."]
  ]
});
